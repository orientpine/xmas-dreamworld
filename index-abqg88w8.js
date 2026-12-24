var Ru="188";var Cu=0,ol=1,Pu=2;var yr=1,Iu=2,Xs=3,qs=0,Mn=1,At=2,as=0,Mr=1,al=2,ll=3,cl=4,Fi=5;var Ys=100,Lu=101,Nu=102,Du=103,Uu=104,Fu=200,Gn=201,Ou=202,Bu=203,zu=204,ku=205,Hu=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,Ju=214,$u=0,Ku=1,ju=2,hl=3,Qu=4,ed=5,td=6,nd=7,id=0,sd=1,rd=2,ti=0,ul=1,dl=2,fl=3,pl=4,ml=5,gl=6,xl=7;var ls=301,Oi=302,Sr=303,br=304,Zs=1e3,Ro=1001,od=1002,An=1003,Co=1004;var vl=1005;var Sn=1006,ad=1007;var Bi=1008;var Vn=1009,ld=1010,cd=1011,Er=1012,_l=1013,ni=1014,ii=1015,hn=1016,yl=1017,Ml=1018,cs=1020,hd=35902,ud=35899,dd=1021,fd=1022,yi=1023,hs=1026,Mi=1027,pd=1028,Sl=1029,us=1030,bl=1031;var El=1033,Po=33776,Io=33777,Lo=33778,No=33779,wl=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37488,Nl=37489,Do=37490,Dl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Hl=37814,Gl=37815,Vl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Jl=36492,$l=36494,Kl=36495,jl=36283,Ql=36284,Uo=36285,ec=36286;var tc=0,md=1,ds="",gd="srgb",nc="srgb-linear",ic="linear",yt="srgb";var xd=512,vd=513,_d=514,sc=515,yd=516,Md=517,rc=518,oc=519,ac=35044,lc=35048;var cc="300 es",hc=2e3;function Op(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Bp.Float16Array=Float16Array;function zp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _r(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Sd(){let e=_r("canvas");return e.style.display="block",e}var $h={},Gs=null;function uc(...e){let t="THREE."+e.shift();if(Gs)Gs("log",t,...e);else console.log(t,...e)}function bd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=bd(e);let t="THREE."+e.shift();if(Gs)Gs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function He(...e){e=bd(e);let t="THREE."+e.shift();if(Gs)Gs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Qn(...e){let t=e.join(" ");if(t in $h)return;$h[t]=!0,ke(...e)}function Ed(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var wd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Si{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,mr=Math.PI/180,Vs=180/Math.PI;function Js(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function Je(e,t,n){return Math.max(t,Math.min(n,e))}function dc(e,t){return(e%t+t)%t}function kp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Hp(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function gr(e,t,n){return(1-n)*e+n*t}function Gp(e,t,n,i){return gr(e,t,1-Math.exp(-n*i))}function Vp(e,t=1){return t-Math.abs(dc(e,t*2)-t)}function Wp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Xp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function qp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Yp(e,t){return e+Math.random()*(t-e)}function Zp(e){return e*(.5-Math.random())}function Jp(e){if(e!==void 0)Kh=e;let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(e){return e*mr}function Kp(e){return e*Vs}function jp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Qp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function wr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function e0(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*d,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*d,a*c);break;case"ZXZ":e.set(l*d,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*x,l*f,a*c);break;case"YXY":e.set(l*f,a*h,l*x,a*c);break;case"ZYZ":e.set(l*x,l*f,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Ad(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Fo={DEG2RAD:mr,RAD2DEG:Vs,generateUUID:Js,clamp:Je,euclideanModulo:dc,mapLinear:kp,inverseLerp:Hp,lerp:gr,damp:Gp,pingpong:Vp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Jp,degToRad:$p,radToDeg:Kp,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:wr,setQuaternionFromProperEuler:e0,normalize:Ad,denormalize:Td};class ye{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],f=s[r+2],x=s[r+3];if(h!==x||a!==d||l!==u||c!==f){let _=a*d+l*u+c*f+h*x;if(_<0)d=-d,u=-u,f=-f,x=-x,_=-_;let m=1-o;if(_<.9995){let p=Math.acos(_),M=Math.sin(p);m=Math.sin(m*p)/M,o=Math.sin(o*p)/M,a=a*m+d*o,l=l*m+u*o,c=c*m+f*o,h=h*m+x*o}else{a=a*m+d*o,l=l*m+u*o,c=c*m+f*o,h=h*m+x*o;let p=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=p,l*=p,c*=p,h*=p}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],f=s[r+3];return e[t]=o*f+c*h+a*u-l*d,e[t+1]=a*f+c*d+l*h-o*u,e[t+2]=l*f+c*u+o*d-a*h,e[t+3]=c*f-o*h-a*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),f=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],d=n+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ua=new D,jh=new bi;class Xe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],f=n[8],x=i[0],_=i[3],m=i[6],p=i[1],M=i[4],S=i[7],b=i[2],R=i[5],T=i[8];return s[0]=r*x+o*p+a*b,s[3]=r*_+o*M+a*R,s[6]=r*m+o*S+a*T,s[1]=l*x+c*p+h*b,s[4]=l*_+c*M+h*R,s[7]=l*m+c*S+h*T,s[2]=d*x+u*p+f*b,s[5]=d*_+u*M+f*R,s[8]=d*m+u*S+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(o*n-i*r)*x,e[3]=d*x,e[4]=(c*t-i*a)*x,e[5]=(i*s-o*t)*x,e[6]=u*x,e[7]=(n*a-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Fa=new Xe,Qh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var tt=t0();function _i(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Hs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var As;class pc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(As===void 0)As=_r("canvas");As.width=e.width,As.height=e.height;let i=As.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=_i(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(_i(t[n]/255)*255);else t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var n0=0;class Tr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(Oa(i[r].image));else s.push(Oa(i[r]))}else s=Oa(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Oa(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return pc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return ke("Texture: Unable to serialize Texture."),{}}var i0=0,Ba=new D;class cn extends Si{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=cn.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Js(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=300;cn.DEFAULT_ANISOTROPY=1;class dt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,o=.1,a=e.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],f=a[9],x=a[2],_=a[6],m=a[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(f-_)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(f+_)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,S=(u+1)/2,b=(m+1)/2,R=(c+d)/4,T=(h+x)/4,g=(f+_)/4;if(M>S&&M>b)if(M<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(M),i=R/n,s=T/n;else if(S>b)if(S<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(S),n=R/i,s=g/i;else if(b<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(b),n=T/s,i=g/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-f)*(_-f)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(p)<.001)p=1;return this.x=(_-f)/p,this.y=(h-x)/p,this.z=(d-c)/p,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mc extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jt extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Oo extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gc extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ae{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,d,u,f,x,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,d,u,f,x,_)}set(e,t,n,i,s,r,o,a,l,c,h,d,u,f,x,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=d,m[3]=u,m[7]=f,m[11]=x,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),r=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,f=o*c,x=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+f*l,t[5]=d-x*l,t[9]=-o*a,t[2]=x-d*l,t[6]=f+u*l,t[10]=r*a}else if(e.order==="YXZ"){let d=a*c,u=a*h,f=l*c,x=l*h;t[0]=d+x*o,t[4]=f*o-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=u*o-f,t[6]=x+d*o,t[10]=r*a}else if(e.order==="ZXY"){let d=a*c,u=a*h,f=l*c,x=l*h;t[0]=d-x*o,t[4]=-r*h,t[8]=f+u*o,t[1]=u+f*o,t[5]=r*c,t[9]=x-d*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let d=r*c,u=r*h,f=o*c,x=o*h;t[0]=a*c,t[4]=f*l-u,t[8]=d*l+x,t[1]=a*h,t[5]=x*l+d,t[9]=u*l-f,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let d=r*a,u=r*l,f=o*a,x=o*l;t[0]=a*c,t[4]=x-d*h,t[8]=f*h+u,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+f,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*a,u=r*l,f=o*a,x=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=d*h+x,t[5]=r*c,t[9]=u*h-f,t[2]=f*h-u,t[6]=o*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){let i=this.elements;if(wn.subVectors(e,t),wn.lengthSq()===0)wn.z=1;if(wn.normalize(),Li.crossVectors(n,wn),Li.lengthSq()===0){if(Math.abs(n.z)===1)wn.x+=1e-4;else wn.z+=1e-4;wn.normalize(),Li.crossVectors(n,wn)}return Li.normalize(),Qr.crossVectors(wn,Li),i[0]=Li.x,i[4]=Qr.x,i[8]=wn.x,i[1]=Li.y,i[5]=Qr.y,i[9]=wn.y,i[2]=Li.z,i[6]=Qr.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],f=n[2],x=n[6],_=n[10],m=n[14],p=n[3],M=n[7],S=n[11],b=n[15],R=i[0],T=i[4],g=i[8],v=i[12],A=i[1],N=i[5],I=i[9],k=i[13],B=i[2],z=i[6],K=i[10],ie=i[14],H=i[3],te=i[7],J=i[11],W=i[15];return s[0]=r*R+o*A+a*B+l*H,s[4]=r*T+o*N+a*z+l*te,s[8]=r*g+o*I+a*K+l*J,s[12]=r*v+o*k+a*ie+l*W,s[1]=c*R+h*A+d*B+u*H,s[5]=c*T+h*N+d*z+u*te,s[9]=c*g+h*I+d*K+u*J,s[13]=c*v+h*k+d*ie+u*W,s[2]=f*R+x*A+_*B+m*H,s[6]=f*T+x*N+_*z+m*te,s[10]=f*g+x*I+_*K+m*J,s[14]=f*v+x*k+_*ie+m*W,s[3]=p*R+M*A+S*B+b*H,s[7]=p*T+M*N+S*z+b*te,s[11]=p*g+M*I+S*K+b*J,s[15]=p*v+M*k+S*ie+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],f=e[3],x=e[7],_=e[11],m=e[15],p=a*u-l*d,M=o*u-l*h,S=o*d-a*h,b=r*u-l*c,R=r*d-a*c,T=r*h-o*c;return t*(x*p-_*M+m*S)-n*(f*p-_*b+m*R)+i*(f*M-x*b+m*T)-s*(f*S-x*R+_*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],f=e[12],x=e[13],_=e[14],m=e[15],p=t*o-n*r,M=t*a-i*r,S=t*l-s*r,b=n*a-i*o,R=n*l-s*o,T=i*l-s*a,g=c*x-h*f,v=c*_-d*f,A=c*m-u*f,N=h*_-d*x,I=h*m-u*x,k=d*m-u*_,B=p*k-M*I+S*N+b*A-R*v+T*g;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return e[0]=(o*k-a*I+l*N)*z,e[1]=(i*I-n*k-s*N)*z,e[2]=(x*T-_*R+m*b)*z,e[3]=(d*R-h*T-u*b)*z,e[4]=(a*A-r*k-l*v)*z,e[5]=(t*k-i*A+s*v)*z,e[6]=(_*S-f*T-m*M)*z,e[7]=(c*T-d*S+u*M)*z,e[8]=(r*I-o*A+l*g)*z,e[9]=(n*A-t*I-s*g)*z,e[10]=(f*R-x*S+m*p)*z,e[11]=(h*S-c*R-u*p)*z,e[12]=(o*v-r*N-a*g)*z,e[13]=(t*N-n*v+i*g)*z,e[14]=(x*M-f*b-_*p)*z,e[15]=(c*b-h*M+d*p)*z,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,f=s*h,x=r*c,_=r*h,m=o*h,p=a*l,M=a*c,S=a*h,{x:b,y:R,z:T}=n;return i[0]=(1-(x+m))*b,i[1]=(u+S)*b,i[2]=(f-M)*b,i[3]=0,i[4]=(u-S)*R,i[5]=(1-(d+m))*R,i[6]=(_+p)*R,i[7]=0,i[8]=(f+M)*T,i[9]=(_-p)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Rs.set(i[0],i[1],i[2]).length(),o=Rs.set(i[4],i[5],i[6]).length(),a=Rs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;On.copy(this);let l=1/r,c=1/o,h=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=c,On.elements[5]*=c,On.elements[6]*=c,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,t.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,x;if(a)f=s/(r-s),x=r*s/(r-s);else if(o===2e3)f=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===2001)f=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,x;if(a)f=1/(r-s),x=r/(r-s);else if(o===2e3)f=-2/(r-s),x=-(r+s)/(r-s);else if(o===2001)f=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Rs=new D,On=new Ae,s0=new D(0,0,0),r0=new D(1,1,1),Li=new D,Qr=new D,wn=new D,tu=new Ae,nu=new bi;class ei{constructor(e=0,t=0,n=0,i=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-Je(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Bo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var o0=0,iu=new D,Cs=new bi,fi=new Ae,eo=new D,cr=new D,a0=new D,l0=new bi,su=new D(1,0,0),ru=new D(0,1,0),ou=new D(0,0,1),au={type:"added"},c0={type:"removed"},Ps={type:"childadded",child:null},za={type:"childremoved",child:null},ka=!0,Ha=!0;class Wn extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wn.DEFAULT_UP.clone();let e=new D,t=new ei,n=new bi,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Xe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=ka,this.matrixWorldAutoUpdate=Ha,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)eo.copy(e);else eo.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)fi.lookAt(cr,eo,this.up);else fi.lookAt(eo,cr,this.up);if(this.quaternion.setFromRotationMatrix(fi),i)fi.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(fi),this.quaternion.premultiply(Cs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return He("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null;else He("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),za.child=e,this.dispatchEvent(za),za.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld);return e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),f=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(f.length>0)n.nodes=f}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ka}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ka=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ha=e}}Wn.DEFAULT_UP=new D(0,1,0);class yn extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}var h0={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),m=this._getHandJoint(l,x);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,f=.005;if(l.inputState.pinching&&d>u+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(h0)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Ga(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=dc(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ga(r,s,e+.3333333333333333),this.g=Ga(r,s,e),this.b=Ga(r,s,e-.3333333333333333)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Rd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else ke("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return tt.workingToColorSpace(ln.copy(this),e),Math.round(Je(ln.r*255,0,255))*65536+Math.round(Je(ln.g*255,0,255))*256+Math.round(Je(ln.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(ln.copy(this),t);let{r:n,g:i,b:s}=ln,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e="srgb"){tt.workingToColorSpace(ln.copy(this),e);let{r:t,g:n,b:i}=ln;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Bn),e.getHSL(ns),Bn.s===0)Bn.h=ns.h;if(ns.s===0)ns.h=Bn.h;let n=gr(Bn.h,ns.h,t),i=gr(Bn.s,ns.s,t),s=gr(Bn.l,ns.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ln=new ct;ct.NAMES=Rd;class zi extends Wn{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var zn=new D,pi=new D,Va=new D,mi=new D,Is=new D,Ls=new D,lu=new D,Wa=new D,Xa=new D,qa=new D,Ya=new dt,Za=new dt,Ja=new dt;class vi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){zn.subVectors(i,t),pi.subVectors(n,t),Va.subVectors(e,t);let r=zn.dot(zn),o=zn.dot(pi),a=zn.dot(Va),l=pi.dot(pi),c=pi.dot(Va),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,f=(r*c-o*a)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,mi)===null)return!1;return mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,mi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,mi.x),a.addScaledVector(r,mi.y),a.addScaledVector(o,mi.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Ya.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ya.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ya,s.x),r.addScaledVector(Za,s.y),r.addScaledVector(Ja,s.z),r}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),pi.subVectors(e,t),zn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Is.subVectors(i,n),Ls.subVectors(s,n),Wa.subVectors(e,n);let a=Is.dot(Wa),l=Ls.dot(Wa);if(a<=0&&l<=0)return t.copy(n);Xa.subVectors(e,i);let c=Is.dot(Xa),h=Ls.dot(Xa);if(c>=0&&h<=c)return t.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Is,r);qa.subVectors(e,s);let u=Is.dot(qa),f=Ls.dot(qa);if(f>=0&&u<=f)return t.copy(s);let x=u*l-a*f;if(x<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Ls,o);let _=c*f-u*h;if(_<=0&&h-c>=0&&u-f>=0)return lu.subVectors(s,i),o=(h-c)/(h-c+(u-f)),t.copy(i).addScaledVector(lu,o);let m=1/(_+x+d);return r=x*m,o=d*m,t.copy(n).addScaledVector(Is,r).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ei{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,kn);else kn.fromBufferAttribute(s,r);kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();to.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();to.copy(n.boundingBox)}to.applyMatrix4(e.matrixWorld),this.union(to)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(hr),no.subVectors(this.max,hr),Ns.subVectors(e.a,hr),Ds.subVectors(e.b,hr),Us.subVectors(e.c,hr),!$a(u0,Ns,Ds,Us,no))return!1;Ni.subVectors(Ds,Ns),Di.subVectors(Us,Ds),is.subVectors(Ns,Us);let t=[0,-Ni.z,Ni.y,0,-Di.z,Di.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Di.z,0,-Di.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Di.y,Di.x,0,-is.y,is.x,0];if(!$a(t,Ns,Ds,Us,no))return!1;return io.crossVectors(Ni,Di),t=[io.x,io.y,io.z],$a(t,Ns,Ds,Us,no)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var gi=[new D,new D,new D,new D,new D,new D,new D,new D],kn=new D,to=new Ei,Ns=new D,Ds=new D,Us=new D,Ni=new D,Di=new D,is=new D,hr=new D,no=new D,io=new D,ss=new D,u0=[1,0,0,0,1,0,0,0,1];function $a(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){ss.fromArray(e,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=n.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vt=new D,so=new ye,d0=0;class Ut extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ad(e,this.array)}}class zo extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ko extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}var f0=new Ei,ur=new D,Ka=new D;class si{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else f0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Ka)),this.expandByPoint(ur.copy(e.center).sub(Ka));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var p0=0,In=new Ae,ja=new Wn,Fs=new D,Tn=new Ei,dr=new Ei,$n=new D,ro=new D,oo=new D;class ht extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Op(e)?ko:zo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ei;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Tn.setFromBufferAttribute(s),this.morphTargetsRelative)ro.addVectors(this.boundingBox.min,Tn.min),oo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(oo);else this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new si;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(dr.setFromBufferAttribute(o),this.morphTargetsRelative)ro.addVectors(Tn.min,dr.min),oo.addVectors(Tn.max,dr.max),Tn.expandByPoint(ro),Tn.expandByPoint(oo);else Tn.expandByPoint(dr.min),Tn.expandByPoint(dr.max)}Tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)$n.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared($n));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if($n.fromBufferAttribute(o,l),a)Fs.fromBufferAttribute(e,l),$n.add(Fs);i=Math.max(i,n.distanceToSquared($n))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)o[v]=new D,a[v]=new D;let c=new D,h=new D,d=new D,u=new ye,f=new ye,x=new ye,_=new D,m=new D;function p(v,A,N){l[v]=l[A]=l[N]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,v),f.fromBufferAttribute(s,A),x.fromBufferAttribute(s,N),h.sub(c),d.sub(c),f.sub(u),x.sub(u);let I=1/(f.x*x.y-x.x*f.y);if(!isFinite(I))return;_.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),o[v].add(_),o[A].add(_),o[N].add(_),a[v].add(m),a[A].add(m),a[N].add(m)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let v=0,A=M.length;v<A;++v){let N=M[v],{start:I,count:k}=N;for(let B=I,z=Math.min(e.count,I+k);B<z;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new D,b=new D,R=new D,T=new D;function g(v){R.fromBufferAttribute(i,v),T.copy(R);let A=o[v];if(S.copy(A),S.sub(R.multiplyScalar(R.dot(A))).normalize(),S.lengthSq()===0){if(Math.abs(T.x)<.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(T,S).normalize()}b.crossVectors(T,A);let I=b.dot(a[v])<0?-1:1;r.setXYZW(v,S.x,S.y,S.z,I)}for(let v=0,A=n.count;v<A;++v)if(l[v])g(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),x=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),o.add(c),a.add(c),l.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,f=0;for(let x=0,_=a.length;x<_;x++){if(o.isInterleavedBufferAttribute)u=a[x]*o.data.stride+o.offset;else u=a[x]*c;for(let m=0;m<c;m++)d[f++]=l[u++]}return new Ut(d,c,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ht,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Qa=new D,m0=new D,g0=new Xe;class jn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Qa.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Qa),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g0.getNormalMatrix(e),i=this.coplanarPoint(Qa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var x0=0;class fs extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new ct().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new jn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ye().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var xi=new D,el=new D,ao=new D,lo=new D;class Ho{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){el.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(el);let s=e.distanceTo(t)*.5,r=-this.direction.dot(ao),o=lo.dot(this.direction),a=-lo.dot(ao),l=lo.lengthSq(),c=Math.abs(1-r*r),h,d,u,f;if(c>0)if(h=r*a-o,d=r*o-a,f=s*c,h>=0)if(d>=-f)if(d<=f){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-f)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=f)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(el).addScaledVector(ao,d);return u}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h;else o=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,f=t.x-r.x,x=t.y-r.y,_=t.z-r.z,m=n.x-r.x,p=n.y-r.y,M=n.z-r.z,S=Math.abs(a),b=Math.abs(l),R=Math.abs(c),T,g,v,A,N,I,k,B,z,K,ie,H;if(S>=b&&S>=R)if(v=a,I=h,z=f,H=m,a>=0)T=l,g=c,A=d,N=u,k=x,B=_,K=p,ie=M;else T=c,g=l,A=u,N=d,k=_,B=x,K=M,ie=p;else if(b>=R)if(v=l,I=d,z=x,H=p,l>=0)T=c,g=a,A=u,N=h,k=_,B=f,K=M,ie=m;else T=a,g=c,A=h,N=u,k=f,B=_,K=m,ie=M;else if(v=c,I=u,z=_,H=M,c>=0)T=a,g=l,A=h,N=d,k=f,B=x,K=m,ie=p;else T=l,g=a,A=d,N=h,k=x,B=f,K=p,ie=m;if(v===0)return null;let te=T/v,J=g/v,W=1/v,he=A-te*I,ge=N-J*I,Q=k-te*z,se=B-J*z,me=K-te*H,Ie=ie-J*H,Se=me*se-Ie*Q,Ee=he*Ie-ge*me,rt=Q*ge-se*he;if(i){if(Se<0||Ee<0||rt<0)return null}else if((Se<0||Ee<0||rt<0)&&(Se>0||Ee>0||rt>0))return null;let We=Se+Ee+rt;if(We===0)return null;let qe=W*(Se*I+Ee*z+rt*H);if(We>0?qe<0:qe>0)return null;return this.at(qe/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xc extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var cu=new Ae,rs=new Ho,co=new si,hu=new D,ho=new D,uo=new D,fo=new D,uu=new D,du=new D,fu=new D,po=new ye,mo=new ye,go=new ye,tl=new dt,xo=new dt,pu=new D,vo=new D;class ft extends Wn{constructor(e=new ht,t=new xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(tl.fromBufferAttribute(r[l],t),o)xo.addScaledVector(tl,h);else xo.addScaledVector(tl.sub(n),h)}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(co.copy(n.boundingSphere),co.applyMatrix4(s),rs.copy(e.ray).recast(e.near),co.containsPoint(rs.origin)===!1){if(rs.intersectSphere(co,hu)===null)return;if(rs.origin.distanceToSquared(hu)>(e.far-e.near)**2)return}if(cu.copy(s).invert(),rs.copy(e.ray).applyMatrix4(cu),n.boundingBox!==null){if(rs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,rs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let _=d[f],m=r[_.materialIndex],p=Math.max(_.start,u.start),M=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let S=p,b=M;S<b;S+=3){let R=o.getX(S),T=o.getX(S+1),g=o.getX(S+2);if(i=_o(this,m,e,n,l,c,h,R,T,g),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let _=f,m=x;_<m;_+=3){let p=o.getX(_),M=o.getX(_+1),S=o.getX(_+2);if(i=_o(this,r,e,n,l,c,h,p,M,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,x=d.length;f<x;f++){let _=d[f],m=r[_.materialIndex],p=Math.max(_.start,u.start),M=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let S=p,b=M;S<b;S+=3){let R=S,T=S+1,g=S+2;if(i=_o(this,m,e,n,l,c,h,R,T,g),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let _=f,m=x;_<m;_+=3){let p=_,M=_+1,S=_+2;if(i=_o(this,r,e,n,l,c,h,p,M,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function v0(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;vo.copy(a),vo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vo);if(c<n.near||c>n.far)return null;return{distance:c,point:vo.clone(),object:e}}function _o(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,ho),e.getVertexAttribute("position",l,uo),e.getVertexAttribute("position",c,fo);let h=v0(e,t,n,i,ho,uo,fo,pu);if(h){let d=new D;if(vi.getBarycoord(pu,ho,uo,fo,d),s)e.getVertexAttribute("uv",a,po),e.getVertexAttribute("uv",l,mo),e.getVertexAttribute("uv",c,go),h.uv=new ye().addScaledVector(po,d.x).addScaledVector(mo,d.y).addScaledVector(go,d.z);if(r)e.getVertexAttribute("uv1",a,po),e.getVertexAttribute("uv1",l,mo),e.getVertexAttribute("uv1",c,go),h.uv1=new ye().addScaledVector(po,d.x).addScaledVector(mo,d.y).addScaledVector(go,d.z);if(o){if(e.getVertexAttribute("normal",a,uu),e.getVertexAttribute("normal",l,du),e.getVertexAttribute("normal",c,fu),h.normal=new D().addScaledVector(uu,d.x).addScaledVector(du,d.y).addScaledVector(fu,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new D,materialIndex:0};vi.getNormal(ho,uo,fo,u.normal),h.face=u,h.barycoord=d}return h}class $s extends cn{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hn extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Os=new Ae,mu=new Ae,yo=[],gu=new Ei,_0=new Ae,fr=new ft,pr=new si;class ki extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ei;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),gu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new si;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),pr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Os),mu.multiplyMatrices(n,Os),fr.matrixWorld=mu,fr.raycast(e,yo);for(let r=0,o=yo.length;r<o;r++){let a=yo[r];a.instanceId=s,a.object=this,t.push(a)}yo.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new $s(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var os=new si,y0=new ye(.5,.5),Mo=new D;class Ws{constructor(e=new jn,t=new jn,n=new jn,i=new jn,s=new jn,r=new jn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],x=s[9],_=s[10],m=s[11],p=s[12],M=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-r,u-c,m-f,b-p).normalize(),i[1].setComponents(l+r,u+c,m+f,b+p).normalize(),i[2].setComponents(l+o,u+h,m+x,b+M).normalize(),i[3].setComponents(l-o,u-h,m-x,b-M).normalize(),n)i[4].setComponents(a,d,_,S).normalize(),i[5].setComponents(l-a,u-d,m-_,b-S).normalize();else if(i[4].setComponents(l-a,u-d,m-_,b-S).normalize(),t===2e3)i[5].setComponents(l+a,u+d,m+_,b+S).normalize();else if(t===2001)i[5].setComponents(a,d,_,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=y0.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mo.x=i.normal.x>0?e.max.x:e.min.x,Mo.y=i.normal.y>0?e.max.y:e.min.y,Mo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var xu=new Ae;class Go{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(xu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ws;n[i].setFromProjectionMatrix(xu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ws;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Go().copy(this)}}class vc extends fs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var vu=new Ae,rl=new Ho,So=new si,bo=new D;class Rn extends Wn{constructor(e=new ht,t=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=s,e.ray.intersectsSphere(So)===!1)return;vu.copy(i).invert(),rl.copy(e.ray).applyMatrix4(vu);let o=s/i.getMaxScaleOnAxis(),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let f=d,x=u;f<x;f++){let _=l.getX(f);bo.fromBufferAttribute(h,_),_u(bo,_,a,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let f=d,x=u;f<x;f++)bo.fromBufferAttribute(h,f),_u(bo,f,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _u(e,t,n,i,s,r,o){let a=rl.distanceSqToPoint(e);if(a<n){let l=new D;rl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vo extends cn{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ri extends cn{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wo extends ri{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xo extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class oi extends ht{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2));function f(x,_,m,p,M,S,b,R,T,g,v){let A=S/T,N=b/g,I=S/2,k=b/2,B=R/2,z=T+1,K=g+1,ie=0,H=0,te=new D;for(let J=0;J<K;J++){let W=J*N-k;for(let he=0;he<z;he++){let ge=he*A-I;te[x]=ge*p,te[_]=W*M,te[m]=B,l.push(te.x,te.y,te.z),te[x]=0,te[_]=0,te[m]=R>0?1:-1,c.push(te.x,te.y,te.z),h.push(he/T),h.push(1-J/g),ie+=1}}for(let J=0;J<g;J++)for(let W=0;W<T;W++){let he=d+W+z*J,ge=d+W+z*(J+1),Q=d+(W+1)+z*(J+1),se=d+(W+1)+z*J;a.push(he,ge,se),a.push(ge,Q,se),H+=6}o.addGroup(u,H,v),u+=H,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Rr extends ht{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,f=n*2+s,x=i+1,_=new D,m=new D;for(let p=0;p<=f;p++){let M=0,S=0,b=0,R=0;if(p<=n){let v=p/n,A=v*Math.PI/2;S=-c-e*Math.cos(A),b=e*Math.sin(A),R=-e*Math.cos(A),M=v*h}else if(p<=n+s){let v=(p-n)/s;S=-c+v*t,b=e,R=0,M=h+v*d}else{let v=(p-n-s)/n,A=v*Math.PI/2;S=c+e*Math.sin(A),b=e*Math.cos(A),R=e*Math.sin(A),M=h+d+v*h}let T=Math.max(0,Math.min(1,M/u)),g=0;if(p===0)g=-.5/i;else if(p===f)g=.5/i;for(let v=0;v<=i;v++){let A=v/i,N=A*Math.PI*2,I=Math.sin(N),k=Math.cos(N);m.x=-b*k,m.y=S,m.z=b*I,o.push(m.x,m.y,m.z),_.set(-b*k,R,b*I),_.normalize(),a.push(_.x,_.y,_.z),l.push(A+g,T)}if(p>0){let v=(p-1)*x;for(let A=0;A<i;A++){let N=v+A,I=v+A+1,k=p*x+A,B=p*x+A+1;r.push(N,I,k),r.push(I,B,k)}}}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Pt extends ht{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],f=0,x=[],_=n/2,m=0;if(p(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(u,2));function p(){let S=new D,b=new D,R=0,T=(t-e)/n;for(let g=0;g<=s;g++){let v=[],A=g/s,N=A*(t-e)+e;for(let I=0;I<=i;I++){let k=I/i,B=k*a+o,z=Math.sin(B),K=Math.cos(B);b.x=N*z,b.y=-A*n+_,b.z=N*K,h.push(b.x,b.y,b.z),S.set(z,T,K).normalize(),d.push(S.x,S.y,S.z),u.push(k,1-A),v.push(f++)}x.push(v)}for(let g=0;g<i;g++)for(let v=0;v<s;v++){let A=x[v][g],N=x[v+1][g],I=x[v+1][g+1],k=x[v][g+1];if(e>0||v!==0)c.push(A,N,k),R+=3;if(t>0||v!==s-1)c.push(N,I,k),R+=3}l.addGroup(m,R,0),m+=R}function M(S){let b=f,R=new ye,T=new D,g=0,v=S===!0?e:t,A=S===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,_*A,0),d.push(0,A,0),u.push(.5,.5),f++;let N=f;for(let I=0;I<=i;I++){let B=I/i*a+o,z=Math.cos(B),K=Math.sin(B);T.x=v*K,T.y=_*A,T.z=v*z,h.push(T.x,T.y,T.z),d.push(0,A,0),R.x=z*.5+.5,R.y=K*.5*A+.5,u.push(R.x,R.y),f++}for(let I=0;I<i;I++){let k=b+I,B=N+I;if(S===!0)c.push(B,B+1,k);else c.push(B+1,B,k);g+=3}l.addGroup(m,g,S===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rt extends Pt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Rt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cr extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(p){let M=new D,S=new D,b=new D;for(let R=0;R<t.length;R+=3)u(t[R+0],M),u(t[R+1],S),u(t[R+2],b),a(M,S,b,p)}function a(p,M,S,b){let R=b+1,T=[];for(let g=0;g<=R;g++){T[g]=[];let v=p.clone().lerp(S,g/R),A=M.clone().lerp(S,g/R),N=R-g;for(let I=0;I<=N;I++)if(I===0&&g===R)T[g][I]=v;else T[g][I]=v.clone().lerp(A,I/N)}for(let g=0;g<R;g++)for(let v=0;v<2*(R-g)-1;v++){let A=Math.floor(v/2);if(v%2===0)d(T[g][A+1]),d(T[g+1][A]),d(T[g][A]);else d(T[g][A+1]),d(T[g+1][A+1]),d(T[g+1][A])}}function l(p){let M=new D;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(p),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function c(){let p=new D;for(let M=0;M<s.length;M+=3){p.x=s[M+0],p.y=s[M+1],p.z=s[M+2];let S=_(p)/2/Math.PI+.5,b=m(p)/Math.PI+.5;r.push(S,1-b)}f(),h()}function h(){for(let p=0;p<r.length;p+=6){let M=r[p+0],S=r[p+2],b=r[p+4],R=Math.max(M,S,b),T=Math.min(M,S,b);if(R>.9&&T<.1){if(M<.2)r[p+0]+=1;if(S<.2)r[p+2]+=1;if(b<.2)r[p+4]+=1}}}function d(p){s.push(p.x,p.y,p.z)}function u(p,M){let S=p*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function f(){let p=new D,M=new D,S=new D,b=new D,R=new ye,T=new ye,g=new ye;for(let v=0,A=0;v<s.length;v+=9,A+=6){p.set(s[v+0],s[v+1],s[v+2]),M.set(s[v+3],s[v+4],s[v+5]),S.set(s[v+6],s[v+7],s[v+8]),R.set(r[A+0],r[A+1]),T.set(r[A+2],r[A+3]),g.set(r[A+4],r[A+5]),b.copy(p).add(M).add(S).divideScalar(3);let N=_(b);x(R,A+0,p,N),x(T,A+2,M,N),x(g,A+4,S,N)}}function x(p,M,S,b){if(b<0&&p.x===1)r[M]=p.x-1;if(S.x===0&&S.z===0)r[M]=b/2/Math.PI+.5}function _(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.vertices,e.indices,e.radius,e.detail)}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new ye:new D);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],o=new D,a=new Ae;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Je(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,f))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Je(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let f=1;f<=e;f++)s[f].applyMatrix4(a.makeRotationAxis(i[f],u*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class qo extends Xn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new ye){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _c extends qo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var yu=new D,Mu=new D,nl=new yc,il=new yc,sl=new yc;class Ln extends Xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Mu.subVectors(i[0],i[1]).add(i[0]),l=Mu;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else yu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=yu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(c),u);if(x<1e-4)x=1;if(f<1e-4)f=x;if(_<1e-4)_=x;nl.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,f,x,_),il.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,f,x,_),sl.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,f,x,_)}else if(this.curveType==="catmullrom")nl.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),il.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),sl.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(nl.calc(a),il.calc(a),sl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Su(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function M0(e,t){let n=1-e;return n*n*t}function S0(e,t){return 2*(1-e)*e*t}function b0(e,t){return e*e*t}function xr(e,t,n,i){return M0(e,t)+S0(e,n)+b0(e,i)}function E0(e,t){let n=1-e;return n*n*n*t}function w0(e,t){let n=1-e;return 3*n*n*e*t}function T0(e,t){return 3*(1-e)*e*e*t}function A0(e,t){return e*e*e*t}function vr(e,t,n,i,s){return E0(e,t)+w0(e,n)+T0(e,i)+A0(e,s)}class Mc extends Xn{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(vr(e,i.x,s.x,r.x,o.x),vr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sc extends Xn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(vr(e,i.x,s.x,r.x,o.x),vr(e,i.y,s.y,r.y,o.y),vr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bc extends Xn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pr extends Xn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ec extends Xn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(xr(e,i.x,s.x,r.x),xr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yo extends Xn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(xr(e,i.x,s.x,r.x),xr(e,i.y,s.y,r.y),xr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wc extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Su(o,a.x,l.x,c.x,h.x),Su(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ye().fromArray(i))}return this}}var R0=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Ln,CubicBezierCurve:Mc,CubicBezierCurve3:Sc,EllipseCurve:qo,LineCurve:bc,LineCurve3:Pr,QuadraticBezierCurve:Ec,QuadraticBezierCurve3:Yo,SplineCurve:wc});class Ir extends Cr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ir(e.radius,e.detail)}}class qn extends ht{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Je(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,h=new D,d=new ye,u=new D,f=new D,x=new D,_=0,m=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:_=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,u.x=m*1,u.y=-_,u.z=m*0,x.copy(u),u.normalize(),a.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:_=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,u.x=m*1,u.y=-_,u.z=m*0,f.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),a.push(u.x,u.y,u.z),x.copy(f)}for(let p=0;p<=t;p++){let M=n+p*c*i,S=Math.sin(M),b=Math.cos(M);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*S,h.y=e[R].y,h.z=e[R].x*b,r.push(h.x,h.y,h.z),d.x=p/t,d.y=R/(e.length-1),o.push(d.x,d.y);let T=a[3*R+0]*S,g=a[3*R+1],v=a[3*R+0]*b;l.push(T,g,v)}}for(let p=0;p<t;p++)for(let M=0;M<e.length-1;M++){let S=M+p*e.length,b=S,R=S+e.length,T=S+e.length+1,g=S+1;s.push(b,R,g),s.push(T,g,R)}this.setIndex(s),this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.points,e.segments,e.phiStart,e.phiLength)}}class Lr extends Cr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lr(e.radius,e.detail)}}class Yn extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,d=t/a,u=[],f=[],x=[],_=[];for(let m=0;m<c;m++){let p=m*d-r;for(let M=0;M<l;M++){let S=M*h-s;f.push(S,-p,0),x.push(0,0,1),_.push(M/o),_.push(1-m/a)}}for(let m=0;m<a;m++)for(let p=0;p<o;p++){let M=p+l*m,S=p+l*(m+1),b=p+1+l*(m+1),R=p+1+l*m;u.push(M,S,R),u.push(S,b,R)}this.setIndex(u),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.widthSegments,e.heightSegments)}}class en extends ht{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new D,d=new D,u=[],f=[],x=[],_=[];for(let m=0;m<=n;m++){let p=[],M=m/n,S=r+M*o,b=e*Math.cos(S),R=Math.sqrt(e*e-b*b),T=0;if(m===0&&r===0)T=.5/t;else if(m===n&&a===Math.PI)T=-.5/t;for(let g=0;g<=t;g++){let v=g/t,A=i+v*s;h.x=-R*Math.cos(A),h.y=b,h.z=R*Math.sin(A),f.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),_.push(v+T,1-M),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let M=c[m][p+1],S=c[m][p],b=c[m+1][p],R=c[m+1][p+1];if(m!==0||r>0)u.push(M,S,R);if(m!==n-1||a<Math.PI)u.push(S,b,R)}this.setIndex(u),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ft extends ht{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new D,u=new D,f=new D;for(let x=0;x<=n;x++){let _=r+x/n*o;for(let m=0;m<=i;m++){let p=m/i*s;u.x=(e+t*Math.cos(_))*Math.cos(p),u.y=(e+t*Math.cos(_))*Math.sin(p),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),d.x=e*Math.cos(p),d.y=e*Math.sin(p),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let m=(i+1)*x+_-1,p=(i+1)*(x-1)+_-1,M=(i+1)*(x-1)+_,S=(i+1)*x+_;a.push(m,p,S),a.push(p,M,S)}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ai extends ht{constructor(e=new Yo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,a=new D,l=new ye,c=new D,h=[],d=[],u=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(u,2));function x(){for(let M=0;M<t;M++)_(M);_(s===!1?t:0),p(),m()}function _(M){c=e.getPointAt(M/t,c);let S=r.normals[M],b=r.binormals[M];for(let R=0;R<=i;R++){let T=R/i*Math.PI*2,g=Math.sin(T),v=-Math.cos(T);a.x=v*S.x+g*b.x,a.y=v*S.y+g*b.y,a.z=v*S.z+g*b.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let S=1;S<=i;S++){let b=(i+1)*(M-1)+(S-1),R=(i+1)*M+(S-1),T=(i+1)*M+S,g=(i+1)*(M-1)+S;f.push(b,R,g),f.push(R,T,g)}}function p(){for(let M=0;M<=t;M++)for(let S=0;S<=i;S++)l.x=M/t,l.y=S/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ai(new R0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ps(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(bu(s))if(s.isRenderTargetTexture)ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(bu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function un(e){let t={};for(let n=0;n<e.length;n++){let i=ps(e[n]);for(let s in i)t[s]=i[s]}return t}function bu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function C0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Tc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return tt.workingColorSpace}var Cd={clone:ps,merge:un},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mt extends fs{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Ac extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rc extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cc extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Bs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Eo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ms{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Pc extends ms{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),x=f*f,_=x*f,m=-d*_+2*d*x-d*f,p=(1+d)*_+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-u)*_+(1.5+u)*x+.5*f,S=u*_-u*x;for(let b=0;b!==o;++b)s[b]=m*r[c+b]+p*r[l+b]+M*r[a+b]+S*r[h+b];return s}}class Ic extends ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class Lc extends ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Nc extends ms{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),x=1-f;for(let _=0;_!==o;++_)s[_]=r[l+_]*x+r[a+_]*f;return s}let d=o*2,u=e-1;for(let f=0;f!==o;++f){let x=r[l+f],_=r[a+f],m=u*d+f*2,p=h[m],M=h[m+1],S=e*d+f*2,b=c[S],R=c[S+1],T=N0(n,t,p,b,i);s[f]=Pd(T,x,M,R,_)}return s}}function Pd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function L0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function N0(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=Pd(r,t,n,i,s)-e;if(Math.abs(a)<1e-10)break;let l=L0(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Nn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Eo(e.settings))n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Eo(this.settings))Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Eo(this.settings))wu(this.settings.inTangents,e),wu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)He("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)He("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){He("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){He("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(zp(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let x=t[h+f];if(x!==t[d+f]||x!==t[u+f]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Eo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Eu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function wu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=2301;class gs extends Nn{constructor(e,t,n){super(e,t,n)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=2300;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Dc extends Nn{constructor(e,t,n,i){super(e,t,n,i)}}Dc.prototype.ValueTypeName="color";class Uc extends Nn{constructor(e,t,n,i){super(e,t,n,i)}}Uc.prototype.ValueTypeName="number";class Fc extends ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)bi.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Zo extends Nn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}}Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Nn{constructor(e,t,n){super(e,t,n)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=2300;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Oc extends Nn{constructor(e,t,n,i){super(e,t,n,i)}}Oc.prototype.ValueTypeName="vector";class Bc{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Id=new Bc;class zc{constructor(e){if(this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=new D,To=new bi,Kn=new D;class Jo extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,To,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wo,To,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(wo,To,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(wo,To,Kn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ui=new D,Tu=new ye,Au=new ye;class mn extends Jo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Au),t.subVectors(Au,Tu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vs extends Jo{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var zs=-90,ks=1;class Nr extends Wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(zs,ks,e,t);i.layers=this.layers,this.add(i);let s=new mn(zs,ks,e,t);s.layers=this.layers,this.add(s);let r=new mn(zs,ks,e,t);r.layers=this.layers,this.add(r);let o=new mn(zs,ks,e,t);o.layers=this.layers,this.add(o);let a=new mn(zs,ks,e,t);a.layers=this.layers,this.add(a);let l=new mn(zs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class kc extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Hc="\\[\\]\\.:\\/",D0=new RegExp("["+Hc+"]","g"),Gc="[^"+Hc+"]",U0="[^"+Hc.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",Gc),O0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),k0=new RegExp("^"+F0+O0+B0+z0+"$"),H0=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"];class Ld{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new mt(e,t,n);else return new mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=k0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(H0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(t.objectIndex)||Ao.includes(i)||Ao.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Ld;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F1=new Float32Array(1);class Nd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Vc(e,t,n,i){let s=G0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function G0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ke("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function tf(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function V0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let _=u[f],m=u[x];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++f,u[f]=m}u.length=f+1;for(let x=0,_=u.length;x<_;x++){let m=u[x];e.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ANISOTROPY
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,ux=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:W0,alphahash_pars_fragment:X0,alphamap_fragment:q0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:J0,aomap_fragment:$0,aomap_pars_fragment:K0,batching_pars_vertex:j0,batching_vertex:Q0,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:dm,common:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:vm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Um,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Dm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:zm,lights_physical_fragment:km,lights_physical_pars_fragment:Hm,lights_fragment_begin:Gm,lights_fragment_maps:Vm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:Km,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:og,normal_fragment_begin:ag,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:xg,packing:vg,premultiplied_alpha_fragment:_g,project_vertex:yg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Ng,specularmap_pars_fragment:Dg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Fg,transmission_fragment:Og,transmission_pars_fragment:Bg,uv_pars_fragment:zg,uv_pars_vertex:kg,uv_vertex:Hg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:Zg,depth_vert:Jg,depth_frag:$g,distance_vert:Kg,distance_frag:jg,equirect_vert:Qg,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ox,meshmatcap_vert:ax,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:hx,meshphong_vert:ux,meshphong_frag:dx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:vx,shadow_vert:_x,shadow_frag:yx,sprite_vert:Mx,sprite_frag:Sx};class ea extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oi(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:as});s.uniforms.tEquirect.value=t;let r=new ft(i,s),o=t.minFilter;if(t.minFilter===Bi)t.minFilter=Sn;return new Nr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Yc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new ft(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===ls||e.mapping===Oi){if(this._cubemapMaterial===null)this._cubemapMaterial=Ud(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Dd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ud(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Dd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function jo(e,t,n){return new ea(e,{minFilter:Bi,generateMipmaps:t,type:hn,colorSpace:nc,depthBuffer:n})}function Ks(e,t,n){return new Mt({name:e,uniforms:t,vertexShader:$e.cube_vert,fragmentShader:n,side:Mn,blending:as,depthTest:!1,depthWrite:!1})}function Dd(e){return Ks(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ud(e){return Ks(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bx=256,Fd=256,Ex=512;class nf{constructor(e){this._cubeMapGenerator=new Yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(wr(6/s),16),bx),o=Math.min(2*r,Fd),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=jo(r,!1,!1),n.texture.minFilter=Sn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=wx();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ls||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(wr(i),Fd),Ex);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=jo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function wx(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ci={basic:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:un([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:un([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:un([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ct(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:un([ve.points,ve.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:un([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:un([ve.common,ve.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:un([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:un([ve.sprite,ve.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:un([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:un([ve.lights,ve.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ci.physical={uniforms:un([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var $o={r:0,b:0,g:0},Tx=new Ae,sf=new Xe;sf.set(-1,0,0,0,1,0,0,0,1);function Ax(e,t,n,i,s,r){let o=new ct(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function _(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let g=T.mapping;if((g===ls||g===Oi||g===Sr||g===br)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=m(R);else T=t.get(T)}return T}function m(R){let T=R.background,g=f.get(R);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g);let v=R.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==v){let A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(x===null)x=new nf(e);if(g.renderTarget=x.fromTexture(T,v,g.renderTarget),g.texture!==T){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);T.addEventListener("dispose",g.onTextureDispose),g.texture=T}g.version=T.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function p(R){let T=!1,g=_(R);if(g===null)S(o,a);else if(g&&g.isColor)S(g,1),T=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(R,T){let g=_(T);if(g&&g.isCubeTexture){if(c===void 0)c=new ft(new oi(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:ps(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(sf);if(c.material.toneMapped=tt.getTransfer(g.colorSpace)!==yt,h!==g||d!==g.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new ft(new Yn(2,2),new Mt({name:"BackgroundMaterial",uniforms:ps(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=tt.getTransfer(g.colorSpace)!==yt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||d!==g.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)}}function S(R,T){R.getRGB($o,Tc(e)),n.buffers.color.setClear($o.r,$o.g,$o.b,T,r)}function b(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return o},setClearColor:function(R,T=1){o.set(R),a=T,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,S(o,a)},render:p,addToRenderList:M,dispose:b}}function Rx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,k,B,z,K){let ie=!1,H=d(I,z,B,k);if(r!==H)r=H,c(r.object);if(ie=f(I,z,B,K),ie)x(I,z,B,K);if(K!==null)t.update(K,e.ELEMENT_ARRAY_BUFFER);if(ie||o){if(o=!1,b(I,k,B,z),K!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function d(I,k,B,z){let K=z.wireframe===!0,ie=i[k.id];if(ie===void 0)ie={},i[k.id]=ie;let H=I.isInstancedMesh===!0?I.id:0,te=ie[H];if(te===void 0)te={},ie[H]=te;let J=te[B.id];if(J===void 0)J={},te[B.id]=J;let W=J[K];if(W===void 0)W=u(l()),J[K]=W;return W}function u(I){let k=[],B=[],z=[];for(let K=0;K<n;K++)k[K]=0,B[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:z,object:I,attributes:{},index:null}}function f(I,k,B,z){let K=r.attributes,ie=k.attributes,H=0,te=B.getAttributes();for(let J in te)if(te[J].location>=0){let he=K[J],ge=ie[J];if(ge===void 0){if(J==="instanceMatrix"&&I.instanceMatrix)ge=I.instanceMatrix;if(J==="instanceColor"&&I.instanceColor)ge=I.instanceColor}if(he===void 0)return!0;if(he.attribute!==ge)return!0;if(ge&&he.data!==ge.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==z)return!0;return!1}function x(I,k,B,z){let K={},ie=k.attributes,H=0,te=B.getAttributes();for(let J in te)if(te[J].location>=0){let he=ie[J];if(he===void 0){if(J==="instanceMatrix"&&I.instanceMatrix)he=I.instanceMatrix;if(J==="instanceColor"&&I.instanceColor)he=I.instanceColor}let ge={};if(ge.attribute=he,he&&he.data)ge.data=he.data;K[J]=ge,H++}r.attributes=K,r.attributesNum=H,r.index=z}function _(){let I=r.newAttributes;for(let k=0,B=I.length;k<B;k++)I[k]=0}function m(I){p(I,0)}function p(I,k){let B=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;if(B[I]=1,z[I]===0)e.enableVertexAttribArray(I),z[I]=1;if(K[I]!==k)e.vertexAttribDivisor(I,k),K[I]=k}function M(){let I=r.newAttributes,k=r.enabledAttributes;for(let B=0,z=k.length;B<z;B++)if(k[B]!==I[B])e.disableVertexAttribArray(B),k[B]=0}function S(I,k,B,z,K,ie,H){if(H===!0)e.vertexAttribIPointer(I,k,B,K,ie);else e.vertexAttribPointer(I,k,B,z,K,ie)}function b(I,k,B,z){_();let K=z.attributes,ie=B.getAttributes(),H=k.defaultAttributeValues;for(let te in ie){let J=ie[te];if(J.location>=0){let W=K[te];if(W===void 0){if(te==="instanceMatrix"&&I.instanceMatrix)W=I.instanceMatrix;if(te==="instanceColor"&&I.instanceColor)W=I.instanceColor}if(W!==void 0){let he=W.normalized,ge=W.itemSize,Q=t.get(W);if(Q===void 0)continue;let{buffer:se,type:me,bytesPerElement:Ie}=Q,Se=me===e.INT||me===e.UNSIGNED_INT||W.gpuType===_l;if(W.isInterleavedBufferAttribute){let Ee=W.data,rt=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,We=W.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let qe=0;qe<J.locationSize;qe++)p(J.location+qe,Ee.meshPerAttribute);if(I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=Ee.meshPerAttribute*Ee.count}else for(let qe=0;qe<J.locationSize;qe++)m(J.location+qe);e.bindBuffer(e.ARRAY_BUFFER,se);for(let qe=0;qe<J.locationSize;qe++)S(J.location+qe,ge/J.locationSize,me,he,rt*Ie,(We+ge/J.locationSize*qe)*Ie,Se)}else{if(W.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)p(J.location+Ee,W.meshPerAttribute);if(I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=W.meshPerAttribute*W.count}else for(let Ee=0;Ee<J.locationSize;Ee++)m(J.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,se);for(let Ee=0;Ee<J.locationSize;Ee++)S(J.location+Ee,ge/J.locationSize,me,he,ge*Ie,ge/J.locationSize*Ee*Ie,Se)}}else if(H!==void 0){let he=H[te];if(he!==void 0)switch(he.length){case 2:e.vertexAttrib2fv(J.location,he);break;case 3:e.vertexAttrib3fv(J.location,he);break;case 4:e.vertexAttrib4fv(J.location,he);break;default:e.vertexAttrib1fv(J.location,he)}}}}M()}function R(){A();for(let I in i){let k=i[I];for(let B in k){let z=k[B];for(let K in z){let ie=z[K];for(let H in ie)h(ie[H].object),delete ie[H];delete z[K]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let k=i[I.id];for(let B in k){let z=k[B];for(let K in z){let ie=z[K];for(let H in ie)h(ie[H].object),delete ie[H];delete z[K]}}delete i[I.id]}function g(I){for(let k in i){let B=i[k];for(let z in B){let K=B[z];if(K[I.id]===void 0)continue;let ie=K[I.id];for(let H in ie)h(ie[H].object),delete ie[H];delete K[I.id]}}}function v(I){for(let k in i){let B=i[k],z=I.isInstancedMesh===!0?I.id:0,K=B[z];if(K===void 0)continue;for(let ie in K){let H=K[ie];for(let te in H)h(H[te].object),delete H[te];delete K[ie]}if(delete B[z],Object.keys(B).length===0)delete i[k]}}function A(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Cx(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Px(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){if(g!==yi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(g){let v=g===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Vn&&g!==ii&&!v&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,maxSamples:R,samples:T}}function Ix(e){let t=this,n=null,i=0,s=!1,r=!1,o=new jn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let{clippingPlanes:x,clipIntersection:_,clipShadows:m}=d,p=e.get(d);if(!s||x===null||x.length===0||r&&!m)if(r)h(null);else c();else{let M=r?0:i,S=M*4,b=p.clippingState||null;l.value=b,b=h(x,u,S,f);for(let R=0;R!==S;++R)b[R]=n[R];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,M=u.matrixWorldInverse;if(a.getNormalMatrix(M),m===null||m.length<p)m=new Float32Array(p);for(let S=0,b=f;S!==_;++S,b+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Od=256,Lx=3,Nx=20,rf=256,of=16,Dx=3,Ux=new D,Fx=new ct;class Qo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:o=Ux}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:f}=a,x=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null)e.background=a.getClearColor(Fx);let _=new Nr(n,i,c);if(_.position.copy(o),_.update(a,e),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=f,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Od,wr(e))}_fromTexture(e,t){if(e.mapping===ls||e.mapping===Oi)this._setSize(e.image.length===0?Od:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jo(e,!1,!1),n=Math.log2(e)-Lx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=jo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Ox(),this._integrationMaterial=Bx();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/of);for(let r=0;r<=n;r++){let o=Qo.lodToRoughness(r,n);if(r>n-Dx)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+.5*Math.log2(6/(rf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=zx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Ox(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function Bx(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function zx(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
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
	`)}function kx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){if(u===null||u===void 0)return null;if(f)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sr||f===br)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new ea(x.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Sr||f===br,_=f===ls||f===Oi;if(x||_){let m=n.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p){if(i===null)i=new Qo(e);return m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture}else if(m!==void 0)return m.texture;else{let M=u.image;if(x&&M&&M.height>0||_&&M&&l(M)){if(i===null)i=new Qo(e);return m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture}else return null}}}return u}function a(u,f){if(f===Sr)u.mapping=ls;else if(f===br)u.mapping=Oi;return u}function l(u){let f=0,x=6;for(let _=0;_<x;_++)if(u[_]!==void 0)f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);if(x!==void 0)t.delete(f),x.dispose()}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=n.get(f);if(x!==void 0)n.delete(f),x.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Hx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Qn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Gx(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((x)=>delete s[x]);function a(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);if(_)t.remove(_),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++,_}function h(x){let _=x.attributes;for(let m in _)t.update(_[m],e.ARRAY_BUFFER)}function d(x){let _=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,b=new(m.count>=65535?ko:zo)(Math.ceil(M/3)*6,1),R=b.array;if(_!==null){let g=_.array;p=_.version;for(let v=0,A=0;v<M;v+=3){let N=g[v+0],I=g[v+1],k=g[v+2];R[A++]=N,R[A++]=I,R[A++]=I,R[A++]=k,R[A++]=k,R[A++]=N}}else{p=m.version;for(let g=0,v=0;g<M;g+=3){let A=g+0,N=g+1,I=g+2;R[v++]=A,R[v++]=N,R[v++]=N,R[v++]=I,R[v++]=I,R[v++]=A}}b.version=p;let T=r.get(x);if(T)t.remove(T);r.set(x,b)}function u(x){let _=r.get(x);if(_){let m=x.index;if(m!==null){if(_.version<m.version)d(x)}}else d(x);return r.get(x)}function f(){for(let x in s){let _=s[x].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Vx(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,f){if(f===0)return;e.drawElementsInstanced(i,u,r,d*o,f),n.update(u,i,f)}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];n.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Xx(e,t,n){let i=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let A=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",A)};if(u!==void 0)u.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;if(f===!0)S=1;if(x===!0)S=2;if(_===!0)S=3;let b=a.attributes.position.count*S,R=1;if(b>t.maxTextureSize)R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize;let T=new Float32Array(b*R*4*d),g=new Oo(T,b,R,d);g.type=ii,g.needsUpdate=!0;let v=S*4;for(let N=0;N<d;N++){let I=m[N],k=p[N],B=M[N],z=b*R*4*N;for(let K=0;K<I.count;K++){let ie=K*v;if(f===!0)s.fromBufferAttribute(I,K),T[z+ie+0]=s.x,T[z+ie+1]=s.y,T[z+ie+2]=s.z,T[z+ie+3]=0;if(x===!0)s.fromBufferAttribute(k,K),T[z+ie+4]=s.x,T[z+ie+5]=s.y,T[z+ie+6]=s.z,T[z+ie+7]=0;if(_===!0)s.fromBufferAttribute(B,K),T[z+ie+8]=s.x,T[z+ie+9]=s.y,T[z+ie+10]=s.z,T[z+ie+11]=B.itemSize===4?s.w:1}}u={count:d,texture:g,size:new ye(b,R)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function qx(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var Yx={[ul]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function Zx(e,t,n,i,s,r){let o=new Jt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ht;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,d),f=new vs(-1,1,1,-1,0,1),x=null,_=null,m=!1,p,M=null,S=[],b=!1,R=performance.now();this.setSize=function(T,g){if(o.setSize(T,g),a!==null)a.setSize(T,g);if(l!==null)l.setSize(T,g);for(let v=0;v<S.length;v++){let A=S[v];if(A.setSize)A.setSize(T,g)}},this.setEffects=function(T){S=T,b=S.length>0&&S[0].isRenderPass===!0;let{width:g,height:v}=o;if(S.length>0&&a===null)a=new Jt(g,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(g,v,{type:hn,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&S.some((N)=>N.needsDepthTexture===!0);if(A!==(o.depthTexture!==null)){if(A===!0&&c===null){if(c=new ri(g,v),r===!0)c.format=Mi,c.type=cs}o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A}for(let N=0;N<S.length;N++){let I=S[N];if(I.setSize)I.setSize(g,v);if(A&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(T,g){if(m)return!1;if(T.toneMapping===ti&&S.length===0)return!1;if(M=g,g!==null){let{width:v,height:A}=g;if(o.width!==v||o.height!==A)this.setSize(v,A)}if(b===!1)T.setRenderTarget(o);return p=T.toneMapping,T.toneMapping=ti,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=p,m=!0;let g=performance.now(),v=(g-R)/1e3;R=g;let A=o,N=a;for(let I=0;I<S.length;I++){let k=S[I];if(k.enabled===!1)continue;if(k.render(T,N,A,v),k.needsSwap!==!1)A=N,N=N===a?l:a}if(x!==T.outputColorSpace||_!==T.toneMapping){if(x=T.outputColorSpace,_=T.toneMapping,d.defines={},tt.getTransfer(x)===yt)d.defines.SRGB_TRANSFER="";let I=Yx[_];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(M),T.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var af=new cn,lf=new ri(1,1),cf=new Wo(1),hf=new Oo,uf=new gc,df=new Vo,Bd=[],zd=[],kd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function js(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Bd[s];if(r===void 0)r=new Float32Array(s),Bd[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function $t(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Kt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ta(e,t){let n=zd[t];if(n===void 0)n=new Int32Array(t),zd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Jx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function $x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2fv(this.addr,t),Kt(n,t)}}function Kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if($t(n,t))return;e.uniform3fv(this.addr,t),Kt(n,t)}}function jx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4fv(this.addr,t),Kt(n,t)}}function Qx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Kt(n,t)}else{if($t(n,i))return;Gd.set(i),e.uniformMatrix2fv(this.addr,!1,Gd),Kt(n,i)}}function ev(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Kt(n,t)}else{if($t(n,i))return;Hd.set(i),e.uniformMatrix3fv(this.addr,!1,Hd),Kt(n,i)}}function tv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Kt(n,t)}else{if($t(n,i))return;kd.set(i),e.uniformMatrix4fv(this.addr,!1,kd),Kt(n,i)}}function nv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function iv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2iv(this.addr,t),Kt(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if($t(n,t))return;e.uniform3iv(this.addr,t),Kt(n,t)}}function rv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4iv(this.addr,t),Kt(n,t)}}function ov(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function av(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2uiv(this.addr,t),Kt(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if($t(n,t))return;e.uniform3uiv(this.addr,t),Kt(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4uiv(this.addr,t),Kt(n,t)}}function na(e){if(e.version===0)e.compareFunction=oc,e.needsUpdate=!0;return e}function hv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=na(lf);else r=af;n.setTexture2D(t||r,s)}function uv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||uf,s)}function dv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=na(cf);else r=df;n.setTextureCube(t||r,s)}function fv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||hf,s)}function pv(e){switch(e){case 5126:return Jx;case 35664:return $x;case 35665:return Kx;case 35666:return jx;case 35674:return Qx;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(e,t){e.uniform1fv(this.addr,t)}function gv(e,t){let n=js(t,this.size,2);e.uniform2fv(this.addr,n)}function xv(e,t){let n=js(t,this.size,3);e.uniform3fv(this.addr,n)}function vv(e,t){let n=js(t,this.size,4);e.uniform4fv(this.addr,n)}function _v(e,t){let n=js(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yv(e,t){let n=js(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Mv(e,t){let n=js(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sv(e,t){e.uniform1iv(this.addr,t)}function bv(e,t){e.uniform2iv(this.addr,t)}function Ev(e,t){e.uniform3iv(this.addr,t)}function wv(e,t){e.uniform4iv(this.addr,t)}function Tv(e,t){e.uniform1uiv(this.addr,t)}function Av(e,t){e.uniform2uiv(this.addr,t)}function Rv(e,t){e.uniform3uiv(this.addr,t)}function Cv(e,t){e.uniform4uiv(this.addr,t)}function Pv(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=na(lf);else o=af;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Iv(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||uf,r[o])}function Lv(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=na(cf);else o=df;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Nv(e,t,n){let i=this.cache,s=t.length,r=ta(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),Kt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||hf,r[o])}function Dv(e){switch(e){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return vv;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return Ev;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Nv}}class ff{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}}class pf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dv(t.type)}}class mf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Wc=/(\w+)(\])?(\[|\.)?/g;function Vd(e,t){e.seq.push(t),e.map[t.id]=t}function Uv(e,t,n){let i=e.name,s=i.length;Wc.lastIndex=0;while(!0){let r=Wc.exec(i),o=Wc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Vd(n,c===void 0?new ff(a,e,t):new pf(a,e,t));break}else{let d=n.map[a];if(d===void 0)d=new mf(a),Vd(n,d);n=d}}}class Fr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);Uv(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Wd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Fv=37297,Ov=0;function Bv(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Xd=new Xe;function zv(e){tt._getMatrix(Xd,tt.workingColorSpace,e);let t=`mat3( ${Xd.elements.map((n)=>n.toFixed(4))} )`;switch(tt.getTransfer(e)){case ic:return[t,"LinearTransferOETF"];case yt:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Bv(e.getShaderSource(t),a)}else return r}function kv(e,t){let n=zv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hv={[ul]:"Linear",[dl]:"Reinhard",[fl]:"Cineon",[pl]:"ACESFilmic",[gl]:"AgX",[xl]:"Neutral",[ml]:"Custom"};function Gv(e,t){let n=Hv[t];if(n===void 0)return ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ko=new D;function Vv(){tt.getLuminanceCoefficients(Ko);let e=Ko.x.toFixed(4),t=Ko.y.toFixed(4),n=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Wv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function Xv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function qv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Ur(e){return e!==""}function Yd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(e){return e.replace(Yv,Zv)}function Zv(e,t){let n=$e[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qc(n)}var Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(e){return e.replace(Jv,$v)}function $v(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Kv={[yr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function jv(e){return Kv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qv={[Oi]:"ENVMAP_MODE_REFRACTION"};function e_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Qv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[id]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function n_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return t_[e.combine]||"ENVMAP_BLENDING_NONE"}function i_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=jv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e_(n),d=n_(n),u=Wv(n),f=Xv(r),x=s.createProgram(),_,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ur).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ur).join(`
`),m.length>0)m+=`
`}else _=[$d(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[$d(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ti?"#define TONE_MAPPING":"",n.toneMapping!==ti?$e.tonemapping_pars_fragment:"",n.toneMapping!==ti?Gv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,kv("linearToOutputTexel",n.outputColorSpace),Vv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ur).join(`
`);if(o=qc(o),o=Yd(o,n),o=Zd(o,n),a=qc(a),a=Yd(a,n),a=Zd(a,n),o=Jd(o),a=Jd(a),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let M=p+_+o,S=p+m+a,b=Wd(s,s.VERTEX_SHADER,M),R=Wd(s,s.FRAGMENT_SHADER,S);if(s.attachShader(x,b),s.attachShader(x,R),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function T(N){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(R)||"",z=I.trim(),K=k.trim(),ie=B.trim(),H=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,b,R);else{let J=qd(s,b,"vertex"),W=qd(s,R,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+J+`
`+W)}else if(z!=="")ke("WebGLProgram: Program Info Log:",z);else if(K===""||ie==="")te=!1;if(te)N.diagnostics={runnable:H,programLog:z,vertexShader:{log:K,prefix:_},fragmentShader:{log:ie,prefix:m}}}s.deleteShader(b),s.deleteShader(R),g=new Fr(s,x),v=qv(s,x)}let g;this.getUniforms=function(){if(g===void 0)T(this);return g};let v;this.getAttributes=function(){if(v===void 0)T(this);return v};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(x,Fv);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ov++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=R,this}var s_=0;class gf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new xf(e),t.set(e,n);return n}}class xf{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}}function r_(e){return e===us||e===Do||e===Uo}function o_(e,t,n,i,s,r){let o=new Bo,a=new gf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,v,A,N,I,k){let B=N.fog,z=I.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,ie=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||K,ie),te=u[g.type],J=i.precision;if(g.precision!==null){if(J=i.getMaxPrecision(g.precision),J!==g.precision)ke("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead.")}let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,he=W!==void 0?W.length:0,ge=0;if(z.morphAttributes.position!==void 0)ge=1;if(z.morphAttributes.normal!==void 0)ge=2;if(z.morphAttributes.color!==void 0)ge=3;let Q,se,me,Ie;if(te){let xe=ci[te];Q=xe.vertexShader,se=xe.fragmentShader}else{Q=g.vertexShader,se=g.fragmentShader;let xe=a.getVertexShaderStage(g),Ke=a.getFragmentShaderStage(g);a.update(g,xe,Ke),me=xe.id,Ie=Ke.id}let Se=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),rt=I.isInstancedMesh===!0,We=I.isBatchedMesh===!0,qe=!!g.map,gt=!!g.matcap,at=!!H,bt=at&&H.isPMREMTexture===!0,Lt=!!g.aoMap,Nt=!!g.lightMap,vn=!!g.bumpMap&&g.wireframe===!1,Et=!!g.normalMap,Ot=!!g.displacementMap,fn=!!g.emissiveMap,Ht=!!g.metalnessMap,En=!!g.roughnessMap,O=g.anisotropy>0,_n=g.clearcoat>0,je=g.diffuseRoughness>0,Ct=g.dispersion>0,fe=g.retroreflectivity>0,xt=g.iridescence>0,ze=g.sheen>0,Ge=g.transmission>0,Yt=O&&!!g.anisotropyMap,w=_n&&!!g.clearcoatMap,y=_n&&!!g.clearcoatNormalMap,U=_n&&!!g.clearcoatRoughnessMap,Z=je&&!!g.diffuseRoughnessMap,ee=xt&&!!g.iridescenceMap,re=xt&&!!g.iridescenceThicknessMap,ae=ze&&!!g.sheenColorMap,X=ze&&!!g.sheenRoughnessMap,j=!!g.specularMap,le=!!g.specularColorMap,Ue=!!g.specularIntensityMap,P=Ge&&!!g.transmissionMap,Y=Ge&&!!g.thicknessMap,ne=!!g.gradientMap,oe=!!g.alphaMap,pe=g.alphaTest>0,_e=!!g.alphaHash,we=!!g.extensions,ce=ti;if(g.toneMapped){if(Se===null||Se.isXRRenderTarget===!0)ce=e.toneMapping}let Ye=bt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,De={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:Q,fragmentShader:se,defines:g.defines,customVertexShaderID:me,customFragmentShaderID:Ie,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:We,batchingColor:We&&I._colorsTexture!==null,instancing:rt,instancingColor:rt&&I.instanceColor!==null,instancingMorph:rt&&I.morphTexture!==null,outputColorSpace:Se===null?e.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:qe,matcap:gt,envMap:at,envMapMode:at&&H.mapping,envMapPMREM:bt,envMapMaxLod:bt?Ye.length-1:null,envMapSize:bt?Ye[0].width:null,aoMap:Lt,lightMap:Nt,bumpMap:vn,normalMap:Et,displacementMap:Ot,emissiveMap:fn,normalMapObjectSpace:Et&&g.normalMapType===md,normalMapTangentSpace:Et&&g.normalMapType===tc,packedNormalMap:Et&&g.normalMapType===tc&&r_(g.normalMap.format),metalnessMap:Ht,roughnessMap:En,anisotropy:O,anisotropyMap:Yt,clearcoat:_n,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:je,diffuseRoughnessMap:Z,dispersion:Ct,retroreflection:fe,iridescence:xt,iridescenceMap:ee,iridescenceThicknessMap:re,sheen:ze,sheenColorMap:ae,sheenRoughnessMap:X,specularMap:j,specularColorMap:le,specularIntensityMap:Ue,transmission:Ge,transmissionMap:P,thicknessMap:Y,gradientMap:ne,opaque:g.transparent===!1&&g.blending===Mr&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:pe,alphaHash:_e,combine:g.combine,mapUv:qe&&f(g.map.channel),aoMapUv:Lt&&f(g.aoMap.channel),lightMapUv:Nt&&f(g.lightMap.channel),bumpMapUv:vn&&f(g.bumpMap.channel),normalMapUv:Et&&f(g.normalMap.channel),displacementMapUv:Ot&&f(g.displacementMap.channel),emissiveMapUv:fn&&f(g.emissiveMap.channel),metalnessMapUv:Ht&&f(g.metalnessMap.channel),roughnessMapUv:En&&f(g.roughnessMap.channel),anisotropyMapUv:Yt&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:le&&f(g.specularColorMap.channel),specularIntensityMapUv:Ue&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:Y&&f(g.thicknessMap.channel),alphaMapUv:oe&&f(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||O),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(qe||oe),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&Et===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ge,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((xe)=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ce,decodeVideoTexture:qe&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===yt,decodeVideoTextureEmissive:fn&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===yt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===At,flipSided:g.side===Mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:we&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&g.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){let v=[];if(g.shaderID)v.push(g.shaderID);else v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let A in g.defines)v.push(A),v.push(g.defines[A]);if(g.isRawShaderMaterial===!1)m(v,g),p(v,g);return v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function p(g,v){if(o.disableAll(),v.instancing)o.enable(0);if(v.instancingColor)o.enable(1);if(v.instancingMorph)o.enable(2);if(v.matcap)o.enable(3);if(v.envMap)o.enable(4);if(v.normalMapObjectSpace)o.enable(5);if(v.normalMapTangentSpace)o.enable(6);if(v.clearcoat)o.enable(7);if(v.iridescence)o.enable(8);if(v.alphaTest)o.enable(9);if(v.vertexColors)o.enable(10);if(v.vertexAlphas)o.enable(11);if(v.vertexUv1s)o.enable(12);if(v.vertexUv2s)o.enable(13);if(v.vertexUv3s)o.enable(14);if(v.vertexTangents)o.enable(15);if(v.anisotropy)o.enable(16);if(v.alphaHash)o.enable(17);if(v.batching)o.enable(18);if(v.dispersion)o.enable(19);if(v.retroreflection)o.enable(24);if(v.diffuseRoughness)o.enable(25);if(v.batchingColor)o.enable(20);if(v.gradientMap)o.enable(21);if(v.packedNormalMap)o.enable(22);if(v.vertexNormals)o.enable(23);if(g.push(o.mask),o.disableAll(),v.fog)o.enable(0);if(v.useFog)o.enable(1);if(v.flatShading)o.enable(2);if(v.logarithmicDepthBuffer)o.enable(3);if(v.reversedDepthBuffer)o.enable(4);if(v.skinning)o.enable(5);if(v.morphTargets)o.enable(6);if(v.morphNormals)o.enable(7);if(v.morphColors)o.enable(8);if(v.premultipliedAlpha)o.enable(9);if(v.shadowMapEnabled)o.enable(10);if(v.doubleSided)o.enable(11);if(v.flipSided)o.enable(12);if(v.useDepthPacking)o.enable(13);if(v.dithering)o.enable(14);if(v.transmission)o.enable(15);if(v.sheen)o.enable(16);if(v.opaque)o.enable(17);if(v.pointsUvs)o.enable(18);if(v.decodeVideoTexture)o.enable(19);if(v.decodeVideoTextureEmissive)o.enable(20);if(v.alphaToCoverage)o.enable(21);if(v.numLightProbeGrids>0)o.enable(22);if(v.hasPositionAttribute)o.enable(23);g.push(o.mask)}function M(g){let v=u[g.type],A;if(v){let N=ci[v];A=Cd.clone(N.uniforms)}else A=g.uniforms;return A}function S(g,v){let A=h.get(v);if(A!==void 0)++A.usedTimes;else A=new i_(e,v,g,s),c.push(A),h.set(v,A);return A}function b(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:T}}function a_(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function l_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Kd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function jd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let f=0;if(u.isInstancedMesh)f+=2;if(u.isSkinnedMesh)f+=1;return f}function a(u,f,x,_,m,p){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:f,material:x,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},e[t]=M;else M.id=u.id,M.object=u,M.geometry=f,M.material=x,M.materialVariant=o(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=p;return t++,M}function l(u,f,x,_,m,p,M){if(M.reversedDepth===!0)m=-m;let S=a(u,f,x,_,m,p);if(x.transmission>0)i.push(S);else if(x.transparent===!0)s.push(S);else n.push(S)}function c(u,f,x,_,m,p){let M=a(u,f,x,_,m,p);if(x.transmission>0)i.unshift(M);else if(x.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,f){if(n.length>1)n.sort(u||l_);if(i.length>1)i.sort(f||Kd);if(s.length>1)s.sort(f||Kd)}function d(){for(let u=t,f=e.length;u<f;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function c_(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new jd,e.set(i,[o]);else if(s>=r.length)o=new jd,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function h_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new ct};break;case"SpotLight":n={position:new D,direction:new D,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function u_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var d_=0;function f_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function p_(e){let t=new h_,n=u_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ae,o=new Ae;function a(c){let h=0,d=0,u=0,f=0,x=0,_=0,m=0,p=0,M=0,S=0,b=0,R=0,T=0,g=0,v=0,A=0;c.sort(f_);for(let I=0,k=c.length;I<k;I++){let B=c[I],{color:z,intensity:K,distance:ie}=B,H=null;if(B.shadow&&B.shadow.map)if(B.shadow.map.texture.format===us)H=B.shadow.map.texture;else H=B.shadow.map.depthTexture||B.shadow.map.texture;if(B.isAmbientLight)h+=z.r*K,d+=z.g*K,u+=z.b*K;else if(B.isSunLight){let te=t.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[x]=W,i.sunShadowMap[x]=H;let he=J.getViewportCount();for(let ge=0;ge<he;ge++)i.sunShadowMatrix[_+ge]=J.getMatrix(ge),i.sunShadowCascade[_+ge]=J._cascadeData[ge];_+=he,x++}i.sun[f]=te,f++}else if(B.isDirectionalLight){let te=t.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=B.shadow.matrix,R++}i.directional[m]=te,m++}else if(B.isSpotLight){let te=t.get(B);te.position.setFromMatrixPosition(B.matrixWorld),te.color.copy(z).multiplyScalar(K),te.distance=ie,te.coneCos=Math.cos(B.angle),te.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),te.decay=B.decay,i.spot[M]=te;let J=B.shadow;if(B.map){if(i.spotLightMap[v]=B.map,v++,J.updateMatrices(B),B.castShadow)A++}if(i.spotLightMatrix[M]=J.matrix,B.castShadow){let W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[M]=W,i.spotShadowMap[M]=H,g++}M++}else if(B.isRectAreaLight){let te=t.get(B);te.color.copy(z).multiplyScalar(K),te.halfWidth.set(B.width*.5,0,0),te.halfHeight.set(0,B.height*.5,0),i.rectArea[S]=te,S++}else if(B.isPointLight){let te=t.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),te.distance=B.distance,te.decay=B.decay,B.castShadow){let J=B.shadow,W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=B.shadow.matrix,T++}i.point[p]=te,p++}else if(B.isHemisphereLight){let te=t.get(B);te.skyColor.copy(B.color).multiplyScalar(K),te.groundColor.copy(B.groundColor).multiplyScalar(K),i.hemi[b]=te,b++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2;else i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==M||N.rectAreaLength!==S||N.hemiLength!==b||N.numSunShadows!==x||N.numDirectionalShadows!==R||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==v)i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=S,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=M,N.rectAreaLength=S,N.hemiLength=b,N.numSunShadows=x,N.numDirectionalShadows=R,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=v,i.version=d_++}function l(c,h){let d=0,u=0,f=0,x=0,_=0,m=0,p=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let b=c[M];if(b.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(b.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Qd(e){let t=new p_(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function m_(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new Qd(e),t.set(s,[a]);else if(r>=o.length)a=new Qd(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`,v_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],__=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ef=new Ae,Dr=new D,Xc=new D;function y_(e,t,n){let i=new Ws,s=new ye,r=new ye,o=new dt,a=new Rc,l=new Cc,c={},h=n.maxTextureSize,d={[qs]:Mn,[Mn]:qs,[At]:At},u=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:g_,fragmentShader:x_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let p=this.type;this.render=function(T,g,v){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Iu)ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr;let A=e.getRenderTarget(),N=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),k=e.state;if(k.setBlending(as),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=p!==this.type;if(B)g.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((K)=>K.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,K=T.length;z<K;z++){let ie=T[z],H=ie.shadow;if(H===void 0){ke("WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();if(s.multiply(te),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y}let J=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||B===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===Xs){if(ie.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Jt(s.x,s.y,{format:us,type:hn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),H.map.texture.name=ie.name+".shadowMap",H.map.depthTexture=new ri(s.x,s.y,ii),H.map.depthTexture.name=ie.name+".shadowMapDepth",H.map.depthTexture.format=hs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=An,H.map.depthTexture.magFilter=An}else{if(ie.isPointLight)H.map=new ea(s.x),H.map.depthTexture=new Wo(s.x,ni);else H.map=new Jt(s.x,s.y),H.map.depthTexture=new ri(s.x,s.y,ni);if(H.map.depthTexture.name=ie.name+".shadowMap",H.map.depthTexture.format=hs,this.type===yr)H.map.depthTexture.compareFunction=J?rc:sc,H.map.depthTexture.minFilter=Sn,H.map.depthTexture.magFilter=Sn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=An,H.map.depthTexture.magFilter=An}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(ie.isPointLight!==!0)H.updateMatrices(ie,v);let he=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let ge=0;ge<W;ge++){let Q=H.getCamera(ge);if(ie.isPointLight){let{camera:se,matrix:me}=H,Ie=ie.distance||se.far;if(Ie!==se.far)se.far=Ie,se.updateProjectionMatrix();Dr.setFromMatrixPosition(ie.matrixWorld),se.position.copy(Dr),Xc.copy(se.position),Xc.add(v_[ge]),se.up.copy(__[ge]),se.lookAt(Xc),se.updateMatrixWorld(),me.makeTranslation(-Dr.x,-Dr.y,-Dr.z),ef.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ef,se.coordinateSystem,se.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,ge),e.clear();else{if(ge===0)e.setRenderTarget(H.map),e.clear();let se=H.getViewport(ge);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),k.viewport(o)}i=H.getFrustum(ge),b(g,v,Q,ie,he,this.type)}if(H.isPointLightShadow!==!0&&this.type===Xs)M(H,v);H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(A,N,I)};function M(T,g){let v=t.update(_);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new Jt(s.x,s.y,{format:us,type:hn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,v,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,v,f,_,null)}function S(T,g,v,A){let N=null,I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)N=I;else if(N=v.isPointLight===!0?l:a,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=N.uuid,B=g.uuid,z=c[k];if(z===void 0)z={},c[k]=z;let K=z[B];if(K===void 0)K=N.clone(),z[B]=K,g.addEventListener("dispose",R);N=K}if(N.visible=g.visible,N.wireframe=g.wireframe,A===Xs)N.side=g.shadowSide!==null?g.shadowSide:g.side;else N.side=g.shadowSide!==null?g.shadowSide:d[g.side];if(N.alphaMap=g.alphaMap,N.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,N.map=g.map,N.clipShadows=g.clipShadows,N.clippingPlanes=g.clippingPlanes,N.clipIntersection=g.clipIntersection,N.displacementMap=g.displacementMap,N.displacementScale=g.displacementScale,N.displacementBias=g.displacementBias,N.wireframeLinewidth=g.wireframeLinewidth,N.linewidth=g.linewidth,v.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let k=e.properties.get(N);k.light=v}return N}function b(T,g,v,A,N,I){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&I===Xs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let z=t.update(T),K=T.material;if(Array.isArray(K)){let ie=z.groups;for(let H=0,te=ie.length;H<te;H++){let J=ie[H],W=K[J.materialIndex];if(W&&W.visible){let he=S(T,W,A,I);T.onBeforeShadow(e,T,g,v,z,he,J),e.renderBufferDirect(v,null,z,he,T,J),T.onAfterShadow(e,T,g,v,z,he,J)}}}else if(K.visible){let ie=S(T,K,A,I);T.onBeforeShadow(e,T,g,v,z,ie,null),e.renderBufferDirect(v,null,z,ie,T,null),T.onAfterShadow(e,T,g,v,z,ie,null)}}}let B=T.children;for(let z=0,K=B.length;z<K;z++)b(B[z],g,v,A,N,I)}function R(T){T.target.removeEventListener("dispose",R);for(let v in c){let A=c[v],N=T.target.uuid;if(N in A)A[N].dispose(),delete A[N]}}}function M_(e,t){function n(){let P=!1,Y=new dt,ne=null,oe=new dt(0,0,0,0);return{setMask:function(pe){if(ne!==pe&&!P)e.colorMask(pe,pe,pe,pe),ne=pe},setLocked:function(pe){P=pe},setClear:function(pe,_e,we,ce,Ye){if(Ye===!0)pe*=ce,_e*=ce,we*=ce;if(Y.set(pe,_e,we,ce),oe.equals(Y)===!1)e.clearColor(pe,_e,we,ce),oe.copy(Y)},reset:function(){P=!1,ne=null,oe.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,ne=null,oe=null,pe=null;return{setReversed:function(_e){if(Y!==_e){let we=t.get("EXT_clip_control");if(_e)we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT);else we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);Y=_e;let ce=pe;pe=null,this.setClear(ce)}},getReversed:function(){return Y},setTest:function(_e){if(_e)Ee(e.DEPTH_TEST);else rt(e.DEPTH_TEST)},setMask:function(_e){if(ne!==_e&&!P)e.depthMask(_e),ne=_e},setFunc:function(_e){if(Y)_e=wd[_e];if(oe!==_e){switch(_e){case $u:e.depthFunc(e.NEVER);break;case Ku:e.depthFunc(e.ALWAYS);break;case ju:e.depthFunc(e.LESS);break;case hl:e.depthFunc(e.LEQUAL);break;case Qu:e.depthFunc(e.EQUAL);break;case ed:e.depthFunc(e.GEQUAL);break;case td:e.depthFunc(e.GREATER);break;case nd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=_e}},setLocked:function(_e){P=_e},setClear:function(_e){if(pe!==_e){if(pe=_e,Y)_e=1-_e;e.clearDepth(_e)}},reset:function(){P=!1,ne=null,oe=null,pe=null,Y=!1}}}function s(){let P=!1,Y=null,ne=null,oe=null,pe=null,_e=null,we=null,ce=null,Ye=null;return{setTest:function(De){if(!P)if(De)Ee(e.STENCIL_TEST);else rt(e.STENCIL_TEST)},setMask:function(De){if(Y!==De&&!P)e.stencilMask(De),Y=De},setFunc:function(De,xe,Ke){if(ne!==De||oe!==xe||pe!==Ke)e.stencilFunc(De,xe,Ke),ne=De,oe=xe,pe=Ke},setOp:function(De,xe,Ke){if(_e!==De||we!==xe||ce!==Ke)e.stencilOp(De,xe,Ke),_e=De,we=xe,ce=Ke},setLocked:function(De){P=De},setClear:function(De){if(Ye!==De)e.clearStencil(De),Ye=De},reset:function(){P=!1,Y=null,ne=null,oe=null,pe=null,_e=null,we=null,ce=null,Ye=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],_=null,m=!1,p=null,M=null,S=null,b=null,R=null,T=null,g=null,v=new ct(0,0,0),A=0,N=!1,I=null,k=null,B=null,z=null,K=null,ie=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,J=e.getParameter(e.VERSION);if(J.indexOf("WebGL")!==-1)te=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=te>=1;else if(J.indexOf("OpenGL ES")!==-1)te=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=te>=2;let W=null,he={},ge=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),se=new dt().fromArray(ge),me=new dt().fromArray(Q);function Ie(P,Y,ne,oe){let pe=new Uint8Array(4),_e=e.createTexture();e.bindTexture(P,_e),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<ne;we++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,pe);else e.texImage2D(Y+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return _e}let Se={};Se[e.TEXTURE_2D]=Ie(e.TEXTURE_2D,e.TEXTURE_2D,1),Se[e.TEXTURE_CUBE_MAP]=Ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[e.TEXTURE_2D_ARRAY]=Ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Se[e.TEXTURE_3D]=Ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(e.DEPTH_TEST),o.setFunc(hl),Et(!1),Ot(ol),Ee(e.CULL_FACE),Nt(as);function Ee(P){if(h[P]!==!0)e.enable(P),h[P]=!0}function rt(P){if(h[P]!==!1)e.disable(P),h[P]=!1}function We(P,Y){if(P===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===Y&&u[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),u[e.DRAW_FRAMEBUFFER]=Y,u[e.READ_FRAMEBUFFER]=Y,!0}if(u[P]===Y)return!1;return e.bindFramebuffer(P,Y),u[P]=Y,!0}function qe(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return u[P]||null}function gt(P,Y){let ne=x,oe=!1;if(P){if(ne=f.get(Y),ne===void 0)ne=[],f.set(Y,ne);let pe=P.textures;if(ne.length!==pe.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,we=pe.length;_e<we;_e++)ne[_e]=e.COLOR_ATTACHMENT0+_e;ne.length=pe.length,oe=!0}}else if(ne[0]!==e.BACK)ne[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(ne)}function at(P){if(_!==P)return e.useProgram(P),_=P,!0;return!1}let bt={[Ys]:e.FUNC_ADD,[Lu]:e.FUNC_SUBTRACT,[Nu]:e.FUNC_REVERSE_SUBTRACT};bt[Du]=e.MIN,bt[Uu]=e.MAX;let Lt={[Fu]:e.ZERO,[Gn]:e.ONE,[Ou]:e.SRC_COLOR,[zu]:e.SRC_ALPHA,[Xu]:e.SRC_ALPHA_SATURATE,[Vu]:e.DST_COLOR,[Hu]:e.DST_ALPHA,[Bu]:e.ONE_MINUS_SRC_COLOR,[ku]:e.ONE_MINUS_SRC_ALPHA,[Wu]:e.ONE_MINUS_DST_COLOR,[Gu]:e.ONE_MINUS_DST_ALPHA,[qu]:e.CONSTANT_COLOR,[Yu]:e.ONE_MINUS_CONSTANT_COLOR,[Zu]:e.CONSTANT_ALPHA,[Ju]:e.ONE_MINUS_CONSTANT_ALPHA};function Nt(P,Y,ne,oe,pe,_e,we,ce,Ye,De){if(P===as){if(m===!0)rt(e.BLEND),m=!1;return}if(m===!1)Ee(e.BLEND),m=!0;if(P!==Fi){if(P!==p||De!==N){if(M!==Ys||R!==Ys)e.blendEquation(e.FUNC_ADD),M=Ys,R=Ys;if(De)switch(P){case Mr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case al:e.blendFunc(e.ONE,e.ONE);break;case ll:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case cl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:He("WebGLState: Invalid blending: ",P);break}else switch(P){case Mr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case al:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ll:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",P);break}S=null,b=null,T=null,g=null,v.set(0,0,0),A=0,p=P,N=De}return}if(pe=pe||Y,_e=_e||ne,we=we||oe,Y!==M||pe!==R)e.blendEquationSeparate(bt[Y],bt[pe]),M=Y,R=pe;if(ne!==S||oe!==b||_e!==T||we!==g)e.blendFuncSeparate(Lt[ne],Lt[oe],Lt[_e],Lt[we]),S=ne,b=oe,T=_e,g=we;if(ce.equals(v)===!1||Ye!==A)e.blendColor(ce.r,ce.g,ce.b,Ye),v.copy(ce),A=Ye;p=P,N=!1}function vn(P,Y){P.side===At?rt(e.CULL_FACE):Ee(e.CULL_FACE);let ne=P.side===Mn;if(Y)ne=!ne;Et(ne),P.blending===Mr&&P.transparent===!1?Nt(as):Nt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;if(a.setTest(oe),oe)a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);Ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):rt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Et(P){if(I!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);I=P}}function Ot(P){if(P!==Cu){if(Ee(e.CULL_FACE),P!==k)if(P===ol)e.cullFace(e.BACK);else if(P===Pu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else rt(e.CULL_FACE);k=P}function fn(P){if(P!==B){if(H)e.lineWidth(P);B=P}}function Ht(P,Y,ne){if(P){if(Ee(e.POLYGON_OFFSET_FILL),z!==Y||K!==ne){if(z=Y,K=ne,o.getReversed())Y=-Y,ne=-ne;e.polygonOffset(Y,ne)}}else rt(e.POLYGON_OFFSET_FILL)}function En(P){if(P)Ee(e.SCISSOR_TEST);else rt(e.SCISSOR_TEST)}function O(P){if(P===void 0)P=e.TEXTURE0+ie-1;if(W!==P)e.activeTexture(P),W=P}function _n(P,Y,ne){if(ne===void 0)if(W===null)ne=e.TEXTURE0+ie-1;else ne=W;let oe=he[ne];if(oe===void 0)oe={type:void 0,texture:void 0},he[ne]=oe;if(oe.type!==P||oe.texture!==Y){if(W!==ne)e.activeTexture(ne),W=ne;e.bindTexture(P,Y||Se[P]),oe.type=P,oe.texture=Y}}function je(){let P=he[W];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function Ct(){try{e.compressedTexImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function xt(){try{e.texSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function ze(){try{e.texSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Yt(){try{e.compressedTexSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function w(){try{e.texStorage2D(...arguments)}catch(P){He("WebGLState:",P)}}function y(){try{e.texStorage3D(...arguments)}catch(P){He("WebGLState:",P)}}function U(){try{e.texImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Z(){try{e.texImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function ee(P){if(d[P]!==void 0)return d[P];else return e.getParameter(P)}function re(P,Y){if(d[P]!==Y)e.pixelStorei(P,Y),d[P]=Y}function ae(P){if(se.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),se.copy(P)}function X(P){if(me.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),me.copy(P)}function j(P,Y){let ne=c.get(Y);if(ne===void 0)ne=new WeakMap,c.set(Y,ne);let oe=ne.get(P);if(oe===void 0)oe=e.getUniformBlockIndex(Y,P.name),e.uniformBlockBinding(Y,oe,oe),ne.set(P,oe)}function le(P,Y,ne){let pe=c.get(Y).get(P);if(l[pe]!==ne)e.bindBufferBase(e.UNIFORM_BUFFER,pe,ne),l[pe]=ne}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,he={},u={},l={},f=new WeakMap,x=[],_=null,m=!1,p=null,M=null,S=null,b=null,R=null,T=null,g=null,v=new ct(0,0,0),A=0,N=!1,I=null,k=null,B=null,z=null,K=null,se.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:rt,bindFramebuffer:We,getBoundFramebuffer:qe,drawBuffers:gt,useProgram:at,setBlending:Nt,setMaterial:vn,setFlipSided:Et,setCullFace:Ot,setLineWidth:fn,setPolygonOffset:Ht,setScissorTest:En,activeTexture:O,bindTexture:_n,unbindTexture:je,compressedTexImage2D:Ct,compressedTexImage3D:fe,texImage2D:U,texImage3D:Z,pixelStorei:re,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:le,texStorage2D:w,texStorage3D:y,texSubImage2D:xt,texSubImage3D:ze,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Yt,scissor:ae,viewport:X,reset:Ue}}function S_(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,_=new FinalizationRegistry((w)=>x.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function p(w,y){return m?new OffscreenCanvas(w,y):_r("canvas")}function M(w,y,U){let Z=1,ee=Yt(w);if(ee.width>U||ee.height>U)Z=U/Math.max(ee.width,ee.height);if(Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let re=Math.floor(Z*ee.width),ae=Math.floor(Z*ee.height);if(u===void 0)u=p(re,ae);let X=y?p(re,ae):u;return X.width=re,X.height=ae,X.getContext("2d").drawImage(w,0,0,re,ae),ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+re+"x"+ae+")."),X}else{if("data"in w)ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+").");return w}return w}function S(w){if(w.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return w.generateMipmaps}function b(w){e.generateMipmap(w)}function R(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(w,y,U,Z,ee,re=!1){if(w!==null){if(e[w]!==void 0)return e[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ae;if(Z){if(ae=t.get("EXT_texture_norm16"),!ae)ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let X=y;if(y===e.RED){if(U===e.FLOAT)X=e.R32F;if(U===e.HALF_FLOAT)X=e.R16F;if(U===e.UNSIGNED_BYTE)X=e.R8;if(U===e.UNSIGNED_SHORT&&ae)X=ae.R16_EXT;if(U===e.SHORT&&ae)X=ae.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.R8UI;if(U===e.UNSIGNED_SHORT)X=e.R16UI;if(U===e.UNSIGNED_INT)X=e.R32UI;if(U===e.BYTE)X=e.R8I;if(U===e.SHORT)X=e.R16I;if(U===e.INT)X=e.R32I}if(y===e.RG){if(U===e.FLOAT)X=e.RG32F;if(U===e.HALF_FLOAT)X=e.RG16F;if(U===e.UNSIGNED_BYTE)X=e.RG8;if(U===e.UNSIGNED_SHORT&&ae)X=ae.RG16_EXT;if(U===e.SHORT&&ae)X=ae.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.RG8UI;if(U===e.UNSIGNED_SHORT)X=e.RG16UI;if(U===e.UNSIGNED_INT)X=e.RG32UI;if(U===e.BYTE)X=e.RG8I;if(U===e.SHORT)X=e.RG16I;if(U===e.INT)X=e.RG32I}if(y===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.RGB8UI;if(U===e.UNSIGNED_SHORT)X=e.RGB16UI;if(U===e.UNSIGNED_INT)X=e.RGB32UI;if(U===e.BYTE)X=e.RGB8I;if(U===e.SHORT)X=e.RGB16I;if(U===e.INT)X=e.RGB32I}if(y===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)X=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)X=e.RGBA16UI;if(U===e.UNSIGNED_INT)X=e.RGBA32UI;if(U===e.BYTE)X=e.RGBA8I;if(U===e.SHORT)X=e.RGBA16I;if(U===e.INT)X=e.RGBA32I}if(y===e.RGB){if(U===e.UNSIGNED_SHORT&&ae)X=ae.RGB16_EXT;if(U===e.SHORT&&ae)X=ae.RGB16_SNORM_EXT;if(U===e.UNSIGNED_INT_5_9_9_9_REV)X=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)X=e.R11F_G11F_B10F}if(y===e.RGBA){let j=re?ic:tt.getTransfer(ee);if(U===e.FLOAT)X=e.RGBA32F;if(U===e.HALF_FLOAT)X=e.RGBA16F;if(U===e.UNSIGNED_BYTE)X=j===yt?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT&&ae)X=ae.RGBA16_EXT;if(U===e.SHORT&&ae)X=ae.RGBA16_SNORM_EXT;if(U===e.UNSIGNED_SHORT_4_4_4_4)X=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)X=e.RGB5_A1}if(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)t.get("EXT_color_buffer_float");return X}function g(w,y){let U;if(w){if(y===null||y===ni||y===cs)U=e.DEPTH24_STENCIL8;else if(y===ii)U=e.DEPTH32F_STENCIL8;else if(y===Er)U=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===ni||y===cs)U=e.DEPTH_COMPONENT24;else if(y===ii)U=e.DEPTH_COMPONENT32F;else if(y===Er)U=e.DEPTH_COMPONENT16;return U}function v(w,y){if(S(w)===!0||w.isFramebufferTexture&&w.minFilter!==An&&w.minFilter!==Sn)return Math.log2(Math.max(y.width,y.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return y.mipmaps.length;else return 1}function A(w){let y=new WeakRef(w);i.get(w).__ref=y,x.add(y),_.register(w,y,y)}function N(w){let y=i.get(w).__ref;if(y===void 0)return;x.delete(y),_.unregister(y)}function I(w){B(w.target)}function k(w){z(w.target)}function B(w){if(w.removeEventListener("dispose",I),N(w),ie(w),w.isVideoTexture)h.delete(w);if(w.isHTMLTexture)d.delete(w)}function z(w){w.removeEventListener("dispose",k),N(w),te(w)}function K(){for(let w of x){let y=w.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)z(y);else B(y)}x.clear(),d.clear()}function ie(w){let y=i.get(w);if(y.__webglInit===void 0)return;let U=w.source,Z=f.get(U);if(Z){let ee=Z[y.__cacheKey];if(ee.usedTimes--,ee.usedTimes===0)H(w);if(Object.keys(Z).length===0)f.delete(U)}i.remove(w)}function H(w){let y=i.get(w);e.deleteTexture(y.__webglTexture);let U=w.source,Z=f.get(U);delete Z[y.__cacheKey],o.memory.textures--}function te(w){let y=i.get(w);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let U=w.depthTexture;if(U&&U.renderTarget===w)B(U);if(w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let re=0;re<y.__webglFramebuffer[ee].length;re++)e.deleteFramebuffer(y.__webglFramebuffer[ee][re]);else e.deleteFramebuffer(y.__webglFramebuffer[ee]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)e.deleteFramebuffer(y.__webglFramebuffer[ee]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)if(y.__webglColorRenderbuffer[ee])e.deleteRenderbuffer(y.__webglColorRenderbuffer[ee])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=w.textures;for(let ee=0,re=Z.length;ee<re;ee++){let ae=i.get(Z[ee]);if(ae.__webglTexture)e.deleteTexture(ae.__webglTexture),o.memory.textures--;i.remove(Z[ee])}i.remove(w)}let J=0;function W(){J=0}function he(){return J}function ge(w){J=w}function Q(){let w=J;if(w>=s.maxTextures)ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return J+=1,w}function se(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function me(w,y){let U=i.get(w);if(w.isVideoTexture)ze(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let Z=w.image;if(Z===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(U,w,y);return}}else if(w.isExternalTexture)U.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+y)}function Ie(w,y){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Nt(U,w,y);return}else if(w.isExternalTexture)U.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+y)}function Se(w,y){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Nt(U,w,y);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+y)}function Ee(w,y){let U=i.get(w);if(w.version>0&&U.__version!==w.version){vn(U,w,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+y)}let rt={[Zs]:e.REPEAT,[Ro]:e.CLAMP_TO_EDGE,[od]:e.MIRRORED_REPEAT},We={[An]:e.NEAREST,[Co]:e.NEAREST_MIPMAP_NEAREST,[vl]:e.NEAREST_MIPMAP_LINEAR,[Sn]:e.LINEAR,[ad]:e.LINEAR_MIPMAP_NEAREST,[Bi]:e.LINEAR_MIPMAP_LINEAR},qe={[xd]:e.NEVER,[oc]:e.ALWAYS,[vd]:e.LESS,[sc]:e.LEQUAL,[_d]:e.EQUAL,[rc]:e.GEQUAL,[yd]:e.GREATER,[Md]:e.NOTEQUAL};function gt(w,y){let{magFilter:U,minFilter:Z}=y;if(y.type===ii&&y.format!==hs&&y.format!==Mi&&t.has("OES_texture_float_linear")===!1){if(U!==An||Z!==An&&Z!==Co)Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");U=An,Z=Z!==An&&Z!==Sn&&y.mipmaps.length>0?Co:An}if(e.texParameteri(w,e.TEXTURE_WRAP_S,rt[y.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,rt[y.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,rt[y.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,We[U]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,We[Z]),y.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,qe[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===An)return;if(y.minFilter!==vl&&y.minFilter!==Bi)return;if(y.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ee=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function at(w,y){let U=!1;if(w.__webglInit===void 0)w.__webglInit=!0,y.addEventListener("dispose",I),A(y);let Z=y.source,ee=f.get(Z);if(ee===void 0)ee={},f.set(Z,ee);let re=se(y);if(re!==w.__cacheKey){if(ee[re]===void 0)ee[re]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,U=!0;ee[re].usedTimes++;let ae=ee[w.__cacheKey];if(ae!==void 0){if(ee[w.__cacheKey].usedTimes--,ae.usedTimes===0)H(y)}w.__cacheKey=re,w.__webglTexture=ee[re].texture}return U}function bt(w,y,U){return Math.floor(Math.floor(w/U)/y)}function Lt(w,y,U,Z){let re=w.updateRanges;if(re.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,U,Z,y.data);else{re.sort((Ue,P)=>Ue.start-P.start);let ae=0;for(let Ue=1;Ue<re.length;Ue++){let P=re[ae],Y=re[Ue],ne=P.start+P.count,oe=bt(Y.start,y.width,4),pe=bt(P.start,y.width,4);if(Y.start<=ne+1&&oe===pe&&bt(Y.start+Y.count-1,y.width,4)===oe)P.count=Math.max(P.count,Y.start+Y.count-P.start);else++ae,re[ae]=Y}re.length=ae+1;let X=n.getParameter(e.UNPACK_ROW_LENGTH),j=n.getParameter(e.UNPACK_SKIP_PIXELS),le=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let Ue=0,P=re.length;Ue<P;Ue++){let Y=re[Ue],ne=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),pe=ne%y.width,_e=Math.floor(ne/y.width),we=oe,ce=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,pe),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e),n.texSubImage2D(e.TEXTURE_2D,0,pe,_e,we,1,U,Z,y.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,X),n.pixelStorei(e.UNPACK_SKIP_PIXELS,j),n.pixelStorei(e.UNPACK_SKIP_ROWS,le)}}function Nt(w,y,U){let Z=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)Z=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)Z=e.TEXTURE_3D;let ee=at(w,y),re=y.source;n.bindTexture(Z,w.__webglTexture,e.TEXTURE0+U);let ae=i.get(re);if(re.version!==ae.__version||ee===!0){if(n.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ce=tt.getPrimaries(tt.workingColorSpace),Ye=y.colorSpace===ds?null:tt.getPrimaries(y.colorSpace),De=y.colorSpace===ds||ce===Ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let j=M(y.image,!1,s.maxTextureSize);j=Ge(y,j);let le=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),P=T(y.internalFormat,le,Ue,y.normalized,y.colorSpace,y.isVideoTexture);gt(Z,y);let Y,ne=y.mipmaps,oe=y.isVideoTexture!==!0,pe=ae.__version===void 0||ee===!0,_e=re.dataReady,we=v(y,j);if(y.isDepthTexture){if(P=g(y.format===Mi,y.type),pe)if(oe)n.texStorage2D(e.TEXTURE_2D,1,P,j.width,j.height);else n.texImage2D(e.TEXTURE_2D,0,P,j.width,j.height,0,le,Ue,null)}else if(y.isDataTexture)if(ne.length>0){if(oe&&pe)n.texStorage2D(e.TEXTURE_2D,we,P,ne[0].width,ne[0].height);for(let ce=0,Ye=ne.length;ce<Ye;ce++)if(Y=ne[ce],oe){if(_e)n.texSubImage2D(e.TEXTURE_2D,ce,0,0,Y.width,Y.height,le,Ue,Y.data)}else n.texImage2D(e.TEXTURE_2D,ce,P,Y.width,Y.height,0,le,Ue,Y.data);y.generateMipmaps=!1}else if(oe){if(pe)n.texStorage2D(e.TEXTURE_2D,we,P,j.width,j.height);if(_e)Lt(y,j,le,Ue)}else n.texImage2D(e.TEXTURE_2D,0,P,j.width,j.height,0,le,Ue,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(oe&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,P,ne[0].width,ne[0].height,j.depth);for(let ce=0,Ye=ne.length;ce<Ye;ce++)if(Y=ne[ce],y.format!==yi)if(le!==null)if(oe){if(_e)if(y.layerUpdates.size>0){let De=Vc(Y.width,Y.height,y.format,y.type);for(let xe of y.layerUpdates){let Ke=Y.data.subarray(xe*De/Y.data.BYTES_PER_ELEMENT,(xe+1)*De/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,xe,Y.width,Y.height,1,le,Ke)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,j.depth,le,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,P,Y.width,Y.height,j.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(_e)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,Y.width,Y.height,j.depth,le,Ue,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ce,P,Y.width,Y.height,j.depth,0,le,Ue,Y.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(oe&&pe)n.texStorage2D(e.TEXTURE_2D,we,P,ne[0].width,ne[0].height);for(let ce=0,Ye=ne.length;ce<Ye;ce++)if(Y=ne[ce],y.format!==yi)if(le!==null)if(oe){if(_e)n.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,Y.width,Y.height,le,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ce,P,Y.width,Y.height,0,Y.data);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(_e)n.texSubImage2D(e.TEXTURE_2D,ce,0,0,Y.width,Y.height,le,Ue,Y.data)}else n.texImage2D(e.TEXTURE_2D,ce,P,Y.width,Y.height,0,le,Ue,Y.data)}else if(y.isDataArrayTexture)if(oe){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,P,j.width,j.height,j.depth);if(_e)if(y.layerUpdates.size>0){let ce=Vc(j.width,j.height,y.format,y.type);for(let Ye of y.layerUpdates){let De=j.data.subarray(Ye*ce/j.data.BYTES_PER_ELEMENT,(Ye+1)*ce/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ye,j.width,j.height,1,le,Ue,De)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,Ue,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,le,Ue,j.data);else if(y.isData3DTexture)if(oe){if(pe)n.texStorage3D(e.TEXTURE_3D,we,P,j.width,j.height,j.depth);if(_e)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,Ue,j.data)}else n.texImage3D(e.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,le,Ue,j.data);else if(y.isFramebufferTexture){if(pe)if(oe)n.texStorage2D(e.TEXTURE_2D,we,P,j.width,j.height);else{let ce=j.width,Ye=j.height;for(let De=0;De<we;De++)n.texImage2D(e.TEXTURE_2D,De,P,ce,Ye,0,le,Ue,null),ce>>=1,Ye>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ce=e.canvas;if(ce.getAttribute("content")!=="drawable")ce.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==ce){ce.appendChild(j),d.add(y),ce.onpaint=(Ke)=>{let Gt=Ke.changedElements;for(let Pn of d)if(Gt.includes(Pn.image))Pn.needsUpdate=!0},ce.requestPaint();return}let Ye;try{Ye=ce.getElementImageDefaultSize(j)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ce.requestPaint();return}let De=Math.ceil(Ye.width),xe=Math.ceil(Ye.height);if(De===0||xe===0)return;if(pe||w.__width!==De||w.__height!==xe)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,De,xe,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=De,w.__height=xe;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:De,height:xe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&pe){let ce=Yt(ne[0]);n.texStorage2D(e.TEXTURE_2D,we,P,ce.width,ce.height)}for(let ce=0,Ye=ne.length;ce<Ye;ce++)if(Y=ne[ce],oe){if(_e)n.texSubImage2D(e.TEXTURE_2D,ce,0,0,le,Ue,Y)}else n.texImage2D(e.TEXTURE_2D,ce,P,le,Ue,Y);y.generateMipmaps=!1}else if(oe){if(pe){let ce=Yt(j);n.texStorage2D(e.TEXTURE_2D,we,P,ce.width,ce.height)}if(_e)n.texSubImage2D(e.TEXTURE_2D,0,0,0,le,Ue,j)}else n.texImage2D(e.TEXTURE_2D,0,P,le,Ue,j);if(S(y)&&y.mipmapsAutoUpdate===!0)b(Z);if(ae.__version=re.version,y.onUpdate)y.onUpdate(y)}w.__version=y.version}function vn(w,y,U){if(y.image.length!==6)return;let Z=at(w,y),ee=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+U);let re=i.get(ee);if(ee.version!==re.__version||Z===!0){n.activeTexture(e.TEXTURE0+U);let ae=tt.getPrimaries(tt.workingColorSpace),X=y.colorSpace===ds?null:tt.getPrimaries(y.colorSpace),j=y.colorSpace===ds||ae===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let le=y.isCompressedTexture||y.image[0].isCompressedTexture,Ue=y.image[0]&&y.image[0].isDataTexture,P=[];for(let xe=0;xe<6;xe++){if(!le&&!Ue)P[xe]=M(y.image[xe],!0,s.maxCubemapSize);else P[xe]=Ue?y.image[xe].image:y.image[xe];P[xe]=Ge(y,P[xe])}let Y=P[0],ne=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),pe=T(y.internalFormat,ne,oe,y.normalized,y.colorSpace),_e=y.isVideoTexture!==!0,we=re.__version===void 0||Z===!0,ce=ee.dataReady,Ye=v(y,Y);gt(e.TEXTURE_CUBE_MAP,y);let De;if(y.isDepthTexture){if(pe=g(y.format===Mi,y.type),we)if(_e)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,pe,Y.width,Y.height);else for(let xe=0;xe<6;xe++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,Y.width,Y.height,0,ne,oe,null)}else if(le){if(_e&&we)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,pe,Y.width,Y.height);for(let xe=0;xe<6;xe++){De=P[xe].mipmaps;for(let Ke=0;Ke<De.length;Ke++){let Gt=De[Ke];if(y.format!==yi)if(ne!==null)if(_e){if(ce)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,Gt.width,Gt.height,ne,Gt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,pe,Gt.width,Gt.height,0,Gt.data);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_e){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,0,0,Gt.width,Gt.height,ne,oe,Gt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke,pe,Gt.width,Gt.height,0,ne,oe,Gt.data)}}}else{if(De=y.mipmaps,_e&&we){if(De.length>0)Ye++;let xe=Yt(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ue){if(_e){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,P[xe].width,P[xe].height,ne,oe,P[xe].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,P[xe].width,P[xe].height,0,ne,oe,P[xe].data);for(let Ke=0;Ke<De.length;Ke++){let Pn=De[Ke].image[xe].image;if(_e){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,Pn.width,Pn.height,ne,oe,Pn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,pe,Pn.width,Pn.height,0,ne,oe,Pn.data)}}else{if(_e){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne,oe,P[xe])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,ne,oe,P[xe]);for(let Ke=0;Ke<De.length;Ke++){let Gt=De[Ke];if(_e){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,0,0,ne,oe,Gt.image[xe])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ke+1,pe,ne,oe,Gt.image[xe])}}}if(S(y)&&y.mipmapsAutoUpdate===!0)b(e.TEXTURE_CUBE_MAP);if(re.__version=ee.version,y.onUpdate)y.onUpdate(y)}w.__version=y.version}function Et(w,y,U,Z,ee,re){let ae=r.convert(U.format,U.colorSpace),X=r.convert(U.type),j=T(U.internalFormat,ae,X,U.normalized,U.colorSpace),le=i.get(y),Ue=i.get(U);if(Ue.__renderTarget=y,!le.__hasExternalTextures){let P=Math.max(1,y.width>>re),Y=Math.max(1,y.height>>re);if(ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY)n.texImage3D(ee,re,j,P,Y,y.depth,0,ae,X,null);else n.texImage2D(ee,re,j,P,Y,0,ae,X,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),xt(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,ee,Ue.__webglTexture,0,fe(y));else if(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,Z,ee,Ue.__webglTexture,re);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ot(w,y,U){if(e.bindRenderbuffer(e.RENDERBUFFER,w),y.depthBuffer){let Z=y.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,re=g(y.stencilBuffer,ee),ae=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(xt(y))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(y),re,y.width,y.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(y),re,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,re,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,w)}else{let Z=y.textures;for(let ee=0;ee<Z.length;ee++){let re=Z[ee],ae=r.convert(re.format,re.colorSpace),X=r.convert(re.type),j=T(re.internalFormat,ae,X,re.normalized,re.colorSpace);if(xt(y))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(y),j,y.width,y.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(y),j,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,j,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fn(w,y,U){let Z=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(y.depthTexture);ee.__renderTarget=y;let re=Z?y.depthTexture.image[0]:y.depthTexture.image;if(!ee.__webglTexture||re.width!==y.width||re.height!==y.height)re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0;if(Z)Ee(y.depthTexture,0);else me(y.depthTexture,0);let ae=ee.__webglTexture,X=fe(y),j=Z?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,le=y.depthTexture.format===Mi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===hs)if(xt(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,j,ae,0,X);else e.framebufferTexture2D(e.FRAMEBUFFER,le,j,ae,0);else if(y.depthTexture.format===Mi)if(xt(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,j,ae,0,X);else e.framebufferTexture2D(e.FRAMEBUFFER,le,j,ae,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(w){let y=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(Z){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=Z}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)fn(y.__webglFramebuffer[Z],w,Z);else if(w.texture.mipmaps.length>0)fn(y.__webglFramebuffer[0],w,0);else fn(y.__webglFramebuffer,w,0);else if(U){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=e.createRenderbuffer(),Ot(y.__webglDepthbuffer[Z],w,!1);else{let ee=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,re)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ot(y.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,re)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function En(w,y,U){let Z=i.get(w);if(y!==void 0)Et(Z.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)Ht(w)}function O(w){let y=w.texture,U=i.get(w),Z=i.get(y);w.addEventListener("dispose",k),A(w);let ee=w.textures,re=w.isWebGLCubeRenderTarget===!0,ae=ee.length>1;if(!ae){if(Z.__webglTexture===void 0)Z.__webglTexture=e.createTexture();Z.__version=y.version,o.memory.textures++}if(re){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let j=0;j<y.mipmaps.length;j++)U.__webglFramebuffer[X][j]=e.createFramebuffer()}else U.__webglFramebuffer[X]=e.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)U.__webglFramebuffer[X]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ae)for(let X=0,j=ee.length;X<j;X++){let le=i.get(ee[X]);if(le.__webglTexture===void 0)le.__webglTexture=e.createTexture(),o.memory.textures++}if(w.samples>0&&xt(w)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<ee.length;X++){let j=ee[X];U.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[X]);let le=r.convert(j.format,j.colorSpace),Ue=r.convert(j.type),P=T(j.internalFormat,le,Ue,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),Y=fe(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,P,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,U.__webglColorRenderbuffer[X])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),Ot(U.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),gt(e.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Et(U.__webglFramebuffer[X][j],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else Et(U.__webglFramebuffer[X],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);if(S(y))b(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(ae){for(let X=0,j=ee.length;X<j;X++){let le=ee[X],Ue=i.get(le),P=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)P=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,Ue.__webglTexture),gt(P,le),Et(U.__webglFramebuffer,w,le,e.COLOR_ATTACHMENT0+X,P,0),S(le))b(P)}n.unbindTexture()}else{let X=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)X=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(X,Z.__webglTexture),gt(X,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Et(U.__webglFramebuffer[j],w,y,e.COLOR_ATTACHMENT0,X,j);else Et(U.__webglFramebuffer,w,y,e.COLOR_ATTACHMENT0,X,0);if(S(y))b(X);else if(y.mipmaps.length>0)e.texParameteri(X,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)Ht(w)}function _n(w){let y=w.textures;for(let U=0,Z=y.length;U<Z;U++){let ee=y[U];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let re=R(w),ae=i.get(ee).__webglTexture;n.bindTexture(re,ae),b(re),n.unbindTexture()}}}let je=[];function Ct(w){if(w.samples>0){if(xt(w)===!1){let{textures:y,width:U,height:Z}=w,ee=e.COLOR_BUFFER_BIT,re=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(w),X=y.length>1;if(X)for(let le=0;le<y.length;le++)n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let le=0;le<y.length;le++){if(w.resolveDepthBuffer){if(w.depthBuffer)ee|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)ee|=e.STENCIL_BUFFER_BIT}if(X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[le]);let Ue=i.get(y[le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ue,0)}if(e.blitFramebuffer(0,0,U,Z,0,0,U,Z,ee,e.NEAREST),l===!0){if(je.length=0,je.push(e.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)je.push(re);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let le=0;le<y.length;le++){n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,ae.__webglColorRenderbuffer[le]);let Ue=i.get(y[le]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,Ue,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function fe(w){return Math.min(s.maxSamples,w.samples)}function xt(w){let y=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(w){let y=o.render.frame;if(h.get(w)!==y)h.set(w,y),w.update()}function Ge(w,y){let{colorSpace:U,format:Z,type:ee}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return y;if(U!==nc&&U!==ds)if(tt.getTransfer(U)===yt){if(Z!==yi||ee!==Vn)ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else He("WebGLTextures: Unsupported texture color space:",U);return y}function Yt(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=W,this.getTextureUnits=he,this.setTextureUnits=ge,this.setTexture2D=me,this.setTexture2DArray=Ie,this.setTexture3D=Se,this.setTextureCube=Ee,this.rebindTextures=En,this.setupRenderTarget=O,this.updateRenderTargetMipmap=_n,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=xt,this.dispose=K}function b_(e,t){function n(i,s=ds){let r,o=tt.getTransfer(s);if(i===Vn)return e.UNSIGNED_BYTE;if(i===yl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return e.BYTE;if(i===cd)return e.SHORT;if(i===Er)return e.UNSIGNED_SHORT;if(i===_l)return e.INT;if(i===ni)return e.UNSIGNED_INT;if(i===ii)return e.FLOAT;if(i===hn)return e.HALF_FLOAT;if(i===dd)return e.ALPHA;if(i===fd)return e.RGB;if(i===yi)return e.RGBA;if(i===hs)return e.DEPTH_COMPONENT;if(i===Mi)return e.DEPTH_STENCIL;if(i===pd)return e.RED;if(i===Sl)return e.RED_INTEGER;if(i===us)return e.RG;if(i===bl)return e.RG_INTEGER;if(i===El)return e.RGBA_INTEGER;if(i===Po||i===Io||i===Lo||i===No)if(o===yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===Tl||i===Al||i===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Do||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Pl)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ll)return r.COMPRESSED_R11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===$l||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jl||i===Ql||i===Uo||i===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===cs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`;class vf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:E_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Yn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _f extends Si{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,f=null,x=typeof XRWebGLBinding<"u",_=new vf,m={},p=t.getContextAttributes(),M=null,S=null,b=[],R=[],T=new ye,g=null,v=null,A=new mn;A.viewport=new dt;let N=new mn;N.viewport=new dt;let I=[A,N],k=new kc,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let se=b[Q];if(se===void 0)se=new Ar,b[Q]=se;return se.getTargetRaySpace()},this.getControllerGrip=function(Q){let se=b[Q];if(se===void 0)se=new Ar,b[Q]=se;return se.getGripSpace()},this.getHand=function(Q){let se=b[Q];if(se===void 0)se=new Ar,b[Q]=se;return se.getHandSpace()};function K(Q){let se=R.indexOf(Q.inputSource);if(se===-1)return;let me=b[se];if(me!==void 0)me.update(Q.inputSource,Q.frame,l||r),me.dispatchEvent({type:Q.type,data:Q.inputSource})}function ie(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",ie),i.removeEventListener("inputsourceschange",H);for(let Q=0;Q<b.length;Q++){let se=R[Q];if(se===null)continue;R[Q]=null,b[Q].disconnect(se)}B=null,z=null,_.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(M),u=null,d=null,h=null,i=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),v!==null){let Q=v.camera;Q.fov=v.fov,Q.zoom=v.zoom,Q.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(o=Q,n.isPresenting===!0)ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",ie),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(T),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let me={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Jt(u.framebufferWidth,u.framebufferHeight,{format:yi,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me=null,Ie=null,Se=null;if(p.depth)Se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=p.stencil?Mi:hs,Ie=p.stencil?cs:ni;let Ee={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Jt(d.textureWidth,d.textureHeight,{format:yi,type:Vn,depthTexture:new ri(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(Q){for(let se=0;se<Q.removed.length;se++){let me=Q.removed[se],Ie=R.indexOf(me);if(Ie>=0)R[Ie]=null,b[Ie].disconnect(me)}for(let se=0;se<Q.added.length;se++){let me=Q.added[se],Ie=R.indexOf(me);if(Ie===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=R.length){R.push(me),Ie=Ee;break}else if(R[Ee]===null){R[Ee]=me,Ie=Ee;break}if(Ie===-1)break}let Se=b[Ie];if(Se)Se.connect(me)}}function te(Q,se){if(se===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(se.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:se,far:me}=Q;if(_.texture!==null){if(_.depthNear>0)se=_.depthNear;if(_.depthFar>0)me=_.depthFar}if(k.near=N.near=A.near=se,k.far=N.far=A.far=me,B!==k.near||z!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,z=k.far;k.layers.mask=Q.layers.mask|6,A.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Ie=Q.parent,Se=k.cameras;te(k,Ie);for(let Ee=0;Ee<Se.length;Ee++)te(Se[Ee],Ie);if(k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),v===null&&Q.isPerspectiveCamera)v={camera:Q,fov:Q.fov,zoom:Q.zoom};J(Q,k,Ie)};function J(Q,se,me){if(me===null)Q.matrix.copy(se.matrixWorld);else Q.matrix.copy(me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(se.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Vs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(Q){if(a=Q,d!==null)d.fixedFoveation=Q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Q},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(Q){return m[Q]};let W=null;function he(Q,se){if(c=se.getViewerPose(l||r),f=se,c!==null){let me=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let Ie=!1;if(me.length!==k.cameras.length)k.cameras.length=0,Ie=!0;for(let We=0;We<me.length;We++){let qe=me[We],gt=null;if(u!==null)gt=u.getViewport(qe);else{let bt=h.getViewSubImage(d,qe);if(gt=bt.viewport,We===0)e.setRenderTargetTextures(S,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(S)}let at=I[We];if(at===void 0)at=new mn,at.layers.enable(We),at.viewport=new dt,I[We]=at;if(at.matrix.fromArray(qe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(qe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(gt.x,gt.y,gt.width,gt.height),We===0)k.matrix.copy(at.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(Ie===!0)k.cameras.push(at)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let We=h.getDepthInformation(me[0]);if(We&&We.isValid&&We.texture)_.init(We,i.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let We=0;We<me.length;We++){let qe=me[We].camera;if(qe){let gt=m[qe];if(!gt)gt=new Xo,m[qe]=gt;let at=h.getCameraImage(qe);gt.sourceTexture=at}}}}for(let me=0;me<b.length;me++){let Ie=R[me],Se=b[me];if(Ie!==null&&Se!==void 0)Se.update(Ie,se,l||r)}if(W)W(Q,se);if(se.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:se});f=null}let ge=new tf;ge.setAnimationLoop(he),this.setAnimationLoop=function(Q){W=Q},this.dispose=function(){}}}var T_=new Ae,yf=new Xe;yf.set(-1,0,0,0,1,0,0,0,1);function A_(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,Tc(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,M,S,b){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),d(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),u(m,p),p.isMeshPhysicalMaterial)f(m,p,b)}else if(p.isMeshMatcapMaterial)r(m,p),x(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),_(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(o(m,p),p.isLineDashedMaterial)a(m,p)}else if(p.isPointsMaterial)l(m,p,M,S);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let M=t.get(p),{envMap:S,envMapRotation:b}=M;if(S){if(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(yf);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function o(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function u(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,M){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,p){if(p.matcap)m.matcap.value=p.matcap}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R_(e,t,n,i){let s={},r={};function o(M,S){let b=S.program;i.uniformBlockBinding(M,b,s[M.id])}function a(M,S){let b=s[M.id];if(b===void 0)x(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",m);let R=S.program;i.updateUBOMapping(M,R);let T=t.render.frame;if(r[M.id]!==T)c(M),r[M.id]=T}function l(M){let S=e.createBuffer(),{__size:b,usage:R}=M;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,b,R),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],{uniforms:b,__cache:R}=M;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let T=0,g=b.length;T<g;T++){let v=b[T];if(Array.isArray(v))for(let A=0,N=v.length;A<N;A++)h(v[A],T,A,R);else h(v,T,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,S,b,R){if(u(M,S,b,R)===!0){let{__offset:T,value:g}=M;if(Array.isArray(g)){let v=0;for(let A=0;A<g.length;A++){let N=g[A],I=_(N,!0);d(N,M.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,M.__data)}}function d(M,S,b){if(typeof M==="number"||typeof M==="boolean")S[b]=M;else if(M.isMatrix3)S[b]=M.elements[0],S[b+1]=M.elements[1],S[b+2]=M.elements[2],S[b+3]=0,S[b+4]=M.elements[3],S[b+5]=M.elements[4],S[b+6]=M.elements[5],S[b+7]=0,S[b+8]=M.elements[6],S[b+9]=M.elements[7],S[b+10]=M.elements[8],S[b+11]=0;else if(ArrayBuffer.isView(M))S.set(M.subarray(0,S.length-b),b);else M.toArray(S,b)}function u(M,S,b,R){let T=M.value,g=S+"_"+b;if(Array.isArray(T)){if(R[g]===void 0)R[g]=[];let v=R[g],A=!1;for(let N=0;N<T.length;N++)if(f(T[N],v,N)===!0)A=!0;return A}return f(T,R,g)}function f(M,S,b){if(S[b]===void 0){if(typeof M==="number"||typeof M==="boolean")S[b]=M;else if(ArrayBuffer.isView(M))S[b]=M.slice();else S[b]=M.clone();return!0}else{let R=S[b];if(typeof M==="number"||typeof M==="boolean"){if(R!==M)return S[b]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function x(M){let S=M.uniforms,b=0,R=16;for(let g=0,v=S.length;g<v;g++){let A=Array.isArray(S[g])?S[g]:[S[g]];for(let N=0,I=A.length;N<I;N++){let k=A[N],B=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(S[g])||Array.isArray(k.value),K=b;for(let H=0,te=B.length;H<te;H++){let J=B[H],W=_(J,z),he=b%R,ge=he%W.boundary,Q=he+ge;if(b+=ge,Q!==0&&R-Q<W.storage)b+=R-Q;if(H===0)K=b;b+=W.storage}let ie=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ie((b-K)/Float32Array.BYTES_PER_ELEMENT),k.__offset=K}}let T=b%R;if(T>0)b+=R-T;return M.__size=b,M.__cache={},this}function _(M,S){let b={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")b.boundary=4,b.storage=4;else if(M.isVector2)b.boundary=8,b.storage=8;else if(M.isVector3||M.isColor)b.boundary=16,b.storage=12;else if(M.isVector4)b.boundary=16,b.storage=16;else if(M.isMatrix3)b.boundary=16,b.storage=48;else if(M.isMatrix4)b.boundary=16,b.storage=64;else if(M.isTexture)ke("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))b.boundary=16,b.storage=M.byteLength;else ke("WebGLRenderer: Unsupported uniform value type.",M);if(S===!0)b.boundary=16,b.storage=Math.ceil(b.storage/16)*16;return b}function m(M){let S=M.target;S.removeEventListener("dispose",m),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function P_(){if(li===null)li=new $s(C_,16,16,us,hn),li.name="DFG_LUT",li.minFilter=Sn,li.magFilter=Sn,li.wrapS=Ro,li.wrapT=Ro,li.generateMipmaps=!1,li.needsUpdate=!0;return li}class Zc{constructor(e={}){let{canvas:t=Sd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Vn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let x=u,_=new Set([El,bl,Sl]),m=new Set([Vn,ni,Er,cs,yl,Ml]),p=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,R=null,T=[],g=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,I=null,k=null,B=null,z=null;this._outputColorSpace=gd;let K=0,ie=0,H=null,te=-1,J=null,W=new dt,he=new dt,ge=null,Q=new ct(0),se=0,{width:me,height:Ie}=t,Se=1,Ee=null,rt=null,We=new dt(0,0,me,Ie),qe=new dt(0,0,me,Ie),gt=!1,at=new Ws,bt=new Go,Lt=!1,Nt=!1,vn=new Ae,Et=new D,Ot=new dt,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function En(){return H===null?Se:1}let O=n;function _n(E,F){return t.getContext(E,F)}let je,Ct,fe,xt,ze,Ge,Yt,w,y,U,Z,ee,re,ae,X,j,le,Ue,P,Y,ne,oe,pe;try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ru}`);if(t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",De,!1),O===null){if(O=_n("webgl2",E),O===null)if(_n("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(E){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",De,!1),He("WebGLRenderer: "+E.message),E}function _e(){if(je=new Hx(O),je.init(),ne=new b_(O,je),Ct=new Px(O,je,e,ne),fe=new M_(O,je),Ct.reversedDepthBuffer&&d)fe.buffers.depth.setReversed(!0);k=O.createFramebuffer(),B=O.createFramebuffer(),z=O.createFramebuffer(),xt=new Wx(O),ze=new a_,Ge=new S_(O,je,fe,ze,Ct,ne,xt),Yt=new kx(A),w=new V0(O),oe=new Rx(O,w),y=new Gx(O,w,xt,oe),U=new qx(O,y,w,oe,xt),Ue=new Xx(O,Ct,Ge),X=new Ix(ze),Z=new o_(A,Yt,je,Ct,oe,X),ee=new A_(A,ze),re=new c_,ae=new m_(je),le=new Ax(A,Yt,fe,U,f,a),j=new y_(A,U,Ct),pe=new R_(O,xt,Ct,fe),P=new Cx(O,je,xt),Y=new Vx(O,je,xt),xt.programs=Z.programs,A.capabilities=Ct,A.extensions=je,A.properties=ze,A.renderLists=re,A.shadowMap=j,A.state=fe,A.info=xt}if(x!==Vn)v=new Zx(x,t.width,t.height,o,i,s);let we=new _f(A,O);this.xr=we,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=je.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=je.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(E){if(E===void 0||E===Se)return;Se=E,this.setSize(me,Ie,!1)},this.getSize=function(E){return E.set(me,Ie)},this.setSize=function(E,F,q=!0){if(we.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}if(me=E,Ie=F,t.width=Math.floor(E*Se),t.height=Math.floor(F*Se),q===!0)t.style.width=E+"px",t.style.height=F+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(me*Se,Ie*Se).floor()},this.setDrawingBufferSize=function(E,F,q){if(me=E,Ie=F,Se=q,t.width=Math.floor(E*q),t.height=Math.floor(F*q),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===Vn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(We)},this.setViewport=function(E,F,q,G){if(E.isVector4)We.set(E.x,E.y,E.z,E.w);else We.set(E,F,q,G);fe.viewport(W.copy(We).multiplyScalar(En()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,F,q,G){if(E.isVector4)qe.set(E.x,E.y,E.z,E.w);else qe.set(E,F,q,G);fe.scissor(he.copy(qe).multiplyScalar(En()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(E){fe.setScissorTest(gt=E)},this.setOpaqueSort=function(E){Ee=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,q=!0){let G=0;if(E){let V=!1;if(H!==null){let ue=H.texture.format;V=_.has(ue)}if(V){let ue=H.texture.type,Ce=m.has(ue),de=le.getClearColor(),Me=le.getClearAlpha(),{r:Fe,g:Ve,b:et}=de;if(Ce)p[0]=Fe,p[1]=Ve,p[2]=et,p[3]=Me,O.clearBufferuiv(O.COLOR,0,p);else M[0]=Fe,M[1]=Ve,M[2]=et,M[3]=Me,O.clearBufferiv(O.COLOR,0,M)}else G|=O.COLOR_BUFFER_BIT}if(F)G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",De,!1),v!==null)v.dispose();le.dispose(),re.dispose(),ae.dispose(),Ge.dispose(),ze.dispose(),Yt.dispose(),U.dispose(),y.dispose(),oe.dispose(),pe.dispose(),Z.dispose(),we.dispose(),we.removeEventListener("sessionstart",kh),we.removeEventListener("sessionend",Hh),Qi.stop()};function ce(E){E.preventDefault(),uc("WebGLRenderer: Context Lost."),N=!0}function Ye(){uc("WebGLRenderer: Context Restored."),N=!1;let E=xt.autoReset,F=j.enabled,q=j.autoUpdate,G=j.needsUpdate,V=j.type;_e(),xt.autoReset=E,j.enabled=F,j.autoUpdate=q,j.needsUpdate=G,j.type=V}function De(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){let F=E.target;F.removeEventListener("dispose",xe),Ke(F)}function Ke(E){Gt(E),ze.remove(E)}function Gt(E){let F=ze.get(E).programs;if(F!==void 0){if(F.forEach(function(q){Z.releaseProgram(q)}),E.isShaderMaterial||E.isNodeMaterial)Z.releaseShaderCache(E)}}this.renderBufferDirect=function(E,F,q,G,V,ue){if(F===null)F=fn;let Ce=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=Dp(E,F,q,G,V);fe.setMaterial(G,Ce);let Me=q.index,Fe=1;if(G.wireframe===!0){if(Me=y.getWireframeAttribute(q),Me===void 0)return;Fe=2}let Ve=q.drawRange,et=q.attributes.position,Le=Ve.start*Fe,Qe=(Ve.start+Ve.count)*Fe;if(ue!==null)Le=Math.max(Le,ue.start*Fe),Qe=Math.min(Qe,(ue.start+ue.count)*Fe);if(Me!==null)Le=Math.max(Le,0),Qe=Math.min(Qe,Me.count);else if(et!==void 0&&et!==null)Le=Math.max(Le,0),Qe=Math.min(Qe,et.count);let Dt=Qe-Le;if(Dt<0||Dt===1/0)return;oe.setup(V,G,de,q,Me);let St,_t=P;if(Me!==null)St=w.get(Me),_t=Y,_t.setIndex(St);if(V.isMesh)if(G.wireframe===!0)fe.setLineWidth(G.wireframeLinewidth*En()),_t.setMode(O.LINES);else _t.setMode(O.TRIANGLES);else if(V.isLine){let rn=G.linewidth;if(rn===void 0)rn=1;if(fe.setLineWidth(rn*En()),V.isLineSegments)_t.setMode(O.LINES);else if(V.isLineLoop)_t.setMode(O.LINE_LOOP);else _t.setMode(O.LINE_STRIP)}else if(V.isPoints)_t.setMode(O.POINTS);else if(V.isSprite)_t.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(!je.get("WEBGL_multi_draw")){let{_multiDrawStarts:rn,_multiDrawCounts:Pe,_multiDrawCount:pn}=V,ut=Me?w.get(Me).bytesPerElement:1,es=ze.get(G).currentProgram.getUniforms();for(let on=0;on<pn;on++)es.setValue(O,"_gl_DrawID",on),_t.render(rn[on]/ut,Pe[on])}else _t.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)_t.renderInstances(Le,Dt,V.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,rn);_t.renderInstances(Le,Dt,Pe)}else _t.render(Le,Dt)};function Pn(E,F,q,G){if(I!==null&&E.isNodeMaterial)I.setObject(G,E);if(Lt===!0)X.setState(E,q,!1);if(E.transparent===!0&&E.side===At&&E.forceSinglePass===!1)E.side=Mn,E.needsUpdate=!0,lr(E,F,G),E.side=qs,E.needsUpdate=!0,lr(E,F,G),E.side=At;else lr(E,F,G)}this.compile=function(E,F,q=null){if(q===null)q=E;if(I!==null)I.renderStart(E,F,q);if(R=ae.get(q),R.init(F),g.push(R),q.traverseVisible(function(V){if(V.isLight&&V.layers.test(F.layers)){if(R.pushLight(V),V.castShadow)R.pushShadow(V)}}),E!==q)E.traverseVisible(function(V){if(V.isLight&&V.layers.test(F.layers)){if(R.pushLight(V),V.castShadow)R.pushShadow(V)}});if(R.setupLights(),I!==null)I.updateLights(R.state.lightsArray);if(Nt=this.localClippingEnabled,Lt=X.init(this.clippingPlanes,Nt),Lt===!0)X.setGlobalState(this.clippingPlanes,F);if(I!==null)j.render(R.state.shadowsArray,q,F);let G=new Set;if(E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let Ce=0;Ce<ue.length;Ce++){let de=ue[Ce];Pn(de,q,F,V),G.add(de)}else Pn(ue,q,F,V),G.add(ue)}),R=g.pop(),I!==null)I.renderEnd();return G},this.compileAsync=function(E,F,q=null){let G=this.compile(E,F,q);return new Promise((V)=>{function ue(){if(G.forEach(function(Ce){let Me=ze.get(Ce).currentProgram;if(Me===void 0||Me.isReady())G.delete(Ce)}),G.size===0){V(E);return}setTimeout(ue,10)}if(je.get("KHR_parallel_shader_compile")!==null)ue();else setTimeout(ue,10)})};let Na=null;function Lp(E){if(Na)Na(E)}function kh(){Qi.stop()}function Hh(){Qi.start()}let Qi=new tf;if(Qi.setAnimationLoop(Lp),typeof self<"u")Qi.setContext(self);this.setAnimationLoop=function(E){Na=E,we.setAnimationLoop(E),E===null?Qi.stop():Qi.start()},we.addEventListener("sessionstart",kh),we.addEventListener("sessionend",Hh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(E,F);let q=we.enabled===!0&&we.isPresenting===!0,G=v!==null&&(H===null||q)&&v.begin(A,H);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(we.enabled===!0&&we.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(we.cameraAutoUpdate===!0)we.updateCamera(F);F=we.getCamera()}if(E.isScene===!0)E.onBeforeRender(A,E,F,H);if(R=ae.get(E,g.length),R.init(F),R.state.textureUnits=Ge.getTextureUnits(),g.push(R),vn.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)bt.setFromArrayCamera(F);else at.setFromProjectionMatrix(vn,hc,F.reversedDepth);if(Nt=this.localClippingEnabled,Lt=X.init(this.clippingPlanes,Nt),b=re.get(E,T.length),b.init(),T.push(b),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Ce=A.xr.getDepthSensingMesh();if(Ce!==null)Da(Ce,F,-1/0,A.sortObjects)}if(Da(E,F,0,A.sortObjects),b.finish(),I!==null)I.updateLights(R.state.lightsArray);if(A.sortObjects===!0)b.sort(Ee,rt);if(Ht=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ht)le.addToRenderList(b,E);if(this.info.autoReset===!0)this.info.reset();if(Lt===!0)X.beginShadows();let V=R.state.shadowsArray;if(j.render(V,E,F),Lt===!0)X.endShadows();if((G&&v.hasRenderPass())===!1){let Ce=b.opaque,de=b.transmissive;if(R.setupLights(),F.isArrayCamera){let Me=F.cameras;if(de.length>0)for(let Fe=0,Ve=Me.length;Fe<Ve;Fe++){let et=Me[Fe];Vh(Ce,de,E,et)}if(Ht)le.render(E);for(let Fe=0,Ve=Me.length;Fe<Ve;Fe++){let et=Me[Fe];Gh(b,E,et,et.viewport)}}else{if(de.length>0)Vh(Ce,de,E,F);if(Ht)le.render(E);Gh(b,E,F)}}if(H!==null&&ie===0)Ge.updateMultisampleRenderTarget(H),Ge.updateRenderTargetMipmap(H);if(G)v.end(A);if(E.isScene===!0)E.onAfterRender(A,E,F);if(oe.resetDefaultState(),te=-1,J=null,g.pop(),g.length>0){if(R=g[g.length-1],Ge.setTextureUnits(R.state.textureUnits),Lt===!0)X.setGlobalState(A.clippingPlanes,R.state.camera)}else R=null;if(T.pop(),T.length>0)b=T[T.length-1];else b=null;if(I!==null)I.renderEnd()};function Da(E,F,q,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(F)}else if(E.isLight){if(R.pushLight(E),E.castShadow)R.pushShadow(E)}else if(E.isSprite){let Ce=F.isArrayCamera?bt:at;if(!E.frustumCulled||E.intersectsFrustum(Ce)){if(G)Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vn);let de=U.update(E),Me=E.material;if(Me.visible)b.push(E,de,Me,q,Ot.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Ce=F.isArrayCamera?bt:at;if(!E.frustumCulled||E.intersectsFrustum(Ce)){let de=U.update(E),Me=E.material;if(G){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Ot.copy(E.boundingSphere.center)}else{if(de.boundingSphere===null)de.computeBoundingSphere();Ot.copy(de.boundingSphere.center)}Ot.applyMatrix4(E.matrixWorld).applyMatrix4(vn)}if(Array.isArray(Me)){let Fe=de.groups;for(let Ve=0,et=Fe.length;Ve<et;Ve++){let Le=Fe[Ve],Qe=Me[Le.materialIndex];if(Qe&&Qe.visible)b.push(E,de,Qe,q,Ot.z,Le,F)}}else if(Me.visible)b.push(E,de,Me,q,Ot.z,null,F)}}}let ue=E.children;for(let Ce=0,de=ue.length;Ce<de;Ce++)Da(ue[Ce],F,q,G)}function Gh(E,F,q,G){let{opaque:V,transmissive:ue,transparent:Ce}=E;if(R.setupLightsView(q),Lt===!0)X.setGlobalState(A.clippingPlanes,q);if(G)fe.viewport(W.copy(G));if(V.length>0)Kr(V,F,q);if(ue.length>0)Kr(ue,F,q);if(Ce.length>0)Kr(Ce,F,q);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Vh(E,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[G.id]===void 0){let Le=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[G.id]=new Jt(1,1,{generateMipmaps:!0,type:Le?hn:Vn,minFilter:Bi,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ue=R.state.transmissionRenderTarget[G.id],Ce=G.viewport||W;ue.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);let de=A.getRenderTarget(),Me=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();if(A.setRenderTarget(ue),A.getClearColor(Q),se=A.getClearAlpha(),se<1)A.setClearColor(16777215,.5);if(A.clear(),Ht)le.render(q);let Ve=A.toneMapping;A.toneMapping=ti;let et=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(R.setupLightsView(G),Lt===!0)X.setGlobalState(A.clippingPlanes,G);if(Kr(E,q,G),Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue),je.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Qe=0,Dt=F.length;Qe<Dt;Qe++){let St=F[Qe],{object:_t,geometry:rn,material:Pe,group:pn}=St;if(Pe.side===At&&_t.layers.test(G.layers)){let ut=Pe.side;Pe.side=Mn,Pe.needsUpdate=!0,Wh(_t,q,G,rn,Pe,pn),Pe.side=ut,Pe.needsUpdate=!0,Le=!0}}if(Le===!0)Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue)}if(A.setRenderTarget(de,Me,Fe),A.setClearColor(Q,se),et!==void 0)G.viewport=et;A.toneMapping=Ve}function Kr(E,F,q){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ue=E.length;V<ue;V++){let Ce=E[V],{object:de,geometry:Me,group:Fe}=Ce,Ve=Ce.material;if(Ve.allowOverride===!0&&G!==null)Ve=G;if(de.layers.test(q.layers))Wh(de,F,q,Me,Ve,Fe)}}function Wh(E,F,q,G,V,ue){if(I!==null&&V.isNodeMaterial)I.setObject(E,V);if(E.onBeforeRender(A,F,q,G,V,ue),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,F,q,G,E,ue),V.transparent===!0&&V.side===At&&V.forceSinglePass===!1)V.side=Mn,V.needsUpdate=!0,A.renderBufferDirect(q,F,G,V,E,ue),V.side=qs,V.needsUpdate=!0,A.renderBufferDirect(q,F,G,V,E,ue),V.side=At;else A.renderBufferDirect(q,F,G,V,E,ue);E.onAfterRender(A,F,q,G,V,ue)}function Xh(E){let F=0;for(let q of E)if(q.texture!==null)F++;return F}function lr(E,F,q){if(F.isScene!==!0)F=fn;let G=ze.get(E),V=R.state.lights,ue=R.state.shadowsArray,Ce=V.state.version,de=Z.getParameters(E,V.state,ue,F,q,R.state.lightProbeGridArray),Me=Z.getProgramCacheKey(de),Fe=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(G.envMap=Yt.get(E.envMap||G.environment,Ve),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Fe===void 0)E.addEventListener("dispose",xe),Fe=new Map,G.programs=Fe,G.programVariants=new Map;let et=Fe.get(Me);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===Ce)return Yh(E,de),et}else{if(de.uniforms=Z.getUniforms(E),I!==null&&E.isNodeMaterial)I.build(E,q,de);E.onBeforeCompile(de,A),et=Z.acquireProgram(de,Me),Fe.set(Me,et),G.uniforms=de.uniforms}let Le=G.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Le.clippingPlanes=X.uniform;if(Yh(E,de),G.needsLights=Fp(E),G.lightsStateVersion=Ce,G.needsLights)Le.ambientLightColor.value=V.state.ambient,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix;return G.numLightProbeGrids=Xh(R.state.lightProbeGridArray),G.currentProgram=et,G.uniformsList=null,et}function Np(E,F,q,G,V){let ue=ze.get(E),Ce=ue.currentProgram.id+","+G+","+V,de=ue.programVariants.get(Ce);if(de===void 0)de=lr(E,F,q),ue.programVariants.set(Ce,de);else ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=G,ue.toneMapping=V;return de}function qh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Fr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Yh(E,F){let q=ze.get(E);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Dp(E,F,q,G,V){if(F.isScene!==!0)F=fn;Ge.resetTextureUnits();let ue=F.fog,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,de=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:tt.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=Yt.get(G.envMap||Ce,Me),Ve=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!q.morphAttributes.position,Qe=!!q.morphAttributes.normal,Dt=!!q.morphAttributes.color,St=ti;if(G.toneMapped){if(H===null||H.isXRRenderTarget===!0)St=A.toneMapping}let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=_t!==void 0?_t.length:0,Pe=ze.get(G),pn=R.state.lights;if(Lt===!0){if(Nt===!0||E!==J){let wt=E===J&&G.id===te;X.setState(G,E,wt)}}let ut=!1,es=!1;if(G.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==pn.state.version)ut=!0;else if(V.isBatchedMesh&&Pe.batching===!1)ut=!0;else if(!V.isBatchedMesh&&Pe.batching===!0)ut=!0;else if(V.isBatchedMesh&&Pe.batchingColor===!0&&V._colorsTexture===null)ut=!0;else if(V.isBatchedMesh&&Pe.batchingColor===!1&&V._colorsTexture!==null)ut=!0;else if(V.isInstancedMesh&&Pe.instancing===!1)ut=!0;else if(!V.isInstancedMesh&&Pe.instancing===!0)ut=!0;else if(V.isSkinnedMesh&&Pe.skinning===!1)ut=!0;else if(!V.isSkinnedMesh&&Pe.skinning===!0)ut=!0;else if(V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null)ut=!0;else if(V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null)ut=!0;else if(V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null)ut=!0;else if(V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null)ut=!0;else if(Pe.envMap!==Fe)ut=!0;else if(G.fog===!0&&Pe.fog!==ue)ut=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==X.numPlanes||Pe.numIntersection!==X.numIntersection))ut=!0;else if(Pe.vertexAlphas!==Ve)ut=!0;else if(Pe.vertexTangents!==et)ut=!0;else if(Pe.morphTargets!==Le)ut=!0;else if(Pe.morphNormals!==Qe)ut=!0;else if(Pe.morphColors!==Dt)ut=!0;else if(Pe.morphTargetsCount!==rn)ut=!0;else if(Pe.numLightProbeGrids!==Xh(R.state.lightProbeGridArray))ut=!0;else if(Pe.outputColorSpace!==de||Pe.toneMapping!==St)es=!0}else ut=!0,Pe.__version=G.version;let on=Pe.currentProgram;if(ut===!0||es===!0){if(on=es===!0?Np(G,F,V,de,St):lr(G,F,V),I&&G.isNodeMaterial)I.onUpdateProgram(G,on,Pe)}let jr=!1,Ii=!1,ts=!1,lt=on.getUniforms(),jt=Pe.uniforms;if(fe.useProgram(on.program))jr=!0,Ii=!0,ts=!0;if(G.id!==te)te=G.id,Ii=!0;if(jr||J!==E){if(fe.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();lt.setValue(O,"projectionMatrix",E.projectionMatrix),lt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Zt=lt.map.cameraPosition;if(Zt!==void 0)Zt.setValue(O,Et.setFromMatrixPosition(E.matrixWorld));if(Ct.logarithmicDepthBuffer)lt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)lt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0);if(J!==E)J=E,Ii=!0,ts=!0}if(Pe.needsLights){if(pn.state.sunShadowMap.length>0)lt.setValue(O,"sunShadowMap",pn.state.sunShadowMap,Ge);if(pn.state.directionalShadowMap.length>0)lt.setValue(O,"directionalShadowMap",pn.state.directionalShadowMap,Ge);if(pn.state.spotShadowMap.length>0)lt.setValue(O,"spotShadowMap",pn.state.spotShadowMap,Ge);if(pn.state.pointShadowMap.length>0)lt.setValue(O,"pointShadowMap",pn.state.pointShadowMap,Ge)}if(V.isSkinnedMesh){lt.setOptional(O,V,"bindMatrix"),lt.setOptional(O,V,"bindMatrixInverse");let wt=V.skeleton;if(wt){if(wt.boneTexture===null)wt.computeBoneTexture();lt.setValue(O,"boneTexture",wt.boneTexture,Ge)}}if(V.isBatchedMesh){if(lt.setOptional(O,V,"batchingTexture"),lt.setValue(O,"batchingTexture",V._matricesTexture,Ge),lt.setOptional(O,V,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",V._indirectTexture,Ge),lt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null)lt.setValue(O,"batchingColorTexture",V._colorsTexture,Ge)}let Fn=q.morphAttributes;if(Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)Ue.update(V,q,on);if(Ii||Pe.receiveShadow!==V.receiveShadow)Pe.receiveShadow=V.receiveShadow,lt.setValue(O,"receiveShadow",V.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null)jt.envMapIntensity.value=F.environmentIntensity;if(jt.dfgLUT!==void 0)jt.dfgLUT.value=P_();if(Ii){if(lt.setValue(O,"toneMappingExposure",A.toneMappingExposure),Pe.needsLights)Up(jt,ts);if(ue&&G.fog===!0)ee.refreshFogUniforms(jt,ue);if(ee.refreshMaterialUniforms(jt,G,Se,Ie,R.state.transmissionRenderTarget[E.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let wt=S,Zt=0;for(let Jn of R.state.lightProbeGridArray){if(Jn.texture===null)continue;wt.textures[Zt]=Jn.texture,wt.min[Zt]=Jn.boundingBox.min,wt.max[Zt]=Jn.boundingBox.max,wt.resolution[Zt]=Jn.resolution,wt.intensity[Zt]=Jn.intensity,Zt++}for(let Jn in wt)wt[Jn].length=Zt;jt.probesSH.value=wt.textures,jt.probesMin.value=wt.min,jt.probesMax.value=wt.max,jt.probesResolution.value=wt.resolution,jt.probesIntensity.value=wt.intensity}Fr.upload(O,qh(Pe),jt,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Fr.upload(O,qh(Pe),jt,Ge),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)lt.setValue(O,"center",V.center);if(lt.setValue(O,"modelViewMatrix",V.modelViewMatrix),lt.setValue(O,"normalMatrix",V.normalMatrix),lt.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let wt=G.uniformsGroups;for(let Zt=0,Jn=wt.length;Zt<Jn;Zt++){let Jh=wt[Zt];pe.update(Jh,on),pe.bind(Jh,on)}}return on}function Up(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Fp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,F,q){let G=ze.get(E);if(G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;ze.get(E.texture).__webglTexture=F,ze.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let q=ze.get(E);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,q=0){H=E,K=F,ie=q;let G=null,V=!1,ue=!1;if(E){let de=ze.get(E);if(de.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,de.__webglFramebuffer),W.copy(E.viewport),he.copy(E.scissor),ge=E.scissorTest,fe.viewport(W),fe.scissor(he),fe.setScissorTest(ge),te=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(de.__hasExternalTextures)Ge.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(de.__boundDepthTexture!==Ve){if(Ve!==null&&ze.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Me=E.texture;if(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)ue=!0;let Fe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Fe[F]))G=Fe[F][q];else G=Fe[F];V=!0}else if(E.samples>0&&Ge.useMultisampledRTT(E)===!1)G=ze.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))G=Fe[q];else G=Fe;W.copy(E.viewport),he.copy(E.scissor),ge=E.scissorTest}else W.copy(We).multiplyScalar(Se).round(),he.copy(qe).multiplyScalar(Se).round(),ge=gt;if(q!==0)G=k;if(fe.bindFramebuffer(O.FRAMEBUFFER,G))fe.drawBuffers(E,G);if(fe.viewport(W),fe.scissor(he),fe.setScissorTest(ge),V){let de=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,de.__webglTexture,q)}else if(ue){let de=F;for(let Me=0;Me<E.textures.length;Me++){let Fe=ze.get(E.textures[Me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Me,Fe.__webglTexture,q,de)}}else if(E!==null&&q!==0){let de=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,q)}te=-1};function Zh(E){let F=ze.get(E);if(F.__readFormat!==E.format||F.__readType!==E.type)F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ct.textureFormatReadable(E.format),F.__typeReadable=Ct.textureTypeReadable(E.type);return F}if(this.readRenderTargetPixels=function(E,F,q,G,V,ue,Ce,de=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0)Me=Me[Ce];if(Array.isArray(Me))Me=Me[0];if(Me){let Fe=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Me);try{let Ve=E.textures[de],{format:et,type:Le}=Ve;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+de);let Qe=Zh(Ve);if(Qe.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=E.width-G&&(q>=0&&q<=E.height-V))O.readPixels(F,q,G,V,ne.convert(et),ne.convert(Le),ue)}finally{fe.bindFramebuffer(O.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,F,q,G,V,ue,Ce,de=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0)Me=Me[Ce];if(Array.isArray(Me))Me=Me[0];if(Me)if(F>=0&&F<=E.width-G&&(q>=0&&q<=E.height-V)){let Fe=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Me);let Ve=E.textures[de],{format:et,type:Le}=Ve;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+de);let Qe=Zh(Ve);if(Qe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Dt),O.bufferData(O.PIXEL_PACK_BUFFER,ue.byteLength,O.STREAM_READ),O.readPixels(F,q,G,V,ne.convert(et),ne.convert(Le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(O.READ_FRAMEBUFFER,Fe);let St=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ed(O,St,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Dt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ue),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Dt),O.deleteSync(St),ue}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,q=0){let G=Math.pow(2,-q),V=Math.floor(E.image.width*G),ue=Math.floor(E.image.height*G),Ce=F!==null?F.x:0,de=F!==null?F.y:0;Ge.setTexture2D(E,0),fe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Ce,de,V,ue),fe.unbindTexture()},this.copyTextureToTexture=function(E,F,q=null,G=null,V=0,ue=0){let Ce,de,Me,Fe,Ve,et,Le,Qe,Dt,St=E.isCompressedTexture?E.mipmaps[ue]:E.image;if(q!==null)Ce=q.max.x-q.min.x,de=q.max.y-q.min.y,Me=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,Ve=q.min.y,et=q.isBox3?q.min.z:0;else{let lt=Math.pow(2,-V);if(Ce=Math.floor(E.width*lt),de=Math.floor(E.height*lt),E.isDataArrayTexture)Me=St.depth;else if(E.isData3DTexture)Me=Math.floor(St.depth*lt);else Me=1;Fe=0,Ve=0,et=0}if(G!==null)Le=G.x,Qe=G.y,Dt=G.z;else Le=0,Qe=0,Dt=0;let _t=ne.convert(F.format),rn=ne.convert(F.type),Pe;if(F.isData3DTexture)Ge.setTexture3D(F,0),Pe=O.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ge.setTexture2DArray(F,0),Pe=O.TEXTURE_2D_ARRAY;else Ge.setTexture2D(F,0),Pe=O.TEXTURE_2D;fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let pn=fe.getParameter(O.UNPACK_ROW_LENGTH),ut=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),es=fe.getParameter(O.UNPACK_SKIP_PIXELS),on=fe.getParameter(O.UNPACK_SKIP_ROWS),jr=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,St.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,et);let Ii=E.isDataArrayTexture||E.isData3DTexture,ts=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let lt=ze.get(E),jt=ze.get(F),Fn=ze.get(lt.__renderTarget),wt=ze.get(jt.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Fn.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Zt=0;Zt<Me;Zt++){if(Ii)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,V,et+Zt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,ue,Dt+Zt);O.blitFramebuffer(Fe,Ve,Fe+Ce,Ve+de,Le,Qe,Le+Ce,Qe+de,O.DEPTH_BUFFER_BIT,O.NEAREST)}fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ze.has(E)){let lt=ze.get(E),jt=ze.get(F);fe.bindFramebuffer(O.READ_FRAMEBUFFER,B),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Fn=0;Fn<Me;Fn++){if(Ii)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,V,et+Fn);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,V);if(ts)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,ue,Dt+Fn);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,ue);if(V!==0)O.blitFramebuffer(Fe,Ve,Fe+Ce,Ve+de,Le,Qe,Le+Ce,Qe+de,O.COLOR_BUFFER_BIT,O.NEAREST);else if(ts)O.copyTexSubImage3D(Pe,ue,Le,Qe,Dt+Fn,Fe,Ve,Ce,de);else O.copyTexSubImage2D(Pe,ue,Le,Qe,Fe,Ve,Ce,de)}fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ts)if(E.isDataTexture||E.isData3DTexture)O.texSubImage3D(Pe,ue,Le,Qe,Dt,Ce,de,Me,_t,rn,St.data);else if(F.isCompressedArrayTexture)O.compressedTexSubImage3D(Pe,ue,Le,Qe,Dt,St.width,St.height,Me,_t,St.data);else O.texSubImage3D(Pe,ue,Le,Qe,Dt,Ce,de,Me,_t,rn,St);else if(E.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,ue,Le,Qe,Ce,de,_t,rn,St.data);else if(E.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,ue,Le,Qe,St.width,St.height,_t,St.data);else O.texSubImage2D(O.TEXTURE_2D,ue,Le,Qe,Ce,de,_t,rn,St);if(fe.pixelStorei(O.UNPACK_ROW_LENGTH,pn),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,es),fe.pixelStorei(O.UNPACK_SKIP_ROWS,on),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,jr),ue===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)O.generateMipmap(Pe);fe.unbindTexture()},this.initRenderTarget=function(E){if(ze.get(E).__webglFramebuffer===void 0)Ge.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Ge.setTextureCube(E,0);else if(E.isData3DTexture)Ge.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Ge.setTexture2DArray(E,0);else Ge.setTexture2D(E,0);fe.unbindTexture()},this.resetState=function(){K=0,ie=0,H=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}var I_=(e)=>440*2**((e-69)/12);class Jc{ctx;file;pass;level;bytes;next=0;buffer;loading=!1;constructor(e,t,n,i){this.ctx=e;this.file=n;this.pass=i;this.level=new GainNode(e,{gain:0}),this.level.connect(t),this.bytes=this.download(),this.bytes.catch(()=>{})}async download(){let e=await fetch(this.file);if(!e.ok)throw Error(`${this.file}: ${e.status}`);return e.arrayBuffer()}keepPlaying(){if(!this.buffer){if(this.loading)return;this.loading=!0,this.bytes.then((t)=>this.ctx.decodeAudioData(t)).then((t)=>{this.buffer=t,this.keepPlaying()},(t)=>{console.warn("music:",t.message),setTimeout(()=>{this.bytes=this.download(),this.loading=!1},8e3)});return}if(this.next>this.ctx.currentTime+3)return;this.next=Math.max(this.next,this.ctx.currentTime+.05);let e=new AudioBufferSourceNode(this.ctx,{buffer:this.buffer});e.connect(this.level),e.start(this.next),this.next+=this.pass}}class $c{music=!0;effects=!0;ctx;musicBus;effectBus;noise;town;summit;closeness=0;bed;carolBytes;carol;carolTurn=0;start(){if(this.ctx)return;let e=this.ctx=new AudioContext({sampleRate:32e3}),t=new DynamicsCompressorNode(e,{threshold:-14,ratio:4});t.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;this.musicBus=new GainNode(e,{gain:this.music?1:0}),this.effectBus=new GainNode(e,{gain:this.effects?1:0}),this.musicBus.connect(t),this.bed=new GainNode(e),this.bed.connect(this.musicBus),this.effectBus.connect(t);let i=new AudioBufferSourceNode(e,{buffer:this.noise,loop:!0}),s=new BiquadFilterNode(e,{type:"bandpass",frequency:340,Q:.6}),r=new GainNode(e,{gain:.022}),o=new OscillatorNode(e,{frequency:.07});o.connect(new GainNode(e,{gain:150})).connect(s.frequency),o.start(),i.connect(s).connect(r).connect(this.effectBus),i.start(),this.town=new Jc(e,this.bed,"music-box.mp3",98.18181818181819),this.blend(this.closeness),setInterval(()=>this.blend(this.closeness),1e3),document.addEventListener("visibilitychange",()=>void(document.hidden?e.suspend():e.resume()))}setMusic(e){this.music=e,this.fade(this.musicBus,e)}setEffects(e){this.effects=e,this.fade(this.effectBus,e)}footstep(e,t){if(!this.ctx||!this.effects)return;let{frequency:n,Q:i,length:s,gain:r}={snow:{frequency:1500,Q:.7,length:.17,gain:.032},stone:{frequency:620,Q:.9,length:.09,gain:.028},ice:{frequency:2700,Q:2.4,length:.1,gain:.02}}[e],o=this.ctx.currentTime;for(let[a,l]of[[0,1],[.075,.6]]){let c=new AudioBufferSourceNode(this.ctx,{buffer:this.noise,playbackRate:.8+Math.random()*.4}),h=new BiquadFilterNode(this.ctx,{type:"bandpass",frequency:n*(.85+Math.random()*.3),Q:i}),d=new GainNode(this.ctx,{gain:0}),u=o+a;d.gain.setValueAtTime(0,u),d.gain.linearRampToValueAtTime(r*l*(t?1.3:1),u+.012),d.gain.exponentialRampToValueAtTime(5e-4,u+s),c.connect(h).connect(d).connect(this.effectBus),c.start(u,Math.random()*1.5,s+.05)}}chime(){if(!this.ctx||!this.effects)return;[72,76,79,84,88].forEach((e,t)=>this.pluck(e,this.ctx.currentTime+t*.09,.05,this.effectBus))}prepareCarol(){if(this.carolBytes)return;this.carolBytes=fetch("holy-night.mp3").then((e)=>{if(!e.ok)throw Error(`holy-night.mp3: ${e.status}`);return e.arrayBuffer()}),this.carolBytes.catch(()=>{this.carolBytes=void 0})}async playCarol(e){let t=this.ctx;if(!t)return;this.stopCarol();let n=this.carolTurn;this.prepareCarol(),this.swell(!1);try{let i=await t.decodeAudioData((await this.carolBytes).slice(0));if(n!==this.carolTurn)return;this.setBed(0,0,.6);let s=new AudioBufferSourceNode(t,{buffer:i}),r=new GainNode(t,{gain:0});r.gain.setTargetAtTime(1,t.currentTime,.12),s.connect(r).connect(this.musicBus),s.start(t.currentTime+.02,e()+.02),this.carol={source:s,level:r}}catch(i){console.warn("music:",String(i))}}stopCarol(){if(this.carolTurn++,!this.ctx)return;this.setBed(1,this.carol?1.2:0,1.6),this.carol?.level.gain.setTargetAtTime(0,this.ctx.currentTime,.5),this.carol?.source.stop(this.ctx.currentTime+2.5),this.carol=void 0}setBed(e,t,n){let{gain:i}=this.bed,s=this.ctx.currentTime,r=i.value;i.cancelScheduledValues(s),i.setValueAtTime(r,s),i.setTargetAtTime(e,s+t,n)}swell(e){if(this.ctx&&this.music)this.musicBus.gain.setTargetAtTime(e?2:1,this.ctx.currentTime,1.6)}fade(e,t){if(this.ctx&&e)e.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.25)}blend(e){this.closeness=e;let t=this.ctx;if(!t||t.state!=="running")return;if(e>0)this.summit??=new Jc(t,this.bed,"choir.mp3",44.400000000000006);for(let[n,i]of[[this.town,1-e],[this.summit,e]]){if(!n)continue;if(i>0)n.keepPlaying();n.level.gain.setTargetAtTime(Math.sin(i*Math.PI/2),t.currentTime,.9)}}pluck(e,t,n,i){for(let[s,r,o]of[[1,1,1.9],[2.01,.3,.9],[5.4,.1,.25]]){let a=new OscillatorNode(this.ctx,{frequency:I_(e)*s}),l=new GainNode(this.ctx,{gain:0});l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n*r,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(l).connect(i),a.start(t),a.stop(t+o+.05)}}}function hi(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var st=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ot=(e,t,n)=>e+(t-e)*n,Te=(e,t,n)=>{let i=st((n-e)/(t-e));return i*i*(3-2*i)};function wi(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Oe(e,t,n=0){let i=Math.floor(e),s=Math.floor(t),r=e-i,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=(x)=>n>0?(x%n+n)%n:x,h=c(i),d=c(i+1),u=c(s),f=c(s+1);return ot(ot(wi(h,u),wi(d,u),a),ot(wi(h,f),wi(d,f),a),l)}function Kc(e,t){let n=Math.floor(e),i=Math.floor(t),s=1;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)s=Math.min(s,Math.hypot(n+o+wi(n+o+71,i+r)-e,i+r+wi(n+o,i+r+113)-t));return 1-s**1.7}function Mf(){let t=new Uint8Array(262144),n=(r,o,a,l,c)=>{let h=0,d=.5,u=0;for(let f=0,x=a;f<l;f++,x*=2)h+=d*Oe(r/256*x+c*x,o/256*x,x),u+=d,d*=.5;return h/u},i=(r,o)=>{let a=0;for(let[l,c]of[[6,.56],[13,.28],[29,.16]]){let h=r/256*l,d=o/256*l,u=Math.floor(h),f=Math.floor(d),x=2;for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){let p=(u+m+l)%l,M=(f+_+l)%l;x=Math.min(x,Math.hypot(u+m+wi(p+l*7,M)-h,f+_+wi(p,M+l*11)-d))}a+=c*(1-st(x)**1.5)}return st((a-.25)/.72)};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4;t[a]=n(o,r,4,5,0)*255,t[a+1]=n(o,r,16,4,3)*255,t[a+2]=wi(o+911,r+357)*255,t[a+3]=i(o,r)*255}let s=new $s(t,256,256);return s.wrapS=s.wrapT=Zs,s.magFilter=Sn,s.minFilter=Bi,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var L={plaster:0,snow:1,wood:2,window:3,ice:4,chrome:5,stone:6,foliage:7,glow:8,candy:9,far:10,fir:11},Ne={twinkle:0,chase:1,ball:2,tree:3,lantern:4,far:5,farChase:6,smoke:7},Re=[[1,.22,.025],[1,.27,.035],[1,.17,.015],[1,.36,.08]],vt=[[1,.08,.4],[.1,.28,1],[1,.3,.05],[.48,.1,1],[.06,.85,.3],[1,.1,.28]],Tt=[[.35,.75,1],[.6,.85,1],[.3,.55,1]],C=(e,t,n)=>new D(e,t,n);function L_(e){let t=(n,i)=>Array.from({length:n},(s,r)=>[r*i,(r+1)*i-1]);if(e instanceof en)return t(e.parameters.heightSegments+1,e.parameters.widthSegments+1);if(e instanceof Pt)return t(e.parameters.heightSegments+1,e.parameters.radialSegments+1);if(e instanceof qn){let{points:n,segments:i}=e.parameters;return n.map((s,r)=>[r,i*n.length+r])}return e.userData.stride?t(e.getAttribute("position").count/e.userData.stride,e.userData.stride):[]}class Zn{landmark;pos=[];nor=[];col=[];uv=[];info=[];idx=[];fineIdx=[];trim=!1;bPos=[];bCol=[];bInfo=[];bBob=[];lights=[];rnd;stack=[];bob=[0,0];constructor(e,t=!1){this.landmark=t;this.rnd=hi(e)}within(e,t){this.stack.push(e instanceof Ae?(n)=>void n.applyMatrix4(e):e),t(),this.stack.pop()}fine(e){let t=this.trim;this.trim=!0,e(),this.trim=t}floating(e,t,n){this.bob=[e,t],n(),this.bob=[0,0]}toWorld(e){for(let t=this.stack.length-1;t>=0;t--)this.stack[t](e);return e}mesh(e,t,n,i=0){let s=e.getAttribute("position"),r=e.getAttribute("uv"),o=C(0,0,0);for(let d=0;d<s.count;d++)this.toWorld(o.fromBufferAttribute(s,d)),s.setXYZ(d,o.x,o.y,o.z);e.computeVertexNormals();let a=e.getAttribute("normal"),l=C(0,0,0);for(let[d,u]of L_(e)){if(o.fromBufferAttribute(s,d).distanceToSquared(l.fromBufferAttribute(s,u))>1e-6)continue;o.fromBufferAttribute(a,d).add(l.fromBufferAttribute(a,u)).normalize(),a.setXYZ(d,o.x,o.y,o.z),a.setXYZ(u,o.x,o.y,o.z)}let c=this.pos.length/3;for(let d=0;d<s.count;d++)this.pos.push(s.getX(d),s.getY(d),s.getZ(d)),this.nor.push(a.getX(d),a.getY(d),a.getZ(d)),this.col.push(t[0],t[1],t[2]),this.uv.push(r?r.getX(d):0,r?r.getY(d):0),this.info.push(n,this.bob[0],this.bob[1],i);e.computeBoundingSphere();let h=this.trim||e.boundingSphere.radius<.62?this.fineIdx:this.idx;if(e.index)for(let d=0;d<e.index.count;d++)h.push(c+e.index.getX(d));else for(let d=0;d<s.count;d++)h.push(c+d);e.dispose()}box(e,t,n,i,s,r,o,a,l=1.3){let c=(d)=>Math.max(1,Math.min(10,Math.round(d/l))),h=new oi(e,t,n,c(e),c(t),c(n));h.translate(i,s+t/2,r),this.mesh(h,o,a)}sheet(e,t,n,i,s,r=0){let o=[],a=[],l=[];for(let d=0;d<=t;d++)for(let u=0;u<=e;u++)o.push(...n(u/e,d/t)),a.push(u/e,d/t);let c=(d,u)=>Math.abs(o[d*3]-o[u*3])+Math.abs(o[d*3+1]-o[u*3+1])+Math.abs(o[d*3+2]-o[u*3+2])<1e-6;for(let d=0;d<t;d++)for(let u=0;u<e;u++){let f=d*(e+1)+u,x=f+e+1;if(!c(f,f+1))l.push(f,f+1,x);if(!c(x,x+1))l.push(f+1,x+1,x)}let h=new ht;h.setAttribute("position",new it(o,3)),h.setAttribute("uv",new it(a,2)),h.setIndex(l),h.userData.stride=e+1,this.mesh(h,i,s,r)}ball(e,t,n,i,s,r,o=12,a=1){let l=new en(e,o,Math.round(o*.7));l.scale(1,a,1),l.translate(t,n,i),this.mesh(l,s,r)}tube(e,t,n,i,s=6,r=e.length*3){this.mesh(new ai(new Ln(e),r,t,s),n,i)}rod(e,t,n,i,s,r=4){this.mesh(new ai(new Pr(e,t),Math.max(1,Math.round(e.distanceTo(t)/1.5)),n,r),i,s)}bulb(e,t,n,i=Ne.twinkle,s=this.rnd(),r=1){let o=this.toWorld(e.clone());if(this.bPos.push(o.x,o.y,o.z),this.bCol.push(t[0],t[1],t[2]),this.bInfo.push(n,s,i),this.bBob.push(this.bob[0],this.bob[1]),r>0)this.pushLight(o,t,n*r)}light(e,t,n){this.pushLight(this.toWorld(e.clone()),t,n)}pushLight(e,t,n){this.lights.push(e.x,e.y,e.z,t[0]*n,t[1]*n,t[2]*n)}pick(e){return e[Math.floor(this.rnd()*e.length)]}garland(e,t={}){let{density:n=9,spread:i=.13,size:s=.08,colors:r=Re,leafy:o=!0,kind:a=Ne.twinkle}=t,l=new Ln(e,!1,"centripetal"),c=l.getLength();if(o)this.fine(()=>this.mesh(new ai(l,Math.max(2,Math.round(c/.7)),i*.75,4),[.012,.03,.028],L.foliage));let h=Math.round(c*n);for(let d=0;d<h;d++){let u=(d+this.rnd()*.8)/h,f=l.getPoint(Math.min(1,u)),x=this.rnd()*Math.PI*2,_=i*(.75+this.rnd()*.6);f.add(C(Math.cos(x)*_,Math.sin(x)*_,Math.abs(Math.sin(x*1.7))*_));let m=this.rnd()<.05?1.9:1;this.bulb(f,this.pick(r),s*(.75+this.rnd()*.5)*m,a,a===Ne.chase?u:this.rnd())}}wire(e,t,n,i={}){let{density:s=4,size:r=.135,colors:o=Re,drops:a=!1}=i,l=(d)=>e.clone().lerp(t,d).add(C(0,-n*4*d*(1-d),0)),c=e.distanceTo(t);this.mesh(new ai(new Ln([0,.17,.33,.5,.67,.83,1].map(l)),14,.02,3),[.01,.01,.015],L.wood);let h=Math.round(c*s);for(let d=0;d<=h;d++){let u=l(d/h);if(u.y-=.09,this.bulb(u,this.pick(o),r),a&&d%4===2){let f=2+Math.floor(this.rnd()*3);for(let _=1;_<=f;_++)this.bulb(u.clone().add(C(0,-.2*_,0)),this.pick(o),r*.55);let x=u.clone().add(C(0,-.2*f-.24,0));this.mesh(new Lr(.1).scale(.7,1.5,.7).translate(x.x,x.y,x.z),[.5,.68,1],L.glow)}}}}var Ti=(e)=>6.1+e*4*1.9,be={stars:0,lit:6.1,wave:Ti(1),writing:Ti(2),fireworks:Ti(4),gifts:Ti(7),landing:Ti(8)-.6,boarding:Ti(9)-2.8,ride:Ti(9),moon:Ti(15),end:Ti(17)+1.2};var Qc=[.62,.72,.95],Ai=[.5,.018,.02],Or=[.95,.52,.12],N_=[[Ai,Or],[[.03,.2,.09],Ai],[[.05,.09,.36],[.75,.8,.95]],[Or,Ai],[[.65,.7,.85],Ai],[[.24,.04,.26],Or]];function ia(e,t,n,i,s){for(let r=0;r<5;r++)e.mesh(new Rt(s*.26,s,4).translate(0,s*.5,0).rotateZ(r*Math.PI*2/5).translate(t,n,i),[1,.62,.22],L.glow);e.bulb(C(t,n,i+s*.2),[1,.66,.28],s*1.8,Ne.twinkle,.5,.4)}function Ri(e,t,n,i,s,r){let[o,a]=e.pick(N_),l=s*(.55+e.rnd()*.6);e.within(new Ae().makeRotationY(r).setPosition(t,n,i),()=>{e.box(s,l,s,0,0,0,o,L.plaster,9),e.box(s*1.05,l*.16,s*1.05,0,l*.9,0,o,L.plaster,9),e.box(s*1.07,l*1.07,s*.16,0,0,0,a,L.chrome,9),e.box(s*.16,l*1.07,s*1.07,0,0,0,a,L.chrome,9),Sf(e,0,l*1.12,0,s*.3,a)})}function Sf(e,t,n,i,s,r){for(let o of[-1,1])e.mesh(new Ft(s*.62,s*.2,5,10).scale(1,.62,1).rotateZ(o*.35).translate(t+o*s*.72,n+s*.2,i),r,L.plaster),e.rod(C(t,n,i),C(t+o*s*.9,n-s*1.15,i),s*.13,r,L.plaster);e.ball(s*.27,t,n+s*.1,i,r,L.plaster,6)}function bf(e,t,n,i,s){let r=e.pick([Ai,Ai,[.03,.2,.09]]);e.tube([C(t,n-.1*s,i),C(t,n-.55*s,i),C(t+.05*s,n-.85*s,i),C(t+.38*s,n-.98*s,i)],.15*s,r,L.plaster,8,12),e.ball(.16*s,t+.38*s,n-.98*s,i,Qc,L.plaster,8),e.mesh(new Pt(.2*s,.2*s,.2*s,10).translate(t,n-.1*s,i),Qc,L.snow)}function Ef(e,t,n,i,s){e.mesh(new Ft(s,s*.24,7,22).translate(t,n,i),[.018,.075,.04],L.foliage);for(let r=0;r<26;r++){let o=r/26*Math.PI*2,a=s*(.9+.2*(r%2));if(r%4===0)e.ball(s*.1,t+Math.cos(o)*s,n+Math.sin(o)*s,i+s*.24,Ai,L.chrome,7);e.bulb(C(t+Math.cos(o)*a,n+Math.sin(o)*a,i+s*.25),e.pick(Re),.08)}Sf(e,t,n-s,i+s*.3,s*.42,Ai)}function wf(e,t,n,i,s){let r=s*.34,o=12,a=(l)=>r*(1-l)**.95+.22;e.rod(C(t,n,i),C(t,n+s*.95,i),s*.02,[.05,.03,.025],L.wood,8);for(let l=0;l<12;l++){let c=l/12,h=a(c),d=n+s*(.09+c*.85),u=s*.17*(1-c*.35),f=Math.round(24-c*13),x=(p,M,S)=>(b,R)=>{let T=p+(M-p)*R,g=-b*Math.PI*2+l*.7,v=Math.sin(b*Math.PI*2*f),A=h*(1-T)*(1+.11*v*(1-T)+.12*(Oe(b*40,l*3)-.5));return[t+Math.cos(g)*A,d+S+u*T**.8-.05*h*v*(1-T)-.1*h*(1-T)**3,i+Math.sin(g)*A]};e.sheet(f*6,4,x(0,1,0),[.022,.125,.062],L.foliage),e.sheet(f*6,1,x(.01,.065+.03*(l%2),.06),Qc,L.snow);let _=Array.from({length:f*2+1},(p,M)=>{let S=M/(f*2)*Math.PI*2;return C(t+Math.cos(S)*h*1.03,d-.07*h+(M%2?-.26:.12),i+Math.sin(S)*h*1.03)});e.garland(_,{density:5.6,spread:.07,size:.13,leafy:!1,colors:[...Re,Re[3],Tt[1]]});let m=Math.round(24*(1-c)+4);for(let p=0;p<m;p++){let M=(p+e.rnd()*.5)/m*Math.PI*2,S=e.rnd()*.3,b=e.pick([[.85,.03,.03],[.85,.03,.03],Or,Or,[.75,.8,.95],[.06,.2,.7]]);e.ball(.24+e.rnd()*.2,t+Math.cos(M)*h*(1.02-S),d+u*S-.22,i+Math.sin(M)*h*(1.02-S),b,L.chrome,9)}}e.sheet(190,1,(l,c)=>{let h=l*Math.PI*2*5.2,d=a(.03+l*.85)+.22;return[t+Math.cos(h)*d,n+s*(.1+l*.78)+c*.42+.12*Math.sin(l*190),i+Math.sin(h)*d]},[.8,.04,.035],L.plaster),ia(e,t,n+s*1.02,i,s*.07),e.mesh(new Pt(r*.6,r*.86,.35,36).translate(t,n+.15,i),Ai,L.plaster);for(let l=0;l<34;l++){let c=l/34*Math.PI*2+e.rnd()*.15,h=r*(.62+.36*(l%3)*.5);Ri(e,t+Math.cos(c)*h,n+.1,i+Math.sin(c)*h,.6+e.rnd()*.65,e.rnd()*3)}}var jc={M:{w:1.95,strokes:[[[-.1,.1],[.15,0],[.4,.8],[.62,2],[.75,1.2],[.95,.1],[1.2,1],[1.5,2],[1.55,1],[1.7,.1],[1.98,.1]]]},C:{w:1.42,strokes:[[[1.35,1.6],[1.1,2],[.6,1.85],[.2,1.1],[.3,.3],[.8,-.02],[1.2,.05],[1.45,.12]]]},e:{w:.8,strokes:[[[0,.1],[.35,.35],[.62,.7],[.45,1],[.18,.8],[.15,.35],[.4,0],[.8,.12]]]},r:{w:.95,strokes:[[[0,.1],[.25,.6],[.32,1.05],[.42,.86],[.7,.88],[.66,.5],[.7,.06],[.96,.12]]]},y:{w:1,strokes:[[[0,.1],[.2,.95],[.22,.4],[.42,.05],[.7,.3],[.85,.95],[.76,0],[.5,-.85],[.15,-.8],[.35,-.3],[1.05,.2]]]},h:{w:1.15,strokes:[[[0,.1],[.4,1.1],[.55,1.95],[.32,1.9],[.24,1],[.22,0]],[[.22,0],[.35,.75],[.62,1],[.78,.7],[.78,.2],[.93,0],[1.15,.12]]]},i:{w:.62,strokes:[[[0,.1],[.25,.95],[.25,.3],[.38,0],[.62,.12]],[[.3,1.42],[.34,1.46]]]},s:{w:.92,strokes:[[[0,.1],[.35,.6],[.5,1.08],[.55,.65],[.7,.25],[.45,0],[.12,.1]],[[.45,0],[.92,.12]]]},t:{w:.75,strokes:[[[0,.1],[.35,1],[.42,1.7],[.36,.6],[.45,.03],[.75,.12]],[[.1,1.22],[.7,1.32]]]},m:{w:1.5,strokes:[[[0,.1],[.2,.98],[.2,0]],[[.2,0],[.32,.75],[.5,1],[.64,.7],[.62,0]],[[.62,0],[.75,.75],[.94,1],[1.08,.7],[1.08,.2],[1.22,0],[1.5,.12]]]},a:{w:1.15,strokes:[[[0,.1],[.14,.35]],[[.76,.85],[.45,1],[.15,.6],[.25,.08],[.55,.1],[.78,.85],[.8,.25],[.93,0],[1.15,.12]]]}};function sa(e,t){let n=-t*[...e].reduce((i,s)=>i+jc[s].w,0)/2;return[...e].flatMap((i)=>{let s=n;return n+=jc[i].w*t,jc[i].strokes.map((r)=>r.map(([o,a])=>C(s+o*t,a*t,0)))})}function eh(e,t,n,i,s,r){for(let o of sa(t,r)){let a=o.map((l)=>l.add(C(n,i,s)));e.mesh(new ai(new Ln(a,!1,"centripetal"),a.length*4,.075,4),[1,.5,.16],L.glow),e.garland(a,{density:5.5,spread:.02,size:.3,leafy:!1,colors:[[1,.5,.17],[1,.58,.24]]})}}var Bt={x:0,z:-140,r:19},Rf={x:16,z:-161},ui={z:-280,rx:62,rz:67},gn={from:-210,to:-350,height:14,half:2.5},_s={y:78,z:-284},Hi={x:0,y:97,z:-284,yaw:Math.PI-.3,scale:1.06},nt={y:16,z:-392,r:26},zr={y:-16,z:-548,h:98,r:34},pt={x:0,z:-500,r:26,half:2,base:14.4},Be={x:-6.4,y:88,z:-473,r:8.6},Cf=[[-15,7,-186,1.05,.7],[14,11,-192,1.15,-.6],[-26,17,-204,1.5,.5],[25,21,-210,1.35,-.9],[-11,25,-214,1.1,.2],[9,34,-222,1.35,-.2],[-38,31,-222,1.7,.7],[40,36,-226,1.8,-.7],[-23,42,-236,1.25,.3],[27,9,-178,.9,-1],[-33,11,-176,1,1],[52,18,-196,1.4,-1]],Pf=[[-44,8,-532,2.1],[46,20,-540,2.3],[-58,40,-560,2.4],[30,-2,-510,1.5],[-26,-4,-508,1.4],[62,48,-575,2.6]],Tf={x:.8,z:7},Xt=[{name:"전구 거리",x:Tf.x,z:Tf.z,yaw:.16,pitch:.23},{name:"광장의 큰 트리",x:0,z:-112,yaw:-.08,pitch:.34},{name:"떠오른 집들",x:0,z:-166,yaw:.1,pitch:.28},{name:"거꾸로 매달린 마을",x:0,z:-262,yaw:0,pitch:.62},{name:"장식볼 속 마을",x:0,z:-357,yaw:0,pitch:.28},{name:"끝없는 설원",x:17,z:-446,yaw:-Math.PI/2+.12,pitch:.24},{name:"빛의 나무",x:0,z:-467,yaw:0,pitch:.34},{name:"꿈의 꼭대기",x:Be.x+1.6,z:Be.z+7.3,yaw:.3,pitch:.12}];function Wt(e){return e<0&&e>-120?-3.6*Math.sin(-e/120*Math.PI)*Te(0,40,-e):0}function Gi(e,t){let n=Math.hypot(e/ui.rx,(t-ui.z)/ui.rz);return 1-Te(.94,1,n+(Oe(e*.12,t*.12)-.5)*.06)}function Vi(e,t){let n=Math.abs(e-Wt(t))+(Oe(e*.5,t*.3)-.5)*.9,i=t>-124?4.1:2.4,s=t>-432?1-Te(i-.7,i+.7,n):0,r=1-Te(Bt.r-3,Bt.r,Math.hypot(e-Bt.x,t-Bt.z));return Math.max(s,r,Gi(e,t))}function ys(e,t){return Te(-372,-418,t)*Te(12,34,e)}function Ze(e,t){let n=Vi(e,t),i=Math.abs(e-Wt(t)),s=Te(-150,-175,t),r=.12+.2*Te(4,6,i)+(Oe(e*.55,t*.55)-.4)*.3+Oe(e*.09+5,t*.09)*2.4*s*Te(3,16,i),o=1-Te(nt.r-8,nt.r+4,Math.hypot(e,t-nt.z)),a=Te(-200,-225,t)*(1-Te(-335,-355,t)),l=ot(27,64,a),c=ys(e,t),h=(1-c)*Te(l,l+52,Math.abs(e))*(10+Oe(e*.035,t*.035)*23+Oe(e*.09+7,t*.09)*7+Oe(e*.24,t*.24+4)*2.2+Oe(e*.6,t*.6)*.5),d=Te(34,70,t)*(10+Oe(e*.05,t*.05)*16),u=Te(14,70,e),f=14*Te(ot(-424,-345,u),ot(-450,-400,u),t),x=c>0?c*((Oe(e*.045+9,t*.045)-.5)*2.2+Kc(e*.36,t*.36)*.8+Kc(e*.95,t*.95)*.34):0,_=-48*Te(ot(-486,-900,Te(38,90,e)),ot(-506,-950,Te(38,90,e)),t+(Oe(e*.1,3)-.5)*12);return(1-n)*(r*(1-o)+.12*o)+Math.max(h,d)+f+x+_}function Ms(e){let t=(e-gn.from)/(gn.to-gn.from);return t<=0||t>=1?0:gn.height*Math.sin(t*Math.PI)**1.15+.06}var Br=[[14,7.6],[-112,7.6],[-122,14],[-140,21],[-160,17],[-176,24],[-214,26],[-236,40],[-280,54],[-324,40],[-346,24],[-372,26],[-412,24],[-428,13],[-478,11]];function If(e){for(let t=1;t<Br.length;t++){let[n,i]=Br[t];if(e>=n){let[s,r]=Br[t-1];return ot(r,i,st((s-e)/(s-n)))}}return Br[Br.length-1][1]}function D_(e){return If(e)+60*Te(-426,-440,e)}var Af={max:12,min:-476},ra=Math.PI*2;function oa(e){return{x:pt.x-Math.sin(e)*pt.r,y:ot(pt.base,Be.y,e/ra),z:pt.z+Math.cos(e)*pt.r}}function Lf(e,t){let n=e-pt.x,i=t-pt.z,s=(Math.atan2(-n,i)+ra)%ra;return{y:ot(pt.base,Be.y,s/ra),off:Math.hypot(n,i)-pt.r}}var th=(e,t)=>Math.hypot(e-Be.x,t-Be.z);function Wi(e,t,n){let i=Ze(e,t),s=(o)=>{if(o>i&&o<=n+.8)i=o};if(Math.abs(e)<gn.half+.1)s(Ms(t));let r=Lf(e,t);if(Math.abs(r.off)<pt.half)s(r.y);if(th(e,t)<Be.r)s(Be.y);return i}function Nf(e,t){let n=Lf(e.x,e.z),i=Math.abs(e.y-n.y)<1.4&&Math.abs(n.off)<pt.half+1,s=e.y>Be.y-1.2;if(s||i&&e.y>Ze(e.x,e.z)+.7){if(s&&th(e.x,e.z)<Be.r-.7)return;if(i){let l=(pt.r+st(n.off,.5-pt.half,pt.half-.5))/(pt.r+n.off);e.x=pt.x+(e.x-pt.x)*l,e.z=pt.z+(e.z-pt.z)*l;return}let a=(Be.r-.7)/th(e.x,e.z);e.x=Be.x+(e.x-Be.x)*a,e.z=Be.z+(e.z-Be.z)*a;return}e.z=st(e.z,Af.min,Af.max),e.x=st(e.x,Wt(e.z)-If(e.z),Wt(e.z)+D_(e.z));let r=Ms(e.z),o=gn.half-.4;if(r>.5&&e.y>r-.9&&Math.abs(t)<=gn.half)e.x=st(e.x,-o,o);else if(r>.7&&r<2.3&&Math.abs(e.x)<gn.half+.5)e.x=Math.sign(t||1)*(gn.half+.5)}var Xi=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
  // Someone the visitor walks right through draws aside instead of filling the picture.
  p = mix(instanceMatrix[3].xyz, p, smoothstep(0.45, 1.0, distance(instanceMatrix[3].xz, uEye.xz)));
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
`,qi=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
  return unit(n + vec3(-dx, 0.0, -dy) * amount);
}

void main() {
  float mat = floor(vMat.x + 0.5);
  vec3 N = unit(vNor) * (gl_FrontFacing ? 1.0 : -1.0);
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
    float f = rimOf(abs(dot(N, V)), 2.4);
    emit += vec3(0.05, 0.19, 0.42) * (0.20 + 1.5 * f) + vec3(0.12, 0.34, 0.60) * smoothstep(0.035, 0.0, abs(vein - 0.5)) * 0.5;
    rim = 0.5;
  } else if (mat == 5.0) {
    vec3 r = reflect(-V, N);
    float f = 0.25 + 0.75 * rimOf(max(dot(N, V), 0.0), 3.0);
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
    lit += alb * flashAt(vPos, N) * 0.8;
    float mist = clamp(vMat.y + 0.45 * exp(-max(vPos.y, 0.0) * 0.045), 0.0, 0.96);
    gl_FragColor = vec4(mix(lit, skyBase(d) * 1.25, mist), 1.0);
    return;
  }

  float moon = max((dot(N, uMoon) + moonWrap) / (1.0 + moonWrap), 0.0);
  vec3 ambient = mix(vec3(0.006, 0.009, 0.030), vec3(0.016, 0.032, 0.105), N.y * 0.5 + 0.5) * (mat == 6.0 ? 2.6 : 1.0);
  float fres = rimOf(max(dot(N, V), 0.0), 3.0);
  vec3 gold = vec3(0.95, 0.38, 0.12) * max(dot(N, uSun), 0.0) * sunReach(vPos);
  vec3 c = alb * (ambient + vec3(0.10, 0.19, 0.46) * moon + gold + glow) + emit;
  c += vec3(0.05, 0.10, 0.28) * fres * rim * (0.35 + 0.65 * max(N.y, 0.0));
  c += alb * flashAt(vPos, N) * 1.3;
  // Smoothed edges can carry vertex light a little below zero, which the film curve would turn into white specks.
  gl_FragColor = vec4(max(applyFog(c, vPos), 0.0), 1.0);
}
`,Df=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
`,Uf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
  vec3 N = unit(vNor + vec3(-g0.x, 0.0, -g0.y) * 4.0 + vec3(-g1.x, 0.0, -g1.y) * 5.0 * (0.25 + 0.75 * near) * (1.0 - 0.65 * smoothstep(-396.0, -430.0, vPos.z)));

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

  float fres = rimOf(max(V.y, 0.0), 3.0);
  vec3 stone = vec3(0.022, 0.028, 0.050) * (0.4 + 1.2 * c1) * (ambient * 3.0 + vGlow * 1.3 + vec3(0.10, 0.2, 0.5) * moon);
  float puddle = 0.45 + 0.55 * smoothstep(0.62, 0.40, texture2D(uNoise, q * 0.19 + 0.21).a);
  vec3 roadCol = stone + refl * (0.30 + 0.95 * fres) * puddle;

  float vein = abs(texture2D(uNoise, q * 0.045).r - 0.5) + 0.35 * abs(texture2D(uNoise, q * 0.21).a - 0.5);
  float crack = smoothstep(0.020, 0.0, vein) * (0.3 + 0.7 * near);
  float frost = smoothstep(0.52, 0.72, texture2D(uNoise, q * 0.06 + 0.5).a) * 0.35;
  vec3 iceCol = vec3(0.004, 0.014, 0.040) + refl * (0.36 + 0.72 * fres) * (1.0 - frost * 0.6);
  iceCol += vec3(0.10, 0.22, 0.45) * crack * 0.45 + snowCol * frost * 0.55;

  vec3 c = mix(mix(roadCol, iceCol, ice), snowCol, snow);
  c += mix(vec3(0.03), vec3(0.50, 0.55, 0.65), snow) * flashAt(vPos, N) * 1.1;
  gl_FragColor = vec4(max(applyFog(c, vPos), 0.0), 1.0);
}
`,aa=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
/** Width of the bulb in pixels. */
varying float vPx;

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
      pulse *= 1.0 + 4.0 * smoothstep(0.0, 0.4, age) * exp(-age * 1.9) * uWave.y;
    }
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  // The sprite is wider than the bulb so the halo has room; tiny sprites trade size for brightness.
  float px = size * 3.4 * uPixels / max(-mv.z, 0.1);
  vPx = clamp(px, 1.6, uPixels * LARGEST);
  float keep = min(1.0, px / vPx);
  gl_PointSize = max(vPx, 4.0);
  // A sprite is dropped whole once its centre leaves the picture, so it fades out just before.
  vec2 room = (1.0 - abs(gl_Position.xy) / max(gl_Position.w, 0.001)) * uPixels / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  float inside = smoothstep(0.0, 0.4 * vPx, min(room.x, room.y));
  float haze = exp(-pow(length(p - uEye) * uFog, 1.35) * 0.55);
  if (kind > 3.5) haze = max(haze, 0.62);
  float clip = uMirror > 0.5 && p.y < 0.0 ? 0.0 : 1.0;
  // From the summit the far town may shine brighter than its size allows.
  vSoft = step(6.5, kind);
  vCol = tint * uBoost * pulse * mix(keep * keep, keep * 1.15, uReveal) * haze * clip * inside;
}
`,Qs=`
precision highp float;
varying vec3 vCol;
varying float vSoft;
varying float vPx;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float fade = 1.0 - d;
  // A core of a pixel or two would flare and vanish as it slides across the pixel grid.
  // Never narrower than a pixel, and dimmer in return, it gives the same light at every place.
  float wide = 0.5 * vPx;
  float r = d * max(wide, 2.0);
  float spread = 0.029 * wide * wide + 0.36;
  float core = 0.0277 * wide * wide / spread * exp(-0.5 * r * r / spread);
  float blur = sqrt(r * r + 0.5) / wide;
  float halo = max(0.0, 1.0 - blur) * max(0.0, 1.0 - blur) * exp(-blur * 3.6);
  vec3 c = vCol * vec3(1.0, 0.80, 0.55) * halo * 0.80 + (vCol * 1.8 + vec3(0.30, 0.20, 0.06) * dot(vCol, vec3(0.5))) * core;
  gl_FragColor = vec4(mix(c, vCol * fade * fade * min(1.0, vPx * vPx / 16.0), vSoft), 1.0);
}
`,Ff=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,la=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
/** 1 while the cloud behind the fireworks is drawn aside. */
uniform float uClear;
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
  e = max(e, mound(q, vec2(0.500, 0.105), vec2(0.060, 0.045)) - 1.7 * uClear);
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
  cover = painted.a;
#endif
#ifndef SKY_BAKE
  c += uFlash * (0.022 + 0.08 * cover) * smoothstep(-0.3, 0.9, dot(d, vec3(0.0, 0.46, 0.89)));
  if (uMeteor > 0.0) {
    vec3 ab = uMeteorHead - uMeteorTail;
    float t = clamp(dot(d - uMeteorTail, ab) / dot(ab, ab), 0.0, 1.0);
    float far = length(d - uMeteorTail - ab * t);
    c += vec3(0.85, 0.93, 1.0) * uMeteor * t * t * (smoothstep(0.0028, 0.0, far) * 2.6 + exp(-far * 210.0) * 0.5);
  }
#endif
  gl_FragColor = vec4(c, cover * 0.96);
}
`,Of=`
varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vNor = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Bf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
  vec3 N = unit(vNor) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(uEye - vPos);
  float f = min(rimOf(abs(dot(N, V)), 3.4), 0.55);
  vec3 r = reflect(-V, N);
  float streak = texture2D(uNoise, vec2(r.x * 0.35 + r.z * 0.2, r.y * 1.1)).r;
  float lights = smoothstep(0.66, 0.78, texture2D(uNoise, r.xz * 0.8 + r.y * 0.6).g) * smoothstep(0.5, -0.1, r.y);
  vec3 c = vec3(0.10, 0.24, 0.55) * f * 0.42;
  c += vec3(0.55, 0.20, 0.45) * pow(f, 3.0) * 0.22;
  c += vec3(0.05, 0.10, 0.22) * smoothstep(0.50, 0.75, streak) * 0.22;
  c += vec3(1.0, 0.36, 0.08) * lights * 0.05;
  c += vec3(0.8, 0.92, 1.0) * pow(max(dot(r, uMoon), 0.0), 260.0) * 3.5;
  // Walking through the glass, it thins out instead of flashing past in one frame.
  c *= smoothstep(0.5, 6.0, length(vPos - uEye));
  gl_FragColor = vec4(c * exp(-pow(length(vPos - uEye) * uFog, 1.35) * 0.6), 1.0);
}
`,zf=`
uniform vec3 uAt;
uniform float uTilt;
uniform float uSize;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  float s = sin(uTilt), c = cos(uTilt);
  vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * uSize;
  vec4 mv = viewMatrix * vec4(uAt, 1.0);
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
}
`,kf=`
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
`,Hf=`
uniform float uTime;
uniform float uPixels;
uniform float uLife;
uniform float uSize;
/** Share of the grains that are mint instead of gold. */
uniform float uMint;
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
  // A slow swell: hard sparks this close to the visitor read as flicker.
  float glitter = 0.72 + 0.28 * sin(aSeed * 57.0 + uTime * (1.5 + aSeed * 2.0));
  live *= smoothstep(0.0, 0.12, age) * smoothstep(0.8, 3.0, -mv.z);
  vCol = mix(vec3(1.0, 0.70, 0.26), vec3(0.45, 1.0, 0.92), step(1.0 - uMint, aSeed)) * live * glitter * 1.5;
}
`,Gf=`
precision highp float;
varying vec3 vCol;
void main() {
  vec2 q = min(abs(gl_PointCoord - 0.5) * 2.0, 1.0);
  float d = length(q);
  float cross = max(0.0, 1.0 - q.x * 7.0) * (1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * (1.0 - q.x);
  gl_FragColor = vec4(vCol * (smoothstep(0.55, 0.0, d) + cross * 0.8), 1.0);
}
`,Vf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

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
`,Wf=`
precision highp float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.42, 0.56, 0.86) * smoothstep(1.0, 0.1, d) * vAlpha * 0.75, 1.0);
}
`,ca=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Xf=`
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uFirst;
varying vec2 vUv;
vec3 tap(vec2 o) {
  vec3 c = texture2D(uMap, vUv + o * uTexel).rgb;
  // False for a broken pixel as well as for an endless one.
  c = c.r + c.g + c.b < 1e4 ? clamp(c, 0.0, 24.0) : vec3(0.0);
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
`,qf=`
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
`,Yf=`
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
  c = c.r + c.g + c.b < 1e4 ? max(c, 0.0) : vec3(0.0);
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
`,Zf=`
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
`,Jf=`
uniform float uTime;
uniform float uPixels;
/** Burst point and launch time of each slot. */
uniform vec4 uShell[SLOTS];
/** Colour and rise time of each slot. */
uniform vec4 uTint[SLOTS];
/** Second colour and shape of each slot: flower, willow, ring, heart, star, twice, falls. */
uniform vec4 uHeart[SLOTS];
uniform float uReach[SLOTS];
/** two directions, a random number, and the place on the comet's tail */
attribute vec4 aSeed;
attribute float aSlot;
varying vec3 vCol;

const float TURN = 6.2831853;
vec3 ball(float u, float v) { float y = v * 2.0 - 1.0; float r = sqrt(1.0 - y * y); return vec3(cos(u * TURN) * r, y, sin(u * TURN) * r); }

void main() {
  int slot = int(aSlot + 0.5);
  vec4 shell = uShell[slot];
  vec4 tint = uTint[slot];
  vec4 heart = uHeart[slot];
  float reach = uReach[slot];
  int form = int(heart.w + 0.5);
  float dice = aSeed.z;
  float tail = aSeed.w;
  float age = uTime - shell.w;
  float burst = age - tint.w - tail * 0.075;
  vec3 p = shell.xyz;
  vec3 col = tint.rgb;
  float bright = 0.0;
  float size = 0.95 - tail * 0.16;
  if (age > 0.0 && age < tint.w) {
    // The rocket: a few sparks strung out behind the head.
    float t = max(0.0, age - dice * 0.28) / tint.w;
    p.y -= 62.0 * (1.0 - t) * (1.0 - t);
    p.x += sin(t * 9.0 + shell.x) * 0.5;
    bright = step(dice, 0.12) * step(tail, 0.5) * (1.0 - dice * 7.0) * 0.9;
    col = vec3(1.0, 0.6, 0.25);
  } else if (tint.w <= age && burst >= 0.0 && burst < 5.0) {
    vec3 dir = ball(aSeed.x * 37.0, aSeed.y);
    float drag = 2.5, fall = 3.2, life = 2.1;
    float open = 1.0 - exp(-drag * burst);
    if (form == 0) {
      // Two shells of petals, one inside the other.
      if (dice < 0.36) { dir *= 0.5; col = heart.rgb; } else dir *= 0.92 + 0.08 * fract(dice * 17.0);
    } else if (form == 1) {
      dir = vec3(dir.x, dir.y * 0.75 + 0.35, dir.z) * (0.55 + 0.45 * dice);
      fall = 7.0; life = 3.6; open = 1.0 - exp(-1.7 * burst);
    } else if (form == 2) {
      if (dice < 0.7) { float a = aSeed.x * TURN; dir = vec3(cos(a), 0.80 * sin(a) + 0.25 * cos(a), 0.6 * sin(a)); }
      else { dir *= 0.32; col = heart.rgb; }
    } else if (form == 3) {
      float a = aSeed.x * TURN;
      float s = sin(a);
      dir = vec3(16.0 * s * s * s, 13.0 * cos(a) - 5.0 * cos(2.0 * a) - 2.0 * cos(3.0 * a) - cos(4.0 * a), 0.0) / 17.0;
      if (dice < 0.25) { dir *= 0.55; col = heart.rgb; }
      fall = 1.6; life = 2.5;
    } else if (form == 4) {
      float k = aSeed.x * 10.0;
      float a = floor(k) * TURN / 10.0, b = a + TURN / 10.0;
      float odd = mod(floor(k), 2.0);
      dir = vec3(mix(vec2(sin(a), cos(a)) * mix(1.0, 0.42, odd), vec2(sin(b), cos(b)) * mix(0.42, 1.0, odd), fract(k)), 0.0);
      if (dice < 0.25) { dir *= 0.4; col = heart.rgb; }
      fall = 1.6; life = 2.5;
    } else if (form == 5) {
      // Nine stars fly out, and each bursts again in the second colour.
      float g = floor(aSeed.x * 9.0);
      vec3 to = ball(g * 0.382, fract(g * 0.618 + 0.1));
      float second = max(0.0, burst - 0.75);
      float early = step(burst, 0.75);
      p += to * reach * 0.85 * (1.0 - exp(-2.5 * min(burst, 0.75) ) + 0.10 * (1.0 - exp(-2.0 * second)));
      col = mix(heart.rgb, tint.rgb, early);
      open = 0.42 * (1.0 - exp(-3.0 * second));
      life = 2.6;
      bright = early * step(dice, 0.4);
    } else if (form == 6) {
      // A curtain of gold pours from a line across the sky.
      float t = burst - aSeed.y * 2.4;
      p += vec3((aSeed.x * 2.0 - 1.0) * reach, -3.0 * t - 5.0 * t * t, 0.0);
      bright = step(0.0, t) * (1.0 - smoothstep(1.1, 2.1, t)) * (0.9 + 0.3 * sin(dice * 190.0 + uTime * 11.0));
      col = mix(tint.rgb, heart.rgb, exp(-max(t, 0.0) * 4.0));
      reach = 0.0; fall = 0.0; life = 5.0;
    }
    p += dir * reach * open - vec3(0.0, fall * burst * burst * 0.5, 0.0);
    float fade = 1.0 - smoothstep(life * 0.5 + dice * 0.5, life * 0.85 + dice * 0.5, burst);
    float crackle = mix(1.0, 0.3 + 1.1 * pow(0.5 + 0.5 * sin(dice * 230.0 + aSeed.y * 70.0 + uTime * 12.0), 2.0), smoothstep(life * 0.4, life * 0.7, burst));
    if (form != 6) bright = max(bright, form == 5 && burst < 0.75 ? 0.0 : fade * crackle);
    float hot = form == 5 && burst > 0.75 ? burst - 0.75 : burst;
    col = mix(col, vec3(1.0, 0.92, 0.8), exp(-hot * 7.0));
    bright *= 1.0 - 0.3 * tail;
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = bright > 0.004 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  // Rockets rise from behind the roofs, but nothing stands in front of a burst.
  if (age > tint.w) gl_Position.z = -0.999 * gl_Position.w;
  gl_PointSize = clamp(size * 4.4 * uPixels / max(-mv.z, 1.0), 2.0, uPixels * 0.06);
  vCol = col * bright * 1.9;
}
`,$f=`
uniform float uTime;
uniform float uPixels;
/** Pen position along the text, overall brightness, and the place of the glint that runs through the finished text. */
uniform vec3 uPen;
attribute float aAt;
varying vec3 vCol;
void main() {
  float wet = uPen.x - aAt;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = wet > 0.0 && uPen.y > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  float off = (aAt - uPen.z) * 5.0;
  float glint = exp(-off * off);
  gl_PointSize = clamp((2.6 + 1.2 * glint) * uPixels / max(-mv.z, 1.0), 2.0, uPixels * 0.06);
  float twinkle = 0.8 + 0.2 * sin(uTime * 3.0 + aAt * 900.0);
  float fresh = exp(-wet * 60.0);
  vCol = mix(vec3(1.0, 0.5, 0.17), vec3(1.0, 0.9, 0.7), max(fresh, 0.8 * glint)) * twinkle * uPen.y * (0.75 + 1.6 * fresh + 0.9 * glint);
}
`,Kf=`
uniform float uPixels;
attribute float aSize;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = aSize > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = clamp(aSize * uPixels / max(-mv.z, 0.4), 6.0, uPixels * 0.3);
}
`,jf=`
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
`;class Yi{count;points;geometry=new ht;at;born;next=0;due=0;constructor(e,t,n,i,s=.14){this.count=t;this.at=new Float32Array(t*3),this.born=new Float32Array(t).fill(-999),this.geometry.setAttribute("position",new Ut(this.at,3)),this.geometry.setAttribute("aBorn",new Ut(this.born,1)),this.geometry.setAttribute("aSeed",new Ut(Float32Array.from({length:t},()=>Math.random()),1)),this.points=new Rn(this.geometry,new Mt({vertexShader:Hf,fragmentShader:Gf,uniforms:{...e,uLife:{value:n},uSize:{value:i},uMint:{value:s}},transparent:!0,depthWrite:!1,blending:Fi,blendSrc:Gn,blendDst:Gn})),this.points.frustumCulled=!1}shed(e,t,n,i,s,r){this.due+=t*n;let o=Math.floor(this.due);this.due-=o;for(let a=0;a<o;a++){let l=this.next++%this.count,c=Math.random();for(let[h,d]of["x","y","z"].entries())this.at[l*3+h]=i[d]+(s[d]-i[d])*c+(Math.random()-.5)*r;this.born[l]=e}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aBorn").needsUpdate=!0}}var ha=(e,t,n)=>e+500+(t+200)*1e3+(n+800)*1e6;class ih{buckets=new Map;constructor(e){let t=new Map;for(let n of e)for(let i=0;i<n.length;i+=6){let s=n[i+3]+n[i+4]+n[i+5],r=ha(Math.floor(n[i]/2),Math.floor(n[i+1]/2),Math.floor(n[i+2]/2)),o=t.get(r);if(!o)t.set(r,o=[0,0,0,0,0,0,0]);o[0]+=n[i]*s,o[1]+=n[i+1]*s,o[2]+=n[i+2]*s,o[3]+=n[i+3],o[4]+=n[i+4],o[5]+=n[i+5],o[6]+=s}for(let n of t.values()){let i=n[0]/n[6],s=n[1]/n[6],r=n[2]/n[6],o=ha(Math.floor(i/8),Math.floor(s/8),Math.floor(r/8)),a=this.buckets.get(o);if(!a)this.buckets.set(o,a=[]);a.push(i,s,r,n[3],n[4],n[5])}}bake(e,t){let n=new Float32Array(e.length),i=[],s=NaN;for(let r=0;r<e.length;r+=3){let o=e[r],a=e[r+1],l=e[r+2],c=Math.floor(o/8),h=Math.floor(a/8),d=Math.floor(l/8),u=ha(c,h,d);if(u!==s){s=u,i.length=0;for(let p=-1;p<=1;p++)for(let M=-1;M<=1;M++)for(let S=-1;S<=1;S++){let b=this.buckets.get(ha(c+p,h+M,d+S));if(b)i.push(b)}}let f=0,x=0,_=0;for(let p of i)for(let M=0;M<p.length;M+=6){let S=p[M]-o,b=p[M+1]-a,R=p[M+2]-l,T=S*S+b*b+R*R;if(T>64)continue;let g=(S*t[r]+b*t[r+1]+R*t[r+2])/Math.sqrt(T+.01),v=1-T/64,A=(.25+.75*Math.max(0,g))*v*v/(.9+T);f+=p[M+3]*A,x+=p[M+4]*A,_+=p[M+5]*A}let m=.15/(1+.22*f);n[r]=f*m,n[r+1]=x*m,n[r+2]=_*m}return n}}var tn=[.62,.72,.95],zt=[.035,.024,.024],ep=[1,.45,.13],U_=[.62,.23,.055],Qf=[[.03,.12,.09],[.22,.03,.03],[.04,.07,.17],[.2,.13,.06],[.12,.04,.13]],tp=[[.2,.05,.035],[.13,.075,.05],[.06,.075,.1],[.17,.1,.05],[.055,.09,.08],[.2,.13,.09]],sh=(e)=>(1-Math.abs(e))**1.3,np=(e)=>Math.sqrt(Math.max(0,1-e*e))*.86+.14*(1-Math.abs(e));function rh(e,t,n,i,s,r,o,a,l,c=1){let d=t+.55,u=Math.round(14*c),f=Math.max(2,Math.round(6*c)),x=(m)=>n-.25+r*o(m),_=(m)=>i-.55+(s-i+1.045)*m;e.sheet(u,f,(m,p)=>{let M=m*2-1;return[M*d,x(M),_(p)]},zt,L.wood),e.sheet(u+6,f+4,(m,p)=>{let M=m*2-1,S=(1-Math.abs(M)**9)*(1-Math.abs(p*2-1)**9),b=.75+.5*Oe(M*4+i*3,p*5+t),R=Math.abs(M)>.85?(Oe(p*14,t*3)-.3)*.3:0;return[M*(d+.12),x(M)+.05+.5*S*b-R*(1-S),_(p)+(p-.5)*.16]},tn,L.snow);for(let m of[-1,1])for(let p=i;p<s+.44000000000000006;p+=.42/c){let M=.18+e.rnd()**2*.75;e.mesh(new Rt(.05,M,4).rotateX(Math.PI).translate(m*(d+.06),x(m)-M/2+.03,p+e.rnd()*.2),[.35,.5,.8],L.ice)}for(let[m,p]of[[s,1],[i,-1]])e.sheet(u,3,(M,S)=>{let b=(M*2-1)*p;return[b*t,n-.25+r*o(b)*S,m]},a,L.plaster);if(l>0){let m=[];for(let p=0;p<=16;p++){let M=-1+p/8;m.push(C(M*d,x(M)-.08,s+.5225))}e.garland(m,{density:l,spread:.15});for(let p of[-1,1])e.garland([C(p*d,x(p),i-.275),C(p*d,x(p),(i+s)/2),C(p*d,x(p),s+.55)],{density:l*.6})}}function ip(e,t,n,i,s,r,o,a){let c=[],h=C(n,i-.2,s);for(let _=0;_<=18;_++){let m=_/18,p=o*m*m*m;c.push({p:h.clone(),a:p,r:Math.max(.05,t*(1.28*(1-m)**1.7+.1*(1-m)))}),h.add(C(0,Math.cos(p),Math.sin(p)).multiplyScalar(r/18))}let d=(_,m,p=0)=>{let M=Math.min(17,Math.floor(_*18)),S=_*18-M,b=c[M],R=c[M+1],T=b.r+(R.r-b.r)*S+p,g=b.a+(R.a-b.a)*S,v=Math.cos(m)*T,A=Math.sin(m)*T;return[b.p.x+(R.p.x-b.p.x)*S+v,b.p.y+(R.p.y-b.p.y)*S-Math.sin(g)*A,b.p.z+(R.p.z-b.p.z)*S+Math.cos(g)*A]};e.sheet(30,34,(_,m)=>d(m,-_*Math.PI*2,.1*Oe(_*9,m*12)*(1-m)),tn,L.snow),e.sheet(18,1,(_,m)=>{let p=d(0,_*Math.PI*2,0);return[n+(p[0]-n)*m,i-.2,s+(p[2]-s)*m]},zt,L.wood);let u=[],f=[];for(let _=0;_<=70;_++)u.push(C(...d((_/70)**.8*.98,_*.42,.1)));for(let _=0;_<=24;_++)f.push(C(...d(.004,_/24*Math.PI*2,.06)));e.garland(u,{density:a*.75,kind:Ne.chase,spread:.09}),e.garland(f,{density:a});let x=c[18].p;e.bulb(x,[1,.62,.25],.75)}function di(e,t,n,i,s,r,o){let a=.55+e.rnd()*.75;if(e.box(t+.28,n+.28,.12,i,s-.14,r,zt,L.wood,3),e.sheet(1,2,(l,c)=>[i+(l-.5)*t,s+c*n,r+.1],[e.rnd(),e.rnd(),e.rnd()],L.window,a),e.box(t+.45,.13,.34,i,s-.25,r+.13,tn,L.snow,3),e.light(C(i,s+n*.5,r+.7),ep,.5*a*t),o>0){let l=i-t/2-.2,c=i+t/2+.2;e.garland([C(l,s-.1,r+.16),C(l,s+n*.5,r+.16),C(l,s+n+.12,r+.18),C(i,s+n+.3,r+.2),C(c,s+n+.12,r+.18),C(c,s+n*.5,r+.16),C(c,s-.1,r+.16)],{density:o,spread:.1,size:.09})}}function oh(e,t,n,i,s){let r=[];for(let o=0;o<=12;o++){let a=o/12*Math.PI*2;r.push(C(t+Math.cos(a)*s,n+Math.sin(a)*s,i))}e.garland(r,{density:14,spread:s*.24,size:.08})}function sp(e,t,n,i,s){if(e.box(.8,s,.8,t,n,i,[.17,.065,.05],L.stone),e.box(1.02,.18,1.02,t,n+s,i,[.12,.06,.055],L.stone,3),e.ball(.6,t,n+s+.16,i,tn,L.snow,9,.45),e.toWorld(C(t,n+s+1,i)).y-e.toWorld(C(t,n+s,i)).y>.7)for(let o=0;o<7;o++)e.bulb(C(t,n+s+.5,i),[.15,.17,.25],1.1,Ne.smoke,o/7,0)}function er(e,t){let{width:n,depth:i,floors:s,density:r}=t,o=e.pick(tp),a=Array.from({length:s},(f,x)=>x===0?3.7:3-x*.08),c=a.reduce((f,x)=>f+x,0)+n*.8,h=e.rnd()*6,d=Qf[Math.floor(h)%Qf.length],u=(f)=>{let x=Math.max(0,f.y/c),_=1+t.bulge*Math.sin(Math.min(1,x*1.25)*Math.PI),m=t.twist*x*x,p=f.x*_,M=(f.z+i/2)*_;f.x=p*Math.cos(m)+M*Math.sin(m)+t.drift*c*x*x+Math.sin(f.y*.45+h)*.16*x,f.z=-p*Math.sin(m)+M*Math.cos(m)-i/2+t.lean*c*x*x};e.within(u,()=>{let f=0;a.forEach((m,p)=>{let M=p*.42,S=n+M*.7,b=M;e.box(S,m,i+M,0,f,b-(i+M)/2,o,p===0?L.stone:L.plaster),e.box(S+.3,.26,i+M+.3,0,f+m-.2,b-(i+M)/2,zt,L.wood);for(let g of[-1,1])e.box(.3,m,.3,g*(S/2-.1),f,b,zt,L.wood);if(p===0)F_(e,S,m,b,r);else{let g=Math.max(2,Math.floor(S/2.7)),v=S/g;for(let A=0;A<g;A++){let N=(A+.5-g/2)*v;di(e,v*.5,m*.52,N,f+m*.24,b+.05,r);for(let I of[-1,1])e.box(v*.15,m*.56,.08,N+I*v*.38,f+m*.22,b+.07,d,L.wood,3);if(A>0)e.box(.17,m,.14,N-v/2,f,b+.04,zt,L.wood)}for(let A of[-1,1])e.within(new Ae().makeRotationY(A*Math.PI/2).setPosition(A*S/2,0,b-(i+M)/2),()=>{for(let N of[-.27,.27])di(e,1.05,m*.48,N*i,f+m*.26,.04,0);for(let N of[-.5,0,.5])e.box(.18,m,.12,N*(i+M)*.98,f,.03,zt,L.wood)});for(let A of[-1,1])e.rod(C(A*S*.48,f+.1,b+.05),C(A*(S*.48-.65),f+m-.2,b+.05),.08,zt,L.wood)}let R=Math.max(2,Math.round(S/2.6)),T=[];for(let g=0;g<=R*4;g++){let v=g/(R*4);T.push(C((v-.5)*(S+.3),f+m-.02-Math.abs(Math.sin(v*R*Math.PI))*.42,b+.3))}if(e.garland(T,{density:r*1.5,spread:.17}),p>0)e.sheet(Math.round(S),2,(g,v)=>[(g-.5)*(S+.4),f+.12+.16*Math.sin(v*Math.PI),b-.05+.5*v],tn,L.snow);f+=m});let x=(s-1)*.42,_=n+x*.7;if(t.roof==="hat"){let m=Math.min(_,i+x)*.5;e.box(_+.7,.5,i+x+.7,0,f-.05,x-(i+x)/2,tn,L.snow),e.mesh(new Pt(m*.96,m*.9,2.2,16,2).translate(0,f+1.1,x-m),o,L.plaster);for(let p of[-.8,0,.8])e.within(new Ae().makeRotationY(p).setPosition(0,0,x-m),()=>di(e,.8,1.1,0,f+.75,m*.93,r));ip(e,m,0,f+2.2,x-m,n*1.65,1.5+e.rnd()*.9,r)}else{let m=t.roof==="round"?np:sh,p=n*(t.roof==="round"?.62:.82);rh(e,_/2,f,-i,x,p,m,o,r*1.5),di(e,1.2,1.3,0,f+p*.22,x+.05,r),oh(e,0,f+p*.22+2.1,x+.12,.42),sp(e,_*.27,f+p*.25,-i*.5,p*.62)}})}function F_(e,t,n,i,s){let r=e.rnd()<.5?-1:1,o=r*t*.3,a=-r*t*.17;di(e,t*.44,1.75,a,.85,i+.06,s*1.4),e.box(1.3,2.4,.16,o,.3,i+.05,[.12,.02,.018],L.wood),e.sheet(1,1,(c,h)=>[o+(c-.5)*.75,1.4+h*.95,i+.15],[.3,.4,.5],L.window,.9),oh(e,o,1.5,i+.22,.27);for(let c=0;c<3;c++)e.box(2.1+c*.3,.14,.45,o,.28-c*.12,i+.3+c*.35,[.5,.6,.85],L.snow,.7);let l=[];for(let c=0;c<=14;c++){let h=c/14*Math.PI;l.push(C(o-Math.cos(h)*1.05,.2+(c===0||c===14?0:1.7+Math.sin(h)*1.05),i+.32))}e.garland(l,{density:s*2.6,spread:.24});for(let c of[-1,1])e.garland([C(c*t*.48,.2,i+.25),C(c*t*.48,n*.5,i+.25),C(c*t*.48,n-.3,i+.25)],{density:s*2.4,spread:.27});e.sheet(8,3,(c,h)=>[a+(c-.5)*t*.52,3.1-h*.42+.08*Math.sin(c*Math.PI*8)*h,i+.1+h*1.05],tn,L.snow),e.garland([C(a-t*.26,2.65,i+1.15),C(a,2.6,i+1.2),C(a+t*.26,2.65,i+1.15)],{density:s*1.8});for(let c=0;c<4;c++)bf(e,a+(c-1.5)*t*.12,2.62,i+1.22,.62);for(let c of[-1,1])tr(e,o+c*1.35,2.2,i+.45,.9)}function tr(e,t,n,i,s){e.mesh(new Pt(.21*s,.14*s,.44*s,6,1,!0).translate(t,n+.21*s,i),U_,L.glow),e.mesh(new Pt(.17*s,.1*s,.09*s,6).translate(t,n-.05*s,i),zt,L.wood),e.mesh(new Rt(.34*s,.24*s,6).translate(t,n+.55*s,i),zt,L.wood),e.mesh(new Rt(.27*s,.2*s,6).translate(t,n+.63*s,i),tn,L.snow);for(let r=0;r<6;r++){let o=r/6*Math.PI*2;e.rod(C(t+Math.sin(o)*.145*s,n,i+Math.cos(o)*.145*s),C(t+Math.sin(o)*.215*s,n+.44*s,i+Math.cos(o)*.215*s),.016*s,zt,L.wood,3)}e.bulb(C(t,n+.2*s,i),[1,.5,.16],.5*s,Ne.twinkle,.5,3.74)}function ah(e,t,n,i,s){let r=[[.3,0],[.3,.14],[.2,.24],[.17,.75],[.22,.85],[.1,1],[.075,3.4],[.13,3.5],[.07,3.62],[.06,6.7]].map(([l,c])=>new ye(l,c));e.mesh(new qn(r,8).translate(t,n-.1,i),zt,L.wood);let o=[[0,4.1],[.45,4.35],[.86,4.72],[1.02,4.95],[.92,5.08],[.8,4.98],[.8,4.6]].map(([l,c])=>C(t+s*l,n+c,i));e.tube(o,.035,zt,L.wood,5,16),tr(e,t+s*.8,n+3.75,i,1.15);let a=[];for(let l=0;l<=28;l++)a.push(C(t+Math.cos(l*.9)*.13,n+.6+l*.13,i+Math.sin(l*.9)*.13));e.garland(a,{density:7,spread:.05,size:.085,leafy:!1}),e.sheet(2,5,(l,c)=>[t-s*(.12+l*.8),n+5.9-c*1.7,i+Math.sin(c*4+l)*.07],[.09,.015,.05],L.plaster),e.ball(.2,t,n+6.8,i,tn,L.snow,8)}function O_(e,t){let n=(i)=>2.45+.75*(1-Math.abs(i*2-1))**1.2;e.sheet(8,1,(i,s)=>[(i-.5)*2.3,n(i)+.12,t-.05+s*1.25],tn,L.snow),e.sheet(8,1,(i,s)=>[(i-.5)*2.2,n(i)-.14*(1-s),t+1.2],zt,L.wood);for(let i of[-1,1])e.box(.13,2.5,.13,i*.95,0,t+1.05,zt,L.wood,4);e.box(2.3,.16,1.25,0,0,t+.6,tn,L.snow,4),e.bulb(C(0,2.25,t+.7),ep,.3,Ne.twinkle,.5,2)}function nr(e,t){let{w:n,d:i,h:s,density:r}=t,o=t.wall??e.pick(tp);e.box(n,s,i,0,0,0,o,L.plaster,2.5);for(let a of[-1,1])for(let l of[-1,1])e.box(.24,s,.24,a*n/2,0,l*i/2,zt,L.wood,4);for(let a=0;a<4;a++){let l=a%2===0?i:n,c=a%2===0?n:i;e.within(new Ae().makeRotationY(a*Math.PI/2),()=>{let h=l/2+.03;if(a===0){e.box(1.05,2,.12,0,0,h,[.12,.025,.02],L.wood,4),oh(e,0,1.4,h+.12,.25),e.garland([C(-.75,.1,h+.1),C(-.72,1.7,h+.1),C(0,2.35,h+.1),C(.72,1.7,h+.1),C(.75,.1,h+.1)],{density:r*1.4});for(let d of[-1,1])di(e,n*.2,s*.36,d*n*.32,s*.32,h,0);O_(e,h)}else for(let d of[-1,1])di(e,c*.2,s*.38,d*c*.24,s*.3,h,a===2?0:r*.5)})}rh(e,n/2,s,-i/2,i/2,n*(t.round?.6:.85),t.round?np:sh,o,r,.7),di(e,n*.17,n*.2,0,s+n*.12,i/2+.04,0),sp(e,n*.25,s+n*.2,-i*.15,n*.6)}function lh(e,t){let n=[.13,.12,.17];e.box(8,9,15,0,0,-6,n,L.stone),rh(e,4,9,-13.5,1.5,7,sh,n,t),e.box(5,17,5,0,0,3,n,L.stone);for(let i=0;i<4;i++)e.within(new Ae().makeRotationY(i*Math.PI/2).setPosition(0,0,3),()=>{if(di(e,1.4,4,0,9.5,2.52,t),i!==2)di(e,1.1,2.6,0,4,2.52,0);e.garland([C(-2.6,16.8,2.6),C(0,16.3,2.7),C(2.6,16.8,2.6)],{density:t*1.6}),e.garland([C(2.55,.5,2.55),C(2.55,8,2.55),C(2.55,17,2.55)],{density:t})});ip(e,3,0,17,3,17,0,t)}function kt(e,t,n,i,s,r,o=Re){e.rod(C(t,n-.2,i),C(t,n+s*.25,i),s*.03,zt,L.wood,5);for(let l=0;l<5;l++){let c=l/5,h=s*.3*(1-c*.85),d=n+s*(.12+c*.72),u=s*.3*(1-c*.25),f=e.rnd()*6;e.sheet(14,2,(x,_)=>{let m=-x*Math.PI*2+f,p=.16*Math.sin(x*Math.PI*2*7),M=h*(1-_)*(1+p*(1-_));return[t+Math.cos(m)*M,d+u*_-p*h*.5*(1-_),i+Math.sin(m)*M]},[.012,.035,.04],L.fir)}for(let l=0;l<r;l++){let c=(l+.5)/r,h=c*Math.PI*14+e.rnd()*.4,d=s*.3*(1-c)*1.02+.08;e.bulb(C(t+Math.cos(h)*d,n+s*(.14+c*.84),i+Math.sin(h)*d),e.pick(o),.1+s*.006)}if(r>0)e.bulb(C(t,n+s*1.12,i),[1,.7,.3],.3+s*.05)}function Zi(e,t,n,i,s,r){let o=new Ae().makeRotationY(r).scale(C(s,s,s)).setPosition(t,n,i);e.within(o,()=>{e.ball(.62,0,.5,0,tn,L.snow,26,.92),e.ball(.44,0,1.27,.02,tn,L.snow,22),e.ball(.31,0,1.86,.04,tn,L.snow,20),e.ball(.74,0,-.04,0,tn,L.snow,16,.24),e.mesh(new Ft(.36,.05,5,18).rotateX(Math.PI/2).translate(0,2.13,.04),tn,L.snow);for(let a=-2;a<=2;a++)e.ball(.022,a*.05,1.755+.012*a*a,.335-.006*a*a,[.005,.005,.008],L.wood,5);for(let a of[-1,1])e.ball(.045,a*.17,1.83,.285,[.6,.16,.16],L.plaster,6,.8),e.mesh(new Rt(.045,.16,4).rotateZ(a*1.2).translate(.12+a*.07,2.17,.31),[.02,.16,.06],L.plaster);e.ball(.035,.12,2.17,.33,[.7,.02,.02],L.chrome,6),e.mesh(new Ft(.29,.085,6,16).rotateX(Math.PI/2).translate(0,1.6,.03),[.35,.02,.02],L.plaster),e.box(.15,.5,.05,.14,1.1,.42,[.35,.02,.02],L.plaster,3),e.mesh(new Pt(.42,.42,.05,16).translate(0,2.08,.04),zt,L.wood),e.mesh(new Pt(.26,.24,.42,16).translate(0,2.3,.04),zt,L.wood),e.mesh(new Pt(.263,.25,.09,16).translate(0,2.14,.04),[.4,.02,.02],L.plaster),e.mesh(new Rt(.055,.36,7).rotateX(Math.PI/2).translate(0,1.84,.48),[.9,.25,.03],L.plaster);for(let a of[-.11,.11])e.ball(.035,a,1.94,.32,[.005,.005,.008],L.wood,6);for(let a of[1.12,1.28,1.44])e.ball(.04,0,a,.46,[.005,.005,.008],L.wood,6);for(let a of[-1,1])e.rod(C(a*.35,1.36,0),C(a*.98,1.72,.12),.026,zt,L.wood),e.rod(C(a*.8,1.62,.09),C(a*.95,1.52,.2),.018,zt,L.wood)})}function ua(e,t,n){let i=e.rnd()*50,s=(o)=>t*(.88+.28*Oe(Math.cos(o*Math.PI*2)*2+i,Math.sin(o*Math.PI*2)*2+9));e.sheet(44,14,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*(1-a)**.7,h=1+.3*(Oe(Math.cos(l)*4+i,a*7+Math.sin(l)*4)-.5)*Math.sin(a*Math.PI);return[Math.cos(l)*c*h,-a*n*(.9+.2*h),-Math.sin(l)*c*h]},[.13,.13,.2],L.stone),e.sheet(44,8,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*1.1*(1-a);return[Math.cos(l)*c,.45*(1-(1-a)**6)-.75*(1-a)**12+.12*Oe(Math.cos(l)*c+i,Math.sin(l)*c),Math.sin(l)*c]},tn,L.snow);for(let o=0;o<16;o++){let a=e.rnd(),l=a*Math.PI*2,c=s(a)*(.75+.2*e.rnd()),h=.6+e.rnd()*1.6;e.mesh(new Rt(.12,h,5).rotateX(Math.PI).translate(Math.cos(l)*c,-.3-h/2,-Math.sin(l)*c),[.3,.5,.8],L.ice)}for(let o=0;o<5;o++){let a=o/5*Math.PI*2+e.rnd(),l=.12+e.rnd()*.4,c=t*.78*(1-l)**.7;for(let h=0;h<4;h++){let d=t*(h===0?.5:.24+e.rnd()*.14);e.mesh(new Rt(d*.17,d,5).translate(0,d/2,0).rotateZ(-2.35+(h-1.5)*.28).rotateY(a+(h%2?.14:-.1)*h).translate(Math.cos(a)*c,-l*n,-Math.sin(a)*c),[.3,.6,1],L.ice)}}let r=[];for(let o=0;o<=30;o++){let a=o/30,l=a*Math.PI*2;r.push(C(Math.cos(l)*s(a%1)*1.02,.02,-Math.sin(l)*s(a%1)*1.02))}e.garland(r,{density:3.2,leafy:!1,colors:[...Re,Tt[1]]})}var xn=[.62,.72,.95],Un=[.36,.35,.47],Gr=[.52,.5,.62],B_=[.3,.035,.07],z_=[.1,.105,.17],op=[.09,.035,.025],rp=[.95,.52,.12],Ss=[1,.45,.13],k_=[.35,.5,.8],da=[.5,.6,.88],hh=[.13,.14,.23],Ci=[{x:1.5,z:-3,r:4,h:36,roof:19,crown:!0},{x:-6.8,z:-5,r:2.9,h:29,roof:14,crown:!0},{x:9,z:-5,r:2.6,h:23.5,roof:13,flag:[.5,.03,.05]},{x:-15.5,z:-2,r:2.6,h:20,roof:12,crown:!0,flag:[.5,.03,.05]},{x:15,z:-1.5,r:2.3,h:15,roof:11},{x:-4.2,z:4,r:1.7,h:20,roof:9.5},{x:6.6,z:3.6,r:1.6,h:16.5,roof:9},{x:5.8,z:-.8,r:1.25,h:8.5,roof:7,y:24},{x:-9.9,z:-3.6,r:1.05,h:6.5,roof:5.8,y:18},{x:-19.5,z:5,r:2,h:10.5,roof:8},{x:19,z:6,r:2.3,h:9,roof:8.5,crown:!0,flag:[.7,.36,.06]},{x:2.6,z:-11.5,r:2.2,h:18,roof:11},{x:-10,z:-12,r:1.9,h:12.5,roof:9},{x:11.5,z:-12,r:2,h:13.5,roof:9.5},{x:-3.7,z:12.5,r:1.65,h:9.5,roof:7.5,flag:[.7,.36,.06]},{x:3.7,z:12.5,r:1.65,h:9.5,roof:7.5,flag:[.7,.36,.06]}],fa=[15,10,13,11,12,9,14],Vr=(e)=>e.crown?{r:e.r*.8,eave:e.r*1.16,y:(e.y??0)+e.h+e.r*1.15}:{r:e.r*.94,eave:e.r*1.42,y:(e.y??0)+e.h},kr=(e)=>.76*(1-e)+.24*(1-e)**5;function Dn(e,t,n,i,s,r,o,a=0){e.mesh(new qn(i.map(([l,c])=>new ye(l,c)),s).translate(t,0,n),r,o,a)}var Hr=(e,t)=>{for(let n=0;n<e;n++)t(n/e*Math.PI*2)};function ir(e,t,n,i,s,r){let o=(a,l,c,h)=>{let d=(u)=>n+a*1.4-t*.75*Math.abs(u)**1.7;e.sheet(6,1,(u,f)=>{let x=u*2-1;return[x*(t/2+a),i-a+(d(x)+a)*f,s+l]},c,h,r)};o(0,.14,[e.rnd(),e.rnd(),e.rnd()],L.window),e.fine(()=>{o(t*.2,.07,Gr,L.plaster),e.box(t*1.6,.16,.4,0,i-.3,s+.14,xn,L.snow,3)}),e.light(C(0,i+n*.4,s+.9),Ss,t*1.1)}var pa=(e,t,n,i,s)=>e.within(new Ae().makeRotationY(i).setPosition(t,0,n),s);function uh(e,t,n,i){e.fine(()=>{for(let s=0;s<t;s++){let[r,o,a]=n(s);pa(e,r,o,a,()=>{e.box(.62,.85,.42,0,i,0,Un,L.stone,3),e.box(.74,.2,.54,0,i+.85,0,xn,L.snow,3)})}})}function ma(e,t,n,i=1){e.fine(()=>{for(let s=0;s<t;s++){let r=n(s),o=(.35+e.rnd()**2*1.3)*i;e.mesh(new Rt(.09*i,o,4,1,!0).rotateX(Math.PI).translate(r.x,r.y-o/2,r.z),k_,L.ice)}})}function H_(e,t){let{r:n,eave:i,y:s}=Vr(t),r=(d,u,f)=>[t.x+Math.sin(u)*(i*kr(d)+f),s+t.roof*d,t.z+Math.cos(u)*(i*kr(d)+f)],o=[0,.05,.12,.22,.36,.54,.76,1];Dn(e,t.x,t.z,[[n*.9,s-.1],...o.map((d)=>[i*kr(d),s+t.roof*d])],18,B_,L.stone);let a=e.rnd()*40;e.sheet(24,6,(d,u)=>{let f=d*Math.PI*2,x=.13+.42*Oe(Math.sin(f)*2.6+a,Math.cos(f)*2.6+a)**1.5,_=x+(.985-x)*u;return r(_,f,.05+.12*Math.min(1,u*5)*(1-u))},xn,L.snow),Dn(e,t.x,t.z,[[i*.93,s-.14],[i+.16,s-.04],[i+.12,s+.24],[i*kr(.07)+.02,s+t.roof*.07+.05]],18,xn,L.snow);let l=s+t.roof,c=.5+t.r*.18;if(Dn(e,t.x,t.z,[[.1*c,l-1.1*c],[.34*c,l-.7*c],[.1*c,l-.3*c],[.42*c,l+.15*c],[.12*c,l+.6*c],[0,l+2.6*c]],8,rp,L.chrome),e.bulb(C(t.x,l+2.7*c,t.z),[1,.62,.25],.55+t.r*.16,Ne.far,.5,0),t.flag){let d=l+2.4*c;e.rod(C(t.x,l,t.z),C(t.x,d+2.6,t.z),.07,rp,L.chrome),e.sheet(8,2,(u,f)=>[t.x+u*3.6,d+2.5-1.7*(f*(1-u*.8)+u*.4)+.2*Math.sin(u*7),t.z+.42*Math.sin(u*6+t.x)*u],t.flag,L.plaster)}let h=Math.round(i*8);ma(e,h,(d)=>{let u=(d+e.rnd()*.5)/h*Math.PI*2;return C(t.x+Math.sin(u)*(i+.08),s-.02,t.z+Math.cos(u)*(i+.08))}),Hr(Math.round(i*6),(d)=>e.bulb(C(t.x+Math.sin(d)*(i+.2),s+.02,t.z+Math.cos(d)*(i+.2)),e.pick(Re),.2,Ne.twinkle,e.rnd(),.6))}function G_(e,t,n){let i=t.y??0,s=i+t.h,r=(u)=>t.r*(1-.08*((u-i)/t.h)),o=t.y===void 0?[[t.r*1.22,i-1],[t.r*1.18,i+.7],[t.r*1.02,i+1.8]]:[[.05,i-t.r*3.2],[t.r*.45,i-t.r*1.9],[t.r*.8,i-t.r*.8],[t.r*1.12,i],[t.r,i+.35]],a=Math.max(2,Math.round(t.h/3.2));for(let u=1;u<a;u++){let f=i+1.8+(t.h-1.8-t.r*.9)*(u/a);o.push([r(f),f])}let l=Vr(t);if(t.crown){let u=t.r*1.24;Dn(e,t.x,t.z,[...o,[r(s),s-t.r*.8],[u,s-.3],[u,s+.25]],20,Un,L.stone),Dn(e,t.x,t.z,[[u+.05,s+.2],[u-.2,s+.42],[l.r,s+.46]],20,xn,L.snow),Dn(e,t.x,t.z,[[l.r,s],[l.r,s+t.r*.6],[l.r,l.y]],16,Un,L.stone);let f=Math.round(u*4.4);uh(e,f,(x)=>{let _=x/f*Math.PI*2;return[t.x+Math.sin(_)*(u-.22),t.z+Math.cos(_)*(u-.22),_]},s+.25),Hr(Math.round(u*5),(x)=>e.bulb(C(t.x+Math.sin(x)*(u+.12),s-.25,t.z+Math.cos(x)*(u+.12)),e.pick(Re),.22,Ne.twinkle,e.rnd(),.8)),Hr(8,(x)=>pa(e,t.x,t.z,x,()=>ir(e,t.r*.32,t.r*.62,s+t.r*.3,l.r,2.2)))}else Dn(e,t.x,t.z,[...o,[r(s),s-t.r*.7],[t.r*1.14,s-t.r*.2],[l.r,s+.1]],18,Un,L.stone);for(let u=i+6;u<s-t.r*2;u+=7.5)Dn(e,t.x,t.z,[[r(u),u-.4],[r(u)+.24,u-.1],[r(u)+.2,u+.12],[r(u),u+.3]],18,xn,L.snow);let c=.42+t.r*.16,h=t.r>2.4?5:t.r>1.4?4:3,d=0;for(let u=i+(t.y===void 0?3:1.6);u<s-t.r*.9-c*2;u+=3.75)Hr(h,(f)=>pa(e,t.x,t.z,f+d*.42,()=>ir(e,c,c*2.1,u,r(u)*.985,1.3+e.rnd()*1.1))),d++;if(H_(e,t),n){let u=t.h/4.6,f=Math.round(t.h*t.r*1.75);for(let x=0;x<f;x++){let _=x/f,m=i+1+(t.h-1.6-t.r*.6)*_,p=_*u*Math.PI*2+t.x;e.bulb(C(t.x+Math.sin(p)*(r(m)+.16),m,t.z+Math.cos(p)*(r(m)+.16)),e.pick(Re),.19,Ne.chase,_,.7)}}for(let u=i+2;u<s;u+=6)Hr(4,(f)=>e.light(C(t.x+Math.sin(f)*(t.r+1.5),u,t.z+Math.cos(f)*(t.r+1.5)),Ss,u<i+3?15:5))}function ch(e,t,n,i,s,r,o,a){e.within(new Ae().setPosition(t,0,n),()=>{e.box(i,r+1,s,0,-1,0,Un,L.stone,2);let l=(c)=>r+o*(1-Math.abs(c))**1.12;e.sheet(12,4,(c,h)=>{let d=c*2-1;return[d*(i/2+.55),l(d)-.2+.35*(1-d**8),(.5-h)*(s+1.1)]},xn,L.snow);for(let c of[-1,1]){e.sheet(8,3,(d,u)=>{let f=(d*2-1)*c;return[f*i/2,r+(l(f)-r)*u-.05,c*s/2]},Un,L.stone),e.within(new Ae().makeRotationY(c<0?Math.PI:0),()=>{let d=Math.max(2,Math.round(i/2.2));for(let x=0;x<d;x++)e.within((_)=>{_.x+=((x+.5)/d-.5)*i*.86},()=>ir(e,.95,r*.46,r*.3,s/2,2));let u=[[.3,.085,.01],[.22,.012,.03],[.02,.05,.2],[.3,.085,.01]];for(let x=0;x<12;x++)e.sheet(2,1,(_,m)=>{let p=(x+.08+_*.84)/12*Math.PI*2,M=a*(.3+.7*m);return[Math.cos(p)*M,r+o*.3-Math.sin(p)*M,s/2+.12]},u[x%4],L.glow);e.mesh(new Ft(a*1.12,.14,5,24).translate(0,r+o*.3,s/2+.1),Gr,L.plaster);let f=Array.from({length:13},(x,_)=>{let m=_/6-1;return C(m*(i/2+.55),l(m),s/2+.6)});e.garland(f,{density:4.5,size:.2,spread:.1,leafy:!1})}),e.within(new Ae().makeRotationY(c*Math.PI/2),()=>{let d=Math.max(2,Math.round(s/2.6));for(let u=0;u<d;u++)e.within((f)=>{f.x+=((u+.5)/d-.5)*s*.9},()=>ir(e,.9,r*.4,r*.34,i/2,1.8))});let h=Math.round(s*1.8);ma(e,h,(d)=>C(c*(i/2+.52),r-.2,(d/h-.5)*s)),e.light(C(c*i/3,1.5,s/2+2),Ss,9)}})}function V_(e,t,n,i){let s=n.x-t.x,r=n.z-t.z,o=Math.hypot(s,r),a=Math.atan2(-r,s);e.within(new Ae().makeRotationY(a).setPosition((t.x+n.x)/2,0,(t.z+n.z)/2),()=>{e.box(o,i+1,1.3,0,-1,0,Un,L.stone,2),e.box(o,.28,1.6,0,i,0,xn,L.snow,2.5);let l=Math.round(o/1.25);uh(e,l,(d)=>[((d+.5)/l-.5)*o,.5,0],i+.2);let c=Math.max(2,Math.round((o-3)/2.6)),h=Array.from({length:c*6+1},(d,u)=>C((u/(c*6)-.5)*(o-2.4),i-.25-.75*Math.abs(Math.sin(u/6*Math.PI)),.85));e.garland(h,{density:3,size:.18,spread:.05,leafy:!1,colors:[...Re,...Re,vt[0],vt[1]]});for(let d=0;d<c;d++){let u=((d+.5)/c-.5)*(o-3);if(d%2===0)e.within((f)=>{f.x+=u},()=>ir(e,.6,1.7,i*.36,.65,1.5));e.light(C(u,.8,2),Ss,6)}})}function W_(e){let n=(i,s,r,o,a,l=0)=>e.sheet(12,1,(c,h)=>{let d=c*2-1;return[d*i,l+(s-i*1.1*Math.abs(d)**2.2-l)*h,12.5+r]},o,a);e.box(5.6,9,2.2,0,-1,12.5,Un,L.stone,1.5),e.box(6,.3,2.6,0,8,12.5,xn,L.snow,2),uh(e,5,(i)=>[(i-2)*1.05,13.45,0],8.2),n(1.95,5.9,1.16,Gr,L.plaster),n(1.6,5.4,1.24,[.2,.06,.01],L.glow);for(let i of[-1,1])e.sheet(2,3,(s,r)=>[i*(1.6+.35*s),(4.1-.5*s)*r,13.75+1.5*s],op,L.wood);e.garland(Array.from({length:15},(i,s)=>{let r=s/14*Math.PI;return C(-Math.cos(r)*2.1,s%14===0?.2:3.4+Math.sin(r)*2.8,13.85)}),{density:6,size:.22,spread:.18}),e.garland(Array.from({length:13},(i,s)=>{let r=s/12*Math.PI*2;return C(Math.cos(r)*.65,7+Math.sin(r)*.65,13.8)}),{density:9,size:.17,spread:.16,colors:[...vt,Re[3]]}),e.light(C(0,2.5,15.5),Ss,22)}function X_(e){let t=Ci[0],n=24.5;pa(e,t.x,t.z,0,()=>{let i=t.r*.94;Dn(e,0,i,[[.1,21.5],[.9,22.6],[2.3,24],[2.5,24.2],[2.5,24.5]],20,Gr,L.stone),Dn(e,0,i,[[2.6,24.45],[2.4,24.64],[0,24.66]],20,xn,L.snow),ir(e,1.7,3.3,24.65,i,2.6);let s=Array.from({length:17},(r,o)=>{let a=(o/16-.5)*Math.PI;return C(Math.sin(a)*2.35,25.6,i+Math.cos(a)*2.35)});e.tube(s,.09,xn,L.snow,5,20),e.fine(()=>s.forEach((r)=>e.rod(C(r.x,24.5,r.z),r,.06,Gr,L.plaster))),e.garland(s,{density:5,size:.2,spread:.06,leafy:!1}),e.light(C(0,26,i+2),Ss,10)})}function q_(e,t,n,i){let s=Math.hypot(n.x-t.x,n.z-t.z);e.within(new Ae().makeRotationY(Math.atan2(t.z-n.z,n.x-t.x)).setPosition((t.x+n.x)/2,i,(t.z+n.z)/2),()=>{let r=(o)=>-.7-2.6*Math.abs(o*2-1)**2.4;for(let o of[-1,1])e.sheet(12,1,(a,l)=>[(a-.5)*s*o,r(a)*(1-l)+.8*l,o*.9],Un,L.stone),e.garland([C(-s/2,.6,o*1.02),C(0,.3,o*1.02),C(s/2,.6,o*1.02)],{density:4,size:.18,spread:.05,leafy:!1});e.sheet(12,1,(o,a)=>[(o-.5)*s,r(o),(a-.5)*1.8],Un,L.stone),e.box(s,.3,2.1,0,.75,0,xn,L.snow,2),ma(e,14,(o)=>C((o/13-.5)*s*.7,r(.15+o/13*.7),o%2?.85:-.85))})}function Y_(e){let s=(a)=>-9.5*a*a*(3-2*a)*.95,r=(a)=>s(a)-.8-9*(1-Math.abs(Math.sin(a*Math.PI*4))**.55),o=(a)=>13.6+23*a;for(let a of[-1,1]){e.sheet(48,1,(c,h)=>{let d=a>0?1-c:c;return[a*1.7,r(d)*(1-h)+(s(d)+.75)*h,o(d)]},Un,L.stone);let l=Array.from({length:13},(c,h)=>C(a*1.7,s(h/12)+.85,o(h/12)));e.tube(l,.24,xn,L.snow,6,26),e.garland(l.map((c)=>c.clone().setX(a*1.98)),{density:3.4,size:.2,spread:.06,leafy:!1,kind:Ne.chase});for(let c=1;c<=4;c++){let h=c/4,d=C(a*1.7,s(h)+.9,o(h));e.rod(d,d.clone().add(C(0,1.9,0)),.08,op,L.wood),e.bulb(d.clone().add(C(0,2.1,0)),Ss,.85,Ne.twinkle,.5,5)}}e.sheet(48,1,(a,l)=>[(l-.5)*2*1.7,r(a),o(a)],Un,L.stone),e.sheet(24,2,(a,l)=>[(.5-l)*2*1.7,s(a)+.1,o(a)],xn,L.snow)}function ap(e,t,n,i,s,r,o,a=0){e.sheet(i,s,(l,c)=>{let[h,d]=dh(-l*Math.PI*2),u=1-c,f=1+n*u+.3*(Oe(h*.32+30,d*.32+u*7)-.5)*Math.min(1,u*4);return[h*f,-t*u,d*f]},r,o,a)}var dh=(e)=>{let t=1+.16*(Oe(Math.cos(e)*3+9,Math.sin(e)*3+9)-.5);return[Math.cos(e)*24*t,Math.sin(e)*18.5*t]};function lp(e,t,n,i,s=0){let r=[[1.02,-1.3],[1.06,-.5],[1.02,.12],[.94,.2],[0,.1]];e.sheet(t,r.length-1,(o,a)=>{let[l,c]=dh(-o*Math.PI*2),[h,d]=r[Math.round(a*(r.length-1))];return[l*h,d<0?d*(.5+1.3*Oe(l*.5+60,c*.5+60)):d,c*h]},n,i,s)}function cp(e){ap(e,13,.24,64,9,z_,L.plaster),lp(e,64,xn,L.snow),ma(e,130,(t)=>{let[n,i]=dh((t+e.rnd())/130*Math.PI*2);return C(n*1.045,-.6,i*1.045)},2.2),Ci.forEach((t,n)=>G_(e,t,n<7||n>13)),fa.slice(1).forEach((t,n)=>V_(e,Ci[fa[n]],Ci[t],5.4)),ch(e,1.2,2.4,8,9,12,8.5,1.55),ch(e,-10,.5,6.4,8,8.5,6.5,1.1),ch(e,11.2,-1.5,5.6,7.5,7.5,6,1),W_(e),X_(e),q_(e,Ci[3],Ci[1],14.5),Y_(e);for(let[t,n,i]of[[-9.5,8,6.5],[9.8,7.6,5.4],[-14,4.8,4.4],[14.6,5,4.6]])kt(e,t,0,n,i,90,i>5?vt:Re);for(let[t,n,i,s]of[[1,5,9,7],[-13,4,7,5],[13,4,7,5],[1,26,3,6],[-7,20,-1,5]])e.bulb(C(t,n,i),[.11,.045,.012],s,Ne.far,.5,0)}function hp(e,t,n,i){let s=t.y??0,{eave:r}=Vr(t),o=Vr(t).y;Dn(e,t.x,t.z,[[t.y===void 0?t.r*1.15:.1,s-2],[t.r*.93,o]],n,hh,L.far,i),Dn(e,t.x,t.z,[[t.r*.9,o-.1],[r,o],[r*kr(.22),o+t.roof*.22],[0,o+t.roof*1.06]],n,da,L.far,i)}function up(e,t,n){ap(e,26,1.1,18,3,da,L.far,n),lp(e,18,da,L.far,n);for(let i of Ci){hp(e,i,9,n);let s=i.y??0;e.bulb(C(i.x,Vr(i).y+i.roof*1.1,i.z),[1,.6,.24],.3*i.r*t+.5*t,Ne.far,.5,0);for(let r=s+3;r<s+i.h-1;r+=5)e.bulb(C(i.x+(e.rnd()-.5)*i.r,r,i.z+i.r+.4),e.pick(Re),.8*t,Ne.far,e.rnd(),0)}fa.slice(1).forEach((i,s)=>{let r=Ci[fa[s]],o=Ci[i];if(e.sheet(1,1,(a,l)=>[r.x+(o.x-r.x)*a,5.5*l,r.z+(o.z-r.z)*a],hh,L.far,n),o.z>0||r.z>0)for(let a=1;a<5;a++)e.bulb(C(r.x+(o.x-r.x)*a/5,4.8,r.z+(o.z-r.z)*a/5+.9),e.pick(Re),.55*t,Ne.far,e.rnd(),0)}),e.mesh(new oi(8,12,9).translate(1.2,6,2.4),hh,L.far,n),e.mesh(new Rt(6.2,8.5,4).rotateY(Math.PI/4).translate(1.2,16.2,2.4),da,L.far,n)}function dp(e,t,n){let i=e.rnd()*6;for(let s=0;s<6;s++){let r=i+s*1.26,o=s===0?0:4.2+e.rnd()*2,a={x:Math.cos(r)*o,z:Math.sin(r)*o,r:s===0?1.9:.95+e.rnd()*.5,h:s===0?11:3.5+e.rnd()*5,roof:s===0?8.5:4+e.rnd()*2.5,y:1.2};hp(e,{...a,y:void 0,h:a.h+1.2},8,n),e.bulb(C(a.x,a.h+1.2+a.roof*1.1,a.z),[1,.6,.24],.7*t,Ne.far,.5,0);for(let l of[-1,1])e.bulb(C(a.x+l*(a.r+.2),1.2+a.h*.6,a.z),e.pick(Re),.7*t,Ne.far,e.rnd(),0),e.bulb(C(a.x,1.2+a.h*.35,a.z+l*(a.r+.2)),e.pick(s%3?Re:Tt),.7*t,Ne.far,e.rnd(),0)}}var ph=[.5,.6,.88],mp=[.11,.12,.2],fp=[{away:175,height:62,haze:.2,seed:4,lamps:1500},{away:285,height:112,haze:.45,seed:21,lamps:1e3},{away:420,height:170,haze:.68,seed:47,lamps:420}],gp=(e)=>Te(0,.45,Math.cos(e))*Te(.2,-.15,Math.sin(e))*Te(-1,-.9,Math.sin(e));function Xr(e,t){return{x:Math.cos(e)*(30+t)*(1+2.1*gp(e)),z:-235+Math.sin(e)*(235+t*.9)}}function fh(e,t){let n=Math.cos(t)*9+e.seed,i=Math.sin(t)*9+e.seed,s=Oe(n,i)*.62+Oe(n*2.7,i*2.7)*.27+Oe(n*7,i*7)*.11;return e.height*(.34+.95*s)*(1-.62*gp(t))}function Z_(e,t){e.sheet(460,16,(i,s)=>{let r=i*Math.PI*2,o=Xr(r,t.away+46*s+16*Oe(Math.cos(r)*30+t.seed,Math.sin(r)*30+s*5)),a=(c)=>1-Math.abs(Oe(Math.cos(r)*c+s*c*.13+t.seed,Math.sin(r)*c-s*c*.1)*2-1),l=s<1?(a(26)*.6+a(61)*.3+a(140)*.12-.55)*.3*Math.min(1,s*4):0;return[o.x,-46+(fh(t,r)+46)*Math.min(1,s**.85+l*s),o.z]},ph,L.far,t.haze);let n=0;for(let i=0;n<t.lamps&&i<t.lamps*12;i++){let s=e.rnd()*Math.PI*2;if(Oe(Math.cos(s)*16+t.seed*3,Math.sin(s)*16)<.5+e.rnd()*.2)continue;let r=.06+e.rnd()**1.6*.5,o=Xr(s,t.away-4);e.bulb(C(o.x,ot(-4,fh(t,s),r),o.z),e.pick(Re),(.5+e.rnd()*.65)*(t.away/200)**.8,Ne.far,e.rnd(),0),n++}}function ga(e,t){let n=Xr(e,58+135*t),i=9*Oe(Math.cos(e)*14+t*4,Math.sin(e)*14)+5*Oe(n.x*.045,n.z*.045)+1.8*Oe(n.x*.13,n.z*.13);return{x:n.x,y:-16*t+i-60*Te(-.55,-.85,Math.sin(e)),z:n.z}}function J_(e){e.sheet(300,22,(t,n)=>{let i=ga(t*Math.PI*2,n);return[i.x,i.y,i.z]},ph,L.far,.12);for(let t=0;t<2800;t++){let n=e.rnd()*Math.PI*2,i=e.rnd();if(Math.sin(n)<-.5||Oe(Math.cos(n)*20+i*6,Math.sin(n)*20)<.4)continue;let s=ga(n,i);e.bulb(C(s.x,s.y+2.5,s.z),e.pick(Re),.45+e.rnd()*.5,Ne.far,e.rnd(),0)}}function $_(e,t){let n=e.getAttribute("position");for(let i=0;i<n.count;i++){let s=1+(Oe(n.getX(i)*.5+40,n.getY(i)*.4+n.getZ(i)*.5+40)-.5)*.26*t;n.setXYZ(i,n.getX(i)*s,n.getY(i),n.getZ(i)*s)}return e}function K_(e,t,n,i,s,r){e.floating(2.4,e.rnd()*6,()=>{e.within(new Ae().makeRotationY(e.rnd()*6).scale(C(s,s,s)).setPosition(t,n,i),()=>{e.mesh($_(new Rt(11,17,26,8).rotateX(Math.PI).translate(0,-8.5,0),1.5),mp,L.far,r),e.mesh(new en(11.3,26,8,0,Math.PI*2,0,Math.PI/2).scale(1,.16,1),ph,L.far,r),dp(e,s,r);for(let o=0;o<22;o++){let a=o/22*Math.PI*2;e.bulb(C(Math.cos(a)*11.2,.8,Math.sin(a)*11.2),e.pick(Re),.45*s,Ne.far,e.rnd(),0)}for(let o=0;o<12;o++)e.bulb(C(0,-18-o*1.8,0),e.pick(Tt),.5*s*(1-o/15),Ne.farChase,o/12,0)})})}function pp(e,t,n,i,s,r){e.within(new Ae().makeRotationY(r).setPosition(t,n,i),()=>{for(let[o,a,l,c]of[[s,170,1.5,Re],[s*.93,150,.9,Tt],[s*.5,80,1,Re],[s*.12,24,1.3,Re]])for(let h=0;h<a;h++){let d=h/a*Math.PI*2;e.bulb(C(Math.cos(d)*o,Math.sin(d)*o,0),e.pick(c),l,Ne.farChase,h/a,0)}for(let o=0;o<16;o++){let a=o/16*Math.PI*2;for(let l=2;l<15;l++)e.bulb(C(Math.cos(a)*s*(l/15),Math.sin(a)*s*(l/15),0),e.pick(Re),.8,Ne.farChase,l/15,0);e.bulb(C(Math.cos(a)*s*1.05,Math.sin(a)*s*1.05-2,0),[1,.16,.06],3,Ne.far,e.rnd(),0)}for(let o of[-1,1])e.mesh(new Pt(.8,1.6,s*1.5,6).rotateZ(o*.3).translate(o*s*.23,-s*.72,0),mp,L.far,.3)})}function Wr(e,t,n,i,s){for(let r=0;r<3;r++)for(let o=0;o<190;o++){let a=o/190,l=a*Math.PI*2*5+r*Math.PI*2/3,c=i*.11*(1-a)**1.2+1;e.bulb(C(t+Math.cos(l)*c,-6+a*i,n+Math.sin(l)*c),e.pick(s),1.25,Ne.farChase,a,0)}e.bulb(C(t,i-3,n),[1,.72,.4],8,Ne.far,.5,0)}function xp(e){J_(e);for(let n of fp)Z_(e,n);let t=[[2.62,0,1.25],[3.5,1,1.9],[.42,0,1.2],[4.32,1,1.7],[1.72,1,1.8],[5.02,1,1.75],[3.08,0,1.1],[.95,1,1.9],[5.62,2,1.7]];for(let[n,i,s]of t){let r=fp[i],o=Xr(n,r.away+34),a=new Ae().makeRotationY(Math.atan2(-o.x,-235-o.z)).scale(C(s,s,s)).setPosition(o.x,fh(r,n)*.84-9*s,o.z);e.within(a,()=>up(e,s,r.haze*.8+.08))}for(let n=0;n<20;n++){let i=n/20*Math.PI*2+e.rnd()*.2,s=105+e.rnd()*190,r=Xr(i,s);K_(e,r.x,46+e.rnd()*88+s*.12,r.z,.75+e.rnd()*1.1,.12+s*.0013)}pp(e,-178,62,-236,52,1.25),pp(e,172,58,-60,40,-1.05),Wr(e,-92,-640,150,Re),Wr(e,108,-655,175,Tt),Wr(e,-150,-395,130,Tt),Wr(e,150,-262,140,Re),Wr(e,-140,-40,120,Re);for(let n=0;n<1100;n++){let i=120+e.rnd()*420,s=-310-e.rnd()*420;if(Oe(i*.024,s*.024)<.55)continue;e.bulb(C(i,Ze(i,s)+1.6,s),e.pick(e.rnd()<.2?vt:Re),.5+e.rnd()*.5,Ne.far,e.rnd(),0)}for(let n=0;n<1100;n++){let i=e.rnd()*2-1,s=(e.rnd()+e.rnd()+e.rnd()-1.5)*95;e.bulb(C(-560+i*330+s*.5,250+210*(1-i*i)+s,-240-i*620),e.pick(e.rnd()<.6?vt:Tt),.9+e.rnd()**4*2.4,Ne.far,e.rnd(),0)}for(let n=0;n<1050;n++){let i=e.rnd()<.5?-1:1;e.bulb(C(i*(26+e.rnd()**1.5*250),e.rnd()*170,60-e.rnd()*760),e.pick([Re[0],Re[1],Re[3]]),.75+e.rnd()*.7,Ne.lantern,e.rnd(),0)}}var vp=[.6,.7,.95],_p=[.014,.04,.046],j_=[1,.42,.12];function Q_(e){if(e>-118)return 25;if(e>-172)return 36;if(e>-214)return 27;if(e>-350)return 0;if(e>-424)return 29;return 14}function mh(e,t,n){if(Math.abs(e-Wt(t))<Q_(t)+n||Vi(e,t)>.01)return!1;if(Math.hypot(e/ui.rx,(t-ui.z)/ui.rz)<1.07)return!1;if(Math.hypot(e,t-nt.z)<nt.r+4||Math.hypot(e-Bt.x,t-Bt.z)<38)return!1;if(ys(e,t)>.02||t<-470&&e<45)return!1;return t<14||Math.abs(e)>14}class vh{near=[];far=[];houses=[];constructor(e,t){let n=e.rnd,i=3.9;for(let s=88;s>-512;s-=3.9)for(let r=-103;r<103;r+=3.9){let o=r+n()*3.9,a=s-n()*3.9;if(!mh(o,a,0))continue;let l=Oe(o*.034+3,a*.034)*.7+Oe(o*.11,a*.11+6)*.3;if(l<.44&&n()<.24&&mh(o,a,4)&&!this.houses.some((c)=>Math.hypot(c.x-o,c.z-a)<7.5))this.house(e,o,a);else if(n()<(l>.46?.97:.8))this.tree(e,o,a,l)}this.thicket(e,t);for(let s=-180;s>-640;s-=5.4)for(let r=58;r<330;r+=5.4){let o=r+n()*5.4,a=s-n()*5.4,l=ys(o,a);if(o<104&&l<.5||o>104&&a>-302||Math.abs(a+448)<26&&o<150)continue;let c=Oe(o*.026+8,a*.026)*.7+Oe(o*.09,a*.09)*.3;if(c<.43&&n()<.13&&!this.houses.some((h)=>Math.hypot(h.x-o,h.z-a)<10))this.house(e,o,a,!0);else if(c>.45&&n()<.85)this.far.push({x:o,y:Ze(o,a)-.3,z:a,yaw:n()*6,s:.55+n()*.6,h:7})}for(let s=0;s<5200;s++){let r=ga(n()*Math.PI*2,n());if(Oe(r.x*.017,r.z*.017)<.42+n()*.16||r.y<-14)continue;this.far.push({...r,y:r.y-.4,yaw:n()*6,s:.9+n()*.9,h:9})}}thicket(e,t){let n=[...t],i=2.1;for(let s=-160;s>-482;s-=2.1){if(s<-214&&s>-344)continue;for(let r=-30;r<96;r+=2.1){let o=r+e.rnd()*2.1,a=s-e.rnd()*2.1,l=o>14&&a<-424;if((l?Math.abs(a+444.5+(o-21)*.1)-1.2:Math.abs(o)-(a<-424?1.6:0))<4||!l&&Math.abs(o)>29||Vi(o,a)>.01)continue;if(Math.hypot(o,a-nt.z)<nt.r+2.5||Math.abs(Math.hypot(o-pt.x,a-pt.z)-pt.r)<4.5||a<-478)continue;if(Xt.some((x)=>Math.hypot(x.x-o,x.z-a)<4))continue;let h=Oe(o*.16+11,a*.16);if(h<(l?.36:.26)||e.rnd()>.88)continue;let d=.15+e.rnd()*.15+Math.max(0,h-.45)*.55,u=2.4*d;if(n.some((x)=>Math.hypot(x.x-o,x.z-a)<x.r+u))continue;if(this.near.push({x:o,y:Ze(o,a)-.9*d,z:a,yaw:e.rnd()*6.28,s:d,h:9*d}),t.push({x:o,z:a,r:u*.55}),e.rnd()>.22)continue;let f=e.pick([Re,vt,Tt]);for(let x=0;x<16;x++){let _=(x+.5)/16,m=_*17,p=u*1.05*(1-_)+.05;e.bulb(C(o+Math.cos(m)*p,Ze(o,a)+9*d*(.06+_*.86),a+Math.sin(m)*p),e.pick(f),.09,Ne.twinkle,e.rnd(),1)}}}}tree(e,t,n,i){if(this.houses.some((l)=>Math.hypot(l.x-t,l.z-n)<4.6))return;let s=.42+e.rnd()*.5+Math.max(0,i-.5)*.8,r={x:t,y:Ze(t,n)-.25,z:n,yaw:e.rnd()*6.28,s,h:9*s},o=Math.abs(t)<66;if((o?this.near:this.far).push(r),!o||e.rnd()>.15)return;let a=e.pick([Re,Re,vt,Tt]);for(let l=0;l<26;l++){let c=(l+.5)/26,h=c*22+r.yaw,d=r.h*.27*(1-c)+.1;e.bulb(C(t+Math.cos(h)*d,r.y+r.h*(.14+c*.84),n+Math.sin(h)*d),e.pick(a),.17,Ne.twinkle,e.rnd(),1)}}house(e,t,n,i=!1){let s=.8+e.rnd()*.55,r=-Math.sign(t)*Math.PI/2+(e.rnd()-.5)*1.5,o=Ze(t,n)-.35;this.houses.push({x:t,y:o,z:n,yaw:r,s,h:6*s});let a=(c,h,d)=>C(t+(Math.cos(r)*c+Math.sin(r)*d)*s,o+h*s,n+(Math.cos(r)*d-Math.sin(r)*c)*s);for(let[c,h]of[[0,3.7],[-3.1,0],[3.1,0],[0,-3.7]])e.light(a(c,1.5,h),j_,5);e.bulb(a(0,2.3,3.4),e.pick(Re),.62,Ne.far,e.rnd(),2);for(let c=0;c<9;c++)e.bulb(a(-2.9+c*.72,3+2.6*(1-Math.abs(c-4)/4),3.25),e.pick(Re),.2,Ne.twinkle,e.rnd(),.6);for(let c=0;c<4;c++)e.bulb(a(1.4,6.7,-1),[.15,.17,.25],1.3*s,Ne.smoke,c/4+t,0);let l=a(2.6,0,6.5);if(!i&&!mh(l.x,l.z,0))return;l.y=Ze(l.x,l.z)+2.7,e.bulb(l,e.pick(Re),.6,Ne.far,e.rnd(),2.6)}shade(e){let n=new Map,i=(r,o)=>Math.floor(r/8)+100+(Math.floor(o/8)+200)*1e3,s=Math.hypot(e.x,e.z);for(let r of[...this.near,...this.far,...this.houses]){let o=r.h*.3+.7;for(let[a,l]of[[0,1],[.5,.85],[1,.65]]){let c=r.x-e.x/s*r.h*a,h=r.z-e.z/s*r.h*a,d=i(c,h),u=n.get(d);if(u)u.push([c,h,o*l]);else n.set(d,[[c,h,o*l]])}}return(r,o)=>{let a=1;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)for(let[h,d,u]of n.get(i(r+l*8,o+c*8))??[]){let f=Math.hypot(h-r,d-o)/u;if(f<1.25)a=Math.min(a,.22+.78*Math.min(1,f/1.25)**2)}return a}}blocks(e,t){let n=gh(t1);return[...xh(this.near,gh(e1),e,t,n),...xh(this.far,n,e,t),...xh(this.houses,gh(n1),e,t)]}}function gh(e){let t=new Zn(9);return e(t),Ji(t,new Float32Array(t.pos.length))}function e1(e){e.rod(C(0,-.3,0),C(0,2,0),.2,[.03,.02,.02],L.wood,5);let t=7;for(let n=0;n<t;n++){let i=n/t,s=2.75*(1-i)**.9+.25,r=2.7-i*1.1;e.sheet(14,2,(o,a)=>{let l=-o*Math.PI*2+n*1.9,c=Math.sin(o*Math.PI*2*7),h=s*(1-a)*(1+.2*c*(1-a));return[Math.cos(l)*h,.9+i*7+r*a**1.25-(.35-.16*c)*(1-a)*s*.42,Math.sin(l)*h]},_p,L.fir)}}function t1(e){for(let t=0;t<4;t++){let n=2.65-t*.6;e.sheet(7,1,(i,s)=>{let r=-i*Math.PI*2+t;return[Math.cos(r)*n*(1-s),.7+t*1.85+3.1*s,Math.sin(r)*n*(1-s)]},_p,L.fir)}}function n1(e){let t=[.1,.045,.035];e.box(5.4,3.2,6,0,0,0,t,L.plaster,9);let n=(s)=>2.9+3*(1-Math.abs(s))**1.15;for(let s of[3,-3])e.sheet(6,1,(r,o)=>{let a=(r*2-1)*Math.sign(s);return[a*2.7,2.9+(n(a)-2.9)*o,s]},t,L.plaster);e.sheet(12,5,(s,r)=>{let o=s*2-1,a=(1-Math.abs(o)**8)*(1-Math.abs(r*2-1)**8);return[o*3.3,n(o)-.12+.5*a,(r-.5)*7.2]},vp,L.snow),e.box(.8,2.2,.8,1.4,4,-1,[.09,.05,.045],L.stone,9),e.box(1,.3,1,1.4,6.2,-1,vp,L.snow,9);let i=(s,r,o,a)=>e.within(new Ae().makeRotationY(a).setPosition(s,r,o),()=>{e.sheet(1,1,(l,c)=>[(l-.5)*1.1,c*1.25,.05],[.4,.6,.5],L.window,3.4)});for(let s of[-1.55,1.55])i(s,1,3,0),i(s,1,-3,Math.PI);for(let s of[-1.5,1.5])i(2.7,1,s,Math.PI/2),i(-2.7,1,s,-Math.PI/2);i(0,3.4,3,0),e.box(.95,1.9,.1,0,0,3.02,[.16,.03,.02],L.wood,9)}function xh(e,t,n,i,s){let r=new Map;for(let a of e){let l=`${Math.sign(a.x)}:${Math.floor(a.z/70)}`,c=r.get(l);if(c)c.push(a);else r.set(l,[a])}let o=hi(17);return[...r.values()].map((a)=>{let l=a.map((S)=>({o:S,k:o()})).sort((S,b)=>S.k-b.k).map((S)=>S.o),c=new Float32Array(l.flatMap((S)=>[S.x,S.y+1.2,S.z])),h=new Float32Array(l.flatMap(()=>[0,1,0])),d=i.bake(c,h),u=new Ae,f=new Float32Array(l.length*16);l.forEach((S,b)=>u.makeRotationY(S.yaw).scale(C(S.s,S.s,S.s)).setPosition(S.x,S.y,S.z).toArray(f,b*16));let x=(S)=>{let b=new ht;for(let[T,g]of Object.entries(S.attributes))b.setAttribute(T,g);b.setIndex(S.index),b.setAttribute("aWarm",new Hn(d.slice(),3).setUsage(lc));let R=new ki(b,n,l.length);return R.instanceMatrix.array.set(f),R},_=x(t);if(_.computeBoundingSphere(),!s)return{mesh:_,arrange:(S,b)=>{_.count=Math.ceil(l.length*b)}};let m=x(s);m.boundingSphere=_.boundingSphere;let p=(S,b)=>{let R=S.geometry.getAttribute("aWarm");b.forEach((T,g)=>{S.instanceMatrix.array.set(f.subarray(T*16,T*16+16),g*16),R.array.set(d.subarray(T*3,T*3+3),g*3)}),S.count=b.length,S.visible=b.length>0,S.instanceMatrix.needsUpdate=R.needsUpdate=!0},M="";return{mesh:_,simple:m,arrange:(S,b,R)=>{let T=Math.ceil(l.length*b),g=l.slice(0,T).map((I,k)=>k),v=g.filter((I)=>Math.hypot(l[I].x-S.x,l[I].y-S.y,l[I].z-S.z)<R),A=`${T}:${v.join()}`;if(A===M)return;M=A;let N=new Set(v);p(_,v),p(m,g.filter((I)=>!N.has(I)))}}})}var Cn=(e,t,n,i,s=1)=>new Ae().makeRotationY(i).scale(C(s,s,s)).setPosition(e,t,n),i1=[[.75,.05,.05],[.9,.5,.12],[.1,.25,.75],[.5,.1,.5],[.08,.45,.35]];function xa(e,t,n,i,s){e.floating(.5,e.rnd()*6,()=>{e.ball(s,t,n,i,e.pick(i1),L.chrome,26),e.mesh(new Pt(s*.2,s*.24,s*.25,12).translate(t,n+s*1.06,i),[.8,.5,.15],L.chrome),e.rod(C(t,n+s,i),C(t,n+s+60,i),.02,[.03,.04,.09],L.glow,3),e.mesh(new Ft(s*.16,s*.035,5,14).translate(t,n+s*1.3,i),[.8,.5,.15],L.chrome);for(let o of[-.42,.42])e.mesh(new Ft(s*Math.sqrt(1-o*o)*1.005,s*.028,4,30).rotateX(Math.PI/2).translate(t,n+s*o,i),[.9,.6,.22],L.chrome);let r=[];for(let o=0;o<=20;o++){let a=o/20*Math.PI*2;r.push(C(t+Math.cos(a)*s*1.02,n+Math.sin(a*2)*s*.12,i+Math.sin(a)*s*1.02))}e.garland(r,{density:5,spread:.03,leafy:!1})})}function s1(e,t,n){let i=["pointed","hat","round","pointed","round","hat"];for(let o of[-1,1]){let a=o<0?7:4,l=o<0?0:3;while(a>-108){let c=o<0&&l===0,h=c?11.5:7.4+e.rnd()*3;a-=h/2;let d=c?{width:h,depth:11,floors:4,roof:"round",lean:.24,bulge:.14,twist:-.2,drift:-.05,density:13}:{width:h,depth:9,floors:2+Math.floor(e.rnd()*2.6),roof:i[l%i.length],lean:.05+e.rnd()*.17,bulge:.04+e.rnd()*.13,twist:(e.rnd()-.5)*.5,drift:(e.rnd()-.5)*.24,density:a>-50?10:6.5},u=Wt(a)+o*(c?10.2:9.5+e.rnd()*.7);e.within(Cn(u,.1,a,-o*Math.PI/2+(e.rnd()-.5)*.12),()=>er(e,d)),n.push({x:u+o*d.depth*.5,z:a,r:h*.55,h:d.floors*3.2+h*.6}),a-=h/2+.9+e.rnd()*1.6,l++}}e.within(Cn(0,0,25,Math.PI),()=>{er(e,{width:17,depth:9,floors:4,roof:"round",lean:.12,bulge:.1,twist:.12,drift:.05,density:8})}),n.push({x:0,z:30,r:9,h:20}),eh(e,"Merry",Wt(-38)-.6,18.3,-38,1.4),eh(e,"Christmas",Wt(-38)+.7,14.8,-38,1.4);let s=[];for(let o=-2;o>-116;o-=9.5)s.push(o);s.forEach((o,a)=>{let l=Wt(o);for(let c of[-1,1])ah(e,l+c*5.5,.15,o,-c*.9),t.push({x:l+c*5.5,z:o,r:.3}),Ef(e,l+c*5.5,5.5,o+.12,.5);if(e.wire(C(l-5.5,6.7,o),C(l+5.5,6.7,o),1.15,{drops:!0}),a+1<s.length){let c=s[a+1];if(e.wire(C(l-5.5,6.9,o),C(Wt(c)+5.5,6.9,c),1.5),a%2===0)e.wire(C(l+5.5,6.9,o),C(Wt(c)-5.5,6.9,c),1.3,{colors:vt,size:.17})}});let r=[[-5.9,.2,1.05,.9],[-6.9,-.7,.82,.6],[6.6,-13,1,-1.2],[-6.8,-32,1.1,1.3],[6.9,-55,.95,-1.4],[-6.7,-80,1,1.2]];for(let[o,a,l,c]of r){let h=Wt(a)+o;Zi(e,h,Ze(h,a)-.05,a,l,c),t.push({x:h,z:a,r:.65*l}),n.push({x:h,z:a,r:.55*l,h:2.2*l})}for(let o=-6;o>-112;o-=8.5+e.rnd()*3){let a=e.rnd()<.5?-1:1,l=Wt(o)+a*(7.3+e.rnd()*.5),c=2.6+e.rnd()*1.6;kt(e,l,Ze(l,o),o,c,70);for(let h=0;h<4;h++)Ri(e,l-a*(.5+.35*(h%2)),Ze(l,o)-.02,o-.75+h*.5,.34+e.rnd()*.24,e.rnd()*3);t.push({x:l,z:o,r:.8}),n.push({x:l,z:o,r:.7,h:c})}}function r1(e){for(let t=0;t<5200;t++){let n=(t%2===0?-1:1)*(28+e.rnd()*74),i=20-e.rnd()*490;if(Gi(n,i)>0||ys(n,i)>.02||Math.hypot(n,i-nt.z)<nt.r+2||Math.abs(Oe(n*.05,i*.05)-.5)>.045)continue;e.bulb(C(n,Ze(n,i)+1.3,i),e.pick(e.rnd()<.2?vt:Re),.32+e.rnd()*.28,Ne.far,e.rnd(),.5)}}function o1(e,t,n){let{x:i,z:s}=Bt;wf(e,i,.45,s,22),e.mesh(new Pt(8.6,9,.5,48).translate(i,.22,s),[.5,.6,.85],L.snow),t.push({x:i,z:s,r:9}),n.push({x:i,z:s,r:5,h:20});let{x:r,z:o}=Rf,a=82,l=(u)=>5.6*(1-u)**1.25+.5+3.4*Math.sin(u*Math.PI*2.2)**2*u,c=(u)=>C(Math.sin(u*5)*3.6*u,0,Math.cos(u*4)*2.6*u),h=(u,f,x,_=0)=>{let m=u*f*Math.PI*2+x,p=l(u)+_;return C(r+Math.cos(m)*p,.4+u*a,o+Math.sin(m)*p).add(c(u))};for(let u=0;u<3;u++){let f=u*Math.PI*2/3;e.sheet(150,2,(x,_)=>{let m=h(x,6,f,(_-.5)*1.7);return[m.x,m.y+.12*Math.sin(_*Math.PI),m.z]},[.55,.66,.95],L.snow);for(let x of[-.85,.85]){let _=Array.from({length:170},(m,p)=>h(p/169,6,f,x));e.garland(_,{density:4.6,spread:.12,size:.19,kind:Ne.chase,leafy:!1})}}for(let u=0;u<6;u++){let f=u*Math.PI/3;e.tube(Array.from({length:24},(x,_)=>h(_/23,-1.5,f,-.3)),.09,[.03,.03,.05],L.wood,4,60)}for(let u=0;u<520;u++){let f=e.rnd(),x=e.rnd()*Math.PI*2,_=l(f)+1+e.rnd()**2*7;e.bulb(C(r+Math.cos(x)*_,2+f*a*1.1,o+Math.sin(x)*_).add(c(f)),e.pick(Re),.09+e.rnd()*.1,Ne.twinkle,e.rnd(),0)}let d=h(1,0,0);ia(e,d.x,a+3,d.z,2.6),e.mesh(new Pt(6.6,7,.55,40).translate(r,.25,o),[.5,.6,.85],L.snow),t.push({x:r,z:o,r:7.1}),n.push({x:r,z:o,r:2.5,h:60});for(let u=0;u<12;u++){let f=u/12*Math.PI*2+Math.PI/12;if(Math.abs(Math.cos(f))<.3)continue;let x=i+Math.cos(f)*31,_=s+Math.sin(f)*27;if(Math.hypot(x-r,_-o)<15)continue;e.within(Cn(x,.1,_,Math.atan2(i-x,s-_)),()=>er(e,{width:9,depth:8,floors:3,roof:u%3===0?"round":"hat",lean:.14,bulge:.12,twist:(e.rnd()-.5)*.7,drift:(e.rnd()-.5)*.2,density:5.5})),e.wire(C(i+Math.cos(f)*24,9,s+Math.sin(f)*21),C(i+Math.cos(f)*2.6,15.5,s+Math.sin(f)*2.6),2.6,{density:2.2})}for(let u of[.5,2.64,3.64,5.78]){let f=i+Math.cos(u)*17.5,x=s+Math.sin(u)*17.5;if(Math.hypot(f-r,x-o)<9)continue;kt(e,f,.1,x,6.5,170),t.push({x:f,z:x,r:1.6}),n.push({x:f,z:x,r:1.6,h:6});for(let _=0;_<6;_++)Ri(e,f+Math.cos(_*1.05)*1.7,.12,x+Math.sin(_*1.05)*1.7,.45+e.rnd()*.35,e.rnd()*3)}}function a1(e,t,n){for(let i=0;i<5;i++){let s=-171-i*8.5,r=6+i*.5,o=Array.from({length:15},(a,l)=>{let c=l/14*Math.PI;return C(-Math.cos(c)*4.4,Math.sin(c)**.7*r,s+Math.sin(c*2)*.9)});e.tube(o,.27,[.75,.04,.04],L.candy,9,46),e.garland(o,{density:5,spread:.32,leafy:!1});for(let a of[-4.4,4.4])t.push({x:a,z:s,r:.5})}Cf.forEach(([i,s,r,o,a],l)=>{e.floating(.5+e.rnd()*.4,l*1.7,()=>{e.within(Cn(i,s,r,a,o),()=>{ua(e,5.4,6.5+e.rnd()*3);let c=new Ae().makeRotationZ((e.rnd()-.5)*.22).setPosition(0,.2,0);e.within(c,()=>nr(e,{w:4.6,d:5.2,h:3.3,density:6.5,round:l%3===1})),kt(e,3.9,.3,1.2,3.2,45),kt(e,-3.8,.3,-1.6,2.6,0);for(let h=0;h<3;h++){let d=h*2.1+l;for(let u=0;u<26;u++)e.bulb(C(Math.cos(d)*3.6,-1.6-u*.33,Math.sin(d)*3.6),e.pick(Re),.13*(1-u/34),Ne.chase,u/26,.6)}})}),n.push({x:i,z:r,r:3.5*o,h:s+5})});for(let i=0;i<34;i++){let r=(i%2===0?-1:1)*(8+e.rnd()*26),o=-168-e.rnd()*48;if(Gi(r,o)>.01)continue;let a=3+e.rnd()*4;kt(e,r,Ze(r,o)-.1,o,a,i%3!==2?100:0,i%3===0?vt:Re),t.push({x:r,z:o,r:a*.2}),n.push({x:r,z:o,r:a*.2,h:a})}xa(e,-8,9,-197,1.6),xa(e,7.5,7,-181,1.2),xa(e,17,14,-205,2)}function l1(e){let{from:t,to:n,half:i}=gn,s=[.16,.36,.62],r=90,o=(l)=>t+(n-t)*l,a=(l)=>Ms(o(l));e.sheet(90,4,(l,c)=>[(.5-c)*i*2.2,a(l),o(l)],s,L.ice),e.sheet(90,5,(l,c)=>{let h=c*Math.PI;return[Math.cos(h)*i*-1.1,a(l)-.1-Math.sin(h)*(.7+1.5*(1-Math.sin(l*Math.PI)))*Math.min(1,a(l)),o(l)]},s,L.ice);for(let l of[-1,1]){let c=l*i*1.06,h=Array.from({length:61},(d,u)=>C(c,a(u/60)+1.05+.18*Math.abs(Math.sin(u*.63)),o(u/60)));e.tube(h,.075,[.4,.65,.95],L.ice,6,150),e.garland(h,{density:4.2,spread:.1,size:.13,colors:[...Tt,Tt[1],Re[3]],leafy:!1,kind:Ne.chase});for(let d=1;d<60;d++){let u=d/60;e.rod(C(c,a(u),o(u)),C(c,a(u)+1.1,o(u)),.05,[.4,.65,.95],L.ice);let f=a(u),x=Math.min(f*.55,.5+e.rnd()*3.2);if(x>.25)e.mesh(new Rt(.1+x*.045,x,6).rotateX(Math.PI).translate(c*(.7+e.rnd()*.3),f-.3-x/2,o(u)),[.35,.6,.95],L.ice)}}for(let l of[-1,1])e.sheet(70,3,(c,h)=>[l*i*(.8+.27*h),a(c)+.03+(.16+.12*Oe(c*60,l*5))*Math.sin(h*Math.PI),o(c)],[.6,.7,.95],L.snow);for(let l of[.2,.35,.5,.65,.8]){let c=o(l),h=a(l);for(let d of[-1,1]){let u=[C(d*9,-.2,c),C(d*7.4,h*.55,c),C(d*2.9,h+.2,c),C(d*3.9,h+4.4,c),C(d*1.2,h+7.2,c)];e.tube(u,.3,s,L.ice,8,26),e.garland(u,{density:3.4,spread:.32,colors:Tt,leafy:!1,size:.14})}e.bulb(C(0,h+7.3,c),[.7,.88,1],1,Ne.twinkle,l)}for(let[l,c,h,d]of[[-18,9,-238,2.6],[22,13,-252,3.4],[-30,16,-270,4.2],[33,10,-292,3],[-19,8,-308,2.4],[17,12,-326,2.8]])xa(e,l,c,h,d);for(let l=0;l<60;l++){let c=l/60*Math.PI*2,h=Math.cos(c)*(68+e.rnd()*8),d=-280+Math.sin(c)*(73+e.rnd()*8);if(Math.abs(h)<9)continue;kt(e,h,Ze(h,d)-.2,d,5+e.rnd()*6,110,[vt,Re,vt,Tt][l%4])}}function c1(e){let t=new Ae().makeRotationZ(Math.PI).setPosition(0,_s.y,_s.z);e.within(t,()=>{e.sheet(44,12,(s,r)=>{let o=-s*Math.PI*2,a=47*(1-r)*(.92+.16*Oe(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-.15+.5*Oe(Math.cos(o)*a*.3+40,Math.sin(o)*a*.3+40)-2.5*(1-r)**14,Math.sin(o)*a]},[.5,.6,.9],L.snow),e.sheet(44,8,(s,r)=>{let o=s*Math.PI*2,a=47*(1-r)*(.92+.16*Oe(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-2.6-17*r**.7*(.7+.6*Oe(Math.cos(o)*a*.12+30,Math.sin(o)*a*.12+30)),Math.sin(o)*a]},[.5,.6,.9],L.snow),e.within(Cn(0,0,4,0,1.15),()=>lh(e,6));let i=["hat","pointed","round"];for(let s=0;s<9;s++){let r=s/9*Math.PI*2+.35;e.within(Cn(Math.cos(r)*20,0,Math.sin(r)*20,-r-Math.PI/2,1.05),()=>er(e,{width:8,depth:7,floors:2+s%2,roof:i[s%3],lean:.08,bulge:.08,twist:(e.rnd()-.5)*.5,drift:0,density:5.5}))}for(let s=0;s<17;s++){let r=s/17*Math.PI*2,o=34+s%3*3;e.within(Cn(Math.cos(r)*o,0,Math.sin(r)*o,-r-Math.PI/2,1.2),()=>nr(e,{w:4.8,d:5.4,h:3.2,density:4.5,round:s%4===0}))}for(let s=0;s<26;s++){let r=e.rnd()*Math.PI*2,o=11+s%2*15.5+e.rnd()*3;kt(e,Math.cos(r)*o,0,Math.sin(r)*o,4+e.rnd()*3,60)}for(let s=0;s<10;s++){let r=s/10*Math.PI*2,o=(s+1)/10*Math.PI*2;ah(e,Math.cos(r)*13,0,Math.sin(r)*13,.9),e.wire(C(Math.cos(r)*13,6.7,Math.sin(r)*13),C(Math.cos(o)*13,6.7,Math.sin(o)*13),1.2)}});for(let n=0;n<26;n++){let i=n/26*Math.PI*2,s=32+e.rnd()*10;kt(e,Math.cos(i)*s,_s.y+10.5-s*.12,_s.z+Math.sin(i)*s,5+e.rnd()*5,60,n%2?vt:Re)}for(let n=0;n<26;n++){let i=e.rnd()*Math.PI*2,s=14+e.rnd()*30,r=12+e.rnd()*26;for(let o=0;o<r;o++)e.bulb(C(Math.cos(i)*s,_s.y-3-o*1.1,_s.z+Math.sin(i)*s),e.pick(o%5===0?Tt:Re),.12+(o%5===0?.12:0),Ne.chase,o/r,0)}}function h1(e,t,n){for(let a of[-1,1]){for(let[c,h,d,u]of[[5.4,-362.6,2.6,vt],[8.6,-360.4,3.4,Re],[12.6,-362.8,4.2,Tt],[16.8,-361,3.6,vt],[21,-364.5,4.4,Re]]){let f=Ze(a*c,h);kt(e,a*c,f-.1,h,d,90,u),t.push({x:a*c,z:h,r:d*.22}),n.push({x:a*c,z:h,r:d*.2,h:d});for(let[x,_,m]of[[-1.1,.9,.6],[.2,1.3,.8],[1.2,.7,.5]])Ri(e,a*c+x,Ze(a*c+x,h+_)-.05,h+_,m,e.rnd()*3)}for(let[c,h,d]of[[3.7,-361.2,1.3],[4.4,-364.2,1.6],[7.2,-363.6,1.8],[10.4,-364,2.1]])kt(e,a*c,Ze(a*c,h)-.06,h,d,44,d>1.7?Re:vt),t.push({x:a*c,z:h,r:d*.2});let l={x:a*6.6,z:-359.4};Zi(e,l.x,Ze(l.x,l.z)-.05,l.z,.85,-a*.5),t.push({...l,r:.55})}kt(e,0,.1,nt.z,12.5,620),t.push({x:0,z:nt.z,r:3.3});let i=[[8.2,12,.34],[12.2,17,.42],[16.4,21,.52]];for(let[a,l,c]of i)for(let h=0;h<l;h++){let d=(h+.5)/l*Math.PI*2,u=Math.cos(d)*a;if(Math.abs(u)<2.6)continue;let f=nt.z+Math.sin(d)*a;e.within(Cn(u,.1,f,-d-Math.PI/2+(e.rnd()-.5)*.4,c),()=>{if(h%4===1)er(e,{width:7,depth:6,floors:3,roof:"hat",lean:.1,bulge:.12,twist:.3,drift:0,density:3});else nr(e,{w:4.8,d:5,h:3.2,density:3.4,round:h%3===0})}),t.push({x:u,z:f,r:2.6*c+.2})}for(let a=0;a<40;a++){let l=e.rnd()*Math.PI*2,c=6.4+e.rnd()*12;if(Math.abs(Math.cos(l)*c)<2.4)continue;kt(e,Math.cos(l)*c,.1,nt.z+Math.sin(l)*c,.9+e.rnd()*1.2,0)}for(let a=0;a<700;a++){let l=C(e.rnd()-.5,e.rnd()-.5,e.rnd()-.5).normalize().multiplyScalar(nt.r*.93*Math.cbrt(e.rnd()));if(l.y+nt.y<.6)continue;e.bulb(l.add(C(0,nt.y,nt.z)),a%3===0?Tt[1]:Re[3],.07+e.rnd()*.08,Ne.ball,e.rnd(),0)}let s=[.95,.55,.16],r=nt.y+nt.r;e.mesh(new Pt(4.6,5.4,3.4,32,2).translate(0,r+.7,nt.z),s,L.chrome),e.mesh(new Ft(2.6,.42,10,32).translate(0,r+4.6,nt.z),s,L.chrome);for(let a of[r-.8,r+2.2]){let l=Array.from({length:25},(c,h)=>{let d=h/24*Math.PI*2;return C(Math.cos(d)*5.4,a,nt.z+Math.sin(d)*5.4)});e.garland(l,{density:4,size:.24,leafy:!1})}let o=Math.sqrt(nt.r**2-nt.y**2);for(let a of[-1,1]){let l=Array.from({length:22},(c,h)=>{let d=.13+h/21*(Math.PI-.26);return C(a*Math.sin(d)*(o+.6),.35,nt.z+Math.cos(d)*(o+.6))});e.garland(l,{density:7,spread:.22})}for(let a=0;a<30;a++){let c=(a%2===0?-1:1)*(12+e.rnd()*26),h=-352-e.rnd()*100;if(Math.hypot(c,h-nt.z)<nt.r+3||ys(c,h)>0)continue;let d=4+e.rnd()*5;kt(e,c,Ze(c,h)-.2,h,d,90,a%2===0?vt:Re),t.push({x:c,z:h,r:d*.2}),n.push({x:c,z:h,r:d*.2,h:d})}}function u1(e,t){let{y:n,z:i,h:s,r}=zr;for(let o=0;o<7;o++)for(let a=0;a<640;a++){let l=(a+e.rnd())/640,c=l*Math.PI*2*2.4+o*Math.PI*2/7,h=r*(1-l)**.92*(.96+e.rnd()*.08),d=o%7===3?Tt[1]:o%7===5?[1,.12,.1]:e.pick(Re);e.bulb(C(Math.cos(c)*h,n+l*s,i+Math.sin(c)*h),d,.36+e.rnd()*.34,Ne.tree,l,0)}for(let o=0;o<1500;o++){let a=e.rnd()**1.3,l=e.rnd()*Math.PI*2,c=r*(1-a)**.92*e.rnd()**.35;e.bulb(C(Math.cos(l)*c,n+a*s,i+Math.sin(l)*c),e.pick(Re),.2+e.rnd()*.2,Ne.tree,e.rnd(),0)}ia(e,0,n+s+4,i,6),Pf.forEach(([o,a,l,c],h)=>{e.floating(.9,h*1.3,()=>e.within(Cn(o,a,l,-Math.atan2(o,l+467)+Math.PI,c),()=>{ua(e,5.4,8),e.within(new Ae().makeTranslation(0,.2,0),()=>nr(e,{w:4.6,d:5.2,h:3.3,density:6,round:h%2===0})),kt(e,3.8,.3,1.4,3.4,50)}))});for(let o=0;o<9;o++){let a=-428-o*4.6;for(let l of[-1,1]){let c=l*3.6;tr(e,c,Ze(c,a)+.08,a,1.2)}}Zi(e,-4.6,Ze(-4.6,-469)-.05,-469,1,Math.PI*.95),Zi(e,-5.9,Ze(-5.9,-468.6)-.05,-468.6,.75,Math.PI*.9),t.push({x:-5,z:-469,r:1.2})}function d1(e){let n=(o,a,l=0)=>{let c=o*Math.PI*2*.975,h=oa(c);return C(h.x-Math.sin(c)*a,h.y+l,h.z+Math.cos(c)*a)},i=(o)=>[o.x,o.y,o.z];e.sheet(150,4,(o,a)=>i(n(o,(a-.5)*pt.half*2)),[.2,.42,.72],L.ice),e.sheet(150,4,(o,a)=>i(n(o,(a-.5)*pt.half*2,-.12-.7*Math.sin(a*Math.PI))),[.16,.36,.62],L.ice);for(let o of[-pt.half,pt.half]){e.garland(Array.from({length:150},(a,l)=>n(l/149,o,.08)),{density:4.5,spread:.05,size:.15,leafy:!1,kind:Ne.chase,colors:[Re[3],[1,.6,.26]]});for(let a=2;a<30;a++){let l=n(a/31,o);e.rod(l,l.clone().setY(l.y+1.15),.04,[.3,.55,.9],L.ice),e.bulb(l.clone().setY(l.y+1.25),a%2?Tt[1]:Re[3],.42,Ne.twinkle,e.rnd(),.7)}}e.within(Cn(Be.x,Be.y-.42,Be.z,0,1.62),()=>ua(e,5.4,9));let s=Array.from({length:41},(o,a)=>{let l=a/40*Math.PI*2;return C(Be.x+Math.cos(l)*(Be.r-.4),Be.y+.12,Be.z+Math.sin(l)*(Be.r-.4))});e.garland(s,{density:5,spread:.05,size:.13,leafy:!1,kind:Ne.chase});let r=(o,a)=>{let l=Math.min(1,Math.hypot(o-Be.x,a-Be.z)/9.6);return Be.y-.42+1.62*(.48-.45*l**6-.75*l**12)};kt(e,-10.6,r(-10.6,-473.6),-473.6,3.6,260,vt),kt(e,-13,r(-13,-470.6),-470.6,2.3,90),kt(e,-9.4,r(-9.4,-479.2),-479.2,2.6,110);for(let[o,a,l,c]of[[-9.2,-472.6,.55,.4],[-9.9,-471.9,.42,1.1],[-8.9,-474.4,.48,2],[-11.9,-472.2,.5,.2],[-9.6,-475.2,.36,.9]])Ri(e,o,r(o,a),a,l,c);Zi(e,-6.9,r(-6.9,-476.2),-476.2,.95,.35),Zi(e,-5.8,r(-5.8,-476.8),-476.8,.66,.2);for(let[o,a]of[[-7.6,-470.6],[-6.7,-473],[-5,-474.6],[-3.6,-478.4],[-11.6,-468.4],[-7.6,-479.6]])tr(e,o,r(o,a)+.08,a,1)}function f1(e,t){let n=[.012,.011,.016],i=(o)=>(a)=>{a.x+=a.y*.05,a.z+=a.y*.24+o};for(let o=0;o<34;o++){let a=19+o*2.6,l=-451.5-o*.32,c=Ze(a,l)-.2;if(e.within(i(0),()=>{e.box(.2,5.4,.2,a,c,l,n,L.wood,2),e.ball(.2,a,c+5.5,l,n,L.wood,7);for(let h of[.7,4.7])e.rod(C(a,c+h,l),C(a+2.6,c+h,l-.32),.05,n,L.wood);if(o<16)for(let h=1;h<9;h++)e.rod(C(a+h*.29,c+.2,l-h*.036),C(a+h*.29,c+5,l-h*.036),.022,n,L.wood,3)}),o<24)t.push({x:a,z:l,r:.4},{x:a+1.3,z:l-.16,r:.6})}for(let o=0;o<17;o++){let a=21.5+o*3.4+o*o*.12,l=-443.5+Math.sin(o*.5)*2.4-o*.35;for(let c of[-1,1]){let h=l+c*1.7,d=Ze(a,h);e.rod(C(a,d-.2,h),C(a,d+.95,h),.035,n,L.wood),tr(e,a,d+1,h,.85)}}let s={x:33,z:-436.6};kt(e,s.x,Ze(s.x,s.z)-.1,s.z,6.2,190,vt),t.push({...s,r:1.5});for(let[o,a,l,c]of[[31.2,-438.1,.8,.4],[32.2,-438.9,.55,1.1],[30.8,-437,.5,2]])Ri(e,o,Ze(o,a)-.05,a,l,c);for(let[o,a,l]of[[29.2,-439.3,1],[28.6,-438,.7]])Zi(e,o,Ze(o,a)-.06,a,l,-1.35),t.push({x:o,z:a,r:.65*l});let r;for(let o=0;o<9;o++){let a=48+o*24,l=-434-o*3.5,c=Ze(a,l);e.rod(C(a,c-.5,l),C(a+.5,c+9,l+.6),.13,n,L.wood,5),e.rod(C(a+.4,c+8,l-.9),C(a+.5,c+8,l+2),.07,n,L.wood);let h=C(a+.5,c+8.1,l+.6);if(r)e.wire(r,h,1.6,{density:.8,size:.2});r=h}for(let o=0;o<26;o++){let a=195+e.rnd()*60,l=-520+e.rnd()*150;e.within(Cn(a,Ze(a,l)-.5,l,-Math.PI/2+(e.rnd()-.5),1.5),()=>nr(e,{w:5,d:6,h:3.2,density:1}))}e.within(Cn(226,Ze(226,-462)-.5,-462,-Math.PI/2,1.1),()=>lh(e,1.5))}function p1(e){Xt.forEach((t,n)=>{if(n===0)return;let i=t.z<gn.from&&t.z>gn.to,s=Wi(t.x,t.z,99);for(let r=0;r<44;r++){let o=r/44*Math.PI*2,a=t.x+Math.cos(o)*1.25,l=t.z+Math.sin(o)*1.25;e.bulb(C(a,(i?Ms(l):s)+.08,l),[1,.66,.26],.1,Ne.chase,r/44)}for(let r=0;r<26;r++)e.bulb(C(t.x+(e.rnd()-.5)*1.6,s+2.6+e.rnd()*5,t.z+(e.rnd()-.5)*1.6),[1,.7,.32],.06,Ne.twinkle,e.rnd(),0)})}var _h=[{build:xp},{build:s1},{build:r1},{build:o1},{build:a1},{build:l1},{build:c1},{build:h1},{build:(e,t)=>{u1(e,t),d1(e),f1(e,t),p1(e)}},{landmark:!0,build:(e)=>e.within(Cn(Hi.x,Hi.y,Hi.z,Hi.yaw,Hi.scale),()=>cp(e))}];var m1=()=>new Promise((e)=>setTimeout(e));function g1(e){e.traverse((t)=>{if(!(t instanceof ft||t instanceof Rn))return;let n=t.geometry;n.computeBoundingSphere();for(let i of[...Object.values(n.attributes),n.index])if(i instanceof Ut&&i.usage===ac)i.onUpload(function(){this.array=new Float32Array(0)})})}var nn=(e,t)=>new Ut(e instanceof Float32Array?e:new Float32Array(e),t);function bs(e,t,n,i={}){return new Mt({vertexShader:e,fragmentShader:t,uniforms:n,...i})}var Pi={transparent:!0,depthWrite:!1,blending:Fi,blendSrc:Gn,blendDst:Gn};function Mh(e){let t=new ht;return t.setAttribute("position",nn(e.bPos,3)),t.setAttribute("aCol",nn(e.bCol,3)),t.setAttribute("aInfo",nn(e.bInfo,3)),t.setAttribute("aBob",nn(e.bBob,2)),t}function Ji(e,t){let n=new ht;return n.setAttribute("position",nn(e.pos,3)),n.setAttribute("normal",nn(e.nor,3)),n.setAttribute("aCol",nn(e.col,3)),n.setAttribute("aGlow",nn(t,3)),n.setAttribute("uv",nn(e.uv,2)),n.setAttribute("aInfo",nn(e.info,4)),n.setIndex(new Ut(new Uint32Array([...e.idx,...e.fineIdx]),1)),n}var yh={x:160,y:400,z:64},yp=(e,t,n)=>`${Math.floor(e/yh.x+.5)}:${Math.floor(t/yh.y)}:${Math.floor(n/yh.z)}`;function x1(e,t,n){let i=new Map;return[e.idx,e.fineIdx].forEach((s,r)=>{for(let o=0;o<s.length;o+=3){let a=s[o]*3,l=yp(e.pos[a],e.pos[a+1],e.pos[a+2]),c=i.get(l);if(!c)i.set(l,c=[[],[]]);c[r].push(s[o],s[o+1],s[o+2])}}),[...i.values()].map((s)=>{let r=new Map,[o,a]=s.map((u)=>new Uint32Array(u.map((f)=>{let x=r.get(f);if(x===void 0)r.set(f,x=r.size);return x}))),l=(u,f)=>{let x=new Float32Array(r.size*f);for(let[_,m]of r)for(let p=0;p<f;p++)x[m*f+p]=u[_*f+p];return new Ut(x,f)},c={position:l(e.pos,3),normal:l(e.nor,3),aCol:l(e.col,3),aGlow:l(t,3),uv:l(e.uv,2),aInfo:l(e.info,4)},h=(u)=>{if(u.length===0)return;let f=new ht;for(let[x,_]of Object.entries(c))f.setAttribute(x,_);return f.setIndex(new Ut(u,1)),f.computeBoundingSphere(),new ft(f,n)},d={main:h(o),trim:h(a)};return{...d,bounds:(d.main??d.trim).geometry.boundingSphere,landmark:e.landmark}})}function v1(e,t){let n=new Map;for(let s=0;s<e.bPos.length/3;s++){let r=yp(e.bPos[s*3],e.bPos[s*3+1],e.bPos[s*3+2]),o=n.get(r);if(o)o.push(s);else n.set(r,[s])}let i=hi(23);return[...n.values()].map((s)=>{let r=s.map((h)=>({v:h,k:i()})).sort((h,d)=>h.k-d.k).map((h)=>h.v),o=(h,d)=>nn(r.flatMap((u)=>h.slice(u*d,u*d+d)),d),a=new ht;a.setAttribute("position",o(e.bPos,3)),a.setAttribute("aCol",o(e.bCol,3)),a.setAttribute("aInfo",o(e.bInfo,3)),a.setAttribute("aBob",o(e.bBob,2)),a.computeBoundingSphere();let l=new Rn(a,t),c={points:l,total:r.length,share:1,bounds:a.boundingSphere,landmark:e.landmark};return l.onBeforeRender=()=>{t.uniforms.uBoost.value=c.share**-.75,t.uniformsNeedUpdate=!0},c})}function _1(e,t,n,i){let s=Math.hypot(i.x,i.z),r=i.x/s,o=i.z/s,a=i.y/s,l=1;for(let c of n){let h=c.x-e,d=c.z-t,u=h*r+d*o,f=c.h/a;if(u<-c.r||u>f+c.r)continue;let x=Math.abs(h*o-d*r),_=.4+Math.max(0,u)*.05,m=Fo.smoothstep(x,c.r-_,c.r+_),p=Fo.smoothstep(u,f-2,f+2);l*=Math.max(m,p,.12)}return l}var Ki={x0:11,x1:66,z0:-479,z1:-424};function va(e,t,n,i,s,r,o=0){let a=e.length,l=t.length,c=new Float32Array(a*l*3),h=new Float32Array(a*l*3),d=[];for(let f=0;f<l;f++)for(let x=0;x<a;x++){let _=(f*a+x)*3,m=t[f],p=e[x]+Wt(m);c[_]=p;let M=o>0&&p>Ki.x0+2&&p<Ki.x1-2&&m>Ki.z0+2&&m<Ki.z1-2;if(c[_+1]=Ze(p,m)-(M?o:0),c[_+2]=m,h[_]=Vi(p,m),h[_+1]=Gi(p,m),h[_+2]=_1(p,m,i,s)*r(p,m),x<a-1&&f<l-1){let S=f*a+x;d.push(S,S+1,S+a,S+1,S+a+1,S+a)}}let u=new ht;return u.setAttribute("position",nn(c,3)),u.setIndex(d),u.computeVertexNormals(),u.setAttribute("aGround",nn(h,3)),u.setAttribute("aGlow",nn(n.bake(c,u.getAttribute("normal").array),3)),u}var $i=(e,t,n,i=1)=>Array.from({length:n+1},(s,r)=>{let o=r/n;if(i===1)return e+(t-e)*o;let a=o*2-1;return(t-e)/2*Math.sign(a)*Math.abs(a)**i+(e+t)/2});function y1(e){let t=new Zn(77),n=[],i=[1,0,0],s=[.012,.012,.02],r=[.35,.025,.025],o=[.55,.58,.7],a=(g,v)=>{v();while(n.length<t.pos.length/3)n.push(g)};a(0,()=>{let g=[[.36,.48],[.33,.56],[.25,.95],[.2,1.14],[.23,1.36],[.17,1.47],[.07,1.52]].map(([v,A])=>new ye(v,A));t.mesh(new qn(g,9).scale(1,1,.78),i,L.plaster),t.ball(.125,0,1.63,0,[.2,.1,.075],L.plaster,8,1.15),t.mesh(new Rt(.15,.3,9).translate(0,1.84,-.01),r,L.plaster),t.mesh(new Ft(.125,.035,4,9).rotateX(Math.PI/2).translate(0,1.71,-.005),o,L.snow),t.ball(.055,0,2,-.01,o,L.snow,6),t.mesh(new Ft(.11,.05,4,9).rotateX(Math.PI/2).translate(0,1.49,0),r,L.plaster),t.box(.1,.42,.04,.07,1.06,-.17,r,L.plaster,3)});for(let g of[-1,1])a(g,()=>t.box(.13,.8,.17,g*.1,0,0,s,L.plaster,.4)),a(-g*.7,()=>t.mesh(new Rr(.065,.5,2,5).rotateZ(g*.14).translate(g*.29,1.08,0),i,L.plaster));let l=Ji(t,new Float32Array(t.pos.length).map((g,v)=>[.42,.17,.05][v%3]));l.setAttribute("aLimb",nn(n,1));let c=hi(5),h=[[.03,.045,.11],[.12,.02,.02],[.05,.05,.06],[.1,.06,.03],[.025,.06,.06]],d=[],u=(g,v,A,N,I)=>{d.push({x:g,z:v,dir:A,speed:N,size:.95+c()*.1}),d.push({x:g+.62,z:v+.1,dir:A,speed:N,size:I?.62:.92+c()*.08})};u(-4.6,-9,-1,.85,!0),u(-2.7,-21,-1,.95,!1),u(3.4,-16,1,.8,!0),u(4,-40,-1,.9,!1),u(-4.4,-52,1,.75,!0),u(1.4,-70,1,.9,!1),u(-3.9,-88,-1,.8,!1);for(let g of[-30,-61,-97])d.push({x:3.9-c()*7.5,z:g,dir:c()<.5?-1:1,speed:1.1,size:1});let f=[[8.6,-146,2.3],[9.2,-146.4,2.6]];for(let g=0;g<30;g++){let v=.5+g*.187+c()*.12,A=12+c()*4.5;f.push([Bt.x+Math.cos(v)*A,Bt.z+Math.sin(v)*A,Math.atan2(-Math.cos(v),-Math.sin(v))])}for(let g=0;g<16;g++)f.push([(g%2?1:-1)*(5.5+c()*9),-172-g*2.4,c()*6]);let x=Array.from({length:46},(g,v)=>({x:(v%2===0?-1:1)*(24+c()*14),z:ui.z+(c()-.5)*62,r:3+c()*11,a:c()*6.28,pace:(c()<.5?-1:1)*(1.8+c()*2),size:c()<.25?.68:.98})),_=bs(Xi,qi,e,{side:At,defines:{PEOPLE:""}}),m=(g,v,A)=>{let N=new ht;for(let[k,B]of Object.entries(l.attributes))N.setAttribute(k,B);N.setIndex(l.index),N.setAttribute("aCoat",new Hn(new Float32Array(g.flatMap(()=>h[Math.floor(c()*h.length)])),3)),N.setAttribute("aWalk",new Hn(new Float32Array(g.flatMap((k)=>[c()*6,k])),2));let I=new ki(N,_,g.length);return I.boundingSphere=new si(v,A),{mesh:I,bounds:I.boundingSphere}},p=m(d.map((g)=>g.speed),C(0,1,-51),63),M=m(f.map(()=>0),C(0,1,-170),42),S=m([0,0],C(15.8,15,-443),3),b=m(x.map(()=>.45),C(0,1,ui.z),64),R=new Ae,T=({mesh:g},v,A,N,I,k)=>g.setMatrixAt(v,R.makeRotationY(I).scale(C(k,k,k)).setPosition(A,Math.max(0,Ze(A,N)),N));f.forEach(([g,v,A],N)=>T(M,N,g,v,A,.98)),[[15.5,-443.4,1.35],[16.1,-443.1,1.5]].forEach(([g,v,A],N)=>T(S,N,g,v,A,.98));for(let{mesh:g}of[M,S])g.computeBoundingSphere();return{crowds:[p,M,S,b],walk:(g,v)=>{d.forEach((A,N)=>{if(A.z+=A.dir*A.speed*v,A.z<-112)A.dir=1;else if(A.z>9)A.dir=-1;T(p,N,A.x+Wt(A.z),A.z,A.dir<0?Math.PI:0,A.size)}),x.forEach((A,N)=>{A.a+=A.pace/A.r*v;let I=A.pace>0?0:Math.PI;T(b,N,A.x+Math.cos(A.a)*A.r,A.z+Math.sin(A.a)*A.r,-A.a+I,A.size)});for(let{mesh:A}of[p,b])A.instanceMatrix.needsUpdate=A.visible}}}async function Mp(e,t,n,i){let s=n?{LITE:""}:{},r=[],o=[],a=[],l=_h.length*2+5,c=0,h=async()=>{i(c++/l),await m1()};for(let[W,he]of _h.entries()){await h();let ge=new Zn(1200+W*17,he.landmark);he.build(ge,r,o),a.push(ge)}await h();let d=new Zn(4242),u=new vh(d,r);a.push(d);let f=u.shade(t),x=new ih(a.map((W)=>W.lights)),_=new yn,m=new yn,p=new yn,M=bs(Xi,qi,e,{side:At,defines:s}),S=bs(aa,Qs,{...e,uBoost:{value:1}},{...Pi,defines:s}),b=[],R=[],T=!0;for(let W=a.shift();W;W=a.shift()){if(await h(),T){_.add(new ft(Ji(W,x.bake(W.pos,W.nor)),M));let he=new Rn(Mh(W),S);he.onBeforeRender=()=>{S.uniforms.uBoost.value=1,S.uniformsNeedUpdate=!0},m.add(he),T=!1;continue}b.push(...x1(W,x.bake(W.pos,W.nor),M)),R.push(...v1(W,S))}for(let W of b)_.add(...[W.main,W.trim].filter((he)=>he!==void 0));m.add(...R.map((W)=>W.points));let g=bs(Df,Uf,e,{side:At,defines:s}),v=n?1.7:1.1,A=$i(-104,104,n?124:190,1.35),N=[92,0,-60,-120,-200,-300,-400,-516];for(let W=0;W<N.length-1;W++){if(W%3===0)await h();p.add(new ft(va(A,$i(N[W],N[W+1],Math.round((N[W]-N[W+1])/v)),x,o,t,f,1.5),g))}p.add(new ft(va($i(Ki.x0,Ki.x1,n?110:165),$i(Ki.z1,Ki.z0,n?110:165),x,o,t,f),g)),p.add(new ft(va($i(104,560,70),$i(-300,-860,90),x,[],t,f),g)),p.add(new ft(va($i(36,104,30),$i(-516,-860,60),x,[],t,f),g));let I=new ft(new en(nt.r,72,48),bs(Of,Bf,e,{...Pi,side:At}));I.position.set(0,nt.y,nt.z),p.add(I);let k=n?1300:2600,B=hi(3),z=new ht;z.setAttribute("position",nn(Array.from({length:k*3},B),3)),z.setAttribute("aSeed",nn(Array.from({length:k*3},B),3));let K=new Rn(z,bs(Vf,Wf,e,Pi));K.frustumCulled=!1,p.add(K);let ie=u.blocks(bs(Xi,qi,e,{side:At,defines:{...s,SCATTER:""}}),x);for(let{mesh:W,simple:he}of ie)p.add(W,...he?[he]:[]);let H=y1(e);_.add(...H.crowds.map((W)=>W.mesh));let te=(W,he)=>W.distanceTo(he.center)-he.radius,J=(W,{scenery:he,reach:ge,detail:Q})=>{let se=ge*.5;for(let{main:me,trim:Ie,bounds:Se,landmark:Ee}of b){let rt=te(W,Se);if(me)me.visible=Ee||rt<ge;if(Ie)Ie.visible=rt<(Ee?se:Q)}for(let me of R)me.share=Math.min(1,Math.max(.1,(me.landmark?se:Q)/Math.max(1,te(W,me.bounds)))),me.points.geometry.setDrawRange(0,Math.ceil(me.total*me.share));for(let me of ie)me.arrange(W,he,ge*.16);for(let{mesh:me,bounds:Ie}of H.crowds)me.visible=te(W,Ie)<ge*.45};for(let W of[_,m,p])g1(W);return i(1),{solid:_,lights:m,unmirrored:p,solids:r,prune:J,walkPeople:H.walk}}var Sp=7.5,_a=1.5;function M1(){let e=[[.8,7]];for(let r=-4;r>-116;r-=8)e.push([Wt(r),r]);e.push([0,-116],[-8,-126],[-12.6,-140],[-8,-154],[0,-165],[0,-212],[0,-350],[0,-384],[4.7,-388.5],[4.7,-395.5],[0,-400],[0,-430],[9,-440],[17,-446],[8,-456],[0,-463],[0,-473.6]);let t=[],n=0,i=(r,o)=>{n=Wi(r,o,n),t.push(C(r,n,o))};for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[l,c]=e[r],h=Math.max(1,Math.round(Math.hypot(l-o,c-a)/_a));for(let d=0;d<h;d++)i(o+(l-o)*d/h,a+(c-a)*d/h)}let s=Math.round(Math.PI*2*pt.r/_a);for(let r=1;r<=s;r++){let o=oa(r/s*Math.PI*2);t.push(C(o.x,o.y,o.z))}return t.push(C(Be.x,Be.y,Be.z),C(Be.x+1.6,Be.y,Be.z+7.3)),t}function Sh(e,t,n){let i={...e,uAt:{value:t},uTilt:{value:0},uSize:{value:n}},s=new ft(new Yn(1,1),new Mt({vertexShader:zf,fragmentShader:kf,uniforms:i,...Pi,side:At}));return s.frustumCulled=!1,s}class bh{group=new yn;route=M1();position=C(0,2,0);velocity=C(0,0,0);body;dust;before=C(0,0,0);here=0;constructor(e){this.body=Sh(e,this.position,1.05),this.dust=new Yi(e,110,2.4,.11),this.group.add(this.body,this.dust.points)}gather(e){this.here=this.nearest(e,0,this.route.length-1),this.position.copy(this.goal(e,this.here+2)),this.before.copy(this.position),this.velocity.set(0,0,0)}update(e,t,n,i){this.here=this.nearest(n,this.here-14,this.here+22);let s=i.map((h)=>this.nearest(C(h.x,h.y,h.z),0,this.route.length-1)),r=s.filter((h)=>h>this.here+1),o=r.length>0?Math.min(...r):s.length>0?Math.max(...s):this.route.length-1,a=st(o-this.here,-Sp/_a,Sp/_a),l=this.goal(n,this.here+a);l.x+=Math.sin(e*1.3)*.7,l.y+=Math.sin(e*2.1)*.28,l.z+=Math.cos(e*1.1)*.5;let c=l.sub(this.position);this.velocity.addScaledVector(c,t*5.5).multiplyScalar(Math.exp(-t*3.1)),this.position.addScaledVector(this.velocity,t),this.body.material.uniforms.uTilt.value=st(this.velocity.length()*.06,0,.5),this.dust.shed(e,t,Math.min(30,12+this.velocity.length()*2),this.before,this.position,.16),this.before.copy(this.position)}goal(e,t){let n=this.route[st(Math.round(t),0,this.route.length-1)];return C(n.x,Math.max(n.y,e.y-1)+1.75,n.z)}nearest(e,t,n){let i=0,s=1/0;for(let r=Math.max(0,t);r<=Math.min(this.route.length-1,n);r++){let o=this.route[r].distanceToSquared(e);if(o<s)s=o,i=r}return i}}var ji=10,ya=150,bp=3,Ma=.95,Eh=16,qr=C(Bt.x,23.4,Bt.z),Ep=12,sn={from:be.writing+1.4,to:be.writing+12.2},wh=be.fireworks+.3,S1=C(0,-400,0),It={flower:0,willow:1,ring:2,heart:3,star:4,twice:5,falls:6},Qt=[1,.5,.12],Es=[1,.1,.24],Th=[.16,.4,1],Ah=[.12,.95,.45],Rh=[.68,.22,1],ws=[.85,.9,1],qt=(e,t,n,i,s,r,o)=>({at:be.fireworks-1.9+e,form:t,x:n,y:i,tint:s,heart:r,reach:o}),Sa=[qt(3.8,It.flower,4,88,Qt,Es,47),qt(5.7,It.willow,-18,98,Qt,Qt,42),qt(6.35,It.willow,26,94,Qt,Qt,39),qt(7.6,It.ring,-34,80,Th,ws,35),qt(8,It.ring,34,92,Rh,Qt,35),qt(9.5,It.heart,0,92,Es,[1,.45,.6],35),qt(11.4,It.star,-4,84,Qt,ws,39),qt(13.3,It.twice,-30,86,Ah,Qt,35),qt(13.95,It.twice,32,90,Es,Th,35),qt(15.2,It.flower,-44,80,Rh,ws,39),qt(15.5,It.flower,0,100,Es,Qt,49),qt(15.8,It.flower,44,82,Th,ws,39),qt(16.6,It.ring,-36,98,Qt,Es,33),qt(16.9,It.heart,26,90,Es,ws,26),qt(17.6,It.twice,0,88,Qt,Ah,44),qt(17.9,It.flower,-48,92,Ah,Qt,36),qt(18.2,It.flower,48,94,Rh,Es,36),qt(19,It.falls,0,100,Qt,ws,69),qt(19.1,It.willow,-34,108,Qt,Qt,44),qt(19.2,It.willow,34,108,Qt,Qt,44)],Ap=(...e)=>new Ln(e.map((t)=>C(...t)),!1,"centripetal"),b1=Ap([-92,72,-240],[-66,58,-214],[-38,40,-194],[-20,25,-176],[-13.6,16,-158],[-13,12.6,-149],[-13,12.5,-144],[-13,12.5,-140]),ba=Ap([-13,12.5,-140],[-13,12.5,-137],[-13,12.8,-133],[-11.5,16,-121],[-7,25.5,-102],[-3,33,-72],[-1,38,-36],[5,42,-2],[22,46,25],[48,50,32],[74,54,12],[84,56,-32],[74,56,-86],[58,57,-138],[52,66,-190],[62,86,-246],[72,100,-302],[62,88,-358],[52,70,-408],[58,62,-456],[74,70,-512],[64,88,-570],[14,98,-606],[-38,106,-580],[-60,114,-516],[-64,122,-446],[-60,128,-386]),Yr=.16;function Ch(e){if(e<be.ride)return b1.getPointAt(1-(1-st((e-be.landing)/(be.boarding-be.landing)))**2);let t=be.moon-be.ride;if(e>be.moon)return ba.getPointAt(1).addScaledVector(ba.getTangentAt(1),ba.getLength()/t/(1-Yr/2)*(e-be.moon));let n=(e-be.ride)/t;return ba.getPointAt((n<Yr?n**2/(2*Yr):n-Yr/2)/(1-Yr/2))}function E1(){let e=(o,a)=>{let l=new Ln(o.map((c)=>C(Bt.x-c.x,a+c.y,-18)),!1,"centripetal");return l.getSpacedPoints(Math.max(2,Math.round(l.getLength()/.55)))},t=[...sa("Merry",Ep).map((o)=>e(o,80)),...sa("Christmas",Ep).map((o)=>e(o,48))],n=[],i=[],s=0,r;for(let o of t)for(let a of o)s+=r?r.distanceTo(a):0,r=a,n.push({p:a,at:s}),i.push({p:a,at:s});for(let o of n)o.at/=s;return{path:n,ink:i.flatMap((o)=>o.p.toArray()),marks:i.map((o)=>o.at/s)}}function Ph(e){let t=Te(135,25,Math.abs(e.z-Hi.z))*Te(45,68,e.y);return e.x-=74*t,t}var wp=(e,t)=>({yaw:Math.atan2(e.x-t.x,e.z-t.z),pitch:Math.asin(st((t.y-e.y)/Math.max(.01,e.distanceTo(t)),-1,1))}),Tp=(e)=>Math.atan2(Math.sin(e),Math.cos(e));class Ih{shared;moon;brief;group=new yn;t=0;start;leaving=1/0;text=E1();pen=C(0,0,-1);writer;dust;shells=Array.from({length:ji},()=>new dt(0,0,0,-99));tints=Array.from({length:ji},()=>new dt(1,1,1,Ma));hearts=Array.from({length:ji},()=>new dt(1,1,1,0));reaches=Array(ji).fill(30);sparks;ink;shards;glitter;presents;drops;shardAt=Array.from({length:8},()=>C(0,0,0));shots;fired=0;glow=C(0,0,0);burst=!1;turning={index:-1,by:0};constructor(e,t,n,i){this.shared=e;this.moon=n;this.brief=i;let s=hi(88),r=(_,m,p,M,S={})=>{let b=new ht;for(let[T,[g,v]]of Object.entries(_))b.setAttribute(T,new Ut(new Float32Array(g),v));let R=new Rn(b,new Mt({vertexShader:m,fragmentShader:p,uniforms:{...e,...M},defines:S,...Pi}));return R.frustumCulled=!1,this.group.add(R),R},o=Qs.replace("varying float vSoft;","const float vSoft = 0.0;").replace("varying float vPx;","const float vPx = 99.0;"),a=[],l=[];for(let _=0;_<ya;_++)for(let m=0;m<ji;m++){let p=[(_*.618034+s()/ya)%1,s(),(_*.56984+s()/ya)%1];for(let M=0;M<bp;M++)a.push(...p,M),l.push(m)}this.sparks=r({position:[Array(l.length*3).fill(0),3],aSeed:[a,4],aSlot:[l,1]},Jf,o,{uShell:{value:this.shells},uTint:{value:this.tints},uHeart:{value:this.hearts},uReach:{value:this.reaches}},{SLOTS:ji}),this.ink=r({position:[this.text.ink,3],aAt:[this.text.marks,1]},$f,o,{uPen:{value:this.pen}}),this.shards=r({position:[Array(24).fill(0),3],aSize:[Array(8).fill(0),1]},Kf,jf,{}),this.glitter=new Yi(e,700,1.5,.3),this.writer=Sh(e,C(0,0,0),0),this.dust=new Yi(e,280,1.9,1.7,0),this.group.add(this.glitter.points,this.writer,this.dust.points);let c=new Mt({vertexShader:Xi,fragmentShader:qi,uniforms:e,side:At,defines:{SCATTER:""}});this.presents=[7,9,14].map((_)=>{let m=new Zn(_);Ri(m,0,-.4,0,1,0);let p=Ji(m,new Float32Array(m.pos.length));p.setAttribute("aWarm",new Hn(new Float32Array(Eh*3).map((S,b)=>[.75,.48,.3][b%3]),3));let M=new ki(p,c,Eh);return M.frustumCulled=!1,this.group.add(M),M}),this.drops=Array.from({length:Eh*3},()=>({x:(s()-.5)*38,z:-118-s()*34,from:be.gifts+.6+s()*3,speed:4.6+s()*1.8,spin:s()*6,size:.8+s()*.7}));let h=(_)=>{let m=-.1+_*.022;return C(-Math.sin(m)*30,ot(23,9.8,Te(4.4,be.wave-4.6,_)),Bt.z+Math.cos(m)*30)},d=(_)=>Te(be.wave-4.6,be.wave+6,_),u=(_)=>{let m=d(_),p=-.1+(be.wave-4.6)*.022+2.68*m,M=ot(30,54,m)-20*Math.sin(m*Math.PI);return C(-Math.sin(p)*M,ot(46,9.8,(1-m)**2),Bt.z+Math.cos(p)*M)},f={at:0,ease:0,fov:66,eye:()=>u(be.wave+6),look:()=>C(4,4,-96)},x=(_)=>Te(sn.from-.6,sn.from+3.6,_)*(1-Te(sn.to-4,sn.to+.2,_));this.shots=i?[f]:[{at:0,ease:5.8,fov:62,eye:h,look:()=>C(0,12.5,Bt.z)},{at:be.wave-4.6,ease:2,fov:66,eye:u,look:(_)=>C(4*d(_),ot(12.5,4,d(_)),ot(Bt.z,-96,d(_)))},{at:be.writing-2.2,ease:4.4,fov:64,half:71,back:C(0,3,-40),eye:(_)=>C(-12,20,-122).lerp(C(-8,34,-96),x(_)),look:(_)=>C(-1,66,-18).lerp(this.drift(_),.4*x(_))},{at:be.fireworks-.6,ease:4,fov:68,half:58,back:C(0,3,-40),eye:(_)=>C(-13,18+(_-be.fireworks)*.1,-125),look:()=>C(0,68,-20)},{at:be.gifts-1.6,ease:4.6,fov:66,eye:()=>C(-13,5.5,-164),look:()=>C(-2,12.5,-139)},{at:be.landing+.4,ease:4.6,fov:68,eye:()=>C(-18.5,18,-170),look:()=>C(-12,15,-140)},{at:be.boarding,ease:2.7,fov:72,eye:()=>t.seat(this.course()),look:(_)=>Ch(_+1.5).add(C(0,-1.5,0)).lerp(Ch(_+.9).add(C(0,6,0)),.5)}],this.group.visible=!1}writing(){return this.text.path.map((e)=>e.p.clone())}get active(){return this.start!==void 0}get time(){return this.t}begin(e,t=0){this.start=e,this.t=t,this.leaving=1/0,this.turning={index:-1,by:0},this.fired=Sa.filter((n)=>n.at-Ma<t).length,this.burst=t>be.lit,this.glow.set(0,0,0);for(let n of this.shells)n.w=-99;this.group.visible=!0}leave(){this.leaving=Math.min(this.leaving,this.t+.6)}update(e,t,n){let i=this.start;this.t+=e;let{t:s}=this,r=this.brief?be.writing-2.2:be.end;if(s>=Math.min(r,this.leaving)){this.start=void 0,this.group.visible=!1,this.shared.uWave.value.set(0,0),this.shared.uGrand.value.set(1,0),this.shared.uFlash.value.set(0,0,0);return}let o=this.shared.uTime.value;this.shared.uGrand.value.set(Te(be.lit,be.lit+3.4,s)*1.1-.05,Te(0,1.2,s)),this.shared.uWave.value.set(s-be.wave,1-Te(be.writing-2,be.writing+.2,s)),this.pen.set(st((s-sn.from)/(sn.to-sn.from))*1.001,1-Te(wh-1.3,wh,s),ot(-.6,1.6,st((s-sn.to)/2))),this.ink.visible=s>sn.from&&s<wh,this.fire(o,e,t),this.rain(o,e);let a=s<be.moon?this.direct(i,n):this.moonrise();return this.flyStars(o,e,a),this.write(o,e,a),a.fade*=Te(0,.6,Math.min(r,this.leaving)-s),a}direct(e,t){let{t:n}=this,i=this.shots.filter((d)=>n>=d.at).length-1,s=this.shots[i],r=(d)=>{let u=d.eye(n),f=d.look(n);if(d.back)u.addScaledVector(d.back,Te(1.2,.6,t));let x=d.half?2*Math.atan(d.half/(u.distanceTo(f)*t))*(180/Math.PI):0;return{eye:u,...wp(u,f),fov:Math.max(d.fov,x)}},o=i>0?r(this.shots[i-1]):{...e,eye:e.eye.clone()},a=r(s),l=this.brief?1:Te(s.at,s.at+s.ease,n),c=o.eye.clone().lerp(a.eye,l);if(i!==this.turning.index)this.turning={index:i,by:Tp(a.yaw-o.yaw)};let h=this.turning.by+Tp(a.yaw-o.yaw-this.turning.by);if(i===0&&!this.brief)c.y+=st(o.eye.distanceTo(a.eye)*.14,26,46)*Math.sin(l*Math.PI),Ph(c);return{eye:c,yaw:o.yaw+h*l,pitch:ot(o.pitch,a.pitch,l),fov:ot(o.fov,a.fov,l),fade:(this.brief?Te(0,.8,n):1)*(1-Te(be.moon-.9,be.moon-.1,n)),clear:Te(be.writing-2.2,be.writing+2.2,n)*(1-Te(be.gifts-1.6,be.gifts+2.4,n)),free:Te(be.ride,be.ride+1.5,n)*(1-Te(be.moon-2.6,be.moon-.9,n))}}moonrise(){let e=C(Be.x,Be.y+5,Be.z);return{eye:e,...wp(e,e.clone().add(this.moon)),fov:19,fade:Te(be.moon,be.moon+1,this.t),clear:0,free:0}}course(){let{t:e}=this,t=(r)=>{if(e>=be.moon){let o=(r-be.moon)/(be.end-be.moon),a=C(0,1,0).cross(this.moon).normalize();return C(Be.x,Be.y+5,Be.z).addScaledVector(this.moon,460).addScaledVector(a,ot(120,-120,o)).add(C(0,9*Math.sin(o*Math.PI)-5,0))}if(e>be.landing)return Ch(r);if(e>be.gifts-.5&&e<be.gifts+6){let o=(r-be.gifts+.5)/6.5;return C(ot(-95,95,o),44+6*o,Bt.z+34-12*Math.sin(o*Math.PI))}return S1.clone()},n=t(e),i=t(e+.12).sub(n).normalize(),s=t(e+.9).sub(t(e+.6)).normalize();if(i.lengthSq()<.5)i.set(0,0,1);return{at:n,ahead:i,later:s,scale:e>be.moon?3:1.9}}write(e,t,{eye:n}){let{t:i}=this,{uAt:s,uSize:r,uTilt:o}=this.writer.material.uniforms;if(this.writer.visible=i>be.writing-2&&i<be.fireworks,this.dust.points.visible=i>be.writing-2&&i<be.fireworks+2.5,!this.writer.visible)return;let a=this.penAt(i),l=.25*Math.min(110,a.distanceTo(n))*Te(be.writing-2,be.writing-1,i);r.value=l,o.value=st((this.drift(i+.3).x-this.drift(i-.3).x)*.03,-.4,.4),this.dust.shed(e,t,110,this.penAt(i-t),a,3),s.value.copy(a).add(C(-.14*l,.16*l+Math.sin(i*2.4)*.6,-1))}drift(e){let t=C(0,0,0);for(let n=-4;n<=4;n++)t.addScaledVector(this.penAt(e+n*.35),.1111111111111111);return t}penAt(e){let{path:t}=this.text;if(e<sn.from)return C(8,8,-98).lerp(t[0].p,Te(be.writing-2,sn.from,e));if(e>sn.to)return t[t.length-1].p.clone().lerp(C(-190,150,30),st((e-sn.to-1)/(be.fireworks-sn.to-1))**2);let n=(e-sn.from)/(sn.to-sn.from),i=1;for(let o=t.length-1;i<o;){let a=i+o>>1;if(t[a].at>=n)o=a;else i=a+1}let[s,r]=[t[i-1],t[i]];return s.p.clone().lerp(r.p,st((n-s.at)/Math.max(1e-6,r.at-s.at)))}flyStars(e,t,n){let{t:i}=this;if(this.shards.visible=i<be.lit+.2,!this.shards.visible)return;let s=this.shards.geometry.getAttribute("position"),r=this.shards.geometry.getAttribute("aSize"),o=C(Math.cos(n.yaw),0,-Math.sin(n.yaw)),a=C(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch));this.shardAt.forEach((l,c)=>{let h=.9+c*.22,d=5+c*.13;if(i<h)l.copy(n.eye).addScaledVector(a,5).addScaledVector(o,(c-3.5)*.75).add(C(0,.5+.5*Math.sin(c/7*Math.PI),0));let u=st((i-h)/(d-h)),f=l.clone().lerp(qr,u*u*(3-2*u)),x=Math.sin(u*Math.PI)*Math.min(7,l.distanceTo(qr)*.1);f.add(C(Math.cos(i*3+c)*x,Math.sin(i*3+c)*x*.6+x,Math.sin(i*3+c)*x));let _=C(s.getX(c),s.getY(c),s.getZ(c));if(s.setXYZ(c,f.x,f.y,f.z),r.setX(c,u>=1?0:Te(c*.1,c*.1+.4,i)*ot(.7,4.5,u)),u>0&&u<1&&_.distanceTo(f)<30)this.glitter.shed(e,t,45,_,f,.4)}),s.needsUpdate=r.needsUpdate=!0}launch(e,{form:t,x:n,y:i,tint:s,heart:r,reach:o},a,l){this.shells[e].set(n,i,a,this.shared.uTime.value),this.tints[e].set(...s,l),this.hearts[e].set(...r,t),this.reaches[e]=o}fire(e,t,n){let{t:i}=this;if(!this.burst&&i>be.lit)this.burst=!0,this.launch(0,{form:It.flower,x:qr.x,y:qr.y,tint:ws,heart:Qt,reach:24},qr.z,0);while(this.fired<Sa.length&&i>Sa[this.fired].at-Ma){let r=this.fired++;this.launch(r%ji,Sa[r],-14-8*Math.cos(r*3.1),Ma)}let s=this.shared.uFlash.value.set(0,0,0);this.shells.forEach((r,o)=>{let a=e-r.w-this.tints[o].w;if(a<0||a>4)return;let l=this.hearts[o].w===It.falls||this.hearts[o].w===It.willow,c=.42*Te(0,.45,a)*Math.exp(-a*(l?.9:1.5));s.add(C(this.tints[o].x,this.tints[o].y,this.tints[o].z).multiplyScalar(c))}),this.glow.lerp(s.clampLength(0,.6),1-Math.exp(-t*5)),s.copy(this.glow),this.sparks.visible=this.shells.some((r)=>e-r.w<5.5),this.sparks.geometry.setDrawRange(0,ji*bp*Math.ceil(ya*n))}rain(e,t){let{t:n}=this,i=n>be.gifts&&n<be.boarding,s=new Ae,r=new ei;if(this.presents.forEach((o)=>{o.visible=i}),!i)return;this.drops.forEach((o,a)=>{let l=n-o.from,c=32-o.speed*l,h=l>0&&c>Ze(o.x,o.z)-1,d=h?o.size:0,u=o.x+Math.sin(l*1.3+o.spin)*.8;if(this.presents[a%3].setMatrixAt(Math.floor(a/3),s.makeRotationFromEuler(r.set(l*.7+o.spin,l*1.1,.4)).scale(C(d,d,d)).setPosition(u,c,o.z)),h)this.glitter.shed(e,t,9,C(u,c+.6,o.z),C(u,c+1.6,o.z),.7)});for(let o of this.presents)o.instanceMatrix.needsUpdate=!0}}var Ea=52;class Lh{surface;yaw=0;pitch=0;enabled=!1;stir=0;glance={on:!1,yaw:0,pitch:0,idle:0};keys=new Set;stick={id:-1,x0:0,y0:0,x:0,y:0};look={id:-1,x:0,y:0};base=document.querySelector("#stick");knob=document.querySelector("#stick i");constructor(e){this.surface=e;addEventListener("keydown",(t)=>{if(!this.enabled||t.ctrlKey||t.metaKey||t.altKey)return;if(this.keys.add(t.code),!t.repeat)this.stir++;if(t.code.startsWith("Arrow")||t.code==="Space"&&!(t.target instanceof HTMLButtonElement))t.preventDefault()}),addEventListener("keyup",(t)=>this.keys.delete(t.code)),addEventListener("blur",()=>this.release()),e.addEventListener("pointerdown",(t)=>this.down(t)),addEventListener("pointermove",(t)=>this.move(t));for(let t of["pointerup","pointercancel"])addEventListener(t,(n)=>this.up(n));e.addEventListener("contextmenu",(t)=>t.preventDefault()),document.addEventListener("mousemove",(t)=>{if(document.pointerLockElement===e)this.turn(t.movementX,t.movementY,.0021)})}async lock(){try{await this.surface.requestPointerLock()}catch(e){console.info("pointer lock:",String(e))}}unlock(){if(document.pointerLockElement)document.exitPointerLock()}easeGlance(e,t){let n=this.glance;if(t!==n.on)n.on=t,this.look.id=-1,this.surface.classList.toggle("gaze",t);if(n.idle=this.look.id===-1?n.idle+e:0,n.idle===0)return;let i=Math.exp(-e*1.5*Math.min(1,n.idle));n.yaw=Math.atan2(Math.sin(n.yaw),Math.cos(n.yaw))*i,n.pitch*=i}walk(){let e=(...r)=>r.some((o)=>this.keys.has(o))?1:0,t=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown"),i=e("ShiftLeft","ShiftRight")===1;if(this.stick.id!==-1)t=this.stick.x,n=-this.stick.y,i=Math.hypot(t,n)>.96;let s=Math.max(1,Math.hypot(t,n));return{x:t/s,y:n/s,run:i}}turn(e,t,n){if(this.glance.on){this.glance.yaw-=st(e,-160,160)*n,this.glance.pitch=st(this.glance.pitch-st(t,-160,160)*n,-1,1.2);return}this.stir+=(Math.abs(e)+Math.abs(t))*n,this.yaw-=st(e,-160,160)*n,this.pitch=st(this.pitch-st(t,-160,160)*n,-1.35,1.45)}down(e){if(!this.enabled&&!this.glance.on)return;if(this.glance.on);else if(e.pointerType==="mouse"){if(document.pointerLockElement===this.surface)return;this.lock()}else if(e.clientX<innerWidth*.45&&this.stick.id===-1){this.stir++,Object.assign(this.stick,{id:e.pointerId,x0:e.clientX,y0:e.clientY,x:0,y:0}),this.drawStick(!0);return}if(this.look.id!==-1)return;Object.assign(this.look,{id:e.pointerId,x:e.clientX,y:e.clientY})}move(e){if(e.pointerId===this.stick.id){let t=(e.clientX-this.stick.x0)/Ea,n=(e.clientY-this.stick.y0)/Ea,i=Math.max(1,Math.hypot(t,n));this.stick.x=t/i,this.stick.y=n/i,this.drawStick(!0)}else if(e.pointerId===this.look.id&&document.pointerLockElement!==this.surface)this.turn(e.clientX-this.look.x,e.clientY-this.look.y,e.pointerType==="mouse"?.0035:.0056),this.look.x=e.clientX,this.look.y=e.clientY}up(e){if(e.pointerId===this.stick.id)this.stick.id=-1,this.drawStick(!1);if(e.pointerId===this.look.id)this.look.id=-1}release(){this.keys.clear(),this.stick.id=-1,this.look.id=-1,this.drawStick(!1)}drawStick(e){this.base.classList.toggle("active",e),this.base.style.left=e?`${this.stick.x0}px`:"",this.base.style.top=e?`${this.stick.y0}px`:"",this.knob.style.transform=e?`translate(${this.stick.x*Ea}px, ${this.stick.y*Ea}px)`:""}}var Nh=1536,Rp=512,wa=12;class Dh{renderer;target=new Jt(Nh,Rp,{type:hn,depthBuffer:!1,generateMipmaps:!1});camera=new vs(-1,1,1,-1,0,1);stage=new zi;strip=-1;constructor(e,t){this.renderer=e;this.target.texture.wrapS=Zs;let n=new ft(new Yn(2,2),new Mt({vertexShader:ca,fragmentShader:la,uniforms:t,depthTest:!1,depthWrite:!1,defines:{AURORA_STEPS:12,SKY_BAKE:""}}));n.frustumCulled=!1,this.stage.add(n)}refresh(e){let t=this.strip<0;this.strip=t?0:(this.strip+1)%wa,this.target.scissorTest=!t;for(let n of e&&!t?new Set([this.strip,0,wa-1]):[this.strip])this.target.scissor.set(n*Nh/wa,0,Nh/wa,Rp),this.renderer.setRenderTarget(this.target),this.renderer.render(this.stage,this.camera)}}var Uh=6,Ta=(e=0,t=!1)=>new Jt(1,1,{type:hn,samples:e,depthBuffer:t,generateMipmaps:!1});class Fh{renderer;scene=Ta(0,!0);shade=new Jt(1,1,{depthBuffer:!1});shadePass=Aa(Zf,{uMap:null,uTexel:new ye,uLens:new dt});shading=!1;down=Array.from({length:Uh},()=>Ta());up=Array.from({length:Uh-1},()=>Ta());camera=new vs(-1,1,1,-1,0,1);quad=new ft(new Yn(2,2));stage=new zi().add(this.quad);downPass=Aa(Xf,{uMap:null,uTexel:new ye,uFirst:0});upPass=Aa(qf,{uMap:null,uTexel:new ye,uGain:.86});finalPass=Aa(Yf,{uMap:null,uBloom:null,uShade:null,uShading:0,uTime:0,uFade:0});constructor(e){this.renderer=e;this.quad.frustumCulled=!1,this.upPass.blending=Fi,this.upPass.blendSrc=Gn,this.upPass.blendDst=Gn}resize(e,t,n,i){if(this.scene.samples!==n||this.shading!==i){if(this.scene.dispose(),this.scene=Ta(n,!0),this.shading=i,i)this.scene.depthTexture=new ri(e,t,ni)}this.shade.setSize(Math.max(2,e>>1),Math.max(2,t>>1)),this.scene.setSize(e,t),this.down.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.up.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1)))}render(e,t,n){if(this.shading){let r=n.projectionMatrix.elements;this.shadePass.uniforms.uLens.value.set(n.near,n.far,1/r[0],1/r[5]),this.draw(this.shadePass,{texture:this.scene.depthTexture,width:this.scene.width,height:this.scene.height},this.shade)}let i=this.scene;this.down.forEach((r,o)=>{this.downPass.uniforms.uFirst.value=o===0?1:0,this.draw(this.downPass,i,r),i=r});for(let r=Uh-2;r>=0;r--)this.copyInto(this.down[r],this.up[r]),this.draw(this.upPass,i,this.up[r],!1),i=this.up[r];let s=this.finalPass.uniforms;s.uBloom.value=i.texture,s.uShade.value=this.shade.texture,s.uShading.value=this.shading?1:0,s.uTime.value=e,s.uFade.value=t,this.draw(this.finalPass,this.scene,null)}copyInto(e,t){this.downPass.uniforms.uFirst.value=0,this.draw(this.downPass,e,t)}draw(e,t,n,i=!0){e.uniforms.uMap.value=t.texture,e.uniforms.uTexel?.value.set(1/t.width,1/t.height),this.quad.material=e,this.renderer.setRenderTarget(n),this.renderer.autoClear=i,this.renderer.render(this.stage,this.camera),this.renderer.autoClear=!0}}function Aa(e,t){let n=Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}]));return new Mt({vertexShader:ca,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1})}var Cp=2,Oh=3,sr=[{budget:.23,samples:0,mirror:.3,mirrorWorld:!1,scenery:.22,shading:!1,reach:150,detail:7},{budget:.36,samples:2,mirror:.32,mirrorWorld:!1,scenery:.36,shading:!1,reach:175,detail:9.5},{budget:.62,samples:4,mirror:.34,mirrorWorld:!1,scenery:.65,shading:!1,reach:230,detail:16},{budget:.95,samples:4,mirror:.38,mirrorWorld:!1,scenery:.85,shading:!1,reach:280,detail:22},{budget:1.7,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:70},{budget:3.2,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:90}];class Bh{tier;ceiling;fixed;apply;fps=60;time=0;frames=0;settle=1.5;calm=0;before=0;origin=0;gap=!1;pinned=!1;constructor(e,t,n,i){this.tier=e;this.ceiling=t;this.fixed=n;this.apply=i;i(sr[e])}tick(e,t=!1){if(t){this.time=this.frames=this.calm=0,this.settle=.6;return}let n=e>.5,i=n&&!this.gap;if(this.gap=n,i)return;if(this.settle>0){this.settle-=e;return}if(this.time+=e,this.frames++,this.time<1.2)return;if(this.fps=this.frames/this.time,this.time=0,this.frames=0,this.fixed||this.pinned)return;if(this.before>24&&this.fps<this.before*1.08){if(this.origin-this.tier<2&&this.tier>0)return this.change(this.tier-1);return this.pinned=!0,this.change(this.origin)}if(this.before=0,this.fps<50&&this.tier>0)this.before=this.fps,this.origin=this.tier,this.ceiling=this.tier-1,this.change(this.tier-1);else if(this.fps>57&&this.tier<this.ceiling){if(this.calm++,this.calm>=3)this.change(this.tier+1)}else this.calm=0}change(e){this.tier=e,this.calm=0,this.settle=.6,this.apply(sr[e])}}var w1=42,T1=1.9,Ts=[.16,.085,.05],A1=[.6,.55,.5],Ra=[.32,.2,.1],rr=[.55,.02,.025],Jr=[.95,.52,.12],Ca=[.75,.78,.9],R1=[.02,.015,.02];function Zr(e,t,n,i,s){e.floating(.28,i*2.4,()=>{e.within((r)=>{r.x+=t,r.z+=n},()=>{e.mesh(new en(1,12,9).scale(.42,.48,1.05).translate(0,1.75,0),Ts,L.plaster),e.mesh(new en(1,9,7).scale(.36,.44,.5).translate(0,1.95,.75),Ts,L.plaster),e.tube([C(0,2.05,.85),C(0,2.55,1.25),C(0,2.95,1.4)],.2,Ts,L.plaster,7,6),e.mesh(new en(1,9,7).scale(.2,.21,.42).rotateX(.25).translate(0,3.02,1.68),Ts,L.plaster),e.ball(.17,0,2.05,-1.1,A1,L.plaster,7);for(let r of[-1,1]){let o=.9+.12*i;e.tube([C(r*.24,1.6,.75),C(r*.26,1.1,.75+o),C(r*.26,.62+.2*r,1.05+o)],.085,Ts,L.plaster,5,7),e.tube([C(r*.24,1.6,-.75),C(r*.26,1.05,-1.05-o*.6),C(r*.26,.5-.15*r,-1.5-o*.7)],.09,Ts,L.plaster,5,7),e.rod(C(r*.15,3.15,1.45),C(r*.38,3.2,1.35),.06,Ts,L.plaster);let a=[C(r*.1,3.18,1.45),C(r*.42,3.6,1.2),C(r*.62,4.15,1.3),C(r*.48,4.6,1.62)];e.tube(a,.055,Ra,L.plaster,5,9),e.rod(a[1],C(r*.5,3.75,1.65),.04,Ra,L.plaster),e.rod(a[2],C(r*.95,4.45,1.2),.04,Ra,L.plaster),e.rod(a[2],C(r*.66,4.45,.95),.035,Ra,L.plaster)}e.mesh(new Ft(.47,.06,5,14).scale(.9,1.05,1).translate(0,1.76,.35),rr,L.plaster);for(let r=0;r<9;r++){let o=r/9*Math.PI*2;e.bulb(C(Math.cos(o)*.46,1.76+Math.sin(o)*.52,.42),e.pick(r%3?Re:vt),.2,0,e.rnd(),0)}if(s)e.ball(.12,0,2.95,2.1,[1,.05,.02],L.glow,8),e.bulb(C(0,2.95,2.16),[1,.05,.025],1.7,0,.5,0)})})}function C1(e){let t=[[1.5,.75],[1.35,.55],[0,.5],[-1.5,.55],[-1.95,1.2],[-2.05,2.5]];for(let n of[-1,1]){e.sheet(5,2,(i,s)=>{let[r,o]=t[Math.round(i*5)];return[n*(.95+.12*s),o+s*(.55+.75*i*i),r]},rr,L.plaster),e.tube([C(n*.85,.02,-2.3),C(n*.85,0,0),C(n*.85,.02,1.9),C(n*.85,.55,2.7),C(n*.85,1.25,2.55),C(n*.85,1.2,2.15)],.075,Jr,L.chrome,6,26);for(let i of[-1.4,0,1.2])e.rod(C(n*.85,0,i),C(n*.9,.6,i),.05,Jr,L.chrome);e.garland(t.map(([i,s],r)=>C(n*1.1,s+.55+.75*(r/5)**2,i)),{density:6,spread:.03,size:.2,leafy:!1,colors:[...Re,...vt]})}e.sheet(5,1,(n,i)=>{let[s,r]=t[Math.round(n*5)];return[(i-.5)*2,r,s]},[.3,.012,.018],L.plaster),e.rod(C(-1,2.5,-2.07),C(1,2.5,-2.07),.06,Jr,L.chrome);for(let n of[-1,1])e.rod(C(n,1.2,-1.98),C(n,2.5,-2.08),.05,Jr,L.chrome);e.garland([C(-.95,2.42,-2.16),C(-.5,2.08,-2.16),C(0,1.95,-2.16),C(.5,2.08,-2.16),C(.95,2.42,-2.16)],{density:9,spread:.05,size:.16,colors:[...Re,...vt]}),e.mesh(new en(1,12,9).scale(.62,.78,.58).translate(0,1.75,-.1),rr,L.plaster),e.mesh(new Ft(.58,.08,5,16).rotateX(Math.PI/2).translate(0,1.6,-.1),R1,L.plaster),e.ball(.31,0,2.68,0,[.42,.2,.14],L.plaster,10),e.mesh(new en(1,10,8).scale(.3,.36,.2).translate(0,2.45,.2),Ca,L.plaster),e.mesh(new Ft(.29,.085,6,14).rotateX(Math.PI/2).translate(0,2.85,0),Ca,L.plaster),e.mesh(new Rt(.29,.8,10).rotateX(-.4).translate(0,3.2,-.14),rr,L.plaster),e.ball(.12,0,3.55,-.34,Ca,L.plaster,7),e.tube([C(-.5,2.1,0),C(-.95,2.5,.15),C(-1.05,3.1,.2)],.17,rr,L.plaster,6,6),e.ball(.17,-1.06,3.22,.2,Ca,L.plaster,7),e.tube([C(.5,2.1,0),C(.75,1.8,.5),C(.4,1.75,.95)],.17,rr,L.plaster,6,6),e.mesh(new en(1,12,9).scale(.85,1.05,.7).translate(0,1.95,-1.3),[.2,.1,.05],L.plaster),e.bulb(C(0,1.6,1.6),[1,.5,.16],1.6,0,.5,0)}class zh{body;lamps;trail;dust;placed=new Ae;centre=new D;tail=new D;phase=Math.PI*.7;started=!1;constructor(e){let t=new Zn(2412);t.within((i)=>{i.z-=9},()=>C1(t)),Zr(t,-1,-2.8,0,!1),Zr(t,1,-2.8,1,!1),Zr(t,-1,1.6,2,!1),Zr(t,1,1.6,3,!1),Zr(t,0,6,4,!0);for(let i of[-1,1])t.rod(C(i*.5,1.5,-7.6),C(i*.35,1.9,6),.035,Jr,L.glow,3);let n={...e,uPlace:{value:this.placed}};this.body=new ft(Ji(t,new Float32Array(t.pos.length).map((i,s)=>[.5,.22,.09][s%3])),new Mt({vertexShader:Xi,fragmentShader:qi,uniforms:n,side:At,defines:{PLACED:""}})),this.lamps=new Rn(Mh(t),new Mt({vertexShader:aa,fragmentShader:Qs,uniforms:n,defines:{PLACED:""},...Pi})),this.dust=new Yi(e,1500,11,1.35),this.trail=this.dust.points,this.body.frustumCulled=this.lamps.frustumCulled=!1}at(e,t){let n=(1-Math.cos(e))/2;return t.set(this.centre.x+105*Math.sin(e*2)+8*n,this.centre.y+21+53*n,this.centre.z-124*n+6)}seat(e){return this.place(e),C(0,4.7,-12.6).applyMatrix4(this.placed)}place({at:e,ahead:t,later:n,scale:i}){let s=C(0,1,0).cross(t).normalize(),r=t.clone().cross(s).addScaledVector(s,n.dot(s)*1.6).normalize();s.copy(r).cross(t).normalize(),this.placed.makeBasis(s.multiplyScalar(i),r.multiplyScalar(i),t.clone().multiplyScalar(i)).setPosition(e)}loop(){let e=this.at(this.phase,C(0,0,0)),t=(n)=>this.at(this.phase+n,C(0,0,0)).sub(e).normalize();return{at:e,ahead:t(.02),later:t(.12),scale:T1}}update(e,t,n,i){let s=80*Te(-205,-235,n.z)*Te(-370,-340,n.z),r=C(n.x+s,n.y,n.z);if(!this.started||this.centre.distanceTo(r)>160)this.centre.copy(r);else this.centre.lerp(r,1-Math.exp(-t*.25));this.phase+=t*Math.PI*2/w1,this.place(i??this.loop());let o=C(0,.9,-11.5).applyMatrix4(this.placed);if(this.started&&this.tail.distanceTo(o)<20)this.dust.shed(e,t,130,this.tail,o,2.6);this.tail.copy(o),this.started=!0}}var Pp=1.62,P1=4.2,I1=8.6,L1=9,bn=(e)=>document.querySelector(e),Pa=bn("#view"),Ia=bn("#intro"),ar=bn("#start"),Ip=bn("#start span"),N1=bn("#hud"),D1=new URLSearchParams(location.search),La=(e)=>{let t=Number.parseFloat(D1.get(e)??"");return Number.isFinite(t)?t:void 0},or=matchMedia("(hover: none) and (pointer: coarse)").matches,$r=matchMedia("(prefers-reduced-motion: reduce)").matches;bn("#upright").addEventListener("click",()=>document.body.classList.add("upright"));async function U1(){let e=new Zc({canvas:Pa,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});e.setPixelRatio(1),e.setClearColor(0,1);let t=new D(.06,.6,-1).normalize(),n=new Jt(4,4,{type:hn,generateMipmaps:!1}),i={uMoon:{value:t},uSun:{value:new D(1,.17,-.12).normalize()},uEye:{value:new D},uTime:{value:0},uFog:{value:.005714285714285714},uNoise:{value:Mf()},uMirror:{value:0},uMirrorMatrix:{value:new Ae},uReflection:{value:n.texture},uPixels:{value:600},uBoost:{value:1},uBall:{value:new D(0,nt.y,nt.z)},uTree:{value:new D(0,zr.y,zr.z)},uAurora:{value:.35},uClear:{value:0},uMeteorHead:{value:new D(0,1,0)},uMeteorTail:{value:new D(0,1,.1)},uMeteor:{value:0},uReveal:{value:0},uWave:{value:new ye(0,0)},uGrand:{value:new ye(1,0)},uFlash:{value:new D(0,0,0)}},s=await Mp(i,t,or,(w)=>{ar.style.setProperty("--done",`${Math.round(w*100)}%`)}),r=or?new Dh(e,i):void 0,o=new ft(new Ir(1,4),new Mt({vertexShader:Ff,fragmentShader:la,uniforms:{...i,uPanorama:{value:r?.target.texture??null}},side:At,depthWrite:!1,defines:r?{SKY_READ:""}:{AURORA_STEPS:16}}));o.frustumCulled=!1,o.renderOrder=5;let a=new bh(i);s.unmirrored.add(a.group);let l=new zh(i);s.solid.add(l.body),s.lights.add(l.lamps,l.trail);let c=new $c,h=new Ih(i,l,t,$r),d=new zi().add(s.solid,s.lights,s.unmirrored,o,h.group);for(let w of[s.solid,s.lights,s.unmirrored])w.updateMatrixWorld(!0);let u=new mn(70,1,.12,1500);u.rotation.order="YXZ";let f=new mn,x=new Fh(e),_=sr[0],m=1,p=68,M=()=>{let w=innerWidth,y=innerHeight,U=Math.min(devicePixelRatio||1,Math.sqrt(_.budget*1e6/(w*y))),Z=Math.round(w*U);m=Math.round(y*U),e.setSize(Z,m,!1),x.resize(Z,m,_.samples,_.shading),n.setSize(Math.round(Z*_.mirror),Math.round(m*_.mirror)),u.aspect=w/y,p=w<y?80:68,u.fov=p,u.updateProjectionMatrix()},S=La("q"),b=new Bh(S!==void 0?st(Math.trunc(S),0,sr.length-1):or?Cp:Oh+1,or?Oh:sr.length-1,S!==void 0,(w)=>{_=w,M()}),R=!1;addEventListener("resize",()=>{R=!0});let T=new Lh(Pa),g=Xt[st(Math.trunc(La("spot")??1)-1,0,Xt.length-1)],v=new D(g.x,0,g.z);v.y=Wi(v.x,v.z,99),T.yaw=La("yaw")??g.yaw,T.pitch=g.pitch,a.gather(v);let A=new ye,N=new Set,I=!1,k=bn("#list"),B=bn("#places"),z=(w)=>{k.hidden=!w,B.setAttribute("aria-expanded",String(w))},K=Xt.map((w,y)=>{let U=document.createElement("button");return U.type="button",U.textContent=w.name,U.addEventListener("click",()=>{if(z(!1),!or)T.lock();gt(y)}),k.append(U),U});B.addEventListener("click",()=>z(Boolean(k.hidden))),Pa.addEventListener("pointerdown",()=>z(!1)),addEventListener("keydown",(w)=>{let y=Number(w.key);if(I&&!w.ctrlKey&&!w.metaKey&&y>=1&&y<=Xt.length)gt(y-1);if(w.key==="Escape")z(!1)});let ie=bn("#shards");ie.append(...Xt.map(()=>bn("#shard").cloneNode(!0))),bn("#shard").remove();let H=!1,te={feet:new D,yaw:0,pitch:0},J=(w=0)=>{H=!1,z(!1),te={feet:v.clone(),yaw:T.yaw,pitch:T.pitch},T.enabled=!1,A.set(0,0),document.body.classList.add("ending"),T.unlock(),h.begin({eye:u.position.clone(),yaw:T.yaw,pitch:T.pitch,fov:u.fov},w),c.playCarol(()=>h.time)},W=()=>{T.easeGlance(0,!1),Object.assign(T.glance,{yaw:0,pitch:0}),v.copy(te.feet),Object.assign(T,{yaw:te.yaw,pitch:te.pitch,enabled:!0}),Ct=0,u.fov=p,u.updateProjectionMatrix(),a.gather(v),c.stopCarol(),document.body.classList.remove("ending"),document.body.classList.add("ended")};bn("#skip").addEventListener("click",()=>h.leave()),bn("#again").addEventListener("click",()=>{if(I&&!We&&!Se&&!h.active)J()}),addEventListener("keydown",(w)=>{if(w.key==="Escape"&&h.active)h.leave()});let he=0,ge=0,Q=Xt.map((w)=>new D(w.x,Wi(w.x,w.z,99),w.z)),se=13,me=2,Ie={yaw:-2.95,pitch:-.19},Se,Ee=()=>{let w=Math.PI*2;if($r)v.copy(Q[Q.length-1]),Object.assign(T,Ie);else Se={t:0,yaw:((T.yaw+1.6)%w+w)%w-1.6,pitch:T.pitch,from:v.clone()};A.set(0,0),c.swell(!0),setTimeout(()=>{c.swell(!1)},(se+9)*1e3)},rt=(w)=>{if(!Se)return;if(Se.t+=w,Se.t<me)T.stir=0;if(T.stir>.35||Se.t>=se){Se=void 0;return}let y=Te(0,1,Se.t/se);v.lerpVectors(Se.from,Q[Q.length-1],Te(0,.4,Se.t/se)),T.yaw=ot(Se.yaw,Ie.yaw,y),T.pitch=ot(Se.pitch,Ie.pitch,y)+.16*Math.sin(y*Math.PI)},We,qe=(w,y)=>w+Math.atan2(Math.sin(y-w),Math.cos(y-w)),gt=(w)=>{if(!I||We||h.active)return;let y=v.distanceTo(Q[w]),U=y<4?T.yaw:qe(T.yaw,Math.atan2(v.x-Q[w].x,v.z-Q[w].z));Se=void 0,We={t:0,length:$r?.01:st(1.6+y/130,1.6,5),from:v.clone(),yaw:T.yaw,pitch:T.pitch,heading:U,to:w},A.set(0,0)},at=(w)=>{let y=We;y.t=Math.min(1,y.t+w/y.length);let U=Xt[y.to],Z=Te(0,1,y.t),ee=Math.min(46,6+y.from.distanceTo(Q[y.to])*.14);v.lerpVectors(y.from,Q[y.to],Z),v.y+=ee*Math.sin(Z*Math.PI);let re=Ph(v),ae=Te(0,.35,y.t),X=Te(.6,1,y.t),j=ot(y.yaw,y.heading,ae);if(T.yaw=ot(j,qe(y.heading,U.yaw),X)-.5*re*Math.sign(Math.cos(y.heading)),T.pitch=ot(ot(y.pitch,-.2,ae),U.pitch,X),y.t<1)return;v.copy(Q[y.to]),We=void 0,a.gather(v),bt(y.to)},bt=(w)=>{let y=Xt[w];if(N.has(y.name))return;if(N.size>0)c.chime();if(N.add(y.name),K[w].classList.add("seen"),ie.children[N.size-1].classList.add("on"),N.size===Xt.length-2)c.prepareCarol();if(H=N.size===Xt.length,document.body.classList.toggle("complete",H),w===Xt.length-1)Ee()},Lt=(w)=>{let y=T.walk(),U=y.run?I1:P1,Z=Math.sin(T.yaw),ee=Math.cos(T.yaw),re=1-Math.exp(-w*9);A.x+=((y.x*ee-y.y*Z)*U-A.x)*re,A.y+=((-y.x*Z-y.y*ee)*U-A.y)*re;let ae=v.clone();v.x+=A.x*w,v.z+=A.y*w,Nf(v,ae.x);let X=Ms(v.z),j=v.y-Ze(v.x,v.z);for(let P of s.solids){let Y=v.x-P.x,ne=v.z-P.z,oe=P.r+.35,pe=Math.hypot(Y,ne);if(pe<oe&&pe>.001&&j<3)v.x=P.x+Y/pe*oe,v.z=P.z+ne/pe*oe}let le=Wi(v.x,v.z,v.y);v.y+=(le-v.y)*(1-Math.exp(-w*14));let Ue=Math.hypot(v.x-ae.x,v.z-ae.z);if(he+=Ue,ge+=Ue,he>(y.run?1.25:.82)){he=0;let Y=X>0&&Math.abs(v.y-X)<.4&&Math.abs(v.x)<gn.half||Gi(v.x,v.z)>.5?"ice":Vi(v.x,v.z)>.6?"stone":"snow";c.footstep(Y,y.run)}Xt.forEach((P,Y)=>{if((Y===Xt.length-1?Math.hypot(v.x-Be.x,v.z-Be.z)<Be.r:Math.hypot(v.x-P.x,v.z-P.z)<L1)&&Math.abs(v.y-Q[Y].y)<3)bt(Y)})},Nt=9,vn=2,Et=new D,Ot=new D,fn=(w)=>{if(Nt+=w,Nt>vn){Nt=0,vn=2.5+Math.random()*5;let U=T.yaw+(Math.random()-.5)*1.6;Et.set(-Math.sin(U),.55+Math.random()*.6,-Math.cos(U)).normalize(),Ot.set(Math.cos(U)*(Math.random()<.5?-1:1),-.4-Math.random()*.5,Math.sin(U)*.3).multiplyScalar(.55)}let y=Nt/1.1;if(i.uMeteor.value=y<1?Math.sin(y*Math.PI):0,i.uMeteorHead.value.copy(Et).addScaledVector(Ot,y).normalize(),i.uMeteorTail.value.copy(Et).addScaledVector(Ot,Math.max(0,y-.32)).normalize(),i.uMeteorHead.value.distanceToSquared(i.uMeteorTail.value)<1e-6)i.uMeteor.value=0},Ht=new D,En=new Ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),O=()=>{u.getWorldDirection(Ht),f.position.set(u.position.x,-u.position.y,u.position.z),f.up.set(0,1,0),f.lookAt(f.position.x+Ht.x,f.position.y-Ht.y,f.position.z+Ht.z),f.updateMatrixWorld(),f.projectionMatrix.copy(u.projectionMatrix),f.projectionMatrixInverse.copy(u.projectionMatrixInverse),i.uMirrorMatrix.value.copy(En).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),i.uMirror.value=1,i.uEye.value.copy(f.position),i.uPixels.value=n.height/2*u.projectionMatrix.elements[5],s.unmirrored.visible=!1,s.solid.visible=_.mirrorWorld,i.uReflection.value=null,e.setRenderTarget(n),e.render(d,f),i.uReflection.value=n.texture,s.unmirrored.visible=s.solid.visible=!0,i.uMirror.value=0},_n=performance.now(),je=0,Ct=0,fe=0,xt=(w)=>{let y=(w-_n)/1e3;_n=w;let U=Math.min(y,.05);if(R)M();R=!1,b.tick(y,h.active),je+=U,Ct=Math.min(1,Ct+U*.8);let Z;if(h.active)if(Z=h.update(Math.min(y,.25),_.scenery,u.aspect),Z)v.set(Z.eye.x,Z.eye.y-Pp,Z.eye.z),T.easeGlance(U,Z.free>0),T.yaw=Z.yaw+T.glance.yaw*Z.free,T.pitch=st(Z.pitch+T.glance.pitch*Z.free,-1.35,1.45),u.fov=Z.fov,u.updateProjectionMatrix();else W();else if(We)at(U);else if(H&&!Se)J();else if(I)if(Se)rt(U);else Lt(U);let ee=I||$r?0:1;u.position.set(v.x+Math.sin(je*.21)*.5*ee,v.y+Pp+($r||Z?0:Math.sin(ge*3.8)*.028),v.z),u.rotation.set(T.pitch+Math.sin(je*.17)*.025*ee,T.yaw+Math.sin(je*.13)*.07*ee,0),u.updateMatrixWorld(),s.walkPeople(je,U),fn(U),l.update(je,U,u.position,Z&&h.course()),a.group.visible=!Z,a.update(je,U,v,We?[]:Q.filter((Ue,P)=>!N.has(Xt[P].name)));let re=Te(26,58,v.y)*Te(-300,-440,v.z);i.uReveal.value=re,i.uFog.value=ot(.005714285714285714,.0019230769230769232,re);let ae=p+11*re*Te(Be.r+6,Be.r-2,Math.hypot(v.x-Be.x,v.z-Be.z));if(!Z&&Math.abs(ae-u.fov)>.01)u.fov+=(ae-u.fov)*(1-Math.exp(-U*.7)),u.updateProjectionMatrix();i.uTime.value=je;let X=(.45+.55*Te(-110,-230,v.z))*(1-.95*Te(-415,-440,v.z)*(1-re))+.35*re;i.uAurora.value+=(X*(Z?.5:1)-i.uAurora.value)*(1-Math.exp(-U*1.2));let j=Z?.clear??0,le=j!==i.uClear.value;if(i.uClear.value=j,fe++%20===0){if(s.prune(u.position,_),!Z)c.blend(Te(80,14,Math.hypot(v.x-Be.x,v.y-Be.y,v.z-Be.z)))}if(r?.refresh(le),v.z>-432||v.y>20)O();i.uEye.value.copy(u.position),i.uPixels.value=m/2*u.projectionMatrix.elements[5],e.setRenderTarget(x.scene),e.render(d,u),x.render(je,Ct*(Z?.fade??1),u)};e.compile(d,u),e.setAnimationLoop(xt),Object.assign(window,{dreamworld:()=>({fps:Math.round(b.fps),tier:b.tier,x:v.x,y:v.y,z:v.z,yaw:T.yaw,pitch:T.pitch,found:[...N],ending:h.active?h.time:null})}),Pa.addEventListener("webglcontextrestored",()=>location.reload());let ze=0,Ge=(w=2600)=>{document.body.classList.remove("quiet"),clearTimeout(ze),ze=window.setTimeout(()=>document.body.classList.add("quiet"),w)};addEventListener("pointerdown",()=>{if(I)Ge()}),Ip.textContent="들어가기",ar.classList.add("ready"),ar.disabled=!1,ar.addEventListener("click",()=>{if(I=!0,document.body.classList.add("playing"),T.enabled=!0,c.start(),!or)T.lock();Ia.classList.add("leaving"),Ia.addEventListener("transitionend",(y)=>{if(y.target===Ia&&y.propertyName==="opacity")Ia.hidden=!0}),N1.hidden=!1,Ge(6e3),bt(Xt.indexOf(g)),ar.blur();let w=La("ending");if(w!==void 0)J(Math.max(0,w))}),document.addEventListener("pointerlockchange",()=>{if(h.active)T.unlock();if(document.body.classList.toggle("paused",I&&document.pointerLockElement===null),I)Ge()});let Yt=(w,y)=>{let U=bn(w);U.addEventListener("click",()=>{let Z=U.getAttribute("aria-pressed")!=="true";U.setAttribute("aria-pressed",String(Z)),y(Z),U.blur()})};Yt("#music",(w)=>c.setMusic(w)),Yt("#steps",(w)=>c.setEffects(w))}U1().catch((e)=>{console.error(e),Ip.textContent="이 브라우저에서는 3D 화면을 열 수 없어요",ar.classList.add("ready")});
