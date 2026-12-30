(()=>{var bd=0,Eh=1,Md=2;var Th=1,wd=2,fi=3,gn=0,cn=1,Vn=2,ln=0,ps=1,Ah=2,Rh=3,Ch=4,yo=5,Ji=100,Sd=101,Ed=102,Td=103,Ad=104,Rd=200,rr=201,Cd=202,Id=203,_a=204,Js=205,Pd=206,Ld=207,Fd=208,Dd=209,kd=210,Bd=211,Ud=212,Nd=213,Od=214,Ja=0,Ka=1,Qa=2,ms=3,ja=4,ec=5,tc=6,nc=7,Ih=0,zd=1,Hd=2,Pi=0,Vd=1,Gd=2,Wd=3,Xd=4,qd=5,Yd=6,$d=7;var Ph=300,_s=301,vs=302,ic=303,sc=304,xo=306,va=1e3,Zi=1001,ba=1002,sn=1003,Zd=1004;var _o=1005;var si=1006,rc=1007;var es=1008;var pi=1009,Lh=1010,Fh=1011,or=1012,oc=1013,ts=1014,mi=1015,ns=1016,ac=1017,cc=1018,ar=1020,Dh=35902,kh=35899,Bh=1021,Uh=1022,Gn=1023,Ks=1026,cr=1027,Nh=1028,lc=1029,Oh=1030,hc=1031;var uc=1033,vo=33776,bo=33777,Mo=33778,wo=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,yc=37492,xc=37496,_c=37808,vc=37809,bc=37810,Mc=37811,wc=37812,Sc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Lc=37821,Fc=36492,Dc=36494,kc=36495,Bc=36283,Uc=36284,Nc=36285,Oc=36286;var Kr=2300,Ma=2301,xa=2302,_h=2400,vh=2401,bh=2402;var Jd=3200,Kd=3201;var Qd=0,jd=1,Li="",An="srgb",Ri="srgb-linear",Qr="linear",_t="srgb";var fs=7680;var Mh=519,ef=512,tf=513,nf=514,zh=515,sf=516,rf=517,of=518,af=519,wh=35044;var Hh="300 es",ii=2e3,jr=2001;var Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yl=Math.PI/180,wa=180/Math.PI;function So(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function k0(n,e){return(n%e+e)%e}function $l(n,e,t){return(1-t)*n+t*e}function Wr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],p=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==p||l!==d||u!==g){let m=1-a,f=c*p+l*d+u*g+h*y,_=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let T=Math.sqrt(v),w=Math.atan2(T,f*_);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let x=a*_;if(c=c*m+p*x,l=l*m+d*x,u=u*m+g*x,h=h*m+y*x,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*p,e[t+1]=c*g+u*p+l*h-a*d,e[t+2]=l*g+u*d+a*p-c*h,e[t+3]=u*g-a*h-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),p=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h+p*d*g;break;case"YZX":this._x=p*u*h+l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h-p*d*g;break;case"XZY":this._x=p*u*h-l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=i+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new B,id=new zt,Ye=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],p=i[2],d=i[5],g=i[8],y=s[0],m=s[3],f=s[6],_=s[1],v=s[4],x=s[7],T=s[2],w=s[5],A=s[8];return r[0]=o*y+a*_+c*T,r[3]=o*m+a*v+c*w,r[6]=o*f+a*x+c*A,r[1]=l*y+u*_+h*T,r[4]=l*m+u*v+h*w,r[7]=l*f+u*x+h*A,r[2]=p*y+d*_+g*T,r[5]=p*m+d*v+g*w,r[8]=p*f+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*r,d=l*r-o*c,g=t*h+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=p*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new Ye;function Vh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){let n=eo("canvas");return n.style.display="block",n}var sd={};function Qs(n){n in sd||(sd[n]=!0,console.warn(n))}function lf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var rd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){let n={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ri]:{primaries:e,whitePoint:i,transfer:Qr,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var it=B0();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=eo("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,Ql=new B,yn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=si,o=es,a=Gn,c=pi,l=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=So(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case va:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case va:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ph;yn.DEFAULT_ANISOTROPY=1;var Ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],d=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(d+1)/2,T=(f+1)/2,w=(u+p)/4,A=(h+y)/4,I=(g+m)/4;return v>x&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=A/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-y)/_,this.z=(p-u)/_,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new yn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ea{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},to=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),ea.subVectors(this.max,Xr),Ns.subVectors(e.a,Xr),Os.subVectors(e.b,Xr),zs.subVectors(e.c,Xr),Vi.subVectors(Os,Ns),Gi.subVectors(zs,Os),ls.subVectors(Ns,zs);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!jl(t,Ns,Os,zs,ea)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,Ns,Os,zs,ea))?!1:(ta.crossVectors(Vi,Gi),t=[ta.x,ta.y,ta.z],jl(t,Ns,Os,zs,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new B,new B,new B,new B,new B,new B,new B,new B],ei=new B,jo=new Ki,Ns=new B,Os=new B,zs=new B,Vi=new B,Gi=new B,ls=new B,Xr=new B,ea=new B,ta=new B,hs=new B;function jl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hs.fromArray(n,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var O0=new Ki,qr=new B,eh=new B,er=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):O0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(eh)),this.expandByPoint(qr.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new B,th=new B,na=new B,Wi=new B,nh=new B,ia=new B,ih=new B,Aa=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){th.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(na),a=Wi.dot(this.direction),c=-Wi.dot(na),l=Wi.lengthSq(),u=Math.abs(1-o*o),h,p,d,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let y=1/u;h*=y,p*=y,d=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(th).addScaledVector(na,p),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){nh.subVectors(t,e),ia.subVectors(i,e),ih.crossVectors(nh,ia);let o=this.direction.dot(ih),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let c=a*this.direction.dot(ia.crossVectors(Wi,ia));if(c<0)return null;let l=a*this.direction.dot(nh.cross(Wi));if(l<0||c+l>o)return null;let u=-a*Wi.dot(ih);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,p,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,p,d,g,y,m)}set(e,t,i,s,r,o,a,c,l,u,h,p,d,g,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=p-y*l,t[9]=-a*c,t[2]=y-p*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,d=c*h,g=l*u,y=l*h;t[0]=p+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,d=c*h,g=l*u,y=l*h;t[0]=p-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,d=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=p*l+y,t[1]=c*h,t[5]=y*l+p,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-p*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=p-y*h}else if(e.order==="XZY"){let p=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,H0)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Xi.crossVectors(i,En),Xi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Xi.crossVectors(i,En)),Xi.normalize(),sa.crossVectors(En,Xi),s[0]=Xi.x,s[4]=sa.x,s[8]=En.x,s[1]=Xi.y,s[5]=sa.y,s[9]=En.y,s[2]=Xi.z,s[6]=sa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],p=i[9],d=i[13],g=i[2],y=i[6],m=i[10],f=i[14],_=i[3],v=i[7],x=i[11],T=i[15],w=s[0],A=s[4],I=s[8],E=s[12],S=s[1],D=s[5],O=s[9],X=s[13],N=s[2],K=s[6],Q=s[10],oe=s[14],V=s[3],G=s[7],Y=s[11],$=s[15];return r[0]=o*w+a*S+c*N+l*V,r[4]=o*A+a*D+c*K+l*G,r[8]=o*I+a*O+c*Q+l*Y,r[12]=o*E+a*X+c*oe+l*$,r[1]=u*w+h*S+p*N+d*V,r[5]=u*A+h*D+p*K+d*G,r[9]=u*I+h*O+p*Q+d*Y,r[13]=u*E+h*X+p*oe+d*$,r[2]=g*w+y*S+m*N+f*V,r[6]=g*A+y*D+m*K+f*G,r[10]=g*I+y*O+m*Q+f*Y,r[14]=g*E+y*X+m*oe+f*$,r[3]=_*w+v*S+x*N+T*V,r[7]=_*A+v*D+x*K+T*G,r[11]=_*I+v*O+x*Q+T*Y,r[15]=_*E+v*X+x*oe+T*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],d=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*p+i*l*p+s*a*d-i*c*d)+y*(+t*c*d-t*l*p+r*o*p-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*p+s*o*h-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],d=e[11],g=e[12],y=e[13],m=e[14],f=e[15],_=h*m*l-y*p*l+y*c*d-a*m*d-h*c*f+a*p*f,v=g*p*l-u*m*l-g*c*d+o*m*d+u*c*f-o*p*f,x=u*y*l-g*h*l+g*a*d-o*y*d-u*a*f+o*h*f,T=g*h*c-u*y*c-g*a*p+o*y*p+u*a*m-o*h*m,w=t*_+i*v+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=_*A,e[1]=(y*p*r-h*m*r-y*s*d+i*m*d+h*s*f-i*p*f)*A,e[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*f+i*c*f)*A,e[3]=(h*c*r-a*p*r-h*s*l+i*p*l+a*s*d-i*c*d)*A,e[4]=v*A,e[5]=(u*m*r-g*p*r+g*s*d-t*m*d-u*s*f+t*p*f)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*A,e[7]=(o*p*r-u*c*r+u*s*l-t*p*l-o*s*d+t*c*d)*A,e[8]=x*A,e[9]=(g*h*r-u*y*r-g*i*d+t*y*d+u*i*f-t*h*f)*A,e[10]=(o*y*r-g*a*r+g*i*l-t*y*l-o*i*f+t*a*f)*A,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*A,e[12]=T*A,e[13]=(u*y*s-g*h*s+g*i*p-t*y*p-u*i*m+t*h*m)*A,e[14]=(g*a*s-o*y*s-g*i*c+t*y*c+o*i*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*p+t*a*p)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,p=r*l,d=r*u,g=r*h,y=o*u,m=o*h,f=a*h,_=c*l,v=c*u,x=c*h,T=i.x,w=i.y,A=i.z;return s[0]=(1-(y+f))*T,s[1]=(d+x)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(p+f))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+v)*A,s[9]=(m-_)*A,s[10]=(1-(p+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let l=1/r,u=1/o,h=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ii,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),p=(t+e)/(t-e),d=(i+s)/(i-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===jr)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ii,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),p=-(t+e)/(t-e),d=-(i+s)/(i-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===ii)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===jr)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hs=new B,ti=new St,z0=new B(0,0,0),H0=new B(1,1,1),Xi=new B,sa=new B,En=new B,ad=new St,cd=new zt,xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V0=0,ld=new B,Vs=new zt,wi=new St,ra=new B,Yr=new B,G0=new B,W0=new zt,hd=new B(1,0,0),ud=new B(0,1,0),dd=new B(0,0,1),fd={type:"added"},X0={type:"removed"},Gs={type:"childadded",child:null},sh={type:"childremoved",child:null},Nn=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new xn,i=new zt,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ra.copy(e):ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Yr,ra,this.up):wi.lookAt(ra,Yr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(wi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new B(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new B,Si=new B,rh=new B,Ei=new B,Ws=new B,Xs=new B,pd=new B,oh=new B,ah=new B,ch=new B,lh=new Ct,hh=new Ct,uh=new Ct,$i=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Si.subVectors(i,t),rh.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Si),c=ni.dot(rh),l=Si.dot(Si),u=Si.dot(rh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return lh.setScalar(0),hh.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Si.subVectors(e,t),ni.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ni.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,i),Xs.subVectors(r,i),oh.subVectors(e,i);let c=Ws.dot(oh),l=Xs.dot(oh);if(c<=0&&l<=0)return t.copy(i);ah.subVectors(e,s);let u=Ws.dot(ah),h=Xs.dot(ah);if(u>=0&&h<=u)return t.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ws,o);ch.subVectors(e,r);let d=Ws.dot(ch),g=Xs.dot(ch);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Xs,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return pd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(pd,a);let f=1/(m+y+p);return o=y*f,a=p*f,t.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=k0(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=dh(o,r,e+1/3),this.g=dh(o,r,e),this.b=dh(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let i=hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return it.workingToColorSpace(Zt.copy(this),e),Math.round(je(Zt.r*255,0,255))*65536+Math.round(je(Zt.g*255,0,255))*256+Math.round(je(Zt.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=An){it.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(oa);let i=$l(qi.h,oa.h,t),s=$l(qi.s,oa.s,t),r=$l(qi.l,oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new ft;ft.NAMES=hf;var q0=0,gs=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ps,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=Js,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==gn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_a&&(i.blendSrc=this.blendSrc),this.blendDst!==Js&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},io=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new B,aa=new ze,Y0=0,Rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wh,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wh&&(e.usage=this.usage),e}};var so=class extends Rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ro=class extends Rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends Rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},$0=0,Un=new St,fh=new Nn,qs=new B,Tn=new Ki,$r=new Ki,Nt=new B,rn=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vh(e)?ro:so)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(Tn.min,$r.min),Tn.expandByPoint(Nt),Nt.addVectors(Tn.max,$r.max),Tn.expandByPoint(Nt)):(Tn.expandByPoint($r.min),Tn.expandByPoint($r.max))}Tn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nt.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),Nt.add(qs)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new B,c[I]=new B;let l=new B,u=new B,h=new B,p=new ze,d=new ze,g=new ze,y=new B,m=new B;function f(I,E,S){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(p),g.sub(p);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[I].add(y),a[E].add(y),a[S].add(y),c[I].add(m),c[E].add(m),c[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,E=_.length;I<E;++I){let S=_[I],D=S.start,O=S.count;for(let X=D,N=D+O;X<N;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let v=new B,x=new B,T=new B,w=new B;function A(I){T.fromBufferAttribute(s,I),w.copy(T);let E=a[I];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(w,E);let D=x.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,D)}for(let I=0,E=_.length;I<E;++I){let S=_[I],D=S.start,O=S.count;for(let X=D,N=D+O;X<N;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let f=0;f<u;f++)p[g++]=l[d++]}return new Rn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],d=e(p,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new St,us=new Aa,ca=new er,gd=new B,la=new B,ha=new B,ua=new B,ph=new B,da=new B,yd=new B,fa=new B,on=class extends Nn{constructor(e=new rn,t=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(ph.fromBufferAttribute(h,e),o?da.addScaledVector(ph,u):da.addScaledVector(ph.sub(t),u))}t.add(da)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(ca.containsPoint(us.origin)===!1&&(us.intersectSphere(ca,gd)===null||us.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),us.copy(e.ray).applyMatrix4(md),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],f=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,T=v;x<T;x+=3){let w=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);s=pa(this,f,e,i,l,u,h,w,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,f=y;m<f;m+=3){let _=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=pa(this,o,e,i,l,u,h,_,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let m=p[g],f=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,T=v;x<T;x+=3){let w=x,A=x+1,I=x+2;s=pa(this,f,e,i,l,u,h,w,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,f=y;m<f;m+=3){let _=m,v=m+1,x=m+2;s=pa(this,o,e,i,l,u,h,_,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Z0(n,e,t,i,s,r,o,a){let c;if(e.side===cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===gn,a),c===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(fa);return l<t.near||l>t.far?null:{distance:l,point:fa.clone(),object:n}}function pa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,la),n.getVertexPosition(c,ha),n.getVertexPosition(l,ua);let u=Z0(n,e,t,i,la,ha,ua,yd);if(u){let h=new B;$i.getBarycoord(yd,la,ha,ua,h),s&&(u.uv=$i.getInterpolatedAttribute(s,a,c,l,h,new ze)),r&&(u.uv1=$i.getInterpolatedAttribute(r,a,c,l,h,new ze)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new B,materialIndex:0};$i.getNormal(la,ha,ua,p.normal),u.face=p,u.barycoord=h}return u}var di=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function g(y,m,f,_,v,x,T,w,A,I,E){let S=x/A,D=T/I,O=x/2,X=T/2,N=w/2,K=A+1,Q=I+1,oe=0,V=0,G=new B;for(let Y=0;Y<Q;Y++){let $=Y*D-X;for(let me=0;me<K;me++){let Oe=me*S-O;G[y]=Oe*_,G[m]=$*v,G[f]=N,l.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[f]=w>0?1:-1,u.push(G.x,G.y,G.z),h.push(me/A),h.push(1-Y/I),oe+=1}}for(let Y=0;Y<I;Y++)for(let $=0;$<A;$++){let me=p+$+K*Y,Oe=p+$+K*(Y+1),ke=p+($+1)+K*(Y+1),Pe=p+($+1)+K*Y;c.push(me,Oe,Pe),c.push(Oe,ke,Pe),V+=6}a.addGroup(d,V,E),d+=V,p+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let s in i)e[s]=i[s]}return e}function J0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var uf={clone:bs,merge:Qt},K0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=J0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new B,xd=new ze,_d=new ze,Jt=class extends oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,xd,_d),t.subVectors(_d,xd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,$s=1,Ra=class extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Ys,$s,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Ys,$s,e,t);r.layers=this.layers,this.add(r);let o=new Jt(Ys,$s,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Ys,$s,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Ys,$s,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Ys,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ao=class extends yn{constructor(e=[],t=_s,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ln});r.uniforms.tEquirect.value=t;let o=new on(s,r),a=t.minFilter;return t.minFilter===es&&(t.minFilter=si),new Ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ti=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var nr=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var mh=new B,em=new B,tm=new Ye,ui=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=mh.subVectors(i,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(mh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tm.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new er,nm=new ze(.5,.5),ma=new B,co=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],d=r[7],g=r[8],y=r[9],m=r[10],f=r[11],_=r[12],v=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,f-g,T-_).normalize(),s[1].setComponents(l+o,d+u,f+g,T+_).normalize(),s[2].setComponents(l+a,d+h,f+y,T+v).normalize(),s[3].setComponents(l-a,d-h,f-y,T-v).normalize(),i)s[4].setComponents(c,p,m,x).normalize(),s[5].setComponents(l-c,d-p,f-m,T-x).normalize();else if(s[4].setComponents(l-c,d-p,f-m,T-x).normalize(),t===ii)s[5].setComponents(l+c,d+p,f+m,T+x).normalize();else if(t===jr)s[5].setComponents(c,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=nm.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lo=class extends yn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ho=class extends yn{constructor(e,t,i=ts,s,r,o,a=sn,c=sn,l,u=Ks,h=1){if(u!==Ks&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uo=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var at=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],d=[],g=0,y=[],m=i/2,f=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(d,2));function _(){let x=new B,T=new B,w=0,A=(t-e)/i;for(let I=0;I<=r;I++){let E=[],S=I/r,D=S*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,N=X*c+a,K=Math.sin(N),Q=Math.cos(N);T.x=D*K,T.y=-S*i+m,T.z=D*Q,h.push(T.x,T.y,T.z),x.set(K,A,Q).normalize(),p.push(x.x,x.y,x.z),d.push(X,1-S),E.push(g++)}y.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){let S=y[E][I],D=y[E+1][I],O=y[E+1][I+1],X=y[E][I+1];(e>0||E!==0)&&(u.push(S,D,X),w+=3),(t>0||E!==r-1)&&(u.push(D,O,X),w+=3)}l.addGroup(f,w,0),f+=w}function v(x){let T=g,w=new ze,A=new B,I=0,E=x===!0?e:t,S=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let N=O/s*c+a,K=Math.cos(N),Q=Math.sin(N);A.x=E*Q,A.y=m*S,A.z=E*K,h.push(A.x,A.y,A.z),p.push(0,S,0),w.x=K*.5+.5,w.y=Q*.5*S+.5,d.push(w.x,w.y),g++}for(let O=0;O<s;O++){let X=T+O,N=D+O;x===!0?u.push(N,N+1,X):u.push(N+1,N,X),I+=3}l.addGroup(f,I,x===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class n extends at{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class n extends rn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new B,x=new B,T=new B;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],x),d(t[w+2],T),c(v,x,T,_)}function c(_,v,x,T){let w=T+1,A=[];for(let I=0;I<=w;I++){A[I]=[];let E=_.clone().lerp(x,I/w),S=v.clone().lerp(x,I/w),D=w-I;for(let O=0;O<=D;O++)O===0&&I===w?A[I][O]=E:A[I][O]=E.clone().lerp(S,O/D)}for(let I=0;I<w;I++)for(let E=0;E<2*(w-I)-1;E++){let S=Math.floor(E/2);E%2===0?(p(A[I][S+1]),p(A[I+1][S]),p(A[I][S])):(p(A[I][S+1]),p(A[I+1][S+1]),p(A[I+1][S]))}}function l(_){let v=new B;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(_),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let _=new B;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let x=m(_)/2/Math.PI+.5,T=f(_)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){let v=o[_+0],x=o[_+2],T=o[_+4],w=Math.max(v,x,T),A=Math.min(v,x,T);w>.9&&A<.1&&(v<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,v){let x=_*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let _=new B,v=new B,x=new B,T=new B,w=new ze,A=new ze,I=new ze;for(let E=0,S=0;E<r.length;E+=9,S+=6){_.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),w.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),T.copy(_).add(v).add(x).divideScalar(3);let D=m(T);y(w,S+0,_,D),y(A,S+2,v,D),y(I,S+4,x,D)}}function y(_,v,x,T){T<0&&_.x===1&&(o[v]=_.x-1),x.x===0&&x.z===0&&(o[v]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ze:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],o=[],a=new B,c=new St;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ze){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*h+this.aX,l=p*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pa=class extends fo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,d*=u,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ga=new B,gh=new Wh,yh=new Wh,xh=new Wh,zn=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),l=ga);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),gh.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,y,m),yh.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,y,m),xh.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),yh.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),xh.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return i.set(gh.calc(c),yh.calc(c),xh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function im(n,e){let t=1-n;return t*t*e}function sm(n,e){return 2*(1-n)*n*e}function rm(n,e){return n*n*e}function Zr(n,e,t,i){return im(n,e)+sm(n,t)+rm(n,i)}function om(n,e){let t=1-n;return t*t*t*e}function am(n,e){let t=1-n;return 3*t*t*n*e}function cm(n,e){return 3*(1-n)*n*n*e}function lm(n,e){return n*n*n*e}function Jr(n,e,t,i,s){return om(n,e)+am(n,t)+cm(n,i)+lm(n,s)}var La=class extends On{constructor(e=new ze,t=new ze,i=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ze){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends On{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y),Jr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends On{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends On{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends On{constructor(e=new ze,t=new ze,i=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ze){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends On{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y),Zr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(vd(a,c.x,l.x,u.x,h.x),vd(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},hm=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:zn,CubicBezierCurve:La,CubicBezierCurve3:Fa,EllipseCurve:fo,LineCurve:Da,LineCurve3:ka,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:po,SplineCurve:Ua});var mo=class n extends Ia{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ys=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,p=t/c,d=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let _=f*p-o;for(let v=0;v<l;v++){let x=v*h-r;g.push(x,-_,0),y.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let v=_+l*f,x=_+l*(f+1),T=_+1+l*(f+1),w=_+1+l*f;d.push(v,x,w),d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var an=class n extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,p=new B,d=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){let _=[],v=f/i,x=0;f===0&&o===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let w=T/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),m.push(w+x,1-v),_.push(l++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let v=u[f][_+1],x=u[f][_],T=u[f+1][_],w=u[f+1][_+1];(f!==0||o>0)&&d.push(v,x,w),(f!==i-1||c<Math.PI)&&d.push(x,T,w)}this.setIndex(d),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new B,h=new B,p=new B;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(y,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ii=class n extends rn{constructor(e=new po(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new ze,u=new B,h=[],p=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(d,2));function y(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),_(),f()}function m(v){u=e.getPointAt(v/t,u);let x=o.normals[v],T=o.binormals[v];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,I=Math.sin(A),E=-Math.cos(A);c.x=E*x.x+I*T.x,c.y=E*x.y+I*T.y,c.z=E*x.z+I*T.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let T=(s+1)*(v-1)+(x-1),w=(s+1)*v+(x-1),A=(s+1)*v+x,I=(s+1)*(v-1)+x;g.push(T,w,I),g.push(w,A,I)}}function _(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)l.x=v/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new hm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Na=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ya(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function um(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},za=class extends xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=e,a=2*t-i;break;case bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,c=2*i-t;break;case bh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,f=-p*m+2*p*y-p*g,_=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,v=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+_*o[l+T]+v*o[c+T]+x*o[h+T];return r}},Ha=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},Va=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new za(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&um(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,p=h-i,d=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[p+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ma;var Qi=class extends In{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Ga.prototype.ValueTypeName="color";var Wa=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Wa.prototype.ValueTypeName="number";var Xa=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},go=class extends In{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends In{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Kr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};qa.prototype.ValueTypeName="vector";var Ya=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},df=new Ya,$a=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Za=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xh="\\[\\]\\.:\\/",dm=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",fm="[^"+Xh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",qh),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),xm=new RegExp("^"+pm+mm+gm+ym+"$"),_m=["material","materials","bones","map"],Sh=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Sh;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cb=new Float32Array(1);function Yh(n,e,t,i){let s=vm(i);switch(t){case Bh:return n*e;case Nh:return n*e/s.components*s.byteLength;case lc:return n*e/s.components*s.byteLength;case Oh:return n*e*2/s.components*s.byteLength;case hc:return n*e*2/s.components*s.byteLength;case Uh:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case uc:return n*e*4/s.components*s.byteLength;case vo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:case mc:return Math.max(n,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(n,8)*Math.max(e,8)/2;case gc:case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Dc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vm(n){switch(n){case pi:case Lh:return{byteLength:1,components:1};case or:case Fh:case ns:return{byteLength:2,components:1};case ac:case cc:return{byteLength:2,components:4};case ts:case oc:case mi:return{byteLength:4,components:1};case Dh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mm(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,h[p]=y)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var wm="",Sm="",Em="",Tm="",Am="",Rm="",Cm="",Im="",Pm="",Lm="",Fm="",Dm="",km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm="",Um="",Nm="",Om="",zm="",Hm="",Vm="",Gm="",Wm="",Xm="",qm=`#define PI 3.141592653589793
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
} // validated`,Ym="",$m="",Zm="",Jm="",Km="",Qm="",jm="",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg="",ng="",ig="",sg="",rg="",og="",ag="",cg="",lg="",hg="",ug="",dg="",fg="",pg=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,mg="",gg="",yg="",xg="",_g="",vg="",bg="",Mg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg="",Tg="",Ag="",Rg="",Cg="",Ig="",Pg="",Lg="",Fg="",Dg="",kg="",Bg="",Ug="",Ng="",Og="",zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg="",Gg="",Wg="",Xg="",qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g="",Zg="",Jg="",Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qg="",jg="",ey="",ty="",ny="",iy="",sy="",ry="",oy="",ay="",cy="",ly="",hy="",uy="",dy="",fy="",py="",my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy="",yy="",xy="",_y="",vy="",by="",My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Py=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,Gy=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,$y=`#define TOON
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
}`,Zy=`#define TOON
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
}`,Jy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:wm,alphahash_pars_fragment:Sm,alphamap_fragment:Em,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Fm,beginnormal_vertex:Dm,bsdfs:km,iridescence_fragment:Bm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:$m,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:Qm,colorspace_fragment:jm,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:cg,fog_pars_fragment:lg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:dg,lights_lambert_pars_fragment:fg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:yg,lights_phong_fragment:xg,lights_phong_pars_fragment:_g,lights_physical_fragment:vg,lights_physical_pars_fragment:bg,lights_fragment_begin:Mg,lights_fragment_maps:wg,lights_fragment_end:Sg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Ig,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:kg,morphcolor_vertex:Bg,morphnormal_vertex:Ug,morphtarget_pars_vertex:Ng,morphtarget_vertex:Og,normal_fragment_begin:zg,normal_fragment_maps:Hg,normal_pars_fragment:Vg,normal_pars_vertex:Gg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:Kg,premultiplied_alpha_fragment:Qg,project_vertex:jg,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:oy,shadowmask_pars_fragment:ay,skinbase_vertex:cy,skinning_pars_vertex:ly,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:dy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:yy,uv_pars_fragment:xy,uv_pars_vertex:_y,uv_vertex:vy,worldpos_vertex:by,background_vert:My,background_frag:wy,backgroundCube_vert:Sy,backgroundCube_frag:Ey,cube_vert:Ty,cube_frag:Ay,depth_vert:Ry,depth_frag:Cy,distanceRGBA_vert:Iy,distanceRGBA_frag:Py,equirect_vert:Ly,equirect_frag:Fy,linedashed_vert:Dy,linedashed_frag:ky,meshbasic_vert:By,meshbasic_frag:Uy,meshlambert_vert:Ny,meshlambert_frag:Oy,meshmatcap_vert:zy,meshmatcap_frag:Hy,meshnormal_vert:Vy,meshnormal_frag:Gy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:Yy,meshtoon_vert:$y,meshtoon_frag:Zy,points_vert:Jy,points_frag:Ky,shadow_vert:Qy,shadow_frag:jy,sprite_vert:ex,sprite_frag:tx},we={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},gi={basic:{uniforms:Qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ft(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Qt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Qt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Qt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ft(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Qt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Qt([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Qt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Qt([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Qt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Qt([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Qt([we.common,we.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Qt([we.lights,we.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};gi.physical={uniforms:Qt([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var zc={r:0,b:0,g:0},Ms=new xn,nx=new St;function ix(n,e,t,i,s,r,o){let a=new ft(0),c=r===!0?0:1,l,u,h=null,p=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function y(v){let x=!1,T=g(v);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===xo)?(u===void 0&&(u=new on(new di(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:bs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ms.copy(x.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Ms)),u.material.toneMapped=it.getTransfer(T.colorSpace)!==_t,(h!==T||p!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new on(new ys(2,2),new Kt({name:"BackgroundMaterial",uniforms:bs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=it.getTransfer(T.colorSpace)!==_t,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(zc,Gh(n)),i.buffers.color.setClear(zc.r,zc.g,zc.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:y,addToRenderList:m,dispose:_}}function sx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(S,D,O,X,N){let K=!1,Q=h(X,O,D);r!==Q&&(r=Q,l(r.object)),K=d(S,X,O,N),K&&g(S,X,O,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(S,D,O,X),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,D,O){let X=O.wireframe===!0,N=i[S.id];N===void 0&&(N={},i[S.id]=N);let K=N[D.id];K===void 0&&(K={},N[D.id]=K);let Q=K[X];return Q===void 0&&(Q=p(c()),K[X]=Q),Q}function p(S){let D=[],O=[],X=[];for(let N=0;N<t;N++)D[N]=0,O[N]=0,X[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:X,object:S,attributes:{},index:null}}function d(S,D,O,X){let N=r.attributes,K=D.attributes,Q=0,oe=O.getAttributes();for(let V in oe)if(oe[V].location>=0){let Y=N[V],$=K[V];if($===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;Q++}return r.attributesNum!==Q||r.index!==X}function g(S,D,O,X){let N={},K=D.attributes,Q=0,oe=O.getAttributes();for(let V in oe)if(oe[V].location>=0){let Y=K[V];Y===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));let $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),N[V]=$,Q++}r.attributes=N,r.attributesNum=Q,r.index=X}function y(){let S=r.newAttributes;for(let D=0,O=S.length;D<O;D++)S[D]=0}function m(S){f(S,0)}function f(S,D){let O=r.newAttributes,X=r.enabledAttributes,N=r.attributeDivisors;O[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),N[S]!==D&&(n.vertexAttribDivisor(S,D),N[S]=D)}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let O=0,X=D.length;O<X;O++)D[O]!==S[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function v(S,D,O,X,N,K,Q){Q===!0?n.vertexAttribIPointer(S,D,O,N,K):n.vertexAttribPointer(S,D,O,X,N,K)}function x(S,D,O,X){y();let N=X.attributes,K=O.getAttributes(),Q=D.defaultAttributeValues;for(let oe in K){let V=K[oe];if(V.location>=0){let G=N[oe];if(G===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){let Y=G.normalized,$=G.itemSize,me=e.get(G);if(me===void 0)continue;let Oe=me.buffer,ke=me.type,Pe=me.bytesPerElement,k=ke===n.INT||ke===n.UNSIGNED_INT||G.gpuType===oc;if(G.isInterleavedBufferAttribute){let H=G.data,Z=H.stride,le=G.offset;if(H.isInstancedInterleavedBuffer){for(let he=0;he<V.locationSize;he++)f(V.location+he,H.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let he=0;he<V.locationSize;he++)m(V.location+he);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let he=0;he<V.locationSize;he++)v(V.location+he,$/V.locationSize,ke,Y,Z*Pe,(le+$/V.locationSize*he)*Pe,k)}else{if(G.isInstancedBufferAttribute){for(let H=0;H<V.locationSize;H++)f(V.location+H,G.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let H=0;H<V.locationSize;H++)m(V.location+H);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let H=0;H<V.locationSize;H++)v(V.location+H,$/V.locationSize,ke,Y,$*Pe,$/V.locationSize*H*Pe,k)}}else if(Q!==void 0){let Y=Q[oe];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(V.location,Y);break;case 3:n.vertexAttrib3fv(V.location,Y);break;case 4:n.vertexAttrib4fv(V.location,Y);break;default:n.vertexAttrib1fv(V.location,Y)}}}}_()}function T(){I();for(let S in i){let D=i[S];for(let O in D){let X=D[O];for(let N in X)u(X[N].object),delete X[N];delete D[O]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let O in D){let X=D[O];for(let N in X)u(X[N].object),delete X[N];delete D[O]}delete i[S.id]}function A(S){for(let D in i){let O=i[D];if(O[S.id]===void 0)continue;let X=O[S.id];for(let N in X)u(X[N].object),delete X[N];delete O[S.id]}}function I(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function rx(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*p[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ox(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Gn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==mi&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function ax(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ui,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||s;return s=p,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:i,v=_*4,x=f.clippingState||null;c.value=x,x=u(g,p,v,d);for(let T=0;T!==v;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=d+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=d;v!==y;++v,x+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function cx(n){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=_s:a===sc&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===sc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ca(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var hr=4,ff=[.125,.215,.35,.446,.526,.582],Es=20,$h=new sr,pf=new ft,Zh=null,Jh=0,Kh=0,Qh=!1,Ss=(1+Math.sqrt(5))/2,lr=1/Ss,mf=[new B(-Ss,lr,0),new B(Ss,lr,0),new B(-lr,0,Ss),new B(lr,0,Ss),new B(0,Ss,-lr),new B(0,Ss,lr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],lx=new B,Gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=lx}=r;Zh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,Jh,Kh),this._renderer.xr.enabled=Qh,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:ns,format:Gn,colorSpace:Ri,depthBuffer:!1},s=gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(r)),this._blurMaterial=ux(r,e,t)}return s}_compileMaterial(e){let t=new on(this._lodPlanes[0],e);this._renderer.compile(t,$h)}_sceneToCubeUV(e,t,i,s,r){let c=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(pf),h.toneMapping=Pi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new io({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new on(new di,y),f=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,f=!0):(y.color.copy(pf),f=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;Hc(s,x*T,v>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===_s||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new on(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Hc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,$h)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mf[(s-r-1)%mf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new on(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let f=[],_=0;for(let A=0;A<Es;++A){let I=A/y,E=Math.exp(-I*I/2);f.push(E),A===0?_+=E:A<m&&(_+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/_;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-i;let x=this._sizeLods[s],T=3*x*(s>v-hr?s-v+hr:0),w=4*(this._cubeSize-x);Hc(t,T,w,3*x,2*x),c.setRenderTarget(t),c.render(h,$h)}};function hx(n){let e=[],t=[],i=[],s=n,r=n-hr+1+ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-hr?c=ff[o-n+hr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,m=2,f=1,_=new Float32Array(y*g*d),v=new Float32Array(m*g*d),x=new Float32Array(f*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,I=w>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(E,y*g*w),v.set(p,m*g*w);let S=[w,w,w,w,w,w];x.set(S,f*g*w)}let T=new rn;T.setAttribute("position",new Rn(_,y)),T.setAttribute("uv",new Rn(v,m)),T.setAttribute("faceIndex",new Rn(x,f)),e.push(T),s>hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gf(n,e,t){let i=new Cn(n,e,t);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ux(n,e,t){let i=new Float32Array(Es),s=new B(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function yf(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function xf(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function dx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ic||c===sc,u=c===_s||c===vs;if(l||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Gc(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Gc(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function fx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function px(n,e,t,i){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let d in p)e.update(p[d],n.ARRAY_BUFFER)}function l(h){let p=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let v=0,x=_.length;v<x;v+=3){let T=_[v+0],w=_[v+1],A=_[v+2];p.push(T,w,w,A,A,T)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let T=v+0,w=v+1,A=v+2;p.push(T,w,w,A,A,T)}}else return;let m=new(Vh(p)?ro:so)(p,1);m.version=y;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function mx(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),t.update(d,i,1)}function l(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*o,g),t.update(d,i,g))}function u(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,i,1)}function h(p,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,y,0,g);let f=0;for(let _=0;_<g;_++)f+=d[_]*y[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function gx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yx(n,e,t){let i=new WeakMap,s=new Ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==h){let E=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*T*4*h),A=new to(w,x,T,h);A.type=mi,A.needsUpdate=!0;let I=v*4;for(let S=0;S<h;S++){let D=m[S],O=f[S],X=_[S],N=x*T*4*S;for(let K=0;K<D.count;K++){let Q=K*I;d===!0&&(s.fromBufferAttribute(D,K),w[N+Q+0]=s.x,w[N+Q+1]=s.y,w[N+Q+2]=s.z,w[N+Q+3]=0),g===!0&&(s.fromBufferAttribute(O,K),w[N+Q+4]=s.x,w[N+Q+5]=s.y,w[N+Q+6]=s.z,w[N+Q+7]=0),y===!0&&(s.fromBufferAttribute(X,K),w[N+Q+8]=s.x,w[N+Q+9]=s.y,w[N+Q+10]=s.z,w[N+Q+11]=X.itemSize===4?s.w:1)}}p={count:h,texture:A,size:new ze(x,T)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function xx(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Uf=new yn,_f=new ho(1,1),Nf=new to,Of=new Ta,zf=new ao,vf=[],bf=[],Mf=new Float32Array(16),wf=new Float32Array(9),Sf=new Float32Array(4);function dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xc(n,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function wx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,i))return;Sf.set(i),n.uniformMatrix2fv(this.addr,!1,Sf),Bt(t,i)}}function Sx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),Bt(t,i)}}function Ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),Bt(t,i)}}function Tx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function Cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function Dx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_f.compareFunction=zh,r=_f):r=Uf,t.setTexture2D(e||r,s)}function kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Of,s)}function Bx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||zf,s)}function Ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Nf,s)}function Nx(n){switch(n){case 5126:return _x;case 35664:return vx;case 35665:return bx;case 35666:return Mx;case 35674:return wx;case 35675:return Sx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Ox(n,e){n.uniform1fv(this.addr,e)}function zx(n,e){let t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function Hx(n,e){let t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vx(n,e){let t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function Gx(n,e){let t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wx(n,e){let t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xx(n,e){let t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qx(n,e){n.uniform1iv(this.addr,e)}function Yx(n,e){n.uniform2iv(this.addr,e)}function $x(n,e){n.uniform3iv(this.addr,e)}function Zx(n,e){n.uniform4iv(this.addr,e)}function Jx(n,e){n.uniform1uiv(this.addr,e)}function Kx(n,e){n.uniform2uiv(this.addr,e)}function Qx(n,e){n.uniform3uiv(this.addr,e)}function jx(n,e){n.uniform4uiv(this.addr,e)}function e_(n,e,t){let i=this.cache,s=e.length,r=Xc(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Uf,r[o])}function t_(n,e,t){let i=this.cache,s=e.length,r=Xc(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Of,r[o])}function n_(n,e,t){let i=this.cache,s=e.length,r=Xc(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zf,r[o])}function i_(n,e,t){let i=this.cache,s=e.length,r=Xc(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nf,r[o])}function s_(n){switch(n){case 5126:return Ox;case 35664:return zx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return Qx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nx(t.type)}},tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Ef(n,e){n.seq.push(e),n.map[e.id]=e}function r_(n,e,t){let i=n.name,s=i.length;for(jh.lastIndex=0;;){let r=jh.exec(i),o=jh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ef(t,l===void 0?new eu(a,n,e):new tu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new nu(a),Ef(t,h)),t=h}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);r_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Tf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var o_=37297,a_=0;function c_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Af=new Ye;function l_(n){it._getMatrix(Af,it.workingColorSpace,n);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Qr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+c_(n.getShaderSource(e),a)}else return r}function h_(n,e){let t=l_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u_(n,e){let t;switch(e){case Vd:t="Linear";break;case Gd:t="Reinhard";break;case Wd:t="Cineon";break;case Xd:t="ACESFilmic";break;case Yd:t="AgX";break;case $d:t="Neutral";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new B;function d_(){it.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function p_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function m_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Eo(n){return n!==""}function Cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function If(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(g_,x_)}var y_=new Map;function x_(n,e){let t=Qe[e];if(t===void 0){let i=y_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return iu(t)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(n){return n.replace(__,v_)}function v_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function M_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case vs:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function S_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case zd:e="ENVMAP_BLENDING_MIX";break;case Hd:e="ENVMAP_BLENDING_ADD";break}return e}function E_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function T_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=b_(t),l=M_(t),u=w_(t),h=S_(t),p=E_(t),d=f_(t),g=p_(r),y=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),f.length>0&&(f+=`
`)):(m=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),f=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Pi?u_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,h_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=iu(o),o=Cf(o,t),o=If(o,t),a=iu(a),a=Cf(a,t),a=If(a,t),o=Pf(o),a=Pf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=_+m+o,x=_+f+a,T=Tf(s,s.VERTEX_SHADER,v),w=Tf(s,s.FRAGMENT_SHADER,x);s.attachShader(y,T),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(D){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",X=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(w)||"",K=O.trim(),Q=X.trim(),oe=N.trim(),V=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,T,w);else{let Y=Rf(s,T,"vertex"),$=Rf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+Y+`
`+$)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Q===""||oe==="")&&(G=!1);G&&(D.diagnostics={runnable:V,programLog:K,vertexShader:{log:Q,prefix:m},fragmentShader:{log:oe,prefix:f}})}s.deleteShader(T),s.deleteShader(w),I=new ur(s,y),E=m_(s,y)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,o_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=w,this}var A_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ru(e),t.set(e,i)),i}},ru=class{constructor(e){this.id=A_++,this.code=e,this.usedTimes=0}};function R_(n,e,t,i,s,r,o){let a=new no,c=new su,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,D,O,X){let N=O.fog,K=X.geometry,Q=E.isMeshStandardMaterial?O.environment:null,oe=(E.isMeshStandardMaterial?t:e).get(E.envMap||Q),V=oe&&oe.mapping===xo?oe.image.height:null,G=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Y=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$=Y!==void 0?Y.length:0,me=0;K.morphAttributes.position!==void 0&&(me=1),K.morphAttributes.normal!==void 0&&(me=2),K.morphAttributes.color!==void 0&&(me=3);let Oe,ke,Pe,k;if(G){let ht=gi[G];Oe=ht.vertexShader,ke=ht.fragmentShader}else Oe=E.vertexShader,ke=E.fragmentShader,c.update(E),Pe=c.getVertexShaderID(E),k=c.getFragmentShaderID(E);let H=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),le=X.isInstancedMesh===!0,he=X.isBatchedMesh===!0,ne=!!E.map,Ze=!!E.matcap,F=!!oe,rt=!!E.aoMap,Ce=!!E.lightMap,Be=!!E.bumpMap,Se=!!E.normalMap,yt=!!E.displacementMap,Ee=!!E.emissiveMap,Ge=!!E.metalnessMap,ct=!!E.roughnessMap,xt=E.anisotropy>0,P=E.clearcoat>0,R=E.dispersion>0,J=E.iridescence>0,re=E.sheen>0,de=E.transmission>0,ie=xt&&!!E.anisotropyMap,Fe=P&&!!E.clearcoatMap,ve=P&&!!E.clearcoatNormalMap,Re=P&&!!E.clearcoatRoughnessMap,Le=J&&!!E.iridescenceMap,pe=J&&!!E.iridescenceThicknessMap,Me=re&&!!E.sheenColorMap,Ve=re&&!!E.sheenRoughnessMap,De=!!E.specularMap,be=!!E.specularColorMap,$e=!!E.specularIntensityMap,z=de&&!!E.transmissionMap,ge=de&&!!E.thicknessMap,xe=!!E.gradientMap,Te=!!E.alphaMap,fe=E.alphaTest>0,ce=!!E.alphaHash,Ae=!!E.extensions,Xe=Pi;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let mt={shaderID:G,shaderType:E.type,shaderName:E.name,vertexShader:Oe,fragmentShader:ke,defines:E.defines,customVertexShaderID:Pe,customFragmentShaderID:k,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:he,batchingColor:he&&X._colorsTexture!==null,instancing:le,instancingColor:le&&X.instanceColor!==null,instancingMorph:le&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ri,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:Ze,envMap:F,envMapMode:F&&oe.mapping,envMapCubeUVHeight:V,aoMap:rt,lightMap:Ce,bumpMap:Be,normalMap:Se,displacementMap:p&&yt,emissiveMap:Ee,normalMapObjectSpace:Se&&E.normalMapType===jd,normalMapTangentSpace:Se&&E.normalMapType===Qd,metalnessMap:Ge,roughnessMap:ct,anisotropy:xt,anisotropyMap:ie,clearcoat:P,clearcoatMap:Fe,clearcoatNormalMap:ve,clearcoatRoughnessMap:Re,dispersion:R,iridescence:J,iridescenceMap:Le,iridescenceThicknessMap:pe,sheen:re,sheenColorMap:Me,sheenRoughnessMap:Ve,specularMap:De,specularColorMap:be,specularIntensityMap:$e,transmission:de,transmissionMap:z,thicknessMap:ge,gradientMap:xe,opaque:E.transparent===!1&&E.blending===ps&&E.alphaToCoverage===!1,alphaMap:Te,alphaTest:fe,alphaHash:ce,combine:E.combine,mapUv:ne&&y(E.map.channel),aoMapUv:rt&&y(E.aoMap.channel),lightMapUv:Ce&&y(E.lightMap.channel),bumpMapUv:Be&&y(E.bumpMap.channel),normalMapUv:Se&&y(E.normalMap.channel),displacementMapUv:yt&&y(E.displacementMap.channel),emissiveMapUv:Ee&&y(E.emissiveMap.channel),metalnessMapUv:Ge&&y(E.metalnessMap.channel),roughnessMapUv:ct&&y(E.roughnessMap.channel),anisotropyMapUv:ie&&y(E.anisotropyMap.channel),clearcoatMapUv:Fe&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:ve&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&y(E.sheenRoughnessMap.channel),specularMapUv:De&&y(E.specularMap.channel),specularColorMapUv:be&&y(E.specularColorMap.channel),specularIntensityMapUv:$e&&y(E.specularIntensityMap.channel),transmissionMapUv:z&&y(E.transmissionMap.channel),thicknessMapUv:ge&&y(E.thicknessMap.channel),alphaMapUv:Te&&y(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Se||xt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!K.attributes.uv&&(ne||Te),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:X.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:me,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:Ee&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vn,flipSided:E.side===cn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ae&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&E.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(_(S,E),v(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function _(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function v(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let S=g[E.type],D;if(S){let O=gi[S];D=uf.clone(O.uniforms)}else D=E.uniforms;return D}function T(E,S){let D;for(let O=0,X=u.length;O<X;O++){let N=u[O];if(N.cacheKey===S){D=N,++D.usedTimes;break}}return D===void 0&&(D=new T_(n,S,E,r),u.push(D)),D}function w(E){if(--E.usedTimes===0){let S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function A(E){c.remove(E)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:I}}function C_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function I_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ff(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Df(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,p,d,g,y,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function a(h,p,d,g,y,m){let f=o(h,p,d,g,y,m);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function c(h,p,d,g,y,m){let f=o(h,p,d,g,y,m);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||I_),i.length>1&&i.sort(p||Ff),s.length>1&&s.sort(p||Ff)}function u(){for(let h=e,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function P_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Df,n.set(i,[o])):s>=r.length?(o=new Df,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function L_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new ft};break;case"SpotLight":t={position:new B,direction:new B,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function F_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var D_=0;function k_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B_(n){let e=new L_,t=F_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new St,o=new St;function a(l){let u=0,h=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,y=0,m=0,f=0,_=0,v=0,x=0,T=0,w=0,A=0;l.sort(k_);for(let E=0,S=l.length;E<S;E++){let D=l[E],O=D.color,X=D.intensity,N=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*X,h+=O.g*X,p+=O.b*X;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(D.sh.coefficients[Q],X);A++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,V=t.get(D);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=D.shadow.matrix,_++}i.directional[d]=Q,d++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(O).multiplyScalar(X),Q.distance=N,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[y]=Q;let oe=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,oe.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[y]=oe.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=K,x++}y++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(O).multiplyScalar(X),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=Q,m++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let oe=D.shadow,V=t.get(D);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,V.shadowCameraNear=oe.camera.near,V.shadowCameraFar=oe.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=D.shadow.matrix,v++}i.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(X),Q.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[f]=Q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==_||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,I.directionalLength=d,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=_,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=A,i.version=D_++)}function c(l,u){let h=0,p=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let v=l[f];if(v.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function kf(n){let e=new B_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function U_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kf(n),e.set(s,[a])):r>=o.length?(a=new kf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function z_(n,e,t){let i=new co,s=new ze,r=new ze,o=new Ct,a=new Na({depthPacking:Kd}),c=new Oa,l={},u=t.maxTextureSize,h={[gn]:cn,[cn]:gn,[Vn]:Vn},p=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:N_,fragmentShader:O_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new on(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let f=this.type;this.render=function(w,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ln),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=f!==fi&&this.type===fi,N=f===fi&&this.type!==fi;for(let K=0,Q=w.length;K<Q;K++){let oe=w[K],V=oe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let G=V.getFrameExtents();if(s.multiply(G),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,V.mapSize.y=r.y)),V.map===null||X===!0||N===!0){let $=this.type!==fi?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new Cn(s.x,s.y,$),V.map.texture.name=oe.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let Y=V.getViewportCount();for(let $=0;$<Y;$++){let me=V.getViewport($);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),O.viewport(o),V.updateMatrices(oe,$),i=V.getFrustum(),x(A,I,V.camera,oe,this.type)}V.isPointLightShadow!==!0&&this.type===fi&&_(V,I),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,D)};function _(w,A){let I=e.update(y);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Cn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,I,p,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,I,d,y,null)}function v(w,A,I,E){let S=null,D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)S=D;else if(S=I.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=S.uuid,X=A.uuid,N=l[O];N===void 0&&(N={},l[O]=N);let K=N[X];K===void 0&&(K=S.clone(),N[X]=K,A.addEventListener("dispose",T)),S=K}if(S.visible=A.visible,S.wireframe=A.wireframe,E===fi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=n.properties.get(S);O.light=I}return S}function x(w,A,I,E,S){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===fi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let X=e.update(w),N=w.material;if(Array.isArray(N)){let K=X.groups;for(let Q=0,oe=K.length;Q<oe;Q++){let V=K[Q],G=N[V.materialIndex];if(G&&G.visible){let Y=v(w,G,E,S);w.onBeforeShadow(n,w,A,I,X,Y,V),n.renderBufferDirect(I,null,X,Y,w,V),w.onAfterShadow(n,w,A,I,X,Y,V)}}}else if(N.visible){let K=v(w,N,E,S);w.onBeforeShadow(n,w,A,I,X,K,null),n.renderBufferDirect(I,null,X,K,w,null),w.onAfterShadow(n,w,A,I,X,K,null)}}let O=w.children;for(let X=0,N=O.length;X<N;X++)x(O[X],A,I,E,S)}function T(w){w.target.removeEventListener("dispose",T);for(let I in l){let E=l[I],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var H_={[Ja]:Ka,[Qa]:tc,[ja]:nc,[ms]:ec,[Ka]:Ja,[tc]:Qa,[nc]:ja,[ec]:ms};function V_(n,e){function t(){let z=!1,ge=new Ct,xe=null,Te=new Ct(0,0,0,0);return{setMask:function(fe){xe!==fe&&!z&&(n.colorMask(fe,fe,fe,fe),xe=fe)},setLocked:function(fe){z=fe},setClear:function(fe,ce,Ae,Xe,mt){mt===!0&&(fe*=Xe,ce*=Xe,Ae*=Xe),ge.set(fe,ce,Ae,Xe),Te.equals(ge)===!1&&(n.clearColor(fe,ce,Ae,Xe),Te.copy(ge))},reset:function(){z=!1,xe=null,Te.set(-1,0,0,0)}}}function i(){let z=!1,ge=!1,xe=null,Te=null,fe=null;return{setReversed:function(ce){if(ge!==ce){let Ae=e.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ge=ce;let Xe=fe;fe=null,this.setClear(Xe)}},getReversed:function(){return ge},setTest:function(ce){ce?H(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(ce){xe!==ce&&!z&&(n.depthMask(ce),xe=ce)},setFunc:function(ce){if(ge&&(ce=H_[ce]),Te!==ce){switch(ce){case Ja:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case ja:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=ce}},setLocked:function(ce){z=ce},setClear:function(ce){fe!==ce&&(ge&&(ce=1-ce),n.clearDepth(ce),fe=ce)},reset:function(){z=!1,xe=null,Te=null,fe=null,ge=!1}}}function s(){let z=!1,ge=null,xe=null,Te=null,fe=null,ce=null,Ae=null,Xe=null,mt=null;return{setTest:function(ht){z||(ht?H(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(ht){ge!==ht&&!z&&(n.stencilMask(ht),ge=ht)},setFunc:function(ht,Yt,dn){(xe!==ht||Te!==Yt||fe!==dn)&&(n.stencilFunc(ht,Yt,dn),xe=ht,Te=Yt,fe=dn)},setOp:function(ht,Yt,dn){(ce!==ht||Ae!==Yt||Xe!==dn)&&(n.stencilOp(ht,Yt,dn),ce=ht,Ae=Yt,Xe=dn)},setLocked:function(ht){z=ht},setClear:function(ht){mt!==ht&&(n.clearStencil(ht),mt=ht)},reset:function(){z=!1,ge=null,xe=null,Te=null,fe=null,ce=null,Ae=null,Xe=null,mt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,d=[],g=null,y=!1,m=null,f=null,_=null,v=null,x=null,T=null,w=null,A=new ft(0,0,0),I=0,E=!1,S=null,D=null,O=null,X=null,N=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,oe=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(V)[1]),Q=oe>=1):V.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Q=oe>=2);let G=null,Y={},$=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),Oe=new Ct().fromArray($),ke=new Ct().fromArray(me);function Pe(z,ge,xe,Te){let fe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(z,ce),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<xe;Ae++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ge+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ce}let k={};k[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(ms),Be(!1),Se(Eh),H(n.CULL_FACE),rt(ln);function H(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Z(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function le(z,ge){return h[z]!==ge?(n.bindFramebuffer(z,ge),h[z]=ge,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ge),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function he(z,ge){let xe=d,Te=!1;if(z){xe=p.get(ge),xe===void 0&&(xe=[],p.set(ge,xe));let fe=z.textures;if(xe.length!==fe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ae=fe.length;ce<Ae;ce++)xe[ce]=n.COLOR_ATTACHMENT0+ce;xe.length=fe.length,Te=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Te=!0);Te&&n.drawBuffers(xe)}function ne(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let Ze={[Ji]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};Ze[Td]=n.MIN,Ze[Ad]=n.MAX;let F={[Rd]:n.ZERO,[rr]:n.ONE,[Cd]:n.SRC_COLOR,[_a]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Fd]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Id]:n.ONE_MINUS_SRC_COLOR,[Js]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Ld]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Nd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(z,ge,xe,Te,fe,ce,Ae,Xe,mt,ht){if(z===ln){y===!0&&(Z(n.BLEND),y=!1);return}if(y===!1&&(H(n.BLEND),y=!0),z!==yo){if(z!==m||ht!==E){if((f!==Ji||x!==Ji)&&(n.blendEquation(n.FUNC_ADD),f=Ji,x=Ji),ht)switch(z){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ah:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,v=null,T=null,w=null,A.set(0,0,0),I=0,m=z,E=ht}return}fe=fe||ge,ce=ce||xe,Ae=Ae||Te,(ge!==f||fe!==x)&&(n.blendEquationSeparate(Ze[ge],Ze[fe]),f=ge,x=fe),(xe!==_||Te!==v||ce!==T||Ae!==w)&&(n.blendFuncSeparate(F[xe],F[Te],F[ce],F[Ae]),_=xe,v=Te,T=ce,w=Ae),(Xe.equals(A)===!1||mt!==I)&&(n.blendColor(Xe.r,Xe.g,Xe.b,mt),A.copy(Xe),I=mt),m=z,E=!1}function Ce(z,ge){z.side===Vn?Z(n.CULL_FACE):H(n.CULL_FACE);let xe=z.side===cn;ge&&(xe=!xe),Be(xe),z.blending===ps&&z.transparent===!1?rt(ln):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Te=z.stencilWrite;a.setTest(Te),Te&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ee(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){S!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),S=z)}function Se(z){z!==bd?(H(n.CULL_FACE),z!==D&&(z===Eh?n.cullFace(n.BACK):z===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),D=z}function yt(z){z!==O&&(Q&&n.lineWidth(z),O=z)}function Ee(z,ge,xe){z?(H(n.POLYGON_OFFSET_FILL),(X!==ge||N!==xe)&&(n.polygonOffset(ge,xe),X=ge,N=xe)):Z(n.POLYGON_OFFSET_FILL)}function Ge(z){z?H(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function ct(z){z===void 0&&(z=n.TEXTURE0+K-1),G!==z&&(n.activeTexture(z),G=z)}function xt(z,ge,xe){xe===void 0&&(G===null?xe=n.TEXTURE0+K-1:xe=G);let Te=Y[xe];Te===void 0&&(Te={type:void 0,texture:void 0},Y[xe]=Te),(Te.type!==z||Te.texture!==ge)&&(G!==xe&&(n.activeTexture(xe),G=xe),n.bindTexture(z,ge||k[z]),Te.type=z,Te.texture=ge)}function P(){let z=Y[G];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(z){Oe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Oe.copy(z))}function Ve(z){ke.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ke.copy(z))}function De(z,ge){let xe=l.get(ge);xe===void 0&&(xe=new WeakMap,l.set(ge,xe));let Te=xe.get(z);Te===void 0&&(Te=n.getUniformBlockIndex(ge,z.name),xe.set(z,Te))}function be(z,ge){let Te=l.get(ge).get(z);c.get(ge)!==Te&&(n.uniformBlockBinding(ge,Te,z.__bindingPointIndex),c.set(ge,Te))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,Y={},h={},p=new WeakMap,d=[],g=null,y=!1,m=null,f=null,_=null,v=null,x=null,T=null,w=null,A=new ft(0,0,0),I=0,E=!1,S=null,D=null,O=null,X=null,N=null,Oe.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:Z,bindFramebuffer:le,drawBuffers:he,useProgram:ne,setBlending:rt,setMaterial:Ce,setFlipSided:Be,setCullFace:Se,setLineWidth:yt,setPolygonOffset:Ee,setScissorTest:Ge,activeTexture:ct,bindTexture:xt,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:J,texImage2D:Le,texImage3D:pe,updateUBOMapping:De,uniformBlockBinding:be,texStorage2D:ve,texStorage3D:Re,texSubImage2D:re,texSubImage3D:de,compressedTexSubImage2D:ie,compressedTexSubImage3D:Fe,scissor:Me,viewport:Ve,reset:$e}}function G_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return d?new OffscreenCanvas(P,R):eo("canvas")}function y(P,R,J){let re=1,de=xt(P);if((de.width>J||de.height>J)&&(re=J/Math.max(de.width,de.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ie=Math.floor(re*de.width),Fe=Math.floor(re*de.height);h===void 0&&(h=g(ie,Fe));let ve=R?g(ie,Fe):h;return ve.width=ie,ve.height=Fe,ve.getContext("2d").drawImage(P,0,0,ie,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ie+"x"+Fe+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,R,J,re,de=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie=R;if(R===n.RED&&(J===n.FLOAT&&(ie=n.R32F),J===n.HALF_FLOAT&&(ie=n.R16F),J===n.UNSIGNED_BYTE&&(ie=n.R8)),R===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.R8UI),J===n.UNSIGNED_SHORT&&(ie=n.R16UI),J===n.UNSIGNED_INT&&(ie=n.R32UI),J===n.BYTE&&(ie=n.R8I),J===n.SHORT&&(ie=n.R16I),J===n.INT&&(ie=n.R32I)),R===n.RG&&(J===n.FLOAT&&(ie=n.RG32F),J===n.HALF_FLOAT&&(ie=n.RG16F),J===n.UNSIGNED_BYTE&&(ie=n.RG8)),R===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RG8UI),J===n.UNSIGNED_SHORT&&(ie=n.RG16UI),J===n.UNSIGNED_INT&&(ie=n.RG32UI),J===n.BYTE&&(ie=n.RG8I),J===n.SHORT&&(ie=n.RG16I),J===n.INT&&(ie=n.RG32I)),R===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),J===n.UNSIGNED_INT&&(ie=n.RGB32UI),J===n.BYTE&&(ie=n.RGB8I),J===n.SHORT&&(ie=n.RGB16I),J===n.INT&&(ie=n.RGB32I)),R===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),J===n.UNSIGNED_INT&&(ie=n.RGBA32UI),J===n.BYTE&&(ie=n.RGBA8I),J===n.SHORT&&(ie=n.RGBA16I),J===n.INT&&(ie=n.RGBA32I)),R===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),R===n.RGBA){let Fe=de?Qr:it.getTransfer(re);J===n.FLOAT&&(ie=n.RGBA32F),J===n.HALF_FLOAT&&(ie=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ie=Fe===_t?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(P,R){let J;return P?R===null||R===ts||R===ar?J=n.DEPTH24_STENCIL8:R===mi?J=n.DEPTH32F_STENCIL8:R===or&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ts||R===ar?J=n.DEPTH_COMPONENT24:R===mi?J=n.DEPTH_COMPONENT32F:R===or&&(J=n.DEPTH_COMPONENT16),J}function T(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==si?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function w(P){let R=P.target;R.removeEventListener("dispose",w),I(R),R.isVideoTexture&&u.delete(R)}function A(P){let R=P.target;R.removeEventListener("dispose",A),S(R)}function I(P){let R=i.get(P);if(R.__webglInit===void 0)return;let J=P.source,re=p.get(J);if(re){let de=re[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&E(P),Object.keys(re).length===0&&p.delete(J)}i.remove(P)}function E(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let J=P.source,re=p.get(J);delete re[R.__cacheKey],o.memory.textures--}function S(P){let R=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let de=0;de<R.__webglFramebuffer[re].length;de++)n.deleteFramebuffer(R.__webglFramebuffer[re][de]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let J=P.textures;for(let re=0,de=J.length;re<de;re++){let ie=i.get(J[re]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(J[re])}i.remove(P)}let D=0;function O(){D=0}function X(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function N(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function K(P,R){let J=i.get(P);if(P.isVideoTexture&&Ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(J,P,R);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+R)}function Q(P,R){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){k(J,P,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+R)}function oe(P,R){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){k(J,P,R);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+R)}function V(P,R){let J=i.get(P);if(P.version>0&&J.__version!==P.version){H(J,P,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+R)}let G={[va]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},Y={[sn]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},$={[ef]:n.NEVER,[af]:n.ALWAYS,[tf]:n.LESS,[zh]:n.LEQUAL,[nf]:n.EQUAL,[of]:n.GEQUAL,[sf]:n.GREATER,[rf]:n.NOTEQUAL};function me(P,R){if(R.type===mi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===si||R.magFilter===rc||R.magFilter===_o||R.magFilter===es||R.minFilter===si||R.minFilter===rc||R.minFilter===_o||R.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,G[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,G[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,G[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Y[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Y[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===sn||R.minFilter!==_o&&R.minFilter!==es||R.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Oe(P,R){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",w));let re=R.source,de=p.get(re);de===void 0&&(de={},p.set(re,de));let ie=N(R);if(ie!==P.__cacheKey){de[ie]===void 0&&(de[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),de[ie].usedTimes++;let Fe=de[P.__cacheKey];Fe!==void 0&&(de[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&E(R)),P.__cacheKey=ie,P.__webglTexture=de[ie].texture}return J}function ke(P,R,J){return Math.floor(Math.floor(P/J)/R)}function Pe(P,R,J,re){let ie=P.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,J,re,R.data);else{ie.sort((pe,Me)=>pe.start-Me.start);let Fe=0;for(let pe=1;pe<ie.length;pe++){let Me=ie[Fe],Ve=ie[pe],De=Me.start+Me.count,be=ke(Ve.start,R.width,4),$e=ke(Me.start,R.width,4);Ve.start<=De+1&&be===$e&&ke(Ve.start+Ve.count-1,R.width,4)===be?Me.count=Math.max(Me.count,Ve.start+Ve.count-Me.start):(++Fe,ie[Fe]=Ve)}ie.length=Fe+1;let ve=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let pe=0,Me=ie.length;pe<Me;pe++){let Ve=ie[pe],De=Math.floor(Ve.start/4),be=Math.ceil(Ve.count/4),$e=De%R.width,z=Math.floor(De/R.width),ge=be,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,$e,z,ge,xe,J,re,R.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function k(P,R,J){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let de=Oe(P,R),ie=R.source;t.bindTexture(re,P.__webglTexture,n.TEXTURE0+J);let Fe=i.get(ie);if(ie.version!==Fe.__version||de===!0){t.activeTexture(n.TEXTURE0+J);let ve=it.getPrimaries(it.workingColorSpace),Re=R.colorSpace===Li?null:it.getPrimaries(R.colorSpace),Le=R.colorSpace===Li||ve===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let pe=y(R.image,!1,s.maxTextureSize);pe=ct(R,pe);let Me=r.convert(R.format,R.colorSpace),Ve=r.convert(R.type),De=v(R.internalFormat,Me,Ve,R.colorSpace,R.isVideoTexture);me(re,R);let be,$e=R.mipmaps,z=R.isVideoTexture!==!0,ge=Fe.__version===void 0||de===!0,xe=ie.dataReady,Te=T(R,pe);if(R.isDepthTexture)De=x(R.format===cr,R.type),ge&&(z?t.texStorage2D(n.TEXTURE_2D,1,De,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,De,pe.width,pe.height,0,Me,Ve,null));else if(R.isDataTexture)if($e.length>0){z&&ge&&t.texStorage2D(n.TEXTURE_2D,Te,De,$e[0].width,$e[0].height);for(let fe=0,ce=$e.length;fe<ce;fe++)be=$e[fe],z?xe&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,Me,Ve,be.data):t.texImage2D(n.TEXTURE_2D,fe,De,be.width,be.height,0,Me,Ve,be.data);R.generateMipmaps=!1}else z?(ge&&t.texStorage2D(n.TEXTURE_2D,Te,De,pe.width,pe.height),xe&&Pe(R,pe,Me,Ve)):t.texImage2D(n.TEXTURE_2D,0,De,pe.width,pe.height,0,Me,Ve,pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){z&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,De,$e[0].width,$e[0].height,pe.depth);for(let fe=0,ce=$e.length;fe<ce;fe++)if(be=$e[fe],R.format!==Gn)if(Me!==null)if(z){if(xe)if(R.layerUpdates.size>0){let Ae=Yh(be.width,be.height,R.format,R.type);for(let Xe of R.layerUpdates){let mt=be.data.subarray(Xe*Ae/be.data.BYTES_PER_ELEMENT,(Xe+1)*Ae/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Xe,be.width,be.height,1,Me,mt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,pe.depth,Me,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,De,be.width,be.height,pe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,pe.depth,Me,Ve,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,De,be.width,be.height,pe.depth,0,Me,Ve,be.data)}else{z&&ge&&t.texStorage2D(n.TEXTURE_2D,Te,De,$e[0].width,$e[0].height);for(let fe=0,ce=$e.length;fe<ce;fe++)be=$e[fe],R.format!==Gn?Me!==null?z?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,De,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?xe&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,Me,Ve,be.data):t.texImage2D(n.TEXTURE_2D,fe,De,be.width,be.height,0,Me,Ve,be.data)}else if(R.isDataArrayTexture)if(z){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,De,pe.width,pe.height,pe.depth),xe)if(R.layerUpdates.size>0){let fe=Yh(pe.width,pe.height,R.format,R.type);for(let ce of R.layerUpdates){let Ae=pe.data.subarray(ce*fe/pe.data.BYTES_PER_ELEMENT,(ce+1)*fe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,pe.width,pe.height,1,Me,Ve,Ae)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Me,Ve,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,pe.width,pe.height,pe.depth,0,Me,Ve,pe.data);else if(R.isData3DTexture)z?(ge&&t.texStorage3D(n.TEXTURE_3D,Te,De,pe.width,pe.height,pe.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Me,Ve,pe.data)):t.texImage3D(n.TEXTURE_3D,0,De,pe.width,pe.height,pe.depth,0,Me,Ve,pe.data);else if(R.isFramebufferTexture){if(ge)if(z)t.texStorage2D(n.TEXTURE_2D,Te,De,pe.width,pe.height);else{let fe=pe.width,ce=pe.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,De,fe,ce,0,Me,Ve,null),fe>>=1,ce>>=1}}else if($e.length>0){if(z&&ge){let fe=xt($e[0]);t.texStorage2D(n.TEXTURE_2D,Te,De,fe.width,fe.height)}for(let fe=0,ce=$e.length;fe<ce;fe++)be=$e[fe],z?xe&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Me,Ve,be):t.texImage2D(n.TEXTURE_2D,fe,De,Me,Ve,be);R.generateMipmaps=!1}else if(z){if(ge){let fe=xt(pe);t.texStorage2D(n.TEXTURE_2D,Te,De,fe.width,fe.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ve,pe)}else t.texImage2D(n.TEXTURE_2D,0,De,Me,Ve,pe);m(R)&&f(re),Fe.__version=ie.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function H(P,R,J){if(R.image.length!==6)return;let re=Oe(P,R),de=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);let ie=i.get(de);if(de.version!==ie.__version||re===!0){t.activeTexture(n.TEXTURE0+J);let Fe=it.getPrimaries(it.workingColorSpace),ve=R.colorSpace===Li?null:it.getPrimaries(R.colorSpace),Re=R.colorSpace===Li||Fe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Le=R.isCompressedTexture||R.image[0].isCompressedTexture,pe=R.image[0]&&R.image[0].isDataTexture,Me=[];for(let ce=0;ce<6;ce++)!Le&&!pe?Me[ce]=y(R.image[ce],!0,s.maxCubemapSize):Me[ce]=pe?R.image[ce].image:R.image[ce],Me[ce]=ct(R,Me[ce]);let Ve=Me[0],De=r.convert(R.format,R.colorSpace),be=r.convert(R.type),$e=v(R.internalFormat,De,be,R.colorSpace),z=R.isVideoTexture!==!0,ge=ie.__version===void 0||re===!0,xe=de.dataReady,Te=T(R,Ve);me(n.TEXTURE_CUBE_MAP,R);let fe;if(Le){z&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,$e,Ve.width,Ve.height);for(let ce=0;ce<6;ce++){fe=Me[ce].mipmaps;for(let Ae=0;Ae<fe.length;Ae++){let Xe=fe[Ae];R.format!==Gn?De!==null?z?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Xe.width,Xe.height,De,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,$e,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Xe.width,Xe.height,De,be,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,$e,Xe.width,Xe.height,0,De,be,Xe.data)}}}else{if(fe=R.mipmaps,z&&ge){fe.length>0&&Te++;let ce=xt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,$e,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(pe){z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Me[ce].width,Me[ce].height,De,be,Me[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,Me[ce].width,Me[ce].height,0,De,be,Me[ce].data);for(let Ae=0;Ae<fe.length;Ae++){let mt=fe[Ae].image[ce].image;z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,mt.width,mt.height,De,be,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,$e,mt.width,mt.height,0,De,be,mt.data)}}else{z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,De,be,Me[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,De,be,Me[ce]);for(let Ae=0;Ae<fe.length;Ae++){let Xe=fe[Ae];z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,De,be,Xe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,$e,De,be,Xe.image[ce])}}}m(R)&&f(n.TEXTURE_CUBE_MAP),ie.__version=de.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Z(P,R,J,re,de,ie){let Fe=r.convert(J.format,J.colorSpace),ve=r.convert(J.type),Re=v(J.internalFormat,Fe,ve,J.colorSpace),Le=i.get(R),pe=i.get(J);if(pe.__renderTarget=R,!Le.__hasExternalTextures){let Me=Math.max(1,R.width>>ie),Ve=Math.max(1,R.height>>ie);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ie,Re,Me,Ve,R.depth,0,Fe,ve,null):t.texImage2D(de,ie,Re,Me,Ve,0,Fe,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,de,pe.__webglTexture,0,yt(R)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,de,pe.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(P,R,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let re=R.depthTexture,de=re&&re.isDepthTexture?re.type:null,ie=x(R.stencilBuffer,de),Fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=yt(R);Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,ie,R.width,R.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ie,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,P)}else{let re=R.textures;for(let de=0;de<re.length;de++){let ie=re[de],Fe=r.convert(ie.format,ie.colorSpace),ve=r.convert(ie.type),Re=v(ie.internalFormat,Fe,ve,ie.colorSpace),Le=yt(R);J&&Ee(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Re,R.width,R.height):Ee(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Re,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Re,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),K(R.depthTexture,0);let de=re.__webglTexture,ie=yt(R);if(R.depthTexture.format===Ks)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(R.depthTexture.format===cr)Ee(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ne(P){let R=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let re=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",de)};re.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=re}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let re=P.texture.mipmaps;re&&re.length>0?he(R.__webglFramebuffer[0],P):he(R.__webglFramebuffer,P)}else if(J){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=n.createRenderbuffer(),le(R.__webglDepthbuffer[re],P,!1);else{let de=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ie)}}else{let re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),le(R.__webglDepthbuffer,P,!1);else{let de=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(P,R,J){let re=i.get(P);R!==void 0&&Z(re.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&ne(P)}function F(P){let R=P.texture,J=i.get(P),re=i.get(R);P.addEventListener("dispose",A);let de=P.textures,ie=P.isWebGLCubeRenderTarget===!0,Fe=de.length>1;if(Fe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,o.memory.textures++),ie){J.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(R.mipmaps&&R.mipmaps.length>0){J.__webglFramebuffer[ve]=[];for(let Re=0;Re<R.mipmaps.length;Re++)J.__webglFramebuffer[ve][Re]=n.createFramebuffer()}else J.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){J.__webglFramebuffer=[];for(let ve=0;ve<R.mipmaps.length;ve++)J.__webglFramebuffer[ve]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let ve=0,Re=de.length;ve<Re;ve++){let Le=i.get(de[ve]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ee(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ve=0;ve<de.length;ve++){let Re=de[ve];J.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ve]);let Le=r.convert(Re.format,Re.colorSpace),pe=r.convert(Re.type),Me=v(Re.internalFormat,Le,pe,Re.colorSpace,P.isXRRenderTarget===!0),Ve=yt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,J.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),le(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),me(n.TEXTURE_CUBE_MAP,R);for(let ve=0;ve<6;ve++)if(R.mipmaps&&R.mipmaps.length>0)for(let Re=0;Re<R.mipmaps.length;Re++)Z(J.__webglFramebuffer[ve][Re],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re);else Z(J.__webglFramebuffer[ve],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(R)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ve=0,Re=de.length;ve<Re;ve++){let Le=de[ve],pe=i.get(Le),Me=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,pe.__webglTexture),me(Me,Le),Z(J.__webglFramebuffer,P,Le,n.COLOR_ATTACHMENT0+ve,Me,0),m(Le)&&f(Me)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),me(ve,R),R.mipmaps&&R.mipmaps.length>0)for(let Re=0;Re<R.mipmaps.length;Re++)Z(J.__webglFramebuffer[Re],P,R,n.COLOR_ATTACHMENT0,ve,Re);else Z(J.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,ve,0);m(R)&&f(ve),t.unbindTexture()}P.depthBuffer&&ne(P)}function rt(P){let R=P.textures;for(let J=0,re=R.length;J<re;J++){let de=R[J];if(m(de)){let ie=_(P),Fe=i.get(de).__webglTexture;t.bindTexture(ie,Fe),f(ie),t.unbindTexture()}}}let Ce=[],Be=[];function Se(P){if(P.samples>0){if(Ee(P)===!1){let R=P.textures,J=P.width,re=P.height,de=n.COLOR_BUFFER_BIT,ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(P),ve=R.length>1;if(ve)for(let Le=0;Le<R.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);let pe=i.get(R[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,J,re,0,0,J,re,de,n.NEAREST),c===!0&&(Ce.length=0,Be.length=0,Ce.push(n.COLOR_ATTACHMENT0+Le),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ce.push(ie),Be.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Le=0;Le<R.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Le]);let pe=i.get(R[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function Ee(P){let R=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ge(P){let R=o.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function ct(P,R){let J=P.colorSpace,re=P.format,de=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Ri&&J!==Li&&(it.getTransfer(J)===_t?(re!==Gn||de!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),R}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=Q,this.setTexture3D=oe,this.setTextureCube=V,this.rebindTextures=Ze,this.setupRenderTarget=F,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Ee}function W_(n,e){function t(i,s=Li){let r,o=it.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Fh)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===Uh)return n.RGB;if(i===Gn)return n.RGBA;if(i===Ks)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===Nh)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===Oh)return n.RG;if(i===hc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===vo||i===bo||i===Mo||i===wo)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===fc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===yc||i===xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===yc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_c||i===vc||i===bc||i===Mc||i===wc||i===Sc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Ic||i===Pc||i===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fc||i===Dc||i===kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===Uc||i===Nc||i===Oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new ou,f={},_=t.getContextAttributes(),v=null,x=null,T=[],w=[],A=new ze,I=null,E=new Jt;E.viewport=new Ct;let S=new Jt;S.viewport=new Ct;let D=[E,S],O=new Za,X=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let H=T[k];return H===void 0&&(H=new tr,T[k]=H),H.getTargetRaySpace()},this.getControllerGrip=function(k){let H=T[k];return H===void 0&&(H=new tr,T[k]=H),H.getGripSpace()},this.getHand=function(k){let H=T[k];return H===void 0&&(H=new tr,T[k]=H),H.getHandSpace()};function K(k){let H=w.indexOf(k.inputSource);if(H===-1)return;let Z=T[H];Z!==void 0&&(Z.update(k.inputSource,k.frame,l||o),Z.dispatchEvent({type:k.type,data:k.inputSource}))}function Q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",oe);for(let k=0;k<T.length;k++){let H=w[k];H!==null&&(w[k]=null,T[k].disconnect(H))}X=null,N=null,m.reset();for(let k in f)delete f[k];e.setRenderTarget(v),d=null,p=null,h=null,s=null,x=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,le=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?cr:Ks,le=_.stencil?ar:ts);let ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(ne),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Cn(p.textureWidth,p.textureHeight,{format:Gn,type:pi,depthTexture:new ho(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(k){for(let H=0;H<k.removed.length;H++){let Z=k.removed[H],le=w.indexOf(Z);le>=0&&(w[le]=null,T[le].disconnect(Z))}for(let H=0;H<k.added.length;H++){let Z=k.added[H],le=w.indexOf(Z);if(le===-1){for(let ne=0;ne<T.length;ne++)if(ne>=w.length){w.push(Z),le=ne;break}else if(w[ne]===null){w[ne]=Z,le=ne;break}if(le===-1)break}let he=T[le];he&&he.connect(Z)}}let V=new B,G=new B;function Y(k,H,Z){V.setFromMatrixPosition(H.matrixWorld),G.setFromMatrixPosition(Z.matrixWorld);let le=V.distanceTo(G),he=H.projectionMatrix.elements,ne=Z.projectionMatrix.elements,Ze=he[14]/(he[10]-1),F=he[14]/(he[10]+1),rt=(he[9]+1)/he[5],Ce=(he[9]-1)/he[5],Be=(he[8]-1)/he[0],Se=(ne[8]+1)/ne[0],yt=Ze*Be,Ee=Ze*Se,Ge=le/(-Be+Se),ct=Ge*-Be;if(H.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ct),k.translateZ(Ge),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),he[10]===-1)k.projectionMatrix.copy(H.projectionMatrix),k.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let xt=Ze+Ge,P=F+Ge,R=yt-ct,J=Ee+(le-ct),re=rt*F/P*xt,de=Ce*F/P*xt;k.projectionMatrix.makePerspective(R,J,re,de,xt,P),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function $(k,H){H===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(H.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let H=k.near,Z=k.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),O.near=S.near=E.near=H,O.far=S.far=E.far=Z,(X!==O.near||N!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,N=O.far),O.layers.mask=k.layers.mask|6,E.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;let le=k.parent,he=O.cameras;$(O,le);for(let ne=0;ne<he.length;ne++)$(he[ne],le);he.length===2?Y(O,E,S):O.projectionMatrix.copy(E.projectionMatrix),me(k,O,le)};function me(k,H,Z){Z===null?k.matrix.copy(H.matrixWorld):(k.matrix.copy(Z.matrixWorld),k.matrix.invert(),k.matrix.multiply(H.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(H.projectionMatrix),k.projectionMatrixInverse.copy(H.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=wa*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(k){c=k,p!==null&&(p.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(k){return f[k]};let Oe=null;function ke(k,H){if(u=H.getViewerPose(l||o),g=H,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let le=!1;Z.length!==O.cameras.length&&(O.cameras.length=0,le=!0);for(let F=0;F<Z.length;F++){let rt=Z[F],Ce=null;if(d!==null)Ce=d.getViewport(rt);else{let Se=h.getViewSubImage(p,rt);Ce=Se.viewport,F===0&&(e.setRenderTargetTextures(x,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(x))}let Be=D[F];Be===void 0&&(Be=new Jt,Be.layers.enable(F),Be.viewport=new Ct,D[F]=Be),Be.matrix.fromArray(rt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(rt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),F===0&&(O.matrix.copy(Be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),le===!0&&O.cameras.push(Be)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let F=h.getDepthInformation(Z[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let F=0;F<Z.length;F++){let rt=Z[F].camera;if(rt){let Ce=f[rt];Ce||(Ce=new uo,f[rt]=Ce);let Be=h.getCameraImage(rt);Ce.sourceTexture=Be}}}}for(let Z=0;Z<T.length;Z++){let le=w[Z],he=T[Z];le!==null&&he!==void 0&&he.update(le,H,l||o)}Oe&&Oe(k,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let Pe=new Bf;Pe.setAnimationLoop(ke),this.setAnimationLoop=function(k){Oe=k},this.dispose=function(){}}},ws=new xn,Y_=new St;function $_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),v=_.envMap,x=_.envMapRotation;v&&(m.envMap.value=v,ws.copy(x),ws.x*=-1,ws.y*=-1,ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(ws)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let x=v.program;i.uniformBlockBinding(_,x)}function l(_,v){let x=s[_.id];x===void 0&&(g(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let T=v.program;i.updateUBOMapping(_,T);let w=e.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function u(_){let v=h();_.__bindingPointIndex=v;let x=n.createBuffer(),T=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=s[_.id],x=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,A=x.length;w<A;w++){let I=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,S=I.length;E<S;E++){let D=I[E];if(d(D,w,E,T)===!0){let O=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],N=0;for(let K=0;K<X.length;K++){let Q=X[K],oe=y(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,O+N,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,N),N+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,x,T){let w=_.value,A=v+"_"+x;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{let I=T[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return T[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(_){let v=_.uniforms,x=0,T=16;for(let A=0,I=v.length;A<I;A++){let E=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,D=E.length;S<D;S++){let O=E[S],X=Array.isArray(O.value)?O.value:[O.value];for(let N=0,K=X.length;N<K;N++){let Q=X[N],oe=y(Q),V=x%T,G=V%oe.boundary,Y=V+G;x+=G,Y!==0&&T-Y<oe.storage&&(x+=T-Y),O.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=oe.storage}}}let w=x%T;return w>0&&(x+=T-w),_.__size=x,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Wc=class{constructor(e={}){let{canvas:t=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=An;let w=0,A=0,I=null,E=-1,S=null,D=new Ct,O=new Ct,X=null,N=new ft(0),K=0,Q=t.width,oe=t.height,V=1,G=null,Y=null,$=new Ct(0,0,Q,oe),me=new Ct(0,0,Q,oe),Oe=!1,ke=new co,Pe=!1,k=!1,H=new St,Z=new B,le=new Ct,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Ze(){return I===null?V:1}let F=i;function rt(C,W){return t.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){let W="webgl2";if(F=rt(W,C),F===null)throw rt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ce,Be,Se,yt,Ee,Ge,ct,xt,P,R,J,re,de,ie,Fe,ve,Re,Le,pe,Me,Ve,De,be,$e;function z(){Ce=new fx(F),Ce.init(),De=new W_(F,Ce),Be=new ox(F,Ce,e,De),Se=new V_(F,Ce),Be.reversedDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),yt=new gx(F),Ee=new C_,Ge=new G_(F,Ce,Se,Ee,Be,De,yt),ct=new cx(x),xt=new dx(x),P=new Mm(F),be=new sx(F,P),R=new px(F,P,yt,be),J=new xx(F,R,P,yt),pe=new yx(F,Be,Ge),ve=new ax(Ee),re=new R_(x,ct,xt,Ce,Be,be,ve),de=new $_(x,Ee),ie=new P_,Fe=new U_(Ce),Le=new ix(x,ct,xt,Se,J,d,c),Re=new z_(x,J,Be),$e=new Z_(F,yt,Be,Se),Me=new rx(F,Ce,yt),Ve=new mx(F,Ce,yt),yt.programs=re.programs,x.capabilities=Be,x.extensions=Ce,x.properties=Ee,x.renderLists=ie,x.shadowMap=Re,x.state=Se,x.info=yt}z();let ge=new au(x,F);this.xr=ge,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=Ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(Q,oe,!1))},this.getSize=function(C){return C.set(Q,oe)},this.setSize=function(C,W,ee=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,oe=W,t.width=Math.floor(C*V),t.height=Math.floor(W*V),ee===!0&&(t.style.width=C+"px",t.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Q*V,oe*V).floor()},this.setDrawingBufferSize=function(C,W,ee){Q=C,oe=W,V=ee,t.width=Math.floor(C*ee),t.height=Math.floor(W*ee),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,W,ee,b){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,W,ee,b),Se.viewport(D.copy($).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,W,ee,b){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,W,ee,b),Se.scissor(O.copy(me).multiplyScalar(V).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(C){Se.setScissorTest(Oe=C)},this.setOpaqueSort=function(C){G=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,ee=!0){let b=0;if(C){let M=!1;if(I!==null){let L=I.texture.format;M=L===uc||L===hc||L===lc}if(M){let L=I.texture.type,U=L===pi||L===ts||L===or||L===ar||L===ac||L===cc,q=Le.getClearColor(),j=Le.getClearAlpha(),se=q.r,te=q.g,ae=q.b;U?(g[0]=se,g[1]=te,g[2]=ae,g[3]=j,F.clearBufferuiv(F.COLOR,0,g)):(y[0]=se,y[1]=te,y[2]=ae,y[3]=j,F.clearBufferiv(F.COLOR,0,y))}else b|=F.COLOR_BUFFER_BIT}W&&(b|=F.DEPTH_BUFFER_BIT),ee&&(b|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Le.dispose(),ie.dispose(),Fe.dispose(),Ee.dispose(),ct.dispose(),xt.dispose(),J.dispose(),be.dispose(),$e.dispose(),re.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",dn),ge.removeEventListener("sessionend",li),hi.stop()};function xe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=yt.autoReset,W=Re.enabled,ee=Re.autoUpdate,b=Re.needsUpdate,M=Re.type;z(),yt.autoReset=C,Re.enabled=W,Re.autoUpdate=ee,Re.needsUpdate=b,Re.type=M}function fe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let W=C.target;W.removeEventListener("dispose",ce),Ae(W)}function Ae(C){Xe(C),Ee.remove(C)}function Xe(C){let W=Ee.get(C).programs;W!==void 0&&(W.forEach(function(ee){re.releaseProgram(ee)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,ee,b,M,L){W===null&&(W=he);let U=M.isMesh&&M.matrixWorld.determinant()<0,q=$o(C,W,ee,b,M);Se.setMaterial(b,U);let j=ee.index,se=1;if(b.wireframe===!0){if(j=R.getWireframeAttribute(ee),j===void 0)return;se=2}let te=ee.drawRange,ae=ee.attributes.position,ue=te.start*se,Ne=(te.start+te.count)*se;L!==null&&(ue=Math.max(ue,L.start*se),Ne=Math.min(Ne,(L.start+L.count)*se)),j!==null?(ue=Math.max(ue,0),Ne=Math.min(Ne,j.count)):ae!=null&&(ue=Math.max(ue,0),Ne=Math.min(Ne,ae.count));let Je=Ne-ue;if(Je<0||Je===1/0)return;be.setup(M,b,q,ee,j);let ut,lt=Me;if(j!==null&&(ut=P.get(j),lt=Ve,lt.setIndex(ut)),M.isMesh)b.wireframe===!0?(Se.setLineWidth(b.wireframeLinewidth*Ze()),lt.setMode(F.LINES)):lt.setMode(F.TRIANGLES);else if(M.isLine){let He=b.linewidth;He===void 0&&(He=1),Se.setLineWidth(He*Ze()),M.isLineSegments?lt.setMode(F.LINES):M.isLineLoop?lt.setMode(F.LINE_LOOP):lt.setMode(F.LINE_STRIP)}else M.isPoints?lt.setMode(F.POINTS):M.isSprite&&lt.setMode(F.TRIANGLES);if(M.isBatchedMesh)if(M._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount,M._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))lt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let He=M._multiDrawStarts,vt=M._multiDrawCounts,ot=M._multiDrawCount,Ut=j?P.get(j).bytesPerElement:1,Hi=Ee.get(b).currentProgram.getUniforms();for(let Sn=0;Sn<ot;Sn++)Hi.setValue(F,"_gl_DrawID",Sn),lt.render(He[Sn]/Ut,vt[Sn])}else if(M.isInstancedMesh)lt.renderInstances(ue,Je,M.count);else if(ee.isInstancedBufferGeometry){let He=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,vt=Math.min(ee.instanceCount,He);lt.renderInstances(ue,Je,vt)}else lt.render(ue,Je)};function mt(C,W,ee){C.transparent===!0&&C.side===Vn&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,jn(C,W,ee),C.side=gn,C.needsUpdate=!0,jn(C,W,ee),C.side=Vn):jn(C,W,ee)}this.compile=function(C,W,ee=null){ee===null&&(ee=C),f=Fe.get(ee),f.init(W),v.push(f),ee.traverseVisible(function(M){M.isLight&&M.layers.test(W.layers)&&(f.pushLight(M),M.castShadow&&f.pushShadow(M))}),C!==ee&&C.traverseVisible(function(M){M.isLight&&M.layers.test(W.layers)&&(f.pushLight(M),M.castShadow&&f.pushShadow(M))}),f.setupLights();let b=new Set;return C.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let L=M.material;if(L)if(Array.isArray(L))for(let U=0;U<L.length;U++){let q=L[U];mt(q,ee,M),b.add(q)}else mt(L,ee,M),b.add(L)}),f=v.pop(),b},this.compileAsync=function(C,W,ee=null){let b=this.compile(C,W,ee);return new Promise(M=>{function L(){if(b.forEach(function(U){Ee.get(U).currentProgram.isReady()&&b.delete(U)}),b.size===0){M(C);return}setTimeout(L,10)}Ce.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let ht=null;function Yt(C){ht&&ht(C)}function dn(){hi.stop()}function li(){hi.start()}let hi=new Bf;hi.setAnimationLoop(Yt),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(C){ht=C,ge.setAnimationLoop(C),C===null?hi.stop():hi.start()},ge.addEventListener("sessionstart",dn),ge.addEventListener("sessionend",li),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(W),W=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,W,I),f=Fe.get(C,v.length),f.init(W),v.push(f),H.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ke.setFromProjectionMatrix(H,ii,W.reversedDepth),k=this.localClippingEnabled,Pe=ve.init(this.clippingPlanes,k),m=ie.get(C,_.length),m.init(),_.push(m),ge.enabled===!0&&ge.isPresenting===!0){let L=x.xr.getDepthSensingMesh();L!==null&&Hr(L,W,-1/0,x.sortObjects)}Hr(C,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(G,Y),ne=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ne&&Le.addToRenderList(m,C),this.info.render.frame++,Pe===!0&&ve.beginShadows();let ee=f.state.shadowsArray;Re.render(ee,C,W),Pe===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let b=m.opaque,M=m.transmissive;if(f.setupLights(),W.isArrayCamera){let L=W.cameras;if(M.length>0)for(let U=0,q=L.length;U<q;U++){let j=L[U];Dn(b,M,C,j)}ne&&Le.render(C);for(let U=0,q=L.length;U<q;U++){let j=L[U];zi(m,C,j,j.viewport)}}else M.length>0&&Dn(b,M,C,W),ne&&Le.render(C),zi(m,C,W);I!==null&&A===0&&(Ge.updateMultisampleRenderTarget(I),Ge.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(x,C,W),be.resetDefaultState(),E=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],Pe===!0&&ve.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Hr(C,W,ee,b){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ke.intersectsSprite(C)){b&&le.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let U=J.update(C),q=C.material;q.visible&&m.push(C,U,q,ee,le.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ke.intersectsObject(C))){let U=J.update(C),q=C.material;if(b&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),le.copy(C.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),le.copy(U.boundingSphere.center)),le.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(q)){let j=U.groups;for(let se=0,te=j.length;se<te;se++){let ae=j[se],ue=q[ae.materialIndex];ue&&ue.visible&&m.push(C,U,ue,ee,le.z,ae)}}else q.visible&&m.push(C,U,q,ee,le.z,null)}}let L=C.children;for(let U=0,q=L.length;U<q;U++)Hr(L[U],W,ee,b)}function zi(C,W,ee,b){let M=C.opaque,L=C.transmissive,U=C.transparent;f.setupLightsView(ee),Pe===!0&&ve.setGlobalState(x.clippingPlanes,ee),b&&Se.viewport(D.copy(b)),M.length>0&&fn(M,W,ee),L.length>0&&fn(L,W,ee),U.length>0&&fn(U,W,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Dn(C,W,ee,b){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[b.id]===void 0&&(f.state.transmissionRenderTarget[b.id]=new Cn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?ns:pi,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let L=f.state.transmissionRenderTarget[b.id],U=b.viewport||D;L.setSize(U.z*x.transmissionResolutionScale,U.w*x.transmissionResolutionScale);let q=x.getRenderTarget(),j=x.getActiveCubeFace(),se=x.getActiveMipmapLevel();x.setRenderTarget(L),x.getClearColor(N),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),ne&&Le.render(ee);let te=x.toneMapping;x.toneMapping=Pi;let ae=b.viewport;if(b.viewport!==void 0&&(b.viewport=void 0),f.setupLightsView(b),Pe===!0&&ve.setGlobalState(x.clippingPlanes,b),fn(C,ee,b),Ge.updateMultisampleRenderTarget(L),Ge.updateRenderTargetMipmap(L),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Ne=0,Je=W.length;Ne<Je;Ne++){let ut=W[Ne],lt=ut.object,He=ut.geometry,vt=ut.material,ot=ut.group;if(vt.side===Vn&&lt.layers.test(b.layers)){let Ut=vt.side;vt.side=cn,vt.needsUpdate=!0,vi(lt,ee,b,He,vt,ot),vt.side=Ut,vt.needsUpdate=!0,ue=!0}}ue===!0&&(Ge.updateMultisampleRenderTarget(L),Ge.updateRenderTargetMipmap(L))}x.setRenderTarget(q,j,se),x.setClearColor(N,K),ae!==void 0&&(b.viewport=ae),x.toneMapping=te}function fn(C,W,ee){let b=W.isScene===!0?W.overrideMaterial:null;for(let M=0,L=C.length;M<L;M++){let U=C[M],q=U.object,j=U.geometry,se=U.group,te=U.material;te.allowOverride===!0&&b!==null&&(te=b),q.layers.test(ee.layers)&&vi(q,W,ee,j,te,se)}}function vi(C,W,ee,b,M,L){C.onBeforeRender(x,W,ee,b,M,L),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),M.onBeforeRender(x,W,ee,b,C,L),M.transparent===!0&&M.side===Vn&&M.forceSinglePass===!1?(M.side=cn,M.needsUpdate=!0,x.renderBufferDirect(ee,W,b,M,C,L),M.side=gn,M.needsUpdate=!0,x.renderBufferDirect(ee,W,b,M,C,L),M.side=Vn):x.renderBufferDirect(ee,W,b,M,C,L),C.onAfterRender(x,W,ee,b,M,L)}function jn(C,W,ee){W.isScene!==!0&&(W=he);let b=Ee.get(C),M=f.state.lights,L=f.state.shadowsArray,U=M.state.version,q=re.getParameters(C,M.state,L,W,ee),j=re.getProgramCacheKey(q),se=b.programs;b.environment=C.isMeshStandardMaterial?W.environment:null,b.fog=W.fog,b.envMap=(C.isMeshStandardMaterial?xt:ct).get(C.envMap||b.environment),b.envMapRotation=b.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,se===void 0&&(C.addEventListener("dispose",ce),se=new Map,b.programs=se);let te=se.get(j);if(te!==void 0){if(b.currentProgram===te&&b.lightsStateVersion===U)return Vr(C,q),te}else q.uniforms=re.getUniforms(C),C.onBeforeCompile(q,x),te=re.acquireProgram(q,j),se.set(j,te),b.uniforms=q.uniforms;let ae=b.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ae.clippingPlanes=ve.uniform),Vr(C,q),b.needsLights=Jo(C),b.lightsStateVersion=U,b.needsLights&&(ae.ambientLightColor.value=M.state.ambient,ae.lightProbe.value=M.state.probe,ae.directionalLights.value=M.state.directional,ae.directionalLightShadows.value=M.state.directionalShadow,ae.spotLights.value=M.state.spot,ae.spotLightShadows.value=M.state.spotShadow,ae.rectAreaLights.value=M.state.rectArea,ae.ltc_1.value=M.state.rectAreaLTC1,ae.ltc_2.value=M.state.rectAreaLTC2,ae.pointLights.value=M.state.point,ae.pointLightShadows.value=M.state.pointShadow,ae.hemisphereLights.value=M.state.hemi,ae.directionalShadowMap.value=M.state.directionalShadowMap,ae.directionalShadowMatrix.value=M.state.directionalShadowMatrix,ae.spotShadowMap.value=M.state.spotShadowMap,ae.spotLightMatrix.value=M.state.spotLightMatrix,ae.spotLightMap.value=M.state.spotLightMap,ae.pointShadowMap.value=M.state.pointShadowMap,ae.pointShadowMatrix.value=M.state.pointShadowMatrix),b.currentProgram=te,b.uniformsList=null,te}function Xl(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=ur.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Vr(C,W){let ee=Ee.get(C);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function $o(C,W,ee,b,M){W.isScene!==!0&&(W=he),Ge.resetTextureUnits();let L=W.fog,U=b.isMeshStandardMaterial?W.environment:null,q=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ri,j=(b.isMeshStandardMaterial?xt:ct).get(b.envMap||U),se=b.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,te=!!ee.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),ae=!!ee.morphAttributes.position,ue=!!ee.morphAttributes.normal,Ne=!!ee.morphAttributes.color,Je=Pi;b.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Je=x.toneMapping);let ut=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,lt=ut!==void 0?ut.length:0,He=Ee.get(b),vt=f.state.lights;if(Pe===!0&&(k===!0||C!==S)){let nn=C===S&&b.id===E;ve.setState(b,C,nn)}let ot=!1;b.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==q||M.isBatchedMesh&&He.batching===!1||!M.isBatchedMesh&&He.batching===!0||M.isBatchedMesh&&He.batchingColor===!0&&M.colorTexture===null||M.isBatchedMesh&&He.batchingColor===!1&&M.colorTexture!==null||M.isInstancedMesh&&He.instancing===!1||!M.isInstancedMesh&&He.instancing===!0||M.isSkinnedMesh&&He.skinning===!1||!M.isSkinnedMesh&&He.skinning===!0||M.isInstancedMesh&&He.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&He.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&He.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&He.instancingMorph===!1&&M.morphTexture!==null||He.envMap!==j||b.fog===!0&&He.fog!==L||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ve.numPlanes||He.numIntersection!==ve.numIntersection)||He.vertexAlphas!==se||He.vertexTangents!==te||He.morphTargets!==ae||He.morphNormals!==ue||He.morphColors!==Ne||He.toneMapping!==Je||He.morphTargetsCount!==lt)&&(ot=!0):(ot=!0,He.__version=b.version);let Ut=He.currentProgram;ot===!0&&(Ut=jn(b,W,M));let Hi=!1,Sn=!1,Gr=!1,At=Ut.getUniforms(),kn=He.uniforms;if(Se.useProgram(Ut.program)&&(Hi=!0,Sn=!0,Gr=!0),b.id!==E&&(E=b.id,Sn=!0),Hi||S!==C){Se.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",C.projectionMatrix),At.setValue(F,"viewMatrix",C.matrixWorldInverse);let pn=At.map.cameraPosition;pn!==void 0&&pn.setValue(F,Z.setFromMatrixPosition(C.matrixWorld)),Be.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)&&At.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Sn=!0,Gr=!0)}if(M.isSkinnedMesh){At.setOptional(F,M,"bindMatrix"),At.setOptional(F,M,"bindMatrixInverse");let nn=M.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),At.setValue(F,"boneTexture",nn.boneTexture,Ge))}M.isBatchedMesh&&(At.setOptional(F,M,"batchingTexture"),At.setValue(F,"batchingTexture",M._matricesTexture,Ge),At.setOptional(F,M,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",M._indirectTexture,Ge),At.setOptional(F,M,"batchingColorTexture"),M._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",M._colorsTexture,Ge));let Bn=ee.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&pe.update(M,ee,Ut),(Sn||He.receiveShadow!==M.receiveShadow)&&(He.receiveShadow=M.receiveShadow,At.setValue(F,"receiveShadow",M.receiveShadow)),b.isMeshGouraudMaterial&&b.envMap!==null&&(kn.envMap.value=j,kn.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1),b.isMeshStandardMaterial&&b.envMap===null&&W.environment!==null&&(kn.envMapIntensity.value=W.environmentIntensity),Sn&&(At.setValue(F,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&Zo(kn,Gr),L&&b.fog===!0&&de.refreshFogUniforms(kn,L),de.refreshMaterialUniforms(kn,b,V,oe,f.state.transmissionRenderTarget[C.id]),ur.upload(F,Xl(He),kn,Ge)),b.isShaderMaterial&&b.uniformsNeedUpdate===!0&&(ur.upload(F,Xl(He),kn,Ge),b.uniformsNeedUpdate=!1),b.isSpriteMaterial&&At.setValue(F,"center",M.center),At.setValue(F,"modelViewMatrix",M.modelViewMatrix),At.setValue(F,"normalMatrix",M.normalMatrix),At.setValue(F,"modelMatrix",M.matrixWorld),b.isShaderMaterial||b.isRawShaderMaterial){let nn=b.uniformsGroups;for(let pn=0,ql=nn.length;pn<ql;pn++){let cs=nn[pn];$e.update(cs,Ut),$e.bind(cs,Ut)}}return Ut}function Zo(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Jo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,W,ee){let b=Ee.get(C);b.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1&&(b.__useRenderToTexture=!1),Ee.get(C.texture).__webglTexture=W,Ee.get(C.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:ee,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let ee=Ee.get(C);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0};let Ko=F.createFramebuffer();this.setRenderTarget=function(C,W=0,ee=0){I=C,w=W,A=ee;let b=!0,M=null,L=!1,U=!1;if(C){let j=Ee.get(C);if(j.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(F.FRAMEBUFFER,null),b=!1;else if(j.__webglFramebuffer===void 0)Ge.setupRenderTarget(C);else if(j.__hasExternalTextures)Ge.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ae=C.depthTexture;if(j.__boundDepthTexture!==ae){if(ae!==null&&Ee.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(C)}}let se=C.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(U=!0);let te=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[W])?M=te[W][ee]:M=te[W],L=!0):C.samples>0&&Ge.useMultisampledRTT(C)===!1?M=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?M=te[ee]:M=te,D.copy(C.viewport),O.copy(C.scissor),X=C.scissorTest}else D.copy($).multiplyScalar(V).floor(),O.copy(me).multiplyScalar(V).floor(),X=Oe;if(ee!==0&&(M=Ko),Se.bindFramebuffer(F.FRAMEBUFFER,M)&&b&&Se.drawBuffers(C,M),Se.viewport(D),Se.scissor(O),Se.setScissorTest(X),L){let j=Ee.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,j.__webglTexture,ee)}else if(U){let j=W;for(let se=0;se<C.textures.length;se++){let te=Ee.get(C.textures[se]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+se,te.__webglTexture,ee,j)}}else if(C!==null&&ee!==0){let j=Ee.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,j.__webglTexture,ee)}E=-1},this.readRenderTargetPixels=function(C,W,ee,b,M,L,U,q=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&U!==void 0&&(j=j[U]),j){Se.bindFramebuffer(F.FRAMEBUFFER,j);try{let se=C.textures[q],te=se.format,ae=se.type;if(!Be.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-b&&ee>=0&&ee<=C.height-M&&(C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+q),F.readPixels(W,ee,b,M,De.convert(te),De.convert(ae),L))}finally{let se=I!==null?Ee.get(I).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(C,W,ee,b,M,L,U,q=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&U!==void 0&&(j=j[U]),j)if(W>=0&&W<=C.width-b&&ee>=0&&ee<=C.height-M){Se.bindFramebuffer(F.FRAMEBUFFER,j);let se=C.textures[q],te=se.format,ae=se.type;if(!Be.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.bufferData(F.PIXEL_PACK_BUFFER,L.byteLength,F.STREAM_READ),C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+q),F.readPixels(W,ee,b,M,De.convert(te),De.convert(ae),0);let Ne=I!==null?Ee.get(I).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,Ne);let Je=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lf(F,Je,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,L),F.deleteBuffer(ue),F.deleteSync(Je),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,ee=0){let b=Math.pow(2,-ee),M=Math.floor(C.image.width*b),L=Math.floor(C.image.height*b),U=W!==null?W.x:0,q=W!==null?W.y:0;Ge.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,U,q,M,L),Se.unbindTexture()};let Qo=F.createFramebuffer(),Bs=F.createFramebuffer();this.copyTextureToTexture=function(C,W,ee=null,b=null,M=0,L=null){L===null&&(M!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),L=M,M=0):L=0);let U,q,j,se,te,ae,ue,Ne,Je,ut=C.isCompressedTexture?C.mipmaps[L]:C.image;if(ee!==null)U=ee.max.x-ee.min.x,q=ee.max.y-ee.min.y,j=ee.isBox3?ee.max.z-ee.min.z:1,se=ee.min.x,te=ee.min.y,ae=ee.isBox3?ee.min.z:0;else{let Bn=Math.pow(2,-M);U=Math.floor(ut.width*Bn),q=Math.floor(ut.height*Bn),C.isDataArrayTexture?j=ut.depth:C.isData3DTexture?j=Math.floor(ut.depth*Bn):j=1,se=0,te=0,ae=0}b!==null?(ue=b.x,Ne=b.y,Je=b.z):(ue=0,Ne=0,Je=0);let lt=De.convert(W.format),He=De.convert(W.type),vt;W.isData3DTexture?(Ge.setTexture3D(W,0),vt=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ge.setTexture2DArray(W,0),vt=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(W,0),vt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let ot=F.getParameter(F.UNPACK_ROW_LENGTH),Ut=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Hi=F.getParameter(F.UNPACK_SKIP_PIXELS),Sn=F.getParameter(F.UNPACK_SKIP_ROWS),Gr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,se),F.pixelStorei(F.UNPACK_SKIP_ROWS,te),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);let At=C.isDataArrayTexture||C.isData3DTexture,kn=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Bn=Ee.get(C),nn=Ee.get(W),pn=Ee.get(Bn.__renderTarget),ql=Ee.get(nn.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,pn.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let cs=0;cs<j;cs++)At&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,M,ae+cs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,L,Je+cs)),F.blitFramebuffer(se,te,U,q,ue,Ne,U,q,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(M!==0||C.isRenderTargetTexture||Ee.has(C)){let Bn=Ee.get(C),nn=Ee.get(W);Se.bindFramebuffer(F.READ_FRAMEBUFFER,Qo),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bs);for(let pn=0;pn<j;pn++)At?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bn.__webglTexture,M,ae+pn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bn.__webglTexture,M),kn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nn.__webglTexture,L,Je+pn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nn.__webglTexture,L),M!==0?F.blitFramebuffer(se,te,U,q,ue,Ne,U,q,F.COLOR_BUFFER_BIT,F.NEAREST):kn?F.copyTexSubImage3D(vt,L,ue,Ne,Je+pn,se,te,U,q):F.copyTexSubImage2D(vt,L,ue,Ne,se,te,U,q);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kn?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(vt,L,ue,Ne,Je,U,q,j,lt,He,ut.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(vt,L,ue,Ne,Je,U,q,j,lt,ut.data):F.texSubImage3D(vt,L,ue,Ne,Je,U,q,j,lt,He,ut):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,L,ue,Ne,U,q,lt,He,ut.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,L,ue,Ne,ut.width,ut.height,lt,ut.data):F.texSubImage2D(F.TEXTURE_2D,L,ue,Ne,U,q,lt,He,ut);F.pixelStorei(F.UNPACK_ROW_LENGTH,ot),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ut),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Hi),F.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gr),L===0&&W.generateMipmaps&&F.generateMipmap(vt),Se.unbindTexture()},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&Ge.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ge.setTextureCube(C,0):C.isData3DTexture?Ge.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ge.setTexture2DArray(C,0):Ge.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){w=0,A=0,I=null,Se.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var To=new B;function Wn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;To.copy(e),To[i]=0,To.normalize();let l=.5*o/(o+a),u=1-To.angleTo(n)/c;return Math.sign(To[t])===1?u*l:a/(o+a)+l+l*(1-u)}var qc=class n extends di{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,u=new B(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,y=new B,m=.5/o;for(let f=0,_=0;f<h.length;f+=3,_+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*r,h[f+1]=u.y*Math.sign(c.y)+l.y*r,h[f+2]=u.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:y.set(1,0,0),d[_+0]=Wn(y,l,"z","y",r,i),d[_+1]=1-Wn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[_+0]=1-Wn(y,l,"z","y",r,i),d[_+1]=1-Wn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[_+0]=1-Wn(y,l,"x","z",r,e),d[_+1]=Wn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),d[_+0]=1-Wn(y,l,"x","z",r,e),d[_+1]=1-Wn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),d[_+0]=1-Wn(y,l,"x","y",r,e),d[_+1]=1-Wn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[_+0]=Wn(y,l,"x","y",r,e),d[_+1]=1-Wn(y,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:Ie,sin:nt,cos:et,abs:Ln,min:Yn,max:_n,sqrt:Jc,exp:J_,sign:Hf}=Math,xr=(n,e=0,t=0)=>Jc(n*n+e*e+t*t),_e=(n,e,t)=>n+(e-n)*t,Fn=(n,e=0,t=1)=>Yn(t,_n(e,n)),pr=(n,e,t)=>{let i=Fn((t-n)/(e-n));return i*i*(3-2*i)};var Ao=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],lu=(n,e,t=1)=>[n[0]+e[0]*t,n[1]+e[1]*t,n[2]+e[2]*t],fr=(n,e,t)=>n.map((i,s)=>_e(i,e[s],t)),K_=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Q_=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],qn=n=>{let e=xr(n[0],n[1],n[2])||1;return n.length===2?[n[0]/e,n[1]/e]:[n[0]/e,n[1]/e,n[2]/e]},tl={paint:["#ffffff","#f4f1fd","#b4aae0",1],gun:["#8f86bb","#574c86","#30264f",0],fog:["#fff7b8","#ffe04a","#e6a91c",1],clear:["#ffffff","#e3e6ff","#a9a6dc",1],black:["#6f619f","#3d2f60","#251b42",.55],dark:["#2a2046","#1d1536","#140e28",0],tyre:["#4c3f70","#352a55","#1e1638",0],rim:["#ffffff","#e9e6f8","#a59bd2",0],chrome:["#ffffff","#d9d3f2","#8d82c0",0],amber:["#ffc766","#ff9a2e","#d96a1c",1],white:["#ffffff","#f3f0ff","#bdb4e2",0],tail:["#ff6a5c","#f0223c","#a80f3a",1],seat:["#7c6bb8","#5b4c98","#3b2f6d",0],cabin:["#43366f","#33285a","#231a42",0],lens:["#fffaf0","#fff4cf","#ffe3a0",0],lensrim:["#ffe59b","#ffd977","#f3b64e",0],pink:["#ffd3e2","#ffb3cf","#ee86b2",0],pole:["#d5cff0","#a398cf","#6f60a5",0],collar:["#ffffff","#e6e1f8","#a092d2",0],tar:["#2a2046","#17122c","#100c20",0],hazard:["#ffd95c","#ffc629","#c98a2e",0],edge:["#b0a4dc","#8a7cc0","#66579f",0],house:["#a56bff","#8a43f0","#6a2cc4",.5],shell:["#a99ad8","#8371bd","#57458f",0],hood:["#ffffff","#ece8fc","#a99bdc",0],case:["#ffffff","#f3f2f8","#b9b5cc",0],visor:["#4a4658","#2a2734","#1b1924",0],rivet:["#e4d6ff","#cdb4fb","#8a5bd6",0],grass:["#8fb173","#5f8a58","#3a5f45",0],screen:["#17122c","#17122c","#17122c",0],tan:["#f3b266","#d98a3d","#b0602d",0],hide:["#9a5343","#7a3f33","#5a2c2a",0],brass:["#ffe58f","#ffd257","#d99a25",.8],ink:["#100c20","#100c20","#100c20",0],carbon:["#6b5c98","#45366b","#2b2049",.5],steel:["#c9c2e2","#8f84b8","#5d5288",0],yellow:["#ffdc62","#ffc12e","#d98d1c",0],warn:["#ffdc62","#ffc12e","#d98d1c",0],red:["#ff7a63","#ee3b41","#a81d3f",.4],fur:["#ffffff","#fdf3e7","#dccbd6",0],ginger:["#ffb765","#f79a4a","#cf7038",0],blush:["#ffc1cc","#f79bb0","#d9738f",0],lining:["#f1f2ff","#dcdffa","#aeb4e6",0],leaf:["#a9d886","#6fb374","#3d7d68",0],turf:["#c6e58f","#8cc672","#559a6c",0],stone:["#fbf6ff","#ddd6f0","#a79bcd",0],rock:["#b9a9cf","#8b7bb0","#5f5089",0],roof:["#ff9b7a","#ee6f5a","#b94558",0],blue:["#7aa0ff","#2f63ee","#1b3fae",.5],tower:["#ff875c","#f05238","#bc303f",0],towerIn:["#c74842","#9e2f3d","#6b1f36",0],towerW:["#b9b2e0","#8d84bf","#5e5490",0]},ki=Object.keys(tl),hu=n=>{let e=ki.indexOf(n);if(e<0)throw Error("mat "+n);return e},du={},Kc=1,j_=[70,90,91],uu=n=>{for(;j_.includes(Kc);)Kc++;return du[n]??=Kc++},Ue=class{constructor(){this.p=[],this.n=[],this.m=[],this.i=[],this.uv=[],this.ix=[]}tri(e,t,i){this.ix.push(e,t,i)}grid(e,t,i,s,r,o={}){let a=o.only?[o.only]:o.mirror===!1?[1]:[1,-1],c=t.list?t:Ro(...t),l=i.list?i:Ro(...i),u=(c.at(-1)-c[0])*.001,h=(l.at(-1)-l[0])*.001,[p,d,g,y]=[Yn(c[0],c.at(-1)),_n(c[0],c.at(-1)),Yn(l[0],l.at(-1)),_n(l[0],l.at(-1))],m=[],f=[],_=0;for(let x of l)for(let T of c){let w=e(T,x),A;if(o.normal)A=o.normal(T,x,w);else{let I=Ao(e(Fn(T+Ln(u),p,d),x),e(Fn(T-Ln(u),p,d),x)),E=Ao(e(T,Fn(x+Ln(h),g,y)),e(T,Fn(x-Ln(h),g,y)));A=qn(K_(I,E));let S=o.dir?null:o.c?o.c(T,x):[Fn(w[0],-1.3,1.3),0,.5];_+=Hf(Q_(A,o.dir?typeof o.dir=="function"?o.dir(T,x):o.dir:Ao(w,S)))}m.push(w),f.push(A)}let v=o.normal?1:_<0?-1:1;for(let x of a){let T=this.p.length/3,w=uu(r+(o.sided&&x<0?"_r":"")),A=hu(s);m.forEach((E,S)=>{this.p.push(E[0],E[1]*x,E[2]),this.n.push(f[S][0]*v,f[S][1]*v*x,f[S][2]*v),this.m.push(A),this.i.push(w),this.uv.push(S%c.length/(c.length-1),Math.floor(S/c.length)/(l.length-1))});let I=c.length;for(let E=0;E<l.length-1;E++)for(let S=0;S<I-1;S++){let D=T+E*I+S;this.face(D,D+1,D+I+1),this.face(D,D+I+1,D+I)}}return this}face(e,t,i){let s=this.p,r=this.n,o=e*3,a=t*3,c=i*3,l=s[a]-s[o],u=s[a+1]-s[o+1],h=s[a+2]-s[o+2],p=s[c]-s[o],d=s[c+1]-s[o+1],g=s[c+2]-s[o+2],y=u*g-h*d,m=h*p-l*g,f=l*d-u*p;xr(y,m,f)<1e-9||(y*(r[o]+r[a]+r[c])+m*(r[o+1]+r[a+1]+r[c+1])+f*(r[o+2]+r[a+2]+r[c+2])>=0?this.ix.push(e,t,i):this.ix.push(e,i,t))}poly(e,t,i,s,r=!0){for(let o of typeof r=="number"?[r]:r?[1,-1]:[1]){let a=this.p.length/3,c=qn([s[0],s[1]*o,s[2]]);for(let l of e)this.p.push(l[0],l[1]*o,l[2]),this.n.push(...c),this.m.push(hu(t)),this.i.push(uu(i)),this.uv.push(0,0);for(let l=1;l<e.length-1;l++)this.face(a,a+l,a+l+1)}return this}geo(e,t,i,{at:s=[0,0,0],rot:r=[0,0,0],scale:o=[1,1,1],mirror:a=!1}={}){e=e.index?e:e.clone();let c=new St().compose(new B(...s),new zt().setFromEuler(new xn(...r)),new B(...o)),l=new Ye().getNormalMatrix(c),u=e.attributes.position,h=e.attributes.normal,p=new B;for(let d of typeof a=="number"?[a]:a?[1,-1]:[1]){let g=this.p.length/3;for(let m=0;m<u.count;m++)p.fromBufferAttribute(u,m).applyMatrix4(c),this.p.push(p.x,p.y*d,p.z),p.fromBufferAttribute(h,m).applyMatrix3(l).normalize(),this.n.push(p.x,p.y*d,p.z),this.m.push(hu(t)),this.i.push(uu(i)),this.uv.push(0,0);let y=e.index?[...e.index.array]:[...Array(u.count).keys()];for(let m=0;m<y.length;m+=3)this.face(g+y[m],g+y[m+1],g+y[m+2])}return this}box(e,t,i,s,r,o,a){return this.geo(new qc(e,t,i,3,s),r,o,a)}build(){let e=new rn;return e.setAttribute("position",new dt(this.p,3)),e.setAttribute("normal",new dt(this.n,3)),e.setAttribute("uv",new dt(this.uv,2)),e.setAttribute("aMat",new dt(this.m,1)),e.setAttribute("aId",new dt(this.i,1)),e.setIndex(this.ix),e}},Vf=n=>Object.assign(n,{list:!0}),Ro=(n,e,t)=>Vf(Array.from({length:t+1},(i,s)=>n+(e-n)*s/t)),e1=(n,e,t)=>Vf(Array.from({length:t+1},(i,s)=>n+(e-n)*(1-et(Ie*s/t))/2)),fu=n=>{let e=n.length,t=[],i=[];for(let s=0;s<e-1;s++)t.push((n[s+1][1]-n[s][1])/(n[s+1][0]-n[s][0]));i[0]=t[0],i[e-1]=t[e-2];for(let s=1;s<e-1;s++)i[s]=t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]);return s=>{if(s<=n[0][0])return n[0][1];if(s>=n[e-1][0])return n[e-1][1];let r=0;for(;s>n[r+1][0];)r++;let o=n[r+1][0]-n[r][0],a=(s-n[r][0])/o,c=a*a,l=c*a;return(2*l-3*c+1)*n[r][1]+(l-2*c+a)*o*i[r]+(3*c-2*l)*n[r+1][1]+(l-c)*o*i[r+1]}},yr={xf:1.13,xr:-1.06,rw:.305,arch:.368,za:.305,track:.705,hinge:null},mr=1.8,el=-1.7,ri=.185,Yc=.44,$c=.56,gr=.605,Di=.032,nl=n=>.822-.05*(n/1.75)**2,We=(()=>{let n=[],e=(u,h)=>n.push([u,h]);for(let u=0;u<=200;u++){let h=.772*u/200;e(mr-.06*(h/.772)**2,h)}for(let u=1;u<=800;u++){let h=_e(mr-.06,el+.05,u/800);e(h,nl(h))}for(let u=1;u<=200;u++){let h=.772*(1-u/200);e(el+.05*(h/.772)**2,h)}let t=(u,h)=>{let p=[0];for(let f=1;f<u.length;f++)p.push(p[f-1]+xr(u[f][0]-u[f-1][0],u[f][1]-u[f-1][1]));let d=p.at(-1),g=Math.round(d/h),y=[],m=0;for(let f=0;f<=g;f++){let _=d*f/g;for(;m<p.length-2&&p[m+1]<_;)m++;let v=(_-p[m])/(p[m+1]-p[m]);y.push([_e(u[m][0],u[m+1][0],v),_e(u[m][1],u[m+1][1],v)])}return y},i=t(n,.004);for(let u=0;u<3;u++){let h=i.length,p=11,d=g=>g<0?[i[-g][0],-i[-g][1]]:g>=h?[i[2*h-2-g][0],-i[2*h-2-g][1]]:i[g];i=i.map((g,y)=>{let m=0,f=0;for(let _=-p;_<=p;_++){let v=d(y+_);m+=v[0],f+=v[1]}return[m/(2*p+1),f/(2*p+1)]})}i=t(i,.004);let s=i.length-1,r=s*.004,o=u=>{let h=Fn(u/r)*s,p=Yn(s-1,Math.floor(h));return[_e(i[p][0],i[p+1][0],h-p),_e(i[p][1],i[p+1][1],h-p)]},a=u=>{let h=o(u-.012),p=o(u+.012),d=[-(p[1]-h[1]),p[0]-h[0]];d=[-d[0],-d[1]],(u<.013||u>r-.013)&&(d=[u<1?1:-1,0]);let g=xr(...d);return[d[0]/g,d[1]/g]},c=(u,h,p)=>{for(let d=0;d<40;d++){let g=(h+p)/2;u(g)?h=g:p=g}return(h+p)/2};return{at:o,nrm:a,L:r,atX:(u=>{let h=new Map;return p=>{let d=h.get(p);return d===void 0&&h.set(p,d=u(p)),d}})(u=>c(h=>o(h)[0]>u,0,r)),frontY:u=>c(h=>o(h)[1]<u,0,.8),tailY:u=>c(h=>o(h)[1]>u,r-.8,r)}})(),pu=fu([[-1.75,.884],[-1.1,.905],[-.4,.902],[.3,.89],[.8,.872],[1.3,.818],[1.8,.725]]),Vt=(n,e)=>{let t=Ln(e);return pu(n)+.024*(1-(t/nl(n))**2)},t1=(n,e)=>qn([-(Vt(n+.001,e)-Vt(n-.001,e))/(2*.001),-(Vt(n,e+.001)-Vt(n,e-.001))/(2*.001),1]),n1=(n,e)=>{let t=We.nrm(n),[i]=We.at(n),s=_n(0,t[0])**2,r=_n(0,-t[0])**2,o=1-s-r,a=e-gr,c=a>0?-a*(.1*o+.32*s+.02*r)-a*a*.55*o:a*.1-a*a*(.3*o+.1);for(let l of[yr.xf,yr.xr]){let u=xr(i-l,e-yr.za);c+=.026*o*J_(-(((u-.375)/.075)**2))}return c},mu=(n,e)=>{let[t,i]=We.at(n),s=We.nrm(n),r=n1(n,e),o=pr(-1.44,-1.54,t),a=[t+s[0]*r,i+s[1]*r];if(!o)return a;let c=e-gr,l=_n(0,-s[0]),u=c>0?-c*.1-c*c*.55:c*.1-c*c*.4,h=c>0?-c*.02:c*.1-c*c*.1;return[_e(a[0],t-l*h,o),_e(a[1],i*(1+u/nl(_n(t,-1.6))),o)]},Fi=(n,e,t=0)=>{let i=mu(n,e),s=We.nrm(n);return[i[0]+s[0]*t,i[1]+s[1]*t,e]},Pn=(()=>{let n=new Map;return e=>{if(n.has(e))return n.get(e);let t=We.at(e),i=We.nrm(e),s=pu(t[0])-Di,r,o;for(let c=0;c<3;c++)[r,o]=mu(e,s),r-=i[0]*Di,o-=i[1]*Di,s=Vt(r,o)-Di;let a={x:r,y:o,z:s,n:i};return n.set(e,a),a}})(),Zc=Ie/2+.2,As=(n,e)=>{let t=Pn(n);if(e>Ie/2){let i=(e-Ie/2)*Di,s=t.x-t.n[0]*i,r=t.y-t.n[1]*i;return[s,r,Vt(s,r)-4e-4]}return[t.x+t.n[0]*Di*et(e),t.y+t.n[1]*Di*et(e),t.z+Di*nt(e)]};function Ht(n,e,t,i,s,r,{n:o=40,closed:a=!0,mats:c={},caps:l=!0,idEach:u=!1,follow:h=!0,only:p}={}){let d=(f,_)=>typeof f=="function"?f(_):f,g=([f,_],v)=>{let x=_e(d(e,_),d(t,_),v),T=We.at(x),w=We.nrm(x),A=h?mu(x,_):T;return[A[0]+w[0]*f,A[1]+w[1]*f,_]},y=i.reduce((f,_)=>[f[0]+_[0]/i.length,f[1]+_[1]/i.length],[0,0]),m=a?i.length:i.length-1;for(let f=0;f<m;f++){let _=i[f],v=i[(f+1)%i.length];n.grid((x,T)=>g([_e(_[0],v[0],T),_e(_[1],v[1],T)],x),[0,1,o],[0,1,1],c[f]??s,u||c[f]?r+f:r,{c:x=>g(y,x),only:p})}if(l)for(let[f,_]of[[0,-1],[1,1]]){let v=d(f?t:e,y[1]),x=We.at(v-.01),T=We.at(v+.01),w=[(T[0]-x[0])*_,(T[1]-x[1])*_,0];We.at(v)[1]<.005||n.poly(i.map(A=>g(A,f)),s,r,w,p??!0)}}var Gf=1.17,Wf=.86,Qc=.9,Xn=([n,e,t])=>[n,Ln(e)>.18?Hf(e)*(.18+(Ln(e)-.18)*Gf):e,t>Qc?Qc+(t-Qc)*Wf:t],Co=.075;function Xf({street:n=!1}={}){du={cab:91},Kc=1;let e=new Ue,t=new Ue,i=new Ue,s=new Ue,r=new Ue,o=new Ue,a=new Ue,c=new Ue,l=new Ue,u=new Ue,h=[],p=new Ue,d=new Ue,g=new Ue,y=new Ue,m=new Ue,f=[1,-1].map(b=>({k:b,skin:new Ue,glass:new Ue})),_=b=>b.startsWith("door")?f.map(({k:M,skin:L})=>[L,{only:M}]):[[e,{}]],v=b=>We.atX(b),{xf:x,xr:T,arch:w,za:A}=yr,I=.385,E=.672,S=1.37,D=We.frontY(I),O=We.frontY(E),X=b=>M=>A+Jc(_n(0,w*w-(M-b)**2)),N=[.66,-.4],K=(b,M,L,{ax:U,n:q=14}={})=>{let j=U!==void 0?e1(b,M,36):Ro(b,M,q),se=U!==void 0?X(U):()=>ri,te=(ae,ue,Ne,Je,ut)=>{for(let[lt,He]of _(L))lt.grid((vt,ot)=>{let Ut=v(vt),Hi=Yn(ue(Ut),_n(se(vt),ae(Ut)));return Fi(Ut,_e(Hi,ue(Ut),ot))},j,[0,1,ut],Ne,Je,{dir:vt=>[0,1,0],...He})};te(()=>ri,()=>Yc,"black",L+"B",6),te(()=>Yc,()=>gr,"paint",L,6),te(()=>gr,ae=>Pn(ae).z,"paint",L,10);for(let[ae,ue]of _(L))ae.grid((Ne,Je)=>As(v(Ne),Je),j,[0,Zc,8],"paint",L,{dir:[0,1,1],...ue})};K(1.7,x+w,"wingF",{n:10}),K(x+w,x-w,"wingF",{ax:x}),K(x-w,N[0],"wingF",{n:4}),K(N[0],N[1],"door",{n:24}),K(N[1],T+w,"wingR",{n:8}),K(T+w,T-w,"wingR",{ax:T}),K(T-w,-1.6,"wingR",{n:8});for(let b of[x,T]){let M=(L,U)=>{let q=b+w*et(L),j=A+w*nt(L),se=Fi(v(q),j);return[q,se[1]-U,j]};e.grid(M,[0,Ie,40],[0,.05,1],"dark","well",{dir:L=>[-et(L),0,-nt(L)]});for(let L of[1,-1])e.grid((U,q)=>{let j=b+w*L,se=Fi(v(j),U);return[j,se[1]-q,U]},[ri,A,2],[0,.05,1],"dark","well",{dir:[-L,0,0]});e.grid((L,U)=>[b+(w+.004)*et(L),U,A+(w+.004)*nt(L)],[-.35,Ie+.35,40],[.4,.77,1],"dark","well",{dir:L=>[-et(L),0,-nt(L)]}),e.poly([[b+w,.4,ri],[b+w,.4,.7],[b-w,.4,.7],[b-w,.4,ri]],"dark","well",[0,1,0])}e.poly([[1.52,.66,ri+.01],[1.52,0,ri+.01],[-1.42,0,ri+.01],[-1.42,.66,ri+.01]],"dark","floor",[0,0,-1]);let Q=b=>{let M=We.frontY(b);for(let L=0;L<6;L++)M+=b-Pn(M).y;return M},oe=v(1.7),V=b=>Pn(b).z,G=(b,M,L,U,q,j,se=16,te=0)=>e.grid((ae,ue)=>{let Ne=L,Je=U??V(ae);return Fi(ae,_e(Ne,Je,ue),te)},[b,M,se],[0,1,6],q,j);G(0,oe,ri,gr,"black","noseB",30),G(0,oe,gr,null,"paint","wingF",60),c.grid((b,M)=>As(b,M),[0,D,16],[0,Zc,8],"carbon","bonnet",{dir:[1,0,1]}),e.grid((b,M)=>As(b,M),[O,oe,20],[0,Zc,8],"paint","wingF",{dir:[1,.3,1]}),Ht(e,0,n?O+.006:D-.012,[[-.01,.69],[.003,.69],[.003,.714],[-.01,.714]],"dark","gap",{n:20});{let M=S,L=U=>We.at(We.frontY(U))[0]-.035;e.poly([[M,I,.46],[L(I),I,.46],[L(E),E,.46],[M,E,.46]],"dark","pocket",[0,0,1]),e.poly([[M,I,.46],[M,E,.46],[M,E,Vt(M,E)],[M,I,Vt(M,I)]],"dark","pocket",[1,0,0]);for(let[U,q]of[[I,1],[E,-1]]){let j=Pn(Q(U));e.grid((se,te)=>[se,U,_e(.46,se<j.x?Vt(se,U)-.001:j.z,te)],[M,j.x+Di*.8,16],[0,1,1],"dark","pocket",{dir:[0,q,0]})}}if(n){Ht(e,0,O+.006,[[-.004,.606],[.006,.606],[.006,.697],[-.004,.697]],"dark","grille",{n:44});for(let b=0;b<3;b++){let M=.622+b*.027;Ht(e,0,O-.006,[[.004,M],[.02,M],[.02,M+.006],[.004,M+.008]],"cabin","slat"+b,{n:44,caps:!1})}}Ht(e,O+.012,v(1.555),[[-.004,.622],[.012,.626],[.012,.672],[-.004,.676]],"amber","marker",{n:24});let Y=v(x+w+.012);if(Ht(e,0,Y,[[-.02,.604],[.062,.6],[.078,.586],[.08,.534],[.058,.524],[.054,.44],[.078,.43],[.08,.372],[.052,.35],[.034,.205],[0,.17],[-.03,.17]],"black","bump",{n:60,mats:{4:"dark"},idEach:!0}),!n)for(let b=0;b<3;b++){let M=.462+b*.021;b!==1&&Ht(e,We.frontY(.235),We.frontY(.405),[[.05,M-.004],[.068,M-.004],[.068,M+.004],[.05,M+.004]],"black","bar"+b,{n:14,caps:!0})}if(Ht(e,We.frontY(.425),We.frontY(.655),[[.05,.449],[.07,.452],[.07,.513],[.05,.517]],"amber","turn",{n:14}),Ht(e,We.frontY(.655)+.004,v(1.66),[[.05,.449],[.07,.452],[.07,.513],[.05,.517]],"clear","side",{n:24}),Ht(e,v(1.66)+.004,Y,[[.05,.449],[.072,.449],[.072,.517],[.05,.517]],"paint","bside",{n:12}),n||Ht(e,0,We.frontY(.3),[[.03,.238],[.0475,.238],[.0525,.325],[.03,.325]],"dark","intake",{n:14}),!n)for(let b=0;b<2;b++){let M=.266+b*.03;Ht(e,0,We.frontY(.29),[[.03,M-.004],[.056,M-.004],[.056,M+.004],[.03,M+.004]],"black","ibar"+b,{n:14})}n||e.box(.05,.135,.075,.016,"black","fogB",{at:[mr+.018,.455,.272],rot:[0,0,.06],mirror:!0}),n||e.box(.05,.11,.054,.012,"fog","fog",{at:[mr+.026,.455,.272],rot:[0,0,.06],mirror:!0}),e.box(.016,.345,.178,.007,"white","plateF",{at:[mr+.088,0,.312]});let me=(b,M,L,U,q="paint",j=e,se={})=>j.grid((te,ae)=>{let[ue,Ne]=b(te,ae);return[ue,Ne,Vt(ue,Ne)]},M,L,q,U,{normal:(te,ae,ue)=>t1(ue[0],ue[1]),...se}),Oe=b=>{let L=We.frontY(b);for(let U=0;U<6;U++)L+=b-Pn(L).y;return Pn(_n(0,L)).x},ke=b=>.84-.13*(b/.7)**2;me((b,M)=>[_e(ke(M),Oe(M),b),M],[0,1,70],[0,I,56],"bonnet","carbon",c),me((b,M)=>[_e(ke(M),S,b),M],[0,1,40],[I-.004,E+.004,40],"bonnet","carbon",c),i1({hood:c,bay:l,stay:u,P0:I,P1:E,HX:S,cowl:ke,frontX:Oe,zAt:Vt});{let b=We.frontY(E),M=v(ke(.7)),L=fu([[0,Oe(E)],[1,ke(E)]]);me((q,j)=>{let se=Pn(_e(b,M,q));return[_e(se.x,_e(Oe(E),ke(E),q),j),_e(se.y,E,j)]},[0,1,60],[0,1,4],"wingF");let U=q=>{let j=Fn((.665-q)/2.045);return _e(.655,_e(.7,.672,j)+.048*j*(1-j)-.004,pr(.72,.55,q))};for(let[q,j,se]of[[ke(.7),N[0],"wingF"],[N[0],N[1],"door"],[N[1],-1.3,"wingR"]])for(let[te,ae]of _(se))me((ue,Ne)=>{let Je=Pn(v(ue));return[_e(Je.x,ue,Ne),_e(Je.y,U(ue),Ne)]},[q,j,24],[0,1,4],se,"paint",te,ae)}let Pe=v(-1.6),k=We.tailY(.735),H=We.tailY(.36);G(Pe-.01,We.L,ri,Yc,"black","wingRB",30),G(Pe-.01,We.L,Yc,null,"paint","wingR",60),e.grid((b,M)=>As(b,M),[Pe-.01,We.L,60],[0,Zc,8],"paint","wingR",{dir:[-1,0,1]}),Ht(e,Pe+.02,We.L,[[-.01,.585],[.01,.588],[.01,.812],[-.01,.816]],"dark","tpanel",{n:40});let Z=(b,M,L,U,q,j)=>Ht(e,b,M,[[0,L],[.022,L+.004],[.022,U-.004],[0,U]],q,j,{n:18});Z(Pe+.03,We.tailY(.655),.632,.79,"amber","tl0"),Z(We.tailY(.65),We.tailY(.36),.714,.79,"tail","tl1"),Z(We.tailY(.65),We.tailY(.5),.632,.708,"tail","tl2"),Z(We.tailY(.495),We.tailY(.36),.632,.708,"white","tl3");let le=v(T-w-.012);Ht(e,le,We.L,[[-.02,.592],[.06,.588],[.076,.574],[.078,.536],[.078,.452],[.052,.44],[.034,.205],[0,.17],[-.03,.17]],"black","rbump",{n:60,idEach:!0,mats:{3:"paint"}}),e.box(.016,.345,.178,.007,"white","plate",{at:[el-.024,0,.7]}),e.grid((b,M)=>[-1.6-M*.22,-.44+.036*et(b),.215+.036*nt(b)],[0,2*Ie,20],[0,1,1],"chrome","pipe",{mirror:!1,dir:b=>[0,et(b),nt(b)]}),e.grid((b,M)=>[-1.815,-.44+_e(.036,.024,M)*et(b),.215+_e(.036,.024,M)*nt(b)],[0,2*Ie,20],[0,1,1],"chrome","pipeE",{mirror:!1,dir:[-1,0,0]}),e.grid((b,M)=>[-1.8,-.44+.025*M*et(b),.215+.025*M*nt(b)],[0,2*Ie,20],[.02,1,1],"ink","pipeH",{mirror:!1,dir:[-1,0,0]});let he=.024,ne=(b,M)=>L=>v(b+M*(Jc((w+he)**2-(L-A)**2)-.006)),Ze=(b,M,L)=>{for(let[U,q]of _(L==="trimD"?"door":L))Ht(U,b,M,[[-.004,$c-.022],[.012,$c-.018],[.012,$c+.018],[-.004,$c+.022]],"black",L,{n:20,...q})};Ze(ne(x,-1),v(N[0]+.004),"trim"),Ze(v(N[0]-.004),v(N[1]+.004),"trimD"),Ze(v(N[1]-.004),ne(T,1),"trim");for(let b of[x,T]){let M=(L,U,q)=>{let j=b+U*et(L),se=A+U*nt(L),te=Fi(v(j),se,q);return[j,te[1],se]};e.grid((L,U)=>M(L,_e(w-.001,w+he,U),.012),[-.1,Ie+.1,64],[0,1,2],"black","trim",{dir:[0,1,0]}),e.grid((L,U)=>M(L,w+he,_e(-.004,.012,U)),[-.1,Ie+.1,64],[0,1,1],"black","trim",{dir:L=>[et(L),0,nt(L)]}),e.grid((L,U)=>M(L,w-.001,_e(-.02,.012,U)),[-.1,Ie+.1,64],[0,1,1],"dark","well",{dir:L=>[-et(L),0,-nt(L)]})}Ht(e,v(x-w+.004),v(T+w-.004),[[-.01,.245],[.022,.238],[.022,.175],[-.03,.17]],"black","sill",{n:20});for(let{k:b,skin:M}of f)Ht(M,v(-.19),v(-.335),[[-.004,.735],[.013,.739],[.013,.767],[-.004,.771]],"black","handle",{n:6,only:b});e.grid((b,M)=>{let L=v(b);return Fi(L,M,.002)},[-.84,-.96,6],[.735,.845,6],"paint","flap",{mirror:!1,dir:[0,1,0]});let F=.69,rt=F+2,Ce=rt+.67,Be=(b,M,L,U)=>{let q=te=>{if(te<0){let ue=q(-te);return[ue[0],-ue[1]]}if(te>Ce){let ue=q(2*Ce-te);return[ue[0],-ue[1]]}if(te<F){let ue=te/F;return[_e(b[0],M[0],ue*ue),M[1]*ue]}if(te<rt){let ue=(te-F)/2;return[_e(M[0],L[0],ue),_e(M[1],L[1],ue)+U*4*ue*(1-ue)]}let ae=1-(te-rt)/(Ce-rt);return[_e(b[1],L[0],ae*ae),L[1]*ae]},se=[];for(let te=0;te<=1400;te++){let ae=0,ue=0,Ne=0;for(let Je=-8;Je<=8;Je++){let ut=1-(Je/9)**2,lt=q(Ce*te/1400+Je*.0085);ae+=lt[0]*ut,ue+=lt[1]*ut,Ne+=ut}se.push([ae/Ne,ue/Ne])}return te=>{let ae=Fn(te/Ce)*1400,ue=Yn(1399,Math.floor(ae));return[_e(se[ue][0],se[ue+1][0],ae-ue),_e(se[ue][1],se[ue+1][1],ae-ue)]}},Se=Be([.8,-1.5],[.665,.7],[-1.38,.672],.012),yt=Be([.24,-.74],[.185,.578],[-.675,.562],.008),Ee=(b,M)=>1.345-.03*((b+.28)/.6)**2+.026*(1-(M/.55)**2),Ge=1.305,ct=(b,M)=>{let L=Se(b),U=yt(b),q=Vt(L[0],L[1])-.012,j=4*M*(1-M)*.022,se=qn([L[0]+.3>0&&b<F?1:0,0,0]),te=Se(_n(0,b-.02)),ae=Se(Yn(Ce,b+.02)),ue=qn([-(te[1]-ae[1]),te[0]-ae[0],0]);return b<.021&&(ue=[1,0,0]),b>Ce-.021&&(ue=[-1,0,0]),[_e(L[0],U[0],M)+ue[0]*j,_e(L[1],U[1],M)+ue[1]*j,_e(q,Ge-.022*((U[0]+.28)/.6)**2,M)]},xt={c:(b,M)=>[-.3,0,.9]},P=(b,M,L,U,q,j,se,te=16,ae=10,ue={})=>b.grid(ct,[M,L,te],[U,q,ae],j,se,{...xt,...ue}),R=.055,J=.915;[[0,.625,"g"],[.625,.765,"p"],[.765,1.635,"g"],[1.635,1.715,"b"],[1.715,2.42,"g"],[2.42,2.79,"p"],[2.79,Ce,"g"]].forEach(([b,M,L],U)=>{if(U===2){for(let{k:q,skin:j,glass:se}of f)P(se,b,M,R,J,"black","glass2",20,12,{only:q}),P(j,b,M,0,R,"black","cabseal",20,2,{only:q});P(e,b,M,J,1.006,"paint","cab",20,3);return}if(U===6){P(d,b,M,R,J,"black","glass6",20,12),P(p,b,M,0,R,"black","cabseal",20,2),P(e,b,M,J,1.006,"paint","cab",20,3);return}L==="g"?P(t,b,M,R,J,"black","glass"+U,20,12):P(e,b,M,R-.006,J+.006,"paint","cab",16,12),P(e,b,M,0,R,L==="g"?"black":"paint",L==="g"?"cabseal":"cab",20,2),P(e,b,M,J,1.006,"paint","cab",20,3)});{let b=L=>{let U=ct(L,1),q=ct(L,.97),j=qn(Ao(U,q)),se=(Ee(U[0],U[1])-.004-U[2])/_n(.25,j[2]),te=lu(U,j,se),ae=Fn(te[0],-.42,.02),ue=qn([ae-te[0],-te[1],0]),Ne=[te[0]+ue[0]*.05,te[1]+ue[1]*.05];return[U,te,[Ne[0],Ne[1],Ee(Ne[0],Ne[1])],ae]};e.grid((L,U)=>{let[q,j,se]=b(L);return q.map((te,ae)=>(1-U)**2*te+2*U*(1-U)*j[ae]+U*U*se[ae])},[0,Ce,160],[0,1,6],"paint","cab",xt);let M=(L,U)=>qn([-(Ee(L+.001,U)-Ee(L-.001,U))/(2*.001),-(Ee(L,U+.001)-Ee(L,U-.001))/(2*.001),1]);e.grid((L,U)=>{let[,,q,j]=b(L),se=_e(q[0],j,U),te=_e(q[1],0,U);return[se,te,Ee(se,te)]},[0,Ce,160],[0,1,8],"paint","cab",{normal:(L,U,q)=>M(q[0],q[1])})}me((b,M)=>{let L=Pn(_e(v(-1.3),We.L,b)),U=Se(_e(2.61,Ce,b));return[_e(L.x,U[0]+.016*b,M),_e(L.y,_n(0,U[1]-.01),M)]},[0,1,80],[0,1,10],"boot","paint",p),p.grid((b,M)=>{let L=Pn(_e(v(-1.3),We.L,b)),U=Se(_e(2.61,Ce,b)),q=[_e(L.x,U[0]+.016*b,_e(.1,.96,M)),_e(L.y,_n(0,U[1]-.01),_e(.1,.96,M))];return[...q,Vt(...q)-.022]},[0,1,60],[0,1,4],"cabin","bootIn",{normal:()=>[0,0,-1]}),me((b,M)=>{let L=Se(Fn(M/.7,0,1)*F*.99);return[_e(ke(M)+.001,L[0]-.06,b),M]},[0,1,6],[0,.69,20],"scuttle","black");let de=(b,M,L,U,q,j)=>{e.grid((se,te)=>{let ae=ct(Ln(_e(b,M,se)),_e(L,U,se)+te*.02),ue=_e(b,M,se)<0?-ae[1]:ae[1];return[ae[0]+.014+j,ue,ae[2]+.012]},[0,1,12],[0,1,1],"ink",q,{mirror:!1,dir:[1,0,.5]})};n||(de(.1,.56,.035,.1,"wip1",0),de(-.5,-.04,.035,.1,"wip2",0));let ie=Math.hypot(...Ao(ct(0,1),ct(0,0))),Fe=(b,M)=>{let L=Fn(M/ie,0,1),U=0,q=.62;for(let se=0;se<16;se++){let te=(U+q)/2;ct(te,L)[1]<Ln(b)?U=te:q=te}let j=ct(U,L);return Xn([j[0]+.016,b<0?-j[1]:j[1],j[2]+.012])};for(let{k:b,skin:M}of f)M.box(.085,n?.145:.17,.105,.032,"black","mirror",{at:[.5,n?.793:.872,.985],rot:[0,0,-.12],mirror:b}),M.box(.05,.12,.028,.012,"black","mstalk",{at:[.5,n?.735:.775,.92],rot:[-.35,0,0],mirror:b}),M.box(.006,n?.112:.135,.075,.003,"chrome","mglass",{at:[.459,n?.789:.868,.987],rot:[0,0,-.12],mirror:b});r1({doors:f,room:g,helm:y,spring:m,body:e,onWall:Fi,X:v,DOOR:N,top:Vt,belt:pu}),e.geo(new at(.0035,.0055,.34,6),"ink","aerial",{at:[-1.27,.62,1.07],rot:[Ie/2-0,0,0]}),i.box(1.9,1.26,.03,.01,"cabin","ifloor",{at:[-.35,0,.62]}),i.box(.34,1.22,.17,.05,"cabin","dash",{at:[.52,0,.855],rot:[0,.12,0]}),i.box(.2,.3,.06,.025,"dark","binnacle",{at:[.42,-.33,.95]});for(let b of[.33,-.33])i.box(.13,.44,.52,.055,"seat","seat"+b,{at:[-.42,b,.88],rot:[0,-.2,0]}),i.box(.1,.24,.15,.045,"seat","rest"+b,{at:[-.49,b,1.17],rot:[0,-.1,0]});i.box(.34,1.2,.24,.06,"seat","bench",{at:[-1,0,.8],rot:[0,-.3,0]}),i.geo(new Hn(.155,.016,8,32),"ink","steer",{at:[.24,-.33,.965],rot:[0,Ie/2-.4,0]}),i.box(.02,.29,.03,.008,"ink","steer",{at:[.245,-.33,.965],rot:[0,-.4,0]}),n||i.box(.03,.21,.055,.014,"dark","rearview",{at:[.2,0,1.225]});let ve=.1,Re=yr.rw,Le=[[.192,.072],[.202,.094],[.236,.106],[.268,.103],[.291,.09],[Re,.076]],pe=(b,M,L)=>[b*et(L),M,b*nt(L)],Me=(b,M,L,U={})=>{for(let q=0;q<b.length-1;q++)r.grid((j,se)=>pe(_e(b[q][0],b[q+1][0],se),_e(b[q][1],b[q+1][1],se),j),[0,2*Ie,56],[0,1,1],M,L,{mirror:!1,normal:U.normal?(j,se)=>U.normal(j,q,se):void 0,dir:U.dir??(j=>[et(j),.8,nt(j)])})},Ve=fu(Le.map(([b,M])=>[b,M]));for(let b of[1,-1])r.grid((M,L)=>pe(L,Ve(L)*b,M),[0,2*Ie,64],Ro(.192,Re,12),"tyre","tyreS",{mirror:!1,dir:M=>[et(M)*.3,b,nt(M)*.3]});[[-.076,-.046],[-.036,-.004],[.004,.036],[.046,.076]].forEach(([b,M],L)=>r.grid((U,q)=>pe(Re,q,U),[0,2*Ie,72],[b,M,1],"tyre","rib"+L,{mirror:!1,dir:U=>[et(U),0,nt(U)]})),r.grid((b,M)=>pe(Re-.01,M,b),[0,2*Ie,64],[-.076,.076,1],"ink","groove",{mirror:!1,dir:b=>[et(b),0,nt(b)]});for(let b=0;b<40;b++)for(let[M,L,U]of[[-.076,-.05,.05],[.05,.076,-.05]]){let q=2*Ie*b/40;r.grid((j,se)=>pe(Re+.0012,se,q+j+U*(se-M)/(L-M)),[0,.028,1],[M,L,1],"ink","groove",{mirror:!1,dir:[et(q),0,nt(q)]})}Me([[.196,.08],[.188,.086],[.176,.08],[.17,.04]],"chrome","lipr",{dir:b=>[-et(b)*.2,1,-nt(b)*.2]}),Me([[.172,.04],[.172,-.05]],"dark","barrel",{dir:b=>[-et(b),0,-nt(b)]}),r.grid((b,M)=>pe(M,-.01,b),[0,2*Ie,40],[.01,.19,1],"dark","disc",{mirror:!1,dir:[0,1,0]}),r.grid((b,M)=>pe(M,-.09,b),[0,2*Ie,40],[.01,.2,1],"dark","disc",{mirror:!1,dir:[0,-1,0]});for(let b=0;b<8;b++){let M=2*Ie*b/8+Ie/8,L=et(M),U=nt(M),q=(te,ae,ue)=>[te*L-ae*U,ue,te*U+ae*L],j=te=>_e(.03,.019,pr(.04,.12,te))+.01*pr(.13,.172,te),se=te=>_e(.07,.058,pr(.03,.1,te))+.012*pr(.12,.172,te);r.grid((te,ae)=>q(te,ae*j(te),se(te)),[.03,.174,12],[-1,1,1],"gun","spoke",{mirror:!1,dir:[0,1,0]});for(let te of[1,-1])r.grid((ae,ue)=>q(ae,te*j(ae),_e(se(ae),.015,ue)),[.073,.174,12],[0,1,1],"gun","spokeS",{mirror:!1,dir:[-U*te,-0,L*te]})}Me([[.052,.066],[.05,.076],[.04,.08]],"gun","hub"),Me([[.036,.078],[.034,.092],[.02,.096],[5e-4,.097]],"black","cap",{dir:b=>[et(b)*.3,1,nt(b)*.3]}),Me([[.04,.08],[.036,.08]],"gun","hub",{dir:[0,1,0]});let be=.7,$e=(I+E)/2,z=Vt(S,$e)-.012,ge=b=>We.frontY(b),xe=.003,Te=I+xe,fe=E-xe,ce=.3,Ae=Q;me((b,M)=>[_e(S+xe,Pn(Ae(M)).x,b),M],[0,1,16],[Te,fe,10],"lid","carbon",s),s.grid((b,M)=>{let L=As(Ae(b),M);return[L[0],b,L[2]]},[Te,fe,12],[0,Ie/2,6],"carbon","lid",{dir:[1,0,1]});let Xe=[-nt(be),0,-et(be)],mt=[et(be),0,-nt(be)],Yt=(b=>{let M=As(Ae(b),0);return[M[0]-.014,b,M[2]]})(fe),dn=[Yt[0],Te,Yt[2]],li=(b,M,L=0)=>lu(lu(fr(dn,Yt,b),Xe,M*ce),mt,L);for(let[b,M,L]of[[Te,0,-1],[fe,1,1]]){let U=Ae(b),q=Pn(U).x,j=Yn(q,Yt[0]),se=te=>{let ae=_e(S+xe,q,te);return[ae,b,Vt(ae,b)]};s.grid((te,ae)=>{let ue=se(te);return[ue[0],b,ue[2]-ae*.026]},[0,1,12],[0,1,1],"carbon","lidS",{mirror:!0,dir:[0,L,0]}),s.grid((te,ae)=>{let ue=se(te*(j-S-xe)/(q-S-xe)),Ne=fr([S+.03,b,z-.05],li(M,1),te),Je=te>.9?fr([ue[0],b,ue[2]-.026],li(M,.02),(te-.9)/.1):[ue[0],b,ue[2]-.026];return fr(Je,Ne,ae)},[0,1,20],[0,1,1],"black","podS",{mirror:!0,dir:[0,L,0]})}s.grid((b,M)=>{let L=_e(Te,fe,b),U=As(Ae(L),0);return fr([U[0],L,U[2]],li(b,0),M)},[0,1,12],[0,1,1],"black","visor",{dir:Xe}),s.grid((b,M)=>li(b,M),[0,1,1],[0,1,1],"black","podF",{dir:mt}),s.grid((b,M)=>fr(li(b,1),[S+.03,_e(Te,fe,b),z-.05],M),[0,1,1],[0,1,1],"dark","podB",{dir:[0,0,-1]});let hi=xr(Yt[0]-dn[0],Yt[1]-dn[1]),Hr=(b,M,L,U)=>{let q=et(U),j=nt(U),se=5.5,te=(Ln(q/1)**se+Ln(j/1)**se)**(-1/se);return[q*te*b,j*te*M]},zi=(b,M,L,U,q,j,se,te,ae=1)=>s.grid((ue,Ne)=>{let Je=Hr(_e(b,U,Ne),_e(M,q,Ne),0,ue);return li(.5+Je[0]/hi,.425+Je[1]/ce,_e(L,j,Ne))},[0,2*Ie,72],[0,1,ae],se,te,{dir:mt}),Dn=hi/2,fn=.122,[vi,jn]=n?[.74,.66]:[.77,.73];zi(Dn*.985,fn*.985,0,Dn*.965,fn*.955,.02,"black","bez"),zi(Dn*.965,fn*.955,.02,Dn*(vi+.03),fn*(jn+.03),.02,"black","bez"),zi(Dn*(vi+.03),fn*(jn+.03),.02,Dn*vi,fn*jn,.004,"dark","bezin"),zi(Dn*vi,fn*jn,.004,Dn*(vi-.13),fn*(jn-.14),.012,"lensrim","lensO",3),zi(Dn*(vi-.13),fn*(jn-.14),.012,0,0,.018,"lens","lensO",10),((b,M,L)=>{for(let U=0;U<b.length-1;U++)o.grid((q,j)=>{let se=_e(b[U][0],b[U+1][0],j),te=_e(b[U][1],b[U+1][1],j);return[se*et(q),se*nt(q),te]},[0,2*Ie,24],[0,1,1],M,L,{mirror:!1,dir:q=>[et(q),nt(q),.2]})})([[n?.0021:.0012,0],[n?.0021:.0012,-.075]],"ink","string"),o.geo(new an(.027,20,16),"white","head",{at:[0,0,-.098]}),o.grid((b,M)=>{let L=_e(.01,.034+.005*et(6*b),M);return[L*et(b),L*nt(b),-.12-.052*M+.006*et(6*b)*M]},[0,2*Ie,60],[0,1,6],"white","skirt",{mirror:!1,dir:b=>[et(b),nt(b),0]});for(let b of[.01,-.01])for(let M of[1])(n?a:o).geo(new an(.0042,8,8),"ink","eye",{at:[.0245*M,b,n?.003:-.095]});let Vr=.0274,$o=(b,M)=>[Jc(Vr*Vr-b*b-M*M),b,M],Zo={mirror:!1,normal:(b,M,L)=>qn(L)},Jo=new Ue;Jo.grid((b,M)=>{let L=9e-4+.0089*b/(3.3*Ie)+_e(-.0015,.0015,M)*Yn(1,.35+b);return $o(L*et(b),L*nt(b))},[0,3.3*Ie,60],[0,1,1],"ink","eye",Zo);let Ko=new Ue;Ko.grid((b,M)=>$o(b,-.0165+.0017*nt(b/.0068*1.5*Ie)+_e(-.0014,.0014,M)),[-.0068,.0068,24],[0,1,1],"ink","eye",Zo);let Qo=new Ue;Qo.box(.03,.235,.06,.018,"cabin","rearview",{mirror:!1});let Bs=(b,M,L,U,q)=>{let j=new Ue;j.grid(n&&U==="door"?(se,te)=>Xn(b(se,te)):b,M,L,"white","decal",{mirror:!1,dir:q}),h.push({name:U,geo:j.build()})},C=(b,M,L)=>{let U=We.frontY(Ln(b));return[Fi(U,M,L)[0],b,M]};n||Bs((b,M)=>C(b,M,.0605),[-.17,.17,12],[.448,.516,1],"name",[1,0,0]),Bs((b,M)=>[mr+.0965,b,M],[-.166,.166,1],[.229,.395,1],"plateF",[1,0,0]),Bs((b,M)=>[el-.0325,-b,M],[-.166,.166,1],[.617,.783,1],"plateB",[-1,0,0]),Bs((b,M)=>{let L=Fi(v(b),M,.003);return[L[0],-L[1],L[2]]},[-.3,.58,24],[.612,.731,6],"door",[0,-1,0]);let W=new Ue;if(W.grid((b,M)=>{let L=We.at(b),U=We.nrm(b),q=.1*U[0]*U[0];return[_e(L[0]+U[0]*q,Fn(L[0],-1.2,1.2),M),(L[1]+U[1]*q)*(1-M),.2]},[0,We.L,80],[0,1,1],"dark","under",{dir:[0,0,1]}),n){let b=M=>{let{p:L,n:U}=M;for(let q=0;q<L.length;q+=3){let j=Ln(L[q+1])>.18?1/Gf:1,se=L[q+2]>Qc?1/Wf:1,te=qn([U[q],U[q+1]*j,U[q+2]*se]);[L[q],L[q+1],L[q+2]]=Xn([L[q],L[q+1],L[q+2]]),[U[q],U[q+1],U[q+2]]=te}return M};[W,e,t,s,c,l,p,d,g,...f.flatMap(M=>[M.skin,M.glass])].forEach(b)}return{hinges:{door:[1,-1].map(b=>Xn([N[0]-.004,b*(nl(N[0])-.03),.6])),hatch:Xn([-.7,0,1.3]),helm:Xn(jc)},doors:f.map(b=>({k:b.k,skin:b.skin.build(),glass:b.glass.build()})),hatch:p.build(),hatchGlass:d.build(),room:g.build(),helm:y.build(),spring:m.build(),hood:c.build(),bay:l.build(),stay:u.build(),hoodHinge:[.8,0,Vt(.8,0)-.012],roofZ:(b,M=0)=>Xn([b,M,Ee(b,M)])[2],under:W.build(),body:e.build(),glass:t.build(),inner:i.build(),pod:s.build(),wheel:r.build(),doll:o.build(),eyes:n?a.build():null,swirl:Jo.build(),mouth:Ko.build(),pane:Fe,view:Qo.build(),decals:h,hinge:[S,0,z],open:be,hang:[.19,0,1.205],dim:yr,ids:du,lamp:[1,-1].map(b=>{let M=li(.5,.425,.03),L=n?Xn(M):M;return[L[0]-S,L[1]*b,L[2]-z]})}}function i1({hood:n,bay:e,stay:t,P0:i,P1:s,HX:r,cowl:o,frontX:a,zAt:c}){let u={mirror:!0},h=(A,I,E=.024)=>[A,I,c(A,I)-E],p=(A,I,E)=>qn([0,0,-1]);n.grid((A,I)=>h(_e(o(I)+.01,a(I)-.03,A),I),[0,1,30],[0,i-.002,14],"cabin","lining",{normal:p}),n.grid((A,I)=>h(_e(o(I)+.01,r-.01,A),I),[0,1,20],[i-.004,s-.004,8],"cabin","lining",{normal:p});let d=[];for(let A=0;A<=24;A++){let I=s*A/24;d.push([o(I),I])}for(let A=1;A<=16;A++)d.push([_e(o(s),r,A/16),s]);for(let A=1;A<=6;A++)d.push([r,_e(s,i,A/6)]);for(let A=1;A<=12;A++)d.push([_e(r,a(i),A/12),i]);for(let A=1;A<=16;A++){let I=i*(1-A/16);d.push([a(I)+.004,I])}let g=A=>{let I=Yn(d.length-2,Math.floor(A)),E=A-I;return[_e(d[I][0],d[I+1][0],E),_e(d[I][1],d[I+1][1],E)]};n.grid((A,I)=>{let[E,S]=g(A);return h(E,S,I*.024)},Ro(0,d.length-1,(d.length-1)*2),[0,1,1],"carbon","bonnetE",{dir:A=>{let[I,E]=g(A);return[I-1.15,E*1.6,0]}});let y=(A,I,E)=>{let S=qn([I[0]-A[0],I[1]-A[1]]),D=[-S[1],S[0]],O=(X,N,K)=>{let Q=_e(A[0],I[0],X)+D[0]*E*N,oe=_e(A[1],I[1],X)+D[1]*E*N;return h(Q,oe,.024+K)};n.grid((X,N)=>O(X,N,.02),[0,1,14],[-1,1,2],"carbon","rib",{normal:p,...u});for(let X of[-1,1])n.grid((N,K)=>O(N,X,K),[0,1,14],[0,.02,1],"carbon","rib",{dir:[D[0]*X,D[1]*X,0],...u})};y([.93,.5],[1.6,.1],.034),y([.9,.02],[.9,.56],.03),y([1.32,0],[1.32,.6],.026),n.box(.05,.1,.03,.008,"chrome","catch",{at:[1.66,0,c(1.66,0)-.024-.018]});let m=s-.02,f=.5,_=.86,v=1.62,x=r-.02;e.poly([[_,0,f],[x,0,f],[x,m,f],[_,m,f]],"dark","bay",[0,0,1]),e.poly([[x,0,f],[v,0,f],[v,i-.02,f],[x,i-.02,f]],"dark","bay",[0,0,1]),e.poly([[_,0,f],[_,m,f],[_,m,c(_,m)-.03],[_,0,c(_,0)-.03]],"dark","bay",[1,0,0]),e.poly([[_,m,f],[x,m,f],[x,m,c(x,m)-.035],[_,m,c(_,m)-.035]],"dark","bay",[0,-1,0]),e.poly([[v,0,f],[v,i-.02,f],[v,i-.02,.7],[v,0,.7]],"dark","bay",[-1,0,0]);let T={mirror:!1},w=(A,I,E,S,D,O,X,N)=>e.box(A,I,E,S,D,O,{at:X,rot:N});w(.5,.3,.16,.02,"gun","block",[1.12,.02,.6]),w(.46,.085,.075,.022,"red","cam",[1.12,.085,.715]),w(.46,.085,.075,.022,"red","camB",[1.12,-.055,.715]),w(.44,.045,.05,.01,"black","plugs",[1.12,.015,.7]),e.geo(new at(.022,.022,.02,14),"black","oil",{at:[1.26,.085,.76],rot:[Ie/2,0,0]}),w(.05,.74,.1,.012,"black","rad",[1.56,0,.655]),e.geo(new at(.024,.024,.022,14),"chrome","radcap",{at:[1.56,.12,.715],rot:[Ie/2,0,0]});for(let A of[.5,-.5])e.geo(new at(.075,.085,.07,24),"paint","tower"+A,{at:[1.1,A,.715],rot:[Ie/2,0,0]}),e.geo(new at(.026,.026,.03,14),"chrome","strut"+A,{at:[1.1,A,.76],rot:[Ie/2,0,0]});e.geo(new at(.014,.014,1,10),"yellow","brace",{at:[1.1,0,.775]}),e.geo(new at(.085,.085,.06,28),"steel","filter",{at:[1.36,-.36,.69],rot:[Ie/2,0,0]}),w(.17,.13,.13,.012,"black","battery",[.97,-.5,.66]),w(.1,.11,.12,.02,"white","washer",[1.34,.4,.66]),t.geo(new at(.0085,.0085,.6,8),"chrome","stay",{at:[.3,0,0],rot:[0,0,Ie/2]})}var jc=[.33,-.335,.8],s1=.42;function r1({doors:n,room:e,helm:t,spring:i,body:s,onWall:r,X:o,DOOR:a,top:c,belt:l}){let u={mirror:!1},h=(x,T,w,A,I,E,S,D,O=!1)=>e.box(x,T,w,A,I,E,{at:S,rot:D,mirror:O}),[p,d]=a;for(let{k:x,skin:T}of n){let w=I=>l(I)-.012;T.grid((I,E)=>r(o(I),_e(.2,w(I),E),-.055),[p-.012,d+.012,12],[0,1,8],"cabin","dcard",{only:x,dir:[0,-1,0]});for(let I of[p-.012,d+.012])T.grid((E,S)=>r(o(I),_e(.2,w(I),E),-S),[0,1,8],[0,.055,1],"black","dedge",{only:x,dir:[I>0?1:-1,0,0]});T.grid((I,E)=>r(o(I),.2,-E),[p-.012,d+.012,12],[0,.055,1],"black","dedge",{only:x,dir:[0,0,-1]}),T.box(.46,.06,.05,.018,"seat","darm",{at:[.1,.715,.64],mirror:x}),T.box(.62,.026,.11,.01,"black","dpocket",{at:[.12,.735,.33],mirror:x}),T.box(.07,.02,.03,.008,"chrome","dpull",{at:[.4,.735,.76],mirror:x})}for(let[x,T]of[[p+.004,-1],[d-.004,1]])e.grid((w,A)=>r(o(x),_e(.2,l(x)-.02,w),-.012-A),[0,1,8],[0,.16,1],"black","jamb",{dir:[T,0,0]});h(1.1,.13,.08,.012,"paint","isill",[.13,.69,.235],void 0,!0),e.poly([[.95,0,.262],[.95,.7,.262],[-1.12,.7,.262],[-1.12,0,.262]],"dark","ifloor",[0,0,1]),e.poly([[.8,0,.262],[.8,.7,.262],[.8,.7,.84],[.8,0,.84]],"dark","ifire",[-1,0,0]),e.poly([[-.4,.7,.262],[-1.12,.7,.262],[-1.12,.7,.86],[-.4,.7,.86]],"cabin","iquarter",[0,-1,0]),h(1.45,.19,.15,.04,"cabin","tunnel",[.02,0,.33]);for(let x of[.335,-.335]){h(.52,.45,.15,.05,"seat","squab"+x,[.02,x,.4],[0,-.1,0]),h(.44,.25,.03,.012,"red","squabM"+x,[.03,x,.474],[0,-.1,0]);for(let T of[1,-1])h(.46,.08,.08,.032,"seat","bol"+x+T,[.02,x+.185*T,.48],[0,-.1,0]);h(.14,.45,.6,.055,"seat","backr"+x,[-.3,x,.7],[0,-.22,0]),h(.03,.25,.48,.012,"red","backM"+x,[-.226,x,.7],[0,-.22,0]);for(let T of[1,-1])h(.09,.075,.43,.032,"seat","bolb"+x+T,[-.236,x+.185*T,.7],[0,-.22,0]);h(.095,.25,.15,.045,"seat","headr"+x,[-.4,x,1.09],[0,-.18,0])}h(.4,1.24,.15,.05,"seat","bench",[-.74,0,.42],[0,-.08,0]),h(.12,1.24,.52,.05,"seat","benchB",[-.985,0,.68],[0,-.3,0]),h(.32,1.34,.19,.055,"cabin","dash",[.6,0,.77],[0,.1,0]),h(.16,.36,.08,.03,"black","binn",[.5,-.335,.885],[0,.1,0]);for(let x of[-.255,-.335,-.415])e.geo(new at(.03,.03,.012,24),"white","dial"+x,{at:[.418,x,.88],rot:[0,0,Ie/2+.1]});h(.12,.22,.3,.02,"black","stack",[.455,0,.64],[0,.12,0]),h(.012,.17,.05,.004,"steel","radio",[.392,0,.72],[0,.12,0]);for(let x of[.05,0,-.05])e.geo(new at(.015,.015,.02,16),"chrome","knob"+x,{at:[.402,x,.64],rot:[0,0,Ie/2]});e.geo(new ir(.055,.07,20),"black","gaiter",{at:[.2,0,.435],rot:[Ie/2,0,0]}),e.geo(new at(.0085,.0085,.17,10),"chrome","lever",{at:[.19,0,.52],rot:[Ie/2,0,-.1]}),e.geo(new an(.03,20,14),"white","gearknob",{at:[.182,0,.612]}),h(.12,.022,.024,.008,"black","hbrake",[-.06,.055,.455],[0,-.32,0]),e.geo(new at(.018,.018,.26,12),"black","column",{at:[jc[0]+.12,jc[1],jc[2]-.05],rot:[0,0,Ie/2+s1*.9]}),e.box(.012,.085,.165,.005,"black","phone",{at:[-.15,.335,.59],rot:[0,-.24,0]}),e.box(.006,.073,.148,.003,"yellow","phoneS",{at:[-.142,.335,.591],rot:[0,-.24,0]}),t.geo(new Hn(.17,.0165,12,48),"black","hrim",{rot:[0,Ie/2,0]}),t.geo(new at(.044,.05,.034,24),"black","hhub",{rot:[0,0,Ie/2]}),t.geo(new at(.026,.026,.01,20),"yellow","hhorn",{at:[-.021,0,0],rot:[0,0,Ie/2]});for(let x of[Ie/2,Ie*7/6,Ie*11/6])t.box(.01,.13,.03,.004,"steel","hspoke",{at:[0,.1*et(x+Ie),.1*nt(x+Ie)],rot:[x+Ie,0,0]});t.box(.012,.036,.02,.004,"red","htop",{at:[-.012,0,.17]});let g=.7,y=-.86,m=-1.6,f=.56;e.poly([[y,0,g],[y,f,g],[m,f,g],[m,0,g]],"cabin","tfloor",[0,0,1]),e.poly([[y,f,g],[m,f,g],[m,f,.87],[y,f,.88]],"dark","tside",[0,-1,0]),e.poly([[m,0,g],[m,f,g],[m,f,.86],[m,0,.87]],"dark","tback",[1,0,0]);let _=(x,T,w,A,I,E,S,D,O)=>{e.box(A,I,E,.006,D,O,{at:[x,T,w+E/2],rot:[0,0,S]}),e.box(A-.01,I-.012,E-.014,.002,"white",O+"p",{at:[x-.008*et(S),T-.008*nt(S),w+E/2],rot:[0,0,S]})},v=g;for(let[x,T,w,A]of[["blue",.046,.06,.25],["red",.036,-.1,.23],["yellow",.05,.14,.24],["leaf",.032,-.03,.215],["hide",.042,.2,.225]])_(-1.29,.27,v,A,.175,T,w+Ie/2,x,"bk"+x),v+=T;v=g;for(let[x,T,w,A]of[["hide",.044,-.18,.24],["blue",.036,.05,.225],["pink",.04,-.12,.215]])_(-1.27,-.31,v,A,.17,T,w+Ie/2,x,"bl"+x),v+=T;{let x=[-1.31,-.02,g+.012];for(let T of[1,-1])e.grid((w,A)=>[x[0]+(A-.5)*.235,x[1]+T*w*.165,x[2]+.03*nt(Yn(1,w*1.15)*Ie)**.8+.006],[0,1,12],[0,1,1],"white","open"+T,{...u,dir:[0,0,1]});e.box(.25,.345,.012,.004,"blue","openC",{at:[x[0],x[1],x[2]]});for(let T of[1,-1])for(let w=0;w<6;w++)e.grid((A,I)=>[x[0]-.08+w*.031+I*.005,x[1]+T*_e(.03,.14,A),x[2]+.03*nt(Yn(1,_e(.03,.14,A)/.165*1.15)*Ie)**.8+.009],[0,1,8],[0,1,1],"steel","print",{...u,dir:[0,0,1]})}{let x=[-1.02,-.02,g];e.geo(new at(.052,.058,.026,24),"black","lant",{at:[x[0],x[1],x[2]+.013],rot:[Ie/2,0,0]}),e.geo(new at(.044,.044,.11,24),"lensrim","lantG",{at:[x[0],x[1],x[2]+.08],rot:[Ie/2,0,0]}),e.geo(new ir(.06,.05,24),"black","lantT",{at:[x[0],x[1],x[2]+.16],rot:[Ie/2,0,0]}),e.geo(new Hn(.04,.005,8,24),"black","lantH",{at:[x[0],x[1],x[2]+.205]})}{let x=Array.from({length:301},(T,w)=>{let A=w/300,I=A*12*2*Ie;return new B(.078*et(I),.078*nt(I),.3*A)});i.geo(new Ii(new zn(x),420,.0105,8),"yellow","coil"),i.geo(new at(.027,.027,.2,16),"red","damper",{at:[0,0,.08],rot:[Ie/2,0,0]}),i.geo(new at(.013,.013,.16,12),"chrome","damperR",{at:[0,0,.2],rot:[Ie/2,0,0]})}}var il=!0,Io=n=>new B(...[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255)),qf=ki.length,o1=ki.flatMap(n=>tl[n].slice(0,3).map(Io)),a1=ki.map(n=>tl[n][3]),c1=new B(-.46,.74,.5).normalize(),gu={uTone:{value:o1},uGloss:{value:a1},uSun:{value:c1},uLamp:{value:1},uBlink:{value:0}},Ft=n=>ki.indexOf(n),yu=`#ifdef CASE
uniform mat3 uTrue; // the case is slid across the picture, which skews it; it's lit as it really lies
#endif

attribute float aMat, aId; flat varying int vMat; flat varying float vId; varying vec3 vN, vP, vL; varying vec2 vUv;
void main(){ vL=position; vMat=int(aMat+.5); vId=aId; vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; 
  #ifdef CASE
  vN=uTrue*normal;
  #else
  vN=mat3(modelMatrix)*normal;
  #endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,_r=`
flat varying int vMat; flat varying float vId; varying vec3 vN, vP, vL; varying vec2 vUv;
uniform vec3 uTone[${qf*3}]; uniform float uGloss[${qf}]; uniform vec3 uSun; uniform float uLamp,uBlink;
float cut(float v,float at){ float w=max(fwidth(v)*.75,1e-4); return smoothstep(at-w,at+w,v); }
void main(){
  vec3 N=normalize(vN), E=normalize(cameraPosition-vP);
  #ifdef SOFT
  if(vMat==HOOD||vMat==GRASS){ if(dot(N,E)<0.) N=-N; } else
  #endif
  if(!gl_FrontFacing && dot(N,E)<-.12){ gl_FragColor=vec4(.075,.055,.155,1.); return; } // insides are dark
  float d=dot(N,uSun);
  vec3 col=mix(uTone[vMat*3+2],uTone[vMat*3+1],cut(d,.06));
  col=mix(col,uTone[vMat*3],vMat==0?cut(d,.90)*(1.-cut(N.y,.95)):cut(d,.80));
  #ifdef SOFT
  // the home page is painted, not cut out: the same three tones, with the edges between them breathed on
  {
    vec3 t0=uTone[vMat*3], t1=uTone[vMat*3+1], t2=uTone[vMat*3+2];
    float a=mix(smoothstep(-.45,.42,d),cut(d,.0),.35), hi=mix(smoothstep(.52,1.,d),cut(d,.86),.35);
    col=mix(mix(t2,t1,a),t0,hi*.9);
    if(vMat==POLE||vMat==COLLAR||vMat==HAZARD||vMat==TAR){ if(abs(N.y)<.4){ // round things: a dark side, a lit band, a thin turn-away
      float q=N.x; col=mix(t1,t2,smoothstep(.40,.62,q)); col=mix(col,t2,(1.-smoothstep(-.97,-.86,q))*.55);
      col=mix(col,t0,smoothstep(-.60,-.54,q)*(1.-smoothstep(-.26,-.20,q))*(vMat==TAR?.6:.95)); col=mix(col,t0,smoothstep(-.12,-.08,q)*(1.-smoothstep(.0,.04,q))*(vMat==TAR?.2:.4));
      if(vMat==POLE) col*=mix(1.,.90,.5*(1.-smoothstep(.0,.5,vP.y)));
    } }
    if(vMat==PAINT){
      float up=smoothstep(.55,.9,N.y);
      if(vL.x>.72 && vL.x<1.78){ // sky lying across the bonnet, and the crease that runs down each side of it
        float x=vL.x+.05*abs(vL.y);
        float b=.9*(smoothstep(.96,.90,x))+.42*smoothstep(1.09,1.11,x)*smoothstep(1.20,1.18,x)+.30*smoothstep(1.36,1.38,x)*smoothstep(1.44,1.42,x);
        col=mix(col,vec3(.835,.80,.935),b*up*.8);
        float t=(vL.x-.78)/.68, y0=mix(.255,.385,pow(clamp(t,0.,1.),1.35)), e=abs(abs(vL.y)-y0), w=fwidth(vL.y)*.8+.0016;
        float in1=smoothstep(.0,.06,t)*smoothstep(1.,.62,t);
        col=mix(col,vec3(.64,.575,.82),(1.-smoothstep(w,w*2.2,e))*up*in1*.85);
        col=mix(col,vec3(1.),smoothstep(w*2.,w*3.,abs(vL.y)-y0)*(1.-smoothstep(w*3.,w*3.+.030,abs(vL.y)-y0))*up*in1*.9);
      }
      col=mix(col,t2,(1.-up)*smoothstep(.75,.52,vL.z)*.35);
    }
    if(vMat==BLACK){
      float up=smoothstep(.30,.92,N.y);
      col*=.86+.26*smoothstep(.17,.60,vL.z);
      col=mix(col,vec3(.545,.475,.715),up*.80);
      vec3 R=reflect(-E,N); float k=R.y*1.0+R.x*.25;
      col=mix(col,vec3(.40,.33,.575),smoothstep(.03,.06,k)*smoothstep(.20,.13,k)*.55*(1.-up));
      // the lamp above spills onto the bumper
      float l=min(length((vL.xy-vec2(1.80,.59))*vec2(1.,.62)),length((vL.xy-vec2(1.80,-.59))*vec2(1.,.62)));
      col+=vec3(.42,.27,.06)*uLamp*exp(-l*l/.012)*smoothstep(.5,.58,vL.z)*(.25+up)*float(SPILL);
    }
    if(vMat==TYRE){ col=mix(col,t0,smoothstep(-.9,-.3,N.x)*(1.-smoothstep(-.25,.1,N.x))*.35); col*=.80+.26*smoothstep(.0,.5,vP.y); }
    if(vMat==CARBON){ // dark and glossy: the sky lies across it in two soft bands, and it's darker towards the edges
      float up=smoothstep(.45,.95,N.y), k=vP.x*.55-vP.z*.75;
      col=mix(col,vec3(.475,.400,.660),up*.55); vec3 R=reflect(-E,N); float r=R.x*.9+R.y*.7;
      col=mix(col,vec3(.66,.58,.84),up*.55*(smoothstep(.30,.36,r)*smoothstep(.62,.50,r))); col=mix(col,vec3(.80,.73,.95),up*.35*smoothstep(.17,.19,r)*smoothstep(.25,.23,r));
    }
    if(vMat==WARN){ float w=fract((vL.x+vL.y+vL.z*1.0)*6.2), e=fwidth((vL.x+vL.y+vL.z)*6.2); col=mix(col,vec3(.090,.070,.170),smoothstep(.5-e,.5+e,w)*(1.-smoothstep(1.-e,1.,w))); }
    if(vMat==LEAF||vMat==ROCK||vMat==STONE) col=mix(col,t2,smoothstep(.25,-.55,N.y)*.45);
    if(vMat==FUR||vMat==GINGER){ col=mix(t1,t0,smoothstep(.0,.85,d)); col=mix(col,t2,smoothstep(.10,-.75,d)*.85); }
    if(vMat==HOUSE) col=mix(col,t0,.25*smoothstep(-.2,.2,vL.z));
    if(vMat==HOOD){ col=mix(t0,t1,smoothstep(.35,-.05,d)); col=mix(col,t2,smoothstep(-.35,-.95,d)*.75); }
    if(vMat==GRASS) col=mix(t2,t0,smoothstep(.0,.20,vP.y));
    if(vMat==AMBER||vMat==CLEAR) col=mix(col,t0,.35*smoothstep(.0,.05,sin(vL.y*34.)));
    if(vMat==AMBER && vL.x>1.2) col=mix(col,uBlink>0.?mix(vec3(1.,.985,.80),vec3(1.,.86,.40),smoothstep(.0,.9,abs(sin(vL.y*34.)))*.4):t2,abs(uBlink)*(uBlink>0.?1.:.55)); // the turn signals
  }
  #endif
  float g=uGloss[vMat];
  #ifdef SOFT
  if(vMat==PAINT||vMat==HOUSE) g=0.;
  #endif
  if(g>0.){ // hard-edged shine that slides as it turns
    vec3 R=reflect(-E,N); float s=dot(R,uSun);
    col=mix(col,vec3(1.),cut(s,.985)*g*.92);
  }
  if(vMat==${ki.indexOf("lens")}||vMat==${ki.indexOf("lensrim")}){ vec3 off=vMat==${ki.indexOf("lens")}?vec3(.80,.77,.92):vec3(.62,.58,.80); vec3 lit=uTone[vMat*3+1];
  #ifdef SOFT
  lit=vMat==LENS?mix(vec3(1.,.905,.62),vec3(1.,.995,.95),smoothstep(.0,.75,vUv.y)):mix(vec3(.93,.60,.24),vec3(1.,.885,.58),smoothstep(.0,1.,vUv.y));
  #endif
  col=mix(off*(.82+.18*cut(d,.06)),lit,uLamp); }
  #ifdef LID
  if(vMat==PAINT) col=mix(col,vec3(.063,.047,.125),step(.5,uLamp)); // from the street the raised lid is seen edge-on: just a line
  #endif
  gl_FragColor=vec4(col,1.);
}`,l1=il?`
flat varying int vMat; flat varying float vId; varying vec3 vN, vP; varying vec2 vUv;
void main(){ // dark glass with the sky leaning across it
  vec3 N=normalize(vN), E=normalize(cameraPosition-vP), R=reflect(-E,N);
  float k=vP.x*1.0-(vP.y-1.)*.78+(R.x-.0)*.22, y=smoothstep(.85,1.30,vP.y);
  vec3 col=mix(vec3(.262,.195,.435),vec3(.150,.105,.270),y*.75+.25*smoothstep(-.7,.3,vP.x));
  float s=smoothstep(-.545,-.538,k)*smoothstep(-.335,-.342,k), t=smoothstep(-.70,-.694,k)*smoothstep(-.640,-.646,k), u=smoothstep(.26,.267,k)*smoothstep(.40,.393,k);
  col=mix(col,vec3(.415,.325,.640),max(max(s,t*.8),u*.8)*(.72+.28*(1.-y)));
  gl_FragColor=vec4(col,1.)*.87; // the street shows through, just
}`:`
flat varying int vMat; flat varying float vId; varying vec3 vN, vP; varying vec2 vUv; uniform vec3 uSun;
float cut(float v,float at){ float w=max(fwidth(v)*.75,1e-4); return smoothstep(at-w,at+w,v); }
float bar(float v,float a,float b){ return cut(v,a)*(1.-cut(v,b)); }
void main(){
  vec3 N=normalize(vN), E=normalize(cameraPosition-vP), R=reflect(-E,N);
  float d=dot(N,uSun);
  vec3 col=mix(vec3(.155,.115,.300),vec3(.235,.185,.440),cut(d,.35));
  float a=.60;
  float k=R.x*.9+R.y*.55+R.z*.12+vP.x*.42-vP.y*.30;   // leaning bands of sky
  float s=max(bar(k,.10,.30),bar(k,.36,.42)); s=max(s,bar(k,-.62,-.50));
  col=mix(col,vec3(.46,.39,.74),s*.85); a=mix(a,.74,s);
  gl_FragColor=vec4(col*a,a);
}`,$f="uniform float uSide; flat varying int vMat; flat varying float vId; varying vec3 vN, vP; varying vec2 vUv; void main(){ gl_FragColor=vec4(vId, 1./gl_FragCoord.w, 0., uSide); }",h1="uniform vec3 uCol; void main(){ gl_FragColor=vec4(uCol,1.); }",vr=il?{SOFT:1,HOOD:Ft("hood"),GRASS:Ft("grass"),POLE:Ft("pole"),COLLAR:Ft("collar"),HAZARD:Ft("hazard"),TAR:Ft("tar"),PAINT:Ft("paint"),BLACK:Ft("black"),TYRE:Ft("tyre"),HOUSE:Ft("house"),AMBER:Ft("amber"),CLEAR:Ft("clear"),LENS:Ft("lens"),CARBON:Ft("carbon"),WARN:Ft("warn"),LEAF:Ft("leaf"),ROCK:Ft("rock"),STONE:Ft("stone"),FUR:Ft("fur"),GINGER:Ft("ginger")}:{},$n=(n,e={},t={})=>new Kt({vertexShader:yu,fragmentShader:n,uniforms:{...gu,uSide:{value:0},...t},side:Vn,...e}),sl={transparent:!0,blending:yo,blendSrc:rr,blendDst:Js},rl=$n(_r,{defines:{...vr,SPILL:1}}),xu=$n(l1,{...sl,side:gn,depthWrite:!1}),IS=$n(h1,{depthTest:!1,depthWrite:!1},{uCol:{value:Io("#9184cf")}}),PS=$n(_r,{defines:{...vr,SPILL:0}}),Zf=il?$n("void main(){ gl_FragColor=vec4(60.,1./gl_FragCoord.w,0.,1.); }",{transparent:!0,blending:ln,depthWrite:!1,side:gn}):$n("void main(){ gl_FragColor=vec4(0.,0.,1.,0.); }",{transparent:!0,blending:yo,blendSrc:rr,blendDst:rr,depthWrite:!1}),LS={defines:{...vr,SPILL:0,CASE:1}},Yf=il?{defines:{...vr,SPILL:0,LID:1}}:{},_u=[$n(_r,Yf,{uLamp:{value:1}}),$n(_r,Yf,{uLamp:{value:1}})];it.enabled=!1;var{PI:u1,sin:Jf,cos:Kf,min:Qf,max:jf,atan:d1,round:ol,sqrt:f1}=Math,vu=(n,e,t)=>Qf(t,jf(e,n)),yi=10.5;function ep({canvas:n,pitch:e=.13}){let t=new Wc({canvas:n,alpha:!0,antialias:!1,depth:!1,powerPreference:"default"});t.outputColorSpace=Ri,t.autoClear=!1,t.setClearColor(0,0);let i=[],s=[],r=[],o=[],a=[],c=[],l=0,u=(V,G,Y)=>{let $=new on(V,Y);return $.frustumCulled=!1,G.add($),$},h=(V,G,Y=rl)=>{let $=u(V,G,Y);return $.userData={cel:Y,id:$n($f,{},{uSide:{value:++l}})},i.push($),$},p=(V,G,Y=rl)=>{let $=u(V,G,Y);return r.push($),$},d=(V,G)=>{let Y=u(V,G,rl);return Y.visible=!1,s.push(Y),Y},g=(V,G)=>{let Y=u(V,G,xu);return Y.renderOrder=5,o.push(Y),Y},y=(V,G)=>{let Y=$n(_r,{defines:{...vr,SPILL:0},transparent:!0,blending:ln}),$=h(V,G,Y);return $.renderOrder=9,$.userData.id.transparent=!0,$.userData.id.blending=ln,$},m=(V,G,Y,$,me)=>{let Oe=document.createElement("canvas");Oe.width=Y,Oe.height=$;let ke=new lo(Oe);ke.anisotropy=8,ke.premultiplyAlpha=!0;let Pe=u(V,G,new Kt({vertexShader:yu,fragmentShader:"varying vec2 vUv; uniform sampler2D t; flat varying int vMat; flat varying float vId; varying vec3 vN,vP; void main(){ gl_FragColor=texture2D(t,vUv); }",uniforms:{t:{value:ke}},...sl,side:gn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Pe.renderOrder=2;let k={m:Pe,paint(){let H=Oe.getContext("2d");H.clearRect(0,0,Y,$),me(H,Y,$),ke.needsUpdate=!0}};return a.push(k),k},f=new St;{let V=new B(-.42,.74,.1);f.set(1,-V.x/V.y,0,0,0,0,0,.001,0,-V.z/V.y,1,0,0,0,0,1)}let _=(V="#cfcbe6")=>{let G={scene:new nr,cam:new Jt(24,1,.5,180),shadow:$n("uniform vec3 uCol,uAlt; uniform vec2 uSpan; uniform float uA; void main(){ gl_FragColor=vec4(gl_FragCoord.x>uSpan.x && gl_FragCoord.x<uSpan.y ? uAlt : uCol,1.)*uA; }",{...sl,depthTest:!1,depthWrite:!1},{uCol:{value:Io(V)},uAlt:{value:Io(V)},uSpan:{value:new ze(0,0)},uA:{value:1}}),on:!0,v:{s:100,x:0,y:0}};return c.push(G),G},v=new on(new ys(2,2),null),x=new sr(-1,1,1,-1,0,1),T=new nr;T.add(v),v.frustumCulled=!1;let w=new Cn(4,4,{samples:4}),A=new Cn(4,4,{type:ns,minFilter:sn,magFilter:sn}),I=48,E=Array.from({length:I},(V,G)=>{let Y=f1((G+.5)/I),$=G*2.39996;return`vec2(${(Y*Kf($)).toFixed(4)},${(Y*Jf($)).toFixed(4)})`}),S={tC:{value:w.texture},tI:{value:A.texture},px:{value:new ze},uIn:{value:2},uOut:{value:4},uFold:{value:.045}};v.material=new Kt({uniforms:S,transparent:!0,blending:ln,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tI; uniform vec2 px; uniform float uIn,uOut,uFold;
    const vec2 K[${I}]=vec2[${I}](${E.join(",")}); const vec2 R[3]=vec2[3](vec2(1.,0.),vec2(.5,.866),vec2(-.5,.866));
    void main(){
      vec4 c=texture2D(tC,vUv), o=texture2D(tI,vUv);
      // a hairline crack between two panels: take what's on either side of it
      vec4 l=texture2D(tI,vUv-vec2(px.x,0.)), r=texture2D(tI,vUv+vec2(px.x,0.));
      if(abs(l.r-r.r)+abs(l.a-r.a)<.5 && l.r>.5 && (abs(o.r-l.r)+abs(o.a-l.a)>.5||o.g>max(l.g,r.g)+.004||o.g<min(l.g,r.g)-.004)){ o=l; c=texture2D(tC,vUv-vec2(px.x*1.5,0.)); }
      float bg=step(o.r,.5), fi=0., fo=0., near=0.;
      for(int i=0;i<3;i++){ vec2 d=R[i]*px; vec4 a=texture2D(tI,vUv+d*uOut), b=texture2D(tI,vUv-d*uOut), e=texture2D(tI,vUv+d.yx*vec2(-.5,.5)*uIn), f=texture2D(tI,vUv-d.yx*vec2(-.5,.5)*uIn); vec4 p=abs(a-o)+abs(b-o)+abs(e-o)+abs(f-o); near+=p.r+p.a+step(.04,abs(a.g+b.g-2.*o.g))+step(.02,abs(e.g+f.g-2.*o.g)); }
      if(near<.4){ gl_FragColor=c; return; }
      for(int i=0;i<${I};i++){
        vec4 a=texture2D(tI,vUv+K[i]*uIn*px), b=texture2D(tI,vUv-K[i]*uIn*px), e=texture2D(tI,vUv+K[i]*uOut*px);
        float sa=step(.5,abs(a.r-o.r)+abs(a.a-o.a)), s2=abs(a.g+b.g-2.*o.g);
        fi+=max(sa, step(abs(o.r-2.)<.5||abs(o.r-91.)<.5?2.:uFold,s2)*step(.8*abs(a.g-b.g),s2)*step(.5,o.r)*step(o.g,max(a.g,b.g)-.02)*step(.5,a.r)*step(.5,b.r)); fo+=abs(step(e.r,.5)-bg);
      }
      gl_FragColor=mix(c,vec4(.063,.047,.125,1.),max(smoothstep(.17,.34,fi/${I}.),smoothstep(.17,.34,fo/${I}.)));
    }`});let D=0,O=0,X=1,N=1.5;function K(V,G,Y=Qf(2,devicePixelRatio||1)){D=V,O=G,X=Y,N=X>=1.5?1.5:2,t.setPixelRatio(X),t.setSize(V,G,!1);let $=ol(V*X),me=ol(G*X);w.setSize($,me),A.setSize(ol($*N),ol(me*N)),S.px.value.set(1/$,1/me)}function Q({cam:V,v:G}){let Y=G.p??e,Z=G.d??yi;V.aspect=D/O,V.fov=2*d1(O/2/(G.s*Z))*180/u1,V.position.set(0,Z*Jf(Y),Z*Kf(Y)),V.lookAt(0,0,0),V.setViewOffset(D,O,D/2-G.x,O/2-G.y,D,O),V.updateMatrixWorld()}function oe(){if(!D)return;let V=c.filter($=>$.on);V.forEach(Q);let G=jf(...V.map($=>$.v.s),1);S.uFold.value=.045*vu((120/G)**2.2,1,5),S.uOut.value=vu(G*.0135,G<55?vu(G*.028,.85,1.5):1.5,3.6)*X,S.uIn.value=vu(G*.008,G<55?vu(G*.017,.55,.9):.9,2.1)*X;let Y=$=>{o.forEach(me=>me.visible=$),a.forEach(me=>me.m.visible=$)};t.setRenderTarget(w),t.clear(),Y(!1),s.forEach($=>$.visible=!0);for(let{scene:$,cam:me,shadow:Oe}of V)Oe.uniforms.uA.value&&($.overrideMaterial=Oe,$.matrixAutoUpdate=!1,$.matrix.copy(f),$.updateMatrixWorld(!0),t.render($,me),$.overrideMaterial=null,$.matrix.identity(),$.updateMatrixWorld(!0));s.forEach($=>$.visible=!1),t.clearDepth(),Y(!0);for(let{scene:$,cam:me}of V)t.render($,me);a.forEach($=>$.m.visible=!1),r.forEach($=>{$.userData.was=$.visible,$.visible=!1});for(let $ of i)$.material=$.userData.id;for(let $ of o)$.material=Zf;t.setRenderTarget(A),t.clear();for(let{scene:$,cam:me}of V)t.render($,me);for(let $ of i)$.material=$.userData.cel;for(let $ of o)$.material=xu;r.forEach($=>{$.visible=$.userData.was}),a.forEach($=>$.m.visible=!0),t.setRenderTarget(null),t.clear(),t.render(T,x)}return{get dpr(){return X},gl:t,fill:d,solid:h,extra:p,glass:g,behind:y,decal:m,decals:a,set:_,size:K,draw:oe,aim:Q,get size0(){return[D,O]}}}var tp="data:image/webp;base64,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";var np="data:image/webp;base64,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";var{PI:ip}=Math,sp={mirror:!1},g1=(n,e,t)=>n+(e-n)*t,y1=(n,e,t)=>n.map((i,s)=>g1(i,e[s],t));function x1(n,e,t,i,s,r,{r2:o=i,n:a=14,cap:c=!1}={}){let l=new B(t[0]-e[0],t[1]-e[1],t[2]-e[2]),u=l.length(),h=new at(o,i,u,a,1,!c);return h.applyQuaternion(new zt().setFromUnitVectors(new B(0,1,0),l.normalize())),n.geo(h,s,r,{at:y1(e,t,.5)})}function rp(n){let e=new Ue,t=.072,i=[.04,-.56];for(let s of i){let r=n(s,0)+t;x1(e,[s,-.6,r-.004],[s,.6,r-.004],.017,"black","cross"+s,{cap:!0});for(let o of[1,-1])e.box(.1,.055,.125,.018,"black","foot"+s+o,{at:[s,.575*o,r-.062],rot:[-.32*o,0,0]})}return{geo:e.build(),top:n(-.26,0)+t+.03,x:-.26}}var bu={L:1.86,y:.47,flat:.052,up:1.16};function op(){let n=new Ue,e=new Ue,t=new Ue,i=new Ue,s=new Ue,r=new Ue,o=new Ue,{L:a,y:c}=bu;n.box(2.02,1.16,.03,.01,"steel","lbase",{at:[0,0,.015]});for(let h of[1,-1])n.box(1.98,.07,.034,.008,"gun","rail"+h,{at:[0,c*h,.04]});e.box(2,1.14,.036,.012,"steel","ldeck",{at:[0,0,0]});for(let h of[1,-1])e.grid((p,d)=>[p,.5735*h,d],[-.985,.985,1],[-.0155,.0155,1],"warn","lwarn",{...sp,dir:[0,h,0]});for(let h of[1,-1])e.grid((p,d)=>[1.0035*h,p,d],[-.555,.555,1],[-.0155,.0155,1],"warn","lwarnE",{...sp,dir:[h,0,0]});for(let h of[.52,-.52])for(let p of[1,-1])e.box(.17,.13,.052,.014,"black","pad"+h+p,{at:[h,.42*p,.04]});let l=(h,p,d,g)=>{for(let y of[1,-1]){h.box(a,.036,p,.017,"yellow",g+y,{at:[0,(c+d)*y,0]});for(let m of[-1,1])h.geo(new at(.03,.03,.05,20),"gun",g+"e"+y+m,{at:[a/2*m*.965,(c+d)*y,0]})}};l(t,.086,.02,"armA"),l(i,.086,-.026,"armB");for(let h of[1,-1])t.geo(new at(.04,.04,.112,22),"steel","pin"+h,{at:[0,c*h,0]});o.geo(new at(.022,.022,c*2,14),"steel","tie"),s.geo(new at(.036,.036,.62,20),"black","ram",{at:[.31,0,0],rot:[0,0,ip/2]}),r.geo(new at(.021,.021,.6,16),"chrome","ramR",{at:[-.3,0,0],rot:[0,0,ip/2]});let u=h=>h.build();return{base:u(n),deck:u(e),arm:u(t),armB:u(i),tie:u(o),ram:u(s),rod:u(r)}}var{PI:Wt,sin:Gt,cos:vn,abs:Lo,min:_1,max:v1,sign:HS,sqrt:VS}=Math,xi={mirror:!1},Po=(n,e,t)=>n+(e-n)*t,cp=n=>new B(...n),jt=(n,e,t=24,i=n)=>new at(n,i,e,t),Bi=[Wt/2,0,0],ap=[0,0,Wt/2],cl=(n,e,t,i,s,r=30)=>n.geo(new Ii(new zn(e.map(cp)),r,t,10),i,s),br={L:.66,W:.3,base:.165,tray:.07,arm:.135,from:-.95,to:.8};function lp(){let{L:n,W:e,base:t,tray:i}=br,s=new Ue,r=[],o=[],a=e/2-.003,c=.0022;s.box(n,e,t,.014,"yellow","tbody",{at:[0,0,t/2+.012]}),s.box(n-.03,e-.03,.004,.001,"dark","tinside",{at:[0,0,t+.0115]});for(let h of[.03,t-.004])s.box(n+.008,e+.008,.01,.004,"yellow","tbead"+h,{at:[0,0,h]});for(let h of[1,-1]){s.box(.04,e-.02,.014,.004,"black","tfoot"+h,{at:[h*(n/2-.07),0,.007]});for(let p of[.055,-.055])s.box(.014,.02,.024,.004,"steel","tlug"+h+p,{at:[h*(n/2+.005),p,.112]});cl(s,[[h*(n/2+.01),.055,.112],[h*(n/2+.016),.05,.082],[h*(n/2+.016),-.05,.082],[h*(n/2+.01),-.055,.112]],.0055,"chrome","tdrop"+h)}s.box(.2,.06,.04,.01,"red","tcase",{at:[-.17,0,t+.02]}),s.geo(jt(.034,.05,22),"steel","tsock",{at:[.06,.01,t+.03],rot:Bi}),s.geo(jt(.026,.04,22),"chrome","tsock2",{at:[.14,-.02,t+.026],rot:Bi});for(let h of[1,-1]){let p=new Ue,d=new Ue,g=h*e/4,y=i;if(p.box(n,a,y,.01,"yellow","ttray"+h,{at:[0,g,y/2]}),p.box(n-.024,a-.022,.004,.001,"dark","ttrayI"+h,{at:[0,g,y-.001]}),h>0)for(let[m,f]of[[0,"red"],[1,"blue"],[2,"red"]]){let _=-.22+m*.165;p.geo(jt(.0125,.08,14),f,"sd"+m,{at:[_,g+(m%2?.012:-.01),y-.008],rot:ap}),p.geo(jt(.0045,.07,8),"chrome","sdb"+m,{at:[_+.075,g+(m%2?.012:-.01),y-.008],rot:ap})}else for(let[m,f]of[[0,1],[1,.85],[2,.7]]){let _=[-.05,.035,.11][m];p.box(.2*f,.015,.008,.003,"chrome","sp"+m,{at:[_,g-.034+m*.034,y-.002]});for(let v of[-1,1])p.geo(new Hn(.0135*f,.0052,8,20),"chrome","sp"+m,{at:[_+v*.11*f,g-.034+m*.034,y-.002]})}d.box(n+.004,a+.004,.013,.005,"yellow","tlid"+h,{at:[0,-h*a/2,.0065]}),d.box(n-.05,a-.05,.008,.003,"yellow","tlidP"+h,{at:[0,-h*a/2,.015]}),d.box(n-.02,a-.02,.003,.001,"steel","tlidI"+h,{at:[0,-h*a/2,-8e-4]});for(let m of[-.115,.115])d.box(.02,.018,.052,.004,"black","tpost"+h+m,{at:[m,-h*(a-.01),.04]});if(cl(d,[[-.115,-h*(a-.0085),.062],[0,-h*(a-.0085),.068],[.115,-h*(a-.0085),.062]],.0095,"black","tgrip"+h,20),h>0)for(let m of[-.215,.215])d.box(.042,.008,.046,.003,"chrome","tlatch"+m,{at:[m,.006,-.014]});r.push({k:h,geo:p.build(),hinge:[0,h*(e/2-.003),y]}),o.push(d.build())}let l=new Ue;l.box(.018,.007,br.arm+.018,.003,"steel","tarm",{at:[0,0,br.arm/2]});for(let h of[0,br.arm])l.geo(jt(.008,.012,14),"black","tarmP"+h,{at:[0,0,h]});let u=new Ue;return u.grid((h,p)=>[-h,e/2+c,p],[-.25,.25,1],[.036,.15,1],"white","decal",{...xi,dir:[0,1,0]}),{body:s.build(),trays:r,lids:o,arm:l.build(),word:u.build()}}var hp={L:1.62,W:.78,tray:.15,lid:.235},al=n=>{let e=v1(0,n/(hp.L/2));return e*e},b1=(n,e)=>{let t=vn(n),i=Gt(n),s=(Lo(t)**e+Lo(i)**e)**(-1/e);return[t*s,i*s]};function up(){let{L:n,W:e,tray:t,lid:i}=hp,s=new Ue,r=new Ue,o=132,a=(m,f,_,v=1,x=0)=>{let[T,w]=b1(m,6),A=T*n/2*f,I=al(A);return[A,w*e/2*f*(1-.2*I),(_+x)*(1-.3*I*v)-x]},c=(m,f,_,v,x)=>{for(let T=0;T<f.length-1;T++){let[w,A]=f[T],[I,E]=f[T+1];m.grid((S,D)=>a(S,Po(w,I,D),Po(A,E,D),1,m===r?t:0),[0,2*Wt,o],[0,1,1],_,v,{...xi,dir:x??(S=>[vn(S),Gt(S),.35])})}},l=(m,f,_,v,x,T)=>{let w=new zn(f.map(([A,I])=>new B(A,I*2,0)),!1,"centripetal");m.grid((A,I)=>{let E=w.getPointAt(I);return a(A,E.x,E.y/2,1,m===r?t:0)},[0,2*Wt,o],[0,1,_],v,x,{...xi,dir:T??((A,I)=>[vn(A),Gt(A),.3+2*I])})},u=(m,f,_,v,x=8)=>Array.from({length:x+1},(T,w)=>{let A=Wt/2*w/x;return[Po(_,m,vn(A)),Po(f,v,Gt(A))]});c(s,[[.001,.001],[.9,.001]],"black","rbbot",[0,0,-1]),l(s,[[.9,.001],[.95,.012],[.978,.05],[1,t-.022]],10,"blue","rbase",m=>[vn(m),Gt(m),-.2]),c(s,[[1,t-.022],[1.012,t-.018],[1.012,t],[.992,t]],"black","rbrim"),c(s,[[.992,t],[.955,t]],"black","rbrim",[0,0,1]),c(s,[[.955,t],[.94,.03]],"cabin","rbin",m=>[-vn(m),-Gt(m),0]),c(s,[[.94,.03],[.001,.03]],"cabin","rbfl",[0,0,1]);for(let m of[-.42,.18])s.box(.1,.3,.03,.008,"black","rbclamp"+m,{at:[m,0,-.014]});let h=i;c(r,[[1.012,.001],[1.012,.016],[1,.02]],"black","rlrim"),l(r,[[1,.02],[.993,h*.4],...u(.985,h*.55,.8,h,5),[.5,h+.008],[2e-4,h+.012]],34,"blue","rlid"),c(r,[[1,.001],[.965,.002]],"black","rlrim",[0,0,-1]),l(r,[[.965,.002],[.955,h*.5],[.9,h*.8],[.76,h*.93],[.4,h*.955],[2e-4,h*.955]],26,"lining","rlin",(m,f)=>[-vn(m)*.7,-Gt(m)*.7,-1]);for(let m of[.12,-.12])r.grid((f,_)=>{let v=Wt*_,x=al(f);return[f,m*(1-.2*x)+.02*vn(v),(t+h+.006+.012*Gt(v)*_1(1,(.56-Lo(f))*14))*(1-.3*x)-t]},[-.56,.56,30],[0,1,6],"blue","rrib"+m,{...xi,dir:(f,_)=>[0,vn(Wt*_),1]});for(let m of[-.46,.34])r.box(.085,.02,.046,.008,"black","rlock"+m,{at:[m,e/2*(1-.2*al(m))+.004,.012]});let p=new Ue;p.geo(jt(.0085,.3,12),"chrome","rstay",{at:[0,0,.15],rot:Bi}),p.geo(jt(.015,.19,14),"black","rstayB",{at:[0,0,.095],rot:Bi});let d=new Ue;d.grid((m,f)=>{let _=-m-.06,v=al(_),x=f/(h*.48);return[_,e/2*Po(1,.994,x)*(1-.2*v)+.003,(f+t)*(1-.3*v)-t]},[-.4,.4,8],[.03,.135,1],"white","decal",{...xi,dir:[0,1,0]});let g=[0,-e/2*.97,t],y=r.build().translate(0,e/2*.97,0);return{base:s.build(),lid:y,stay:p.build(),word:d.build().translate(0,e/2*.97,0),hinge:g}}function dp(){let n={};{let e=new Ue,t=.3,i=.175,s=.085;e.box(t,s,i*.7,.022,"black","cam",{at:[0,0,i*.35]}),e.box(t,s,i*.32,.02,"chrome","camT",{at:[0,0,i*.82]}),e.box(.09,s*.86,.042,.012,"chrome","camP",{at:[.012,0,i+.016]}),e.geo(jt(.03,.024),"chrome","dial",{at:[-.082,0,i+.008],rot:Bi}),e.geo(jt(.0125,.016),"red","shut",{at:[-.128,.004,i+.006],rot:Bi}),e.geo(jt(.022,.012),"black","dial2",{at:[.115,0,i+.004],rot:Bi});for(let[r,o,a,c]of[[.074,.034,"black",.01],[.066,.03,"chrome",.036],[.062,.036,"black",.06],[.05,.006,"gun",.076]])e.geo(jt(r,o,40),a,"lens"+c,{at:[.012,s/2+c,i*.47]});e.geo(new an(.042,28,12,0,2*Wt,0,Wt/2),"carbon","glass",{at:[.012,s/2+.077,i*.47],scale:[1,.35,1]}),e.geo(new an(.01,10,8),"hood","glint",{at:[.03,s/2+.092,i*.47+.018],scale:[1,.4,1]}),e.box(.036,.01,.02,.004,"lensrim","flash",{at:[-.1,s/2+.001,i*.82]}),e.box(.028,.01,.016,.003,"dark","find",{at:[.01,s/2-.002,i+.018]}),cl(e,[[t/2,0,i*.8],[t/2+.04,.03,i*.55],[t/2+.03,.07,.05],[t/2-.04,.11,.008],[t/2-.11,.105,.008]],.0075,"hide","strap",40),cl(e,[[-t/2,0,i*.8],[-t/2-.034,.03,i*.5],[-t/2-.018,.06,.03],[-t/2+.05,.085,.008]],.0075,"hide","strap",30),n.photos={geo:e.build()}}{let e=new Ue,t=.235,i=.315;e.box(t,.024,i,.006,"black","sk",{at:[0,0,i/2]}),e.box(t-.012,.01,i-.016,.003,"white","skP",{at:[0,.012,i/2-.002]});for(let a=0;a<11;a++)e.geo(new Hn(.0145,.0034,6,16),"ink","ring",{at:[-t/2+.022+a*(t-.044)/10,.003,i-.002],rot:[0,Wt/2,0]});let s=.34,r=[-.15,.04];e.geo(jt(.0095,.235,6),"yellow","pencil",{at:[r[0],r[1],.15],rot:[Wt/2,0,0]}),e.geo(jt(5e-4,.034,12,.0095),"tan","pencilT",{at:[r[0],r[1],.2845],rot:Bi}),e.geo(jt(.0098,.02,12),"pink","pencilE",{at:[r[0],r[1],.026],rot:Bi});let o=new Ue;o.grid((a,c)=>[-a,.018,c],[-t/2+.01,t/2-.01,1],[.012,i-.022,1],"white","decal",{...xi,dir:[0,1,0]}),n.sketches={geo:e.build(),page:o.build()}}{let e=new Ue,t=[];for(let[i,s,r,o,a,c,l,u]of[[0,.115,.285,.19,.04,0,"navy",0],[1,-.04,.262,.168,.034,-.1,"white",.02],[2,-.195,.272,.165,.03,-.17,"leaf",.036]]){let h=l==="navy"?"blue":l,p=[0,c,0],d=(f,_)=>[s+f*vn(c)+_*Gt(c),_*vn(c)-f*Gt(c)],[g,y]=d(0,r/2+Lo(Gt(c))*o/2);e.box(o,a,r,.005,h,"bk"+i,{at:[g,u,y],rot:p}),e.box(.006,a-.01,r-.012,.001,"white","bkP"+i,{at:[d(-o/2,r/2)[0],u,y+o/2*Gt(c)],rot:p});let m=new Ue;m.grid((f,_)=>{let[v,x]=d(-f*(o/2-.003),r/2+_*(r/2-.003)+Lo(Gt(c))*o/2);return[v,u+a/2+.0015,x]},[-1,1,1],[-1,1,1],"white","decal",{...xi,dir:[0,1,0]}),t.push(m.build())}n.books={geo:e.build(),covers:t}}{let e=new Ue,t=(i,s,r,o,a,c)=>{let l=g=>[i+g[0]*o,s+g[1]*o,r+g[2]*o],u=[[.5,.1],[.5,.19],[.4,.235],[.18,.27],[.02,.385],[-.24,.395],[-.42,.29],[-.5,.28],[-.51,.1]],h=.205,p=g=>g>.28?.155:h,d=g=>e.poly(u.map(([y,m])=>l([y,g*p(m),m])),a,c,[0,g,.2],!1);for(let g of[1,-1])e.poly([[.5,.1],[.5,.19],[.4,.235],[.18,.27],[-.42,.285],[-.5,.28],[-.51,.1]].map(([y,m])=>l([y,g*h,m])),a,c,[0,g,0],!1),e.poly([[.18,.27],[.02,.385],[-.24,.395],[-.42,.285]].map(([y,m],f)=>l([y,g*(f%3?.15:h),m])),"cabin",c+"g",[0,g,.5],!1);for(let g=0;g<u.length-1;g++){let[y,m]=[u[g],u[g+1]];e.poly([l([y[0],h*(y[1]>.29?.74:1),y[1]]),l([m[0],h*(m[1]>.29?.74:1),m[1]]),l([m[0],-h*(m[1]>.29?.74:1),m[1]]),l([y[0],-h*(y[1]>.29?.74:1),y[1]])],g===3||g===5?"cabin":a,g===3||g===5?c+"g":c,[m[1]-y[1],0,y[0]-m[0]],!1)}for(let g of[.3,-.3])for(let y of[1,-1])e.geo(jt(.098*o,.075*o,26),"tyre",c+"w",{at:l([g,y*.185,.098])}),e.geo(jt(.058*o,.08*o,20),"brass",c+"h",{at:l([g,y*.186,.098])});e.box(.04*o,.3*o,.05*o,.004,"lensrim",c+"l",{at:l([.495,0,.165])})};e.box(.25,.13,.09,.008,"blue","hwbox",{at:[-.005,-.02,.045]}),e.box(.256,.134,.026,.004,"amber","hwband",{at:[-.005,-.02,.058]}),t(-.005,-.02,.09,.27,"red","hwA"),t(.02,.12,0,.25,"yellow","hwB"),n.cars={geo:e.build()}}{let e=new Ue,t=.125,i=[0,0,t+.012];e.geo(new an(t,48,32),"white","ball",{at:i});let s=new mo(1,0).attributes.position,r=[],o=new zt().setFromEuler(new xn(.35,.5,.2));for(let a=0;a<s.count;a++){let c=new B().fromBufferAttribute(s,a).applyQuaternion(o);r.some(l=>l.distanceTo(c)<.1)||r.push(c)}for(let a of r){let c=new B(0,0,1).cross(a).normalize(),l=a.clone().cross(c),u=(p,d)=>{let g=a.clone().addScaledVector(c,vn(p)*d).addScaledVector(l,Gt(p)*d).normalize().multiplyScalar(t+.0012);return[g.x+i[0],g.y+i[1],g.z+i[2]]},h=p=>{let d=2*Wt/5,g=(p%d+d)%d-d/2;return .36*vn(d/2)/vn(g)};e.grid((p,d)=>u(p,h(p)*d),[0,2*Wt,30],[.01,1,4],"black","patch",{...xi,normal:(p,d,g)=>{let y=new B(g[0]-i[0],g[1]-i[1],g[2]-i[2]).normalize();return[y.x,y.y,y.z]}});for(let p=0;p<5;p++){let d=(p+.5)*2*Wt/5+Wt/5;e.grid((g,y)=>u(d+y/g*.012,g),[.37,.66,4],[-1,1,1],"gun","seam",{...xi,normal:(g,y,m)=>{let f=new B(m[0]-i[0],m[1]-i[1],m[2]-i[2]).normalize();return[f.x,f.y,f.z]}})}}n.united={geo:e.build()}}{let e=new Ue,t=new zn([[0,-.16,.012],[0,.04,.03],[0,.165,.108],[0,.2,.136],[0,.232,.134],[0,.25,.1],[0,.25,.02],[0,.244,-.075]].map(cp)),i=13;for(let s=0;s<i;s++)e.grid((r,o)=>{let a=t.getPointAt(r);return[o+.01*Gt(r*5),a.y,a.z+.003*Gt(o*60)]},[s/i,(s+1)/i,5],[-.07,.07,4],["red","red","white","red","red","black","red"][s%7]??"red","scarf",{...xi,dir:[0,.6,1]});for(let s=0;s<9;s++)e.box(.0075,.005,.036,.002,"red","fringe",{at:[-.062+s*.0155+.01*Gt(5),.244,-.092]});n.scarf={geo:e.build()}}return n}function fp(n,e,t){n.clearRect(0,0,e,t);let i="#17122c",s=18;n.strokeStyle=i,n.lineWidth=7,n.lineCap="square";let r=34;for(let[d,g,y,m]of[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]])n.beginPath(),n.moveTo(d+y*r,g),n.lineTo(d,g),n.lineTo(d,g+m*r),n.stroke();let o=t*.82;n.font=`700 ${o}px "Chakra Petch", Satoshi, sans-serif`,n.fillStyle=i,n.textBaseline="middle",n.textAlign="left";let a=[..."WORK"],c=o*.13,l=a.map(d=>n.measureText(d).width),u=l.reduce((d,g)=>d+g,0)+c*(a.length-1),h=(e-u)/2,p=t*.53;a.forEach((d,g)=>{n.fillText(d,h,p),h+=l[g]+c});for(let d of[s+26,e-s-54]){n.fillStyle=i;for(let g=0;g<2;g++)n.beginPath(),n.moveTo(d+g*16+8,t*.3),n.lineTo(d+g*16+16,t*.3),n.lineTo(d+g*16+4,t*.7),n.lineTo(d+g*16-4,t*.7),n.closePath(),n.fill()}}function pp(n,e,t){n.clearRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.24)",n.beginPath(),n.moveTo(34,t*.82),n.lineTo(e-196,t*.82),n.lineTo(e-204,t*.93),n.lineTo(26,t*.93),n.closePath(),n.fill();let i=t*.94;n.font=`italic 800 ${i}px "Barlow Condensed", Satoshi, sans-serif`,n.fillStyle="#ffffff",n.textBaseline="middle",n.textAlign="left";let s="ABOUT ME",r=[...s],o=i*.065,a=r.map(y=>n.measureText(y).width),c=a.reduce((y,m)=>y+m,0)+o*(r.length-1),l=(e-176-c)/2+12,u=t*.47;r.forEach((y,m)=>{n.fillText(y,l,u),l+=a[m]+o});let h=e-98,p=t*.5,d=68,g=44;n.save(),n.translate(h,p),n.rotate(-.07),n.beginPath(),n.ellipse(0,0,d,g,0,0,Wt*2),n.fillStyle="#fdf8ef",n.fill(),n.lineWidth=5,n.strokeStyle="#17122c",n.stroke(),n.beginPath(),n.ellipse(0,0,d-9,g-8,0,0,Wt*2),n.lineWidth=2.5,n.strokeStyle="#17122c",n.stroke(),n.font='800 44px "Barlow Condensed", Satoshi, sans-serif',n.fillStyle="#17122c",n.textAlign="center",n.textBaseline="middle",n.fillText("BLR",0,3),n.restore()}var{PI:is,sin:Fo,cos:Do}=Math,M1={mirror:!1};var bt=(n,e,t=20,i=n)=>new at(n,i,e,t),It=[is/2,0,0],XS=[0,0,is/2];function Rs(n,e,t,i,s,r,o){let a=[[-.05,.01,.16,.24,-.04],[-.02,-.02,.22,.3,.02],[.01,.02,.19,.26,.06],[.04,-.01,.14,.2,.1],[-.03,.03,.12,.17,-.08],[.03,.02,.15,.21,.03]],c=Do(r),l=Fo(r);a.forEach(([u,h,p,d,g],y)=>{let m=y%3===0?"turf":y%3===1?"leaf":"grass",f=.02*s,_=p*s,v=d*s*.42,x=Do(r+g*5),T=Fo(r+g*5);n.grid((w,A)=>{let I=f*(1-w*.92),E=u*s+v*w*w+A*I*-T,S=h*s+A*I*x,D=E*c-S*l,O=E*l+S*c;return[e+D,t+O,i+_*w]},[0,1,5],[-1,1,1],m,o+"b"+y,{...M1,dir:[0,1,.35]})})}function mp(){let n=new Ue,e=-1.48;for(let T=0;T<6;T++){let w=-2.35+T*.84;n.box(.8,.2,.135,.018,T%2?"stone":"white","curb"+T,{at:[w,e,.066]})}for(let T of[-.52,.52]){n.box(.18,.58,.105,.022,"stone","stop"+T,{at:[1.66,T,.052]});for(let w of[-.18,.18])n.geo(bt(.014,.012,12),"gun","bolt"+T+w,{at:[1.66,T+w,.106],rot:It})}let t=-1.66;[-1.7,-.25,1.15].forEach((T,w)=>{n.geo(bt(.048,.88,16),"white","gpost"+w,{at:[T,t-.05,.44],rot:It}),n.geo(bt(.058,.05,16),"gun","gbase"+w,{at:[T,t-.05,.025],rot:It}),n.geo(bt(.05,.022,16),"steel","gcap"+w,{at:[T,t-.05,.89],rot:It}),n.box(.065,.08,.085,.008,"steel","gbrk"+w,{at:[T,t+.01,.7]}),n.box(.04,.018,.085,.005,w===1?"amber":"tail","gref"+w,{at:[T,t+.068,.7]})});for(let[T,w,A,I]of[[0,.81,.042,.086],[1,.7,.01,.074],[2,.59,.042,.086]])n.box(3.45,.048,I,.014,"white","grail"+T,{at:[-.28,t+A,w]});for(let[T,w]of[[-1,-2.02],[1,1.46]])n.box(.13,.092,.305,.038,"white","gend"+T,{at:[w,t+.035,.7]});let i=1.05,s=-1.78,r=2.08;n.geo(bt(.036,r,16),"pole","mpole",{at:[i,s,r/2],rot:It}),n.geo(bt(.042,.42,16),"warn","mband",{at:[i,s,.68],rot:It}),n.geo(bt(.054,.06,16),"gun","mfoot",{at:[i,s,.03],rot:It}),n.geo(bt(.04,.025,16),"amber","mtop",{at:[i,s,r+.01],rot:It});let o=-.32,a=-.06,c=Do(o),l=Fo(o),u=(T,w,A)=>[i+.08+T*c-w*l,s+.14+T*l+w*c,r-.16+A];n.box(.045,.18,.045,.008,"steel","marm",{at:[i+.04,s+.07,r-.16]}),n.geo(bt(.285,.065,32),"amber","mhood",{at:u(0,-.018,0),rot:[a,0,o]}),n.geo(new Hn(.282,.024,12,32),"amber","mrim",{at:u(0,.022,0),rot:[is/2+a,0,o]}),n.geo(new an(.262,28,16,0,2*is,0,is*.34),"clear","mglass",{at:u(0,-.04,0),rot:[a,0,o],scale:[1,.42,1]}),n.box(.3,.016,.085,.006,"amber","msign",{at:[i,s+.045,r-.54],rot:[0,0,o*.5]}),n.box(.26,.018,.052,.004,"white","msignI",{at:[i,s+.049,r-.54],rot:[0,0,o*.5]});let h=-.88,p=1.38,d=.36;n.box(.28,.15,.36,.022,"red","jcan",{at:[h,p,.18],rot:[0,0,d]}),n.box(.22,.16,.22,.012,"red","jrib",{at:[h,p,.17],rot:[0,0,d]}),n.box(.2,.032,.048,.01,"red","jhnd",{at:[h,p,.38],rot:[0,0,d]}),n.geo(bt(.026,.042,14),"chrome","jcap",{at:[h+.08*Do(d),p+.08*Fo(d),.375],rot:[is/2,.25,d]});let g=.46,y=1.48,m=.55;n.geo(bt(.012,.38,10),"chrome","lugA",{at:[g,y,.016],rot:[0,0,m]}),n.geo(bt(.012,.38,10),"chrome","lugB",{at:[g,y,.016],rot:[0,0,m+is/2]});for(let T=0;T<4;T++){let w=m+T*is/2;n.geo(bt(.02,.038,10),"steel","lugS"+T,{at:[g+.19*Fo(w),y-.19*Do(w),.018],rot:[0,0,w]})}let f=-2.24,_=-.38;for(let[T,w,A,I]of[[0,0,0,.105],[1,.04,-.03,.312]])n.geo(bt(.285,.205,28),"tyre","stire"+T,{at:[f+w,_+A,I],rot:It}),n.geo(bt(.185,.212,22),"rim","srim"+T,{at:[f+w,_+A,I],rot:It}),n.geo(bt(.065,.218,16),"gun","shub"+T,{at:[f+w,_+A,I],rot:It});let v=-2.02,x=.82;return n.box(.32,.32,.032,.01,"black","cbase",{at:[v,x,.016],rot:[0,0,.24]}),n.geo(bt(.032,.52,22,.125),"red","ccone",{at:[v,x,.29],rot:It}),n.geo(bt(.062,.11,22,.084),"white","cstrip",{at:[v,x,.34],rot:It}),n.geo(bt(.092,.07,22,.106),"white","cstrip2",{at:[v,x,.21],rot:It}),Rs(n,-2.52,-1.36,0,1.2,.2,"g0"),Rs(n,-1.45,-1.36,0,1.05,-.4,"g1"),Rs(n,-.18,-1.36,0,1.1,.6,"g2"),Rs(n,1.16,-1.38,0,1.25,-.3,"g3"),Rs(n,1.92,-1.36,0,1.05,.8,"g4"),Rs(n,2.26,-1.34,0,.92,-.7,"g5"),Rs(n,-2.35,.56,0,1,.5,"g6"),{geo:n.build()}}function oi(n,e,t,i,s,r,o=.01){let a=t[0]-e[0],c=t[1]-e[1],l=t[2]-e[2],u=Math.hypot(a,c,l);if(u<1e-4)return;let h=new di(i,u+o,i);h.applyQuaternion(new zt().setFromUnitVectors(new B(0,1,0),new B(a/u,c/u,l/u))),n.geo(h,s,r,{at:[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2]})}function Zn(n,e,t,i,s,r,o,a=e,c=t){let l=(g,y,m)=>[[g-y,-g,m],[g,-g+y,m],[g,g-y,m],[g-y,g,m],[-g+y,g,m],[-g,g-y,m],[-g,-g+y,m],[-g+y,-g,m]],u=s-i/2,h=s+i/2,p=l(e,t,u),d=l(a,c,h);for(let g=0;g<8;g++){let y=(g+1)%8,m=(p[g][0]+p[y][0]+d[g][0]+d[y][0])/4,f=(p[g][1]+p[y][1]+d[g][1]+d[y][1])/4;n.poly([p[g],p[y],d[y],d[g]],r,o,[m,f,0],!1)}n.poly(d,r,o,[0,0,1],!1),n.poly([...p].reverse(),r,o,[0,0,-1],!1)}function gp(){let n=new Ue,e=(s,r)=>[[-s,-s,r],[s,-s,r],[s,s,r],[-s,s,r]],t=s=>{let r=Math.max(0,Math.min(1,s/3.55));return .095+.645*Math.pow(1-r,2.35)};function i(s,r,o,a,c,l,{topRing:u=!0,botRing:h=!1,cross:p=!0,arch:d=!1}={}){let g=t(s),y=t(r),m=e(g,s),f=e(y,r);for(let _=0;_<4;_++){let v=(_+1)%4;if(oi(n,m[_],f[_],o,c,l,.02),h&&oi(n,m[_],m[v],a*1.15,c,l,.014),u&&oi(n,f[_],f[v],a*1.15,c,l,.014),d){let x=[(f[_][0]+f[v][0])/2,(f[_][1]+f[v][1])/2,r-.01],T=[m[_][0]*.55+f[_][0]*.45,m[_][1]*.55+f[_][1]*.45,s+(r-s)*.45],w=[m[v][0]*.55+f[v][0]*.45,m[v][1]*.55+f[v][1]*.45,s+(r-s)*.45],A=[T[0]*.5+x[0]*.5,T[1]*.5+x[1]*.5,s+(r-s)*.84],I=[w[0]*.5+x[0]*.5,w[1]*.5+x[1]*.5,s+(r-s)*.84];oi(n,T,A,a*1.05,c,l,.014),oi(n,A,x,a*1.05,c,l,.014),oi(n,w,I,a*1.05,c,l,.014),oi(n,I,x,a*1.05,c,l,.014),oi(n,A,[A[0],A[1],r],a*.85,c,l,.01),oi(n,I,[I[0],I[1],r],a*.85,c,l,.01)}else p&&(oi(n,m[_],f[v],a,c,l,.012),oi(n,m[v],f[_],a,c,l,.012))}}i(.44,.9,.068,.036,"tower","tw_b1",{arch:!0}),i(.9,1.24,.062,.034,"tower","tw_b1"),i(1.24,1.54,.056,.032,"tower","tw_b1"),i(1.54,1.82,.052,.03,"white","tw_b2"),i(1.82,2.08,.048,.029,"white","tw_b2"),Zn(n,.235,.045,.08,2.075,"white","tw_md_sk",.335,.065),Zn(n,.348,.068,.048,2.135,"white","tw_md_b"),Zn(n,.316,.06,.076,2.195,"cabin","tw_md_w1"),Zn(n,.344,.066,.034,2.248,"white","tw_md_m"),Zn(n,.316,.06,.074,2.3,"cabin","tw_md_w2");for(let[s,r]of[[.318,.12],[.318,-.12],[-.318,.12],[-.318,-.12],[.12,.318],[-.12,.318],[.12,-.318],[-.12,-.318]])n.box(.022,.022,.185,.004,"white","tw_md_b",{at:[s,r,2.248]});return Zn(n,.356,.07,.052,2.362,"white","tw_md_t"),Zn(n,.24,.046,.04,2.404,"tower","tw_md_c"),i(2.41,2.78,.046,.03,"tower","tw_b3",{botRing:!0}),i(2.78,3.15,.042,.028,"white","tw_b4"),i(3.15,3.52,.038,.026,"tower","tw_b5"),Zn(n,.112,.024,.052,3.525,"tower","tw_td_sk",.168,.036),Zn(n,.178,.038,.034,3.568,"white","tw_td_b"),Zn(n,.158,.034,.078,3.622,"cabin","tw_td_w"),Zn(n,.182,.04,.042,3.68,"tower","tw_td_t"),Zn(n,.125,.028,.042,3.72,"tower","tw_td_c"),n.geo(bt(.062,.24,12,.084),"white","tw_a1",{at:[0,0,3.86],rot:It}),n.geo(bt(.096,.026,16),"white","tw_a1r",{at:[0,0,3.975],rot:It}),n.geo(bt(.045,.28,12,.06),"white","tw_a2",{at:[0,0,4.12],rot:It}),n.geo(bt(.076,.022,16),"white","tw_a2r",{at:[0,0,4.252],rot:It}),n.geo(bt(.032,.26,12,.044),"tower","tw_a3",{at:[0,0,4.39],rot:It}),n.geo(bt(.046,.018,14),"white","tw_a3r",{at:[0,0,4.515],rot:It}),n.geo(bt(.016,.295,12,.031),"tower","tw_a4",{at:[0,0,4.668],rot:It}),n.geo(new an(.019,12,10),"tower","tw_a4",{at:[0,0,4.818]}),{geo:n.build()}}var{PI:Mr,sin:_i,cos:Cs,asin:w1,max:yp,min:ll}=Math,Ke=(n,e)=>{let t=new Ti;return e&&t.position.set(...e),n.add(t),t};function xp(n,e){let t=Xf({street:!0}),{xf:i,xr:s,rw:r}=t.dim,o=i,a=Ke(e),c=Ke(a),l=Ke(c);c.rotation.x=-Mr/2,l.position.z=-Co,n.solid(t.body,l),n.solid(t.bay,l);let u=(G,Y)=>{let $=G.clone(),me=G.index.array,Oe=G.attributes.position,ke=[];for(let Pe=0;Pe<me.length;Pe+=3)Oe.getY(me[Pe])*Y>0&&ke.push(me[Pe],me[Pe+1],me[Pe+2]);return $.setIndex(ke),$},h=[1,-1].map((G,Y)=>{let $=Ke(l,t.hinge),me=u(t.pod,G);return me.translate(-t.hinge[0],0,-t.hinge[2]),n.solid(me,$,_u[Y]),{group:$,u:_u[Y].uniforms.uLamp,set(Oe){$.rotation.y=-t.open*Oe}}}),p=Ke(l,t.hoodHinge);{let G=t.hood.clone();G.translate(...t.hoodHinge.map(Y=>-Y)),n.solid(G,p)}let d=Xn([1.5,.4,.7]),g=Ke(l,d),y=Ke(g),m=new B(...Xn([1.18,.36,.815])).sub(new B(...t.hoodHinge));n.solid(t.stay,y);let f=[[i,1],[i,-1],[s,1],[s,-1]].map(([G,Y])=>{let $=Ke(c,[G,.87*Y,r]),me=n.solid(t.wheel,$);return Y<0&&(me.rotation.z=Mr),G>0&&(me.scale.y=1.22),{s:$,m:me,front:G>0}});n.glass(t.glass,l);let _=(G,Y,$)=>{let me=Ke(l,$),Oe=$.map(ke=>-ke);for(let ke of[G,Y])ke.translate(...Oe);return n.solid(G,me),n.glass(Y,me),me},v=t.doors.map((G,Y)=>{let $=_(G.skin,G.glass,t.hinges.door[Y]);return me=>{$.rotation.z=-G.k*me}}),x=_(t.hatch,t.hatchGlass,t.hinges.hatch),T=Ke(l);n.solid(t.room,T);let w=Ke(T,t.hinges.helm),A=Ke(w);w.rotation.y=.42,n.solid(t.helm,A),T.visible=!1;let I=[1,-1].map(G=>{let Y=Ke(l,[o,.765*G,.33]);return n.solid(t.spring,Y),Y.visible=!1,$=>{Y.visible=$>.01,Y.position.z=.33-$,Y.scale.z=(.5+$)/.3}});n.fill(t.under,l);let E=G=>Xn([0,0,G])[2],S=Ke(l,[t.hang[0]+.1,0,E(1.205)]);S.scale.setScalar(1.32),n.behind(t.doll,S);let D=Ke(S,[0,0,-.098]);n.behind(t.eyes,D),n.behind(t.view,l).position.set(t.hang[0]+.08,0,E(1.226));for(let[G,Y]of[[.1,.46],[-.5,.46]]){let $=new Ue;$.grid((Pe,k)=>[Pe,k,0],[0,1,12],[0,1,1],"ink","wip",{mirror:!1,dir:[0,0,1]});let me=$.build(),Oe=me.attributes.position,ke=.085;n.solid(me,l);for(let Pe=0;Pe<26;Pe++){let k=Pe%13/12*Y,H=Pe>12?.019:0;Oe.setXYZ(Pe,...t.pane(G+k*Cs(ke)-H*_i(ke),.02+k*_i(ke)+H*Cs(ke)))}}let O=[],X=G=>{let Y=new Image;return O.push(new Promise($=>{Y.onload=Y.onerror=$})),Y.src=G,($,me,Oe)=>{Y.naturalWidth&&$.drawImage(Y,0,0,me,Oe)}},N={plateF:[1024,512,X(tp)],plateB:[1024,512,X(np)]};for(let{name:G,geo:Y}of t.decals)N[G]&&n.decal(Y,l,...N[G]);let K=rp(t.roofZ);n.solid(K.geo,l);let Q=Ke(l,[K.x+.12,0,K.top]),oe={left:0,right:0,hatch:0},V=()=>{T.visible=oe.left+oe.right+oe.hatch>.002};return{turn:a,car:c,shell:l,hood:p,pods:h,wheels:f,hang:S,seat:Q,rw:r,helm:A,springs:I,ready:Promise.all(O),door(G,Y){v[G](Y),oe[G?"right":"left"]=Y,V()},hatch(G){x.rotation.y=G,oe.hatch=G,V()},bonnet(G){p.rotation.y=-G;let Y=Cs(G),$=_i(G),me=t.hoodHinge[0]+m.x*Y-m.z*$,Oe=t.hoodHinge[2]+m.x*$+m.z*Y,ke=me-d[0],Pe=Oe-d[2],k=Math.hypot(ke,Pe,m.y-d[1]);y.visible=G>.06,g.rotation.y=-Math.atan2(Pe,ke),y.scale.x=k/.6}}}function _p(n,e){let t=op(),i=Ke(e),s=Ke(i);s.rotation.x=-Mr/2;let{L:r,flat:o}=bu;n.solid(t.base,s);let a=Ke(s);n.solid(t.deck,a);let c=Ke(s),l=Ke(c),u=Ke(c);n.solid(t.arm,l),n.solid(t.armB,u);let h=[0,1,2].map(()=>{let y=Ke(c);return n.solid(t.tie,y),y}),p=Ke(c),d=Ke(c);n.solid(t.ram,p),n.solid(t.rod,d);let g=.062;return{node:i,set(y){let m=yp(0,y-g),f=w1(ll(1,m/(r*.965))),_=Cs(f),v=g+m/2,x=r/2*.965;a.position.z=y+.045,c.visible=y>.1,l.position.set(0,0,v),u.position.set(0,0,v),l.rotation.y=-f,u.rotation.y=f,h[0].position.set(-x*_*.5,0,v-x*_i(f)*.5),h[1].position.set(x*_*.5,0,v-x*_i(f)*.5);let T=[-x*_*.62,v-x*_i(f)*.62],w=[x*_*.36,v+x*_i(f)*.36],A=Math.atan2(w[1]-T[1],w[0]-T[0]);p.position.set(T[0],0,T[1]),p.rotation.y=-A,d.position.set(w[0],0,w[1]),d.rotation.y=-A,h[2].position.set(w[0],0,w[1])}}}function vp(n,e){let t=lp(),i=Ke(e),s=Ke(i);s.rotation.x=-Mr/2,n.solid(t.body,s);let{base:r,arm:o,from:a,to:c,L:l}=br;n.decal(t.word,s,1024,232,fp);let u=t.trays.map(({k:h,geo:p,hinge:d},g)=>{let y=Ke(s),m=Ke(y,d);n.solid(p,y),n.solid(t.lids[g],m);let f=[-1,1].map(_=>{let v=Ke(s,[_*(l/2+.007),h*.055,r-.03]);return n.solid(t.arm,v),v});return{k:h,tray:y,lid:m,arms:f}});return{node:i,set(h){let p=yp(0,(h-.22)/.78),d=a+(c-a)*p;for(let{k:g,tray:y,lid:m,arms:f}of u){y.position.set(0,g*o*(_i(d)-_i(a)),r+.012+o*(Cs(d)-Cs(a)));let _=ll(1,h/.22);m.rotation.x=-g*(.4*_+(g>0?2.35:1.45)*p);for(let v of f)v.rotation.x=-g*d,v.visible=p>.001}}}}var S1={photos:[.545,.035,.15],sketches:[.265,-.115,.05],books:[-.065,-.105,0],cars:[-.3,-.01,.1],united:[-.56,-.03,0]},bp={photos:[.4,.23],sketches:[.25,.34],books:[.46,.31],cars:[.3,.26],united:[.27,.27]},E1=n=>`/_next/image?url=${encodeURIComponent(n)}&w=256&q=75`;function Mp(n,e){let t=up(),i=dp(),s=Ke(e),r=Ke(s,t.hinge),o=Ke(s,[0,0,.03]);n.solid(t.base,s),n.solid(t.lid,r);let a=n.decal(t.word,r,1024,170,pp),c=[.735,-.745].map(d=>{let g=Ke(s,[d,-.1,.1]);return n.solid(t.stay,g),g}),l=[],u=(d,g,y,m,f)=>{let _=null,v=n.decal(d,g,y,m,x=>{_?.naturalWidth&&x.drawImage(_,0,0,y,m)});l.push(()=>{if(_)return null;_=new Image;let x=new Promise(T=>{_.onload=_.onerror=()=>{v.paint(),T()}});return _.src=E1(f),x})},h={};for(let[d,[g,y,m]]of Object.entries(S1)){let f=Ke(o,[g,y,0]),_=Ke(f);_.rotation.z=m,n.solid(i[d].geo,_),h[d]={at:f,g:_}}u(i.sketches.page,h.sketches.g,320,416,"/sketches/page-1.jpg"),[["/v2/namiya.jpg",256,384],["/books/travelling-cat.jpg",256,400],["/books/miss-prym.jpg",256,420]].forEach(([d,g,y],m)=>u(i.books.covers[m],h.books.g,g,y,d));let p=Ke(o,[-.56,.17,0]);return n.solid(i.scarf.geo,p),{node:s,things:h,word:a,load:()=>Promise.all(l.map(d=>d())),set(d){r.rotation.x=d;let g=d>.3;if(o.visible=g,g){let _=ll(1,(d-.3)/.55);o.scale.set(1,1,.28+.72*_)}let y=d>.48;if(p.visible=y,y){let _=ll(1,(d-.48)/.65),v=_*_*(3-2*_);p.scale.set(1,.35+.65*v,.35+.65*v),p.rotation.x=-.32*(1-v)}let m=Cs(d),f=_i(d);for(let _ of c){let T=t.hinge[1]+.4*m-.03*f,w=t.hinge[2]+.4*f+.03*m,A=T+.1,I=w-.1;_.visible=d>.35,_.rotation.x=-Math.atan2(A,I),_.scale.z=Math.hypot(A,I)/.3}}}}function wp(n,e){let t=mp(),i=Ke(e),s=Ke(i);return s.rotation.x=-Mr/2,n.solid(t.geo,s),{node:i}}var hl={at:[-1.93,0,-4.25],yaw:.28};function Sp(n,e){let t=gp(),i=Ke(e,hl.at),s=Ke(i);return i.rotation.y=hl.yaw,s.rotation.x=-Mr/2,n.solid(t.geo,s),{node:i}}var{sin:ss,cos:rs}=Math,Mu={"hash-it":{at:[1.62,.16,.72],yaw:1.06,pitch:.17,span:2.25,lamps:1},baithak:{at:[.16,.5,.8],yaw:-.46,pitch:.19,span:2.1,left:1.1},"order-book":{at:[1.26,0,.72],yaw:1.14,pitch:.46,span:2.1,hood:1},bide:{at:[-1.35,.05,.92],yaw:-1.08,pitch:.56,span:2.2,hatch:1},"git-pilot":{at:[.28,-.45,.82],yaw:3.62,pitch:.2,span:2.1,right:1.1},"dip-dash":{at:[1.28,.87,.36],yaw:.62,pitch:.06,span:1.7,droop:.17},pathly:{at:[1.72,.52,.5],yaw:.92,pitch:.13,span:1.75,blink:1}};function ul({at:[n,e,t],yaw:i,pitch:s},r,o,a,c){let l=-rs(i)*n+ss(i)*e,u=ss(i)*n+rs(i)*e,h=t+r,p=yi-(h*ss(s)+u*rs(s));return{s:o,x:a-o*yi*l/p,y:c+o*yi*(h*rs(s)-u*ss(s))/p}}function wu([n,e,t],i,s,r,o){let a=-rs(i)*n+ss(i)*e,c=ss(i)*n+rs(i)*e,l=t+r,u=yi-(l*ss(s)+c*rs(s));return[o.x+o.s*yi*a/u,o.y-o.s*yi*(l*rs(s)-c*ss(s))/u]}var T1=`attribute vec2 a;uniform vec4 box;uniform vec4 ball;uniform vec4 view;varying vec2 p;varying float n;
void main(){p=a*(box.zw+2.);vec2 s=(box.xy+p)/ball.x;float cf=cos(s.y),r=ball.x+ball.z;vec3 q=vec3(r*cf*sin(s.x),r*sin(s.y),r*cf*cos(s.x)-ball.x);n=cf*cos(s.x);
float w=(ball.y-q.z)/ball.y;vec2 c=(view.xy*w+q.xy)/view.zw*2.-w;gl_Position=vec4(c.x,-c.y,0.,w);}`,A1=`#extension GL_OES_standard_derivatives : enable
precision highp float;uniform sampler2D t;uniform vec4 box;uniform vec4 crop;uniform vec2 look;varying vec2 p;varying float n;
void main(){vec2 d=abs(p)-box.zw*.5+look.x;float e=length(max(d,0.))+min(max(d.x,d.y),0.)-look.x,f=max(fwidth(e),.0001);float a=clamp(.5-e/f,0.,1.);if(a<=0.)discard;
vec2 u=p/box.zw+.5;vec3 k=texture2D(t,crop.xy+clamp(u,0.,1.)*crop.zw).rgb;float line=clamp(1.5-abs(e+f*.5)/f,0.,1.);k=mix(k,vec3(.063,.047,.125),line*look.y);
a*=smoothstep(.30,.80,n);gl_FragColor=vec4(k*a,a);}`;function Ep(n){let e=n.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e||!e.getExtension("OES_standard_derivatives"))return null;let t=e.getExtension("EXT_texture_filter_anisotropic"),i=y=>(y&y-1)===0,s=(y,m)=>{let f=e.createShader(y);if(e.shaderSource(f,m),e.compileShader(f),!e.getShaderParameter(f,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(f));return f},r=e.createProgram();e.attachShader(r,s(e.VERTEX_SHADER,T1)),e.attachShader(r,s(e.FRAGMENT_SHADER,A1)),e.linkProgram(r),e.useProgram(r);let o=Object.fromEntries(["box","ball","view","crop","look"].map(y=>[y,e.getUniformLocation(r,y)])),a=28,c=14,l=[],u=[];for(let y=0;y<=c;y++)for(let m=0;m<=a;m++)l.push(m/a-.5,y/c-.5);for(let y=0;y<c;y++)for(let m=0;m<a;m++){let f=y*(a+1)+m;u.push(f,f+1,f+a+1,f+1,f+a+2,f+a+1)}e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(l),e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(u),e.STATIC_DRAW);let h=e.getAttribLocation(r,"a");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let p=document.createElement("canvas"),d=p.getContext("2d",{alpha:!1}),g=y=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR)};return{still(y,m,f,_){let v=y??e.createTexture(),x=Math.min(2048,2**Math.ceil(Math.log2(f)-.2)),T=Math.min(1024,2**Math.ceil(Math.log2(_)-.2)),w=m;return(!i(f)||!i(_)||f!==x||_!==T)&&(p.width=x,p.height=T,d.imageSmoothingQuality="high",d.drawImage(m,0,0,x,T),w=p),e.bindTexture(e.TEXTURE_2D,v),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,w),e.generateMipmap(e.TEXTURE_2D),g(e.LINEAR_MIPMAP_LINEAR),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,8),v},moving(y,m){let f=y??e.createTexture();return e.bindTexture(e.TEXTURE_2D,f),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,m),g(e.LINEAR),f},size(y,m,f){n.style.width=y+"px",n.style.height=m+"px";let _=Math.round(y*f),v=Math.round(m*f);(n.width!==_||n.height!==v)&&(n.width=_,n.height=v),e.viewport(0,0,_,v)},begin(y,m,f,_,v,x){e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),this.R=v,this.P=x,e.uniform4f(o.view,y,m,f,_)},put(y,m,f,_,v,x,T,w,A){e.bindTexture(e.TEXTURE_2D,y),e.uniform4f(o.box,m,f,_,v),e.uniform4f(o.ball,this.R,this.P,w,0),e.uniform4f(o.crop,...x),e.uniform2f(o.look,T,A),e.drawElements(e.TRIANGLES,u.length,e.UNSIGNED_SHORT,0)}}}var{min:Bo,max:Uo,abs:bn,sin:rE,cos:R1,exp:C1,round:I1,PI:P1}=Math,ko=(n,e,t)=>Bo(t,Uo(e,n)),Tp=180/P1,L1=.15;function Ap({still:n,slid:e,tag:t}){let i=k=>document.getElementById(k),s=document.documentElement,r=()=>s.dataset.side==="work",o=i("shown"),a=i("skin"),c,l=!1;for(let k of document.querySelectorAll(".about p")){let H=k.firstChild,Z=H.data.trim().split(" ");H.replaceWith(...Z.flatMap((le,he)=>{let ne=document.createElement("span");return ne.textContent=le,he?[" ",ne]:[ne]})," ")}let u=[...document.querySelectorAll("[data-lie], .name>*, .about p>*")].map(k=>({el:k,x:0,y:0,h:0})),h=[...document.querySelectorAll(".job")].map((k,H)=>{let Z=k.querySelector(".strip"),le={el:k,i:H,strip:Z,y:0,h:0,turn:0,to:0,v:0,held:!1};return le.pieces=[...Z.querySelectorAll(".piece")].map(he=>({el:he,r:+he.style.getPropertyValue("--r"),says:"Read more",img:he.querySelector("img"),film:he.querySelector("video"),plate:he.querySelector(".plate"),tex:null,still:null,own:1,lift:0,over:!1,x:0,w:0})),le}),p=h.flatMap(k=>k.pieces),d=()=>!matchMedia("(min-width:900px) and (min-aspect-ratio:1/1)").matches,g=0,y=0,m=0,f=0,_=0,v=1e3,x=1500,T=0,w=0,A=0,I=0,E=(k,H,Z,le)=>{k.still?.src.close?.(),k.still={src:H,w:Z,h:le},G()},S=()=>{if("moving"in s.dataset)return!1;let k=p.find(he=>he.still&&!he.off)??p.find(he=>he.still);if(!k)return!1;let{src:H,w:Z,h:le}=k.still;return k.still=null,k.own=k.plate?k.r:Z/le,k.tex=c.still(k.tex,H,Z,le),H.close?.(),k.el.dataset.drawn="",!0},D=k=>{if(k.film&&(k.film.poster=k.film.dataset.poster),!!c){if(k.img){let H=()=>{let Z=k.img;Z.naturalWidth&&createImageBitmap(Z).then(le=>{E(k,le,le.width,le.height)}).catch(()=>{})};k.img.complete&&H(),k.img.addEventListener("load",H)}if(k.film){let H=new Image;H.onload=()=>{E(k,H,H.naturalWidth,H.naturalHeight)},H.src=k.film.dataset.poster;let Z=()=>{k.film.readyState>=2&&(k.live=c.moving(k.live,k.film),k.own=k.film.videoWidth/k.film.videoHeight,k.el.dataset.drawn="",G()),k.film.requestVideoFrameCallback?.(Z)};k.film.requestVideoFrameCallback?.(Z)}}},O=k=>{let le=1024/(k.r*512),he=Object.assign(document.createElement("canvas"),{width:1024,height:512}),ne=he.getContext("2d"),Ze=k.plate.classList.contains("yellow"),F=Ze?"#17122c":"#fff",[rt,Ce]=k.plate.children;ne.scale(le,1);let Be=k.r*512,Se=512/240;ne.fillStyle=Ze?"#ffc12e":"#1257f6",ne.fillRect(0,0,Be,512),ne.strokeStyle=F,ne.lineWidth=3*Se,ne.beginPath(),ne.roundRect(7*Se,7*Se,Be-14*Se,512-14*Se,8*Se),ne.stroke(),ne.fillStyle=F,ne.textBaseline="alphabetic",ne.font=`700 ${512*.27}px Satoshi`,ne.letterSpacing=`${-.045*512*.27}px`;let yt=Be*.09;ne.fillText(rt.textContent,yt,512*.5),ne.font=`500 ${512*.07}px Satoshi`,ne.letterSpacing="0px";let Ee=[],Ge="";for(let ct of Ce.textContent.split(" ")){let xt=Ge?Ge+" "+ct:ct;ne.measureText(xt).width>512*.07*10.5?(Ee.push(Ge),Ge=ct):Ge=xt}Ee.push(Ge),Ee.forEach((ct,xt)=>ne.fillText(ct,yt,512*(.625+xt*.085))),E(k,he,1024,512)};function X(){if(!r()||!o.offsetWidth){for(let Z of p)Z.go&&(Z.go=!1,Z.film.pause());return}if(l||Pe(),s.dataset.project){m=0;for(let Z of u)Z.el.style.transform=Z.el.style.visibility="",Z.out=!1;for(let Z of p)Z.go&&(Z.go=!1,Z.film.pause());return}g=s.clientWidth,y=innerHeight,m=o.offsetWidth,I=o.offsetHeight,T=I1(y*.16),f=0;for(let Z=o;Z;Z=Z.offsetParent)f+=Z.offsetTop;let k=Z=>{let le=0,he=0,ne=Z;for(;ne&&ne!==o;)le+=ne.offsetLeft,he+=ne.offsetTop,ne=ne.offsetParent;return[le,he]};for(let Z of u){let[le,he]=k(Z.el);Z.w=Z.el.offsetWidth,Z.h=Z.el.offsetHeight,Z.x=le+Z.w/2,Z.y=he+Z.h/2}let H=parseFloat(getComputedStyle(o).paddingLeft);for(let Z of h){let[le,he]=k(Z.strip);Z.h=Z.strip.offsetHeight,Z.y=he+Z.h/2;let ne=parseFloat(getComputedStyle(Z.strip.firstElementChild).columnGap),Ze=le;for(let F of Z.pieces)F.w=Z.h*F.r,F.x=Ze+F.w/2,F.at=Ze-le,F.el.style.zIndex=20-Z.pieces.indexOf(F),Ze+=F.w+ne;Z.long=Ze-ne-le,Z.lo=Bo(0,m-H*.9-le-Z.long)}_=H+(m-H)*.1,v=n.matches||!c?1e5:ko(m,1e3,1900)*1.5/L1,x=1600,c?.size(m,y+T*2,Bo(2,devicePixelRatio||1)),K(),G()}let N=(k,H,Z=0)=>{let le=k-_,he=le/v,ne=H/v;return`translate(${(-le).toFixed(2)}px,${(-H).toFixed(2)}px) perspective(${x}px) translateZ(${(-v).toFixed(1)}px) rotateY(${(he*Tp).toFixed(4)}deg) rotateX(${(-ne*Tp).toFixed(4)}deg) translateZ(${v.toFixed(1)}px) scaleX(${R1(ne).toFixed(4)})`};function K(){if(!m)return;let k=scrollY-f+y/2;for(let Z of u){let le=Z.y-k,he=bn(le)>y*.72+Z.h;he!==Z.out&&(Z.out=he,Z.el.style.visibility=he?"hidden":""),he||(Z.el.style.transform=N(Z.x,le))}let H=k-y/2-T;c&&(a.style.transform=`translateY(${H}px)`,c.begin(_,y/2+T,m,y+T*2,v,x));for(let Z of h){let le=Z.y-k,he=bn(le)>y*.66+Z.h;for(let ne of Z.pieces){let Ze=ne.x+Z.turn,F=he||Ze+ne.w/2<-120||Ze-ne.w/2>m+160;if(F!==ne.off&&(ne.off=F,ne.el.style.visibility=F?"hidden":""),ne.now=Ze,F)continue;ne.el.style.transform=`translate(${(Ze-ne.x).toFixed(2)}px,0) `+N(Ze,le);let rt=ne.film&&ne.live?ne.live:ne.tex;if(!c||!rt)continue;let Ce=ne.own/ne.r,Be=Ce>1?[(1-1/Ce)/2,0,1/Ce,1]:[0,0,1,Ce];c.put(rt,Ze-_,le,ne.w,Z.h,Be,12,ne.lift,.11+.14*ne.lift/12)}}for(let Z of h)for(let le of Z.pieces){let he=le.film;if(!he)continue;let ne=r()&&!le.off&&!n.matches&&!document.hidden&&bn(Z.y-k)<y*.5+Z.h*.3&&le.now-le.w*.2<m;ne!==!!le.go&&(le.go=ne,ne?he.play().catch(()=>{}):he.pause())}}let Q=k=>{let H=k.pieces.map(Z=>Uo(k.lo,-Z.at));return[...new Set(H)]},oe=(k,H)=>Q(k).reduce((Z,le)=>bn(le-H)<bn(Z-H)?le:Z,1e9);function V(k){w=0;let H=A?Bo(.05,(k-A)/1e3):1/60,Z=Uo(1,Math.ceil(H/.008)),le=H/Z;A=k;let he=!1;for(let ne of h){if(ne.held){he=!0;continue}if(!(ne.to===ne.turn&&!ne.v)){for(let Ze=0;Ze<Z;Ze++)ne.v+=((ne.to-ne.turn)*120-ne.v*21)*le,ne.turn+=ne.v*le;bn(ne.to-ne.turn)>.1||bn(ne.v)>1?he=!0:(ne.turn=ne.to,ne.v=0)}}for(let ne of p){let Ze=ne.over&&!Y?12:0,F=Ze-ne.lift;bn(F)>.05?(ne.lift+=F*(1-C1(-H/.07)),he=!0):ne.lift=Ze,ne.over&&ne.shut!==!me(ne)&&(ne.shut=!ne.shut,ne.el.dataset.tag=ne.shut?"Bring it over":ne.says,t.refresh())}c&&S()&&(he=!0),K(),he?G():A=0}let G=()=>{l&&r()&&(w||=requestAnimationFrame(V))};addEventListener("scroll",G,{passive:!0}),addEventListener("resize",X),document.addEventListener("visibilitychange",G),n.addEventListener("change",X);let Y=null,$=!1,me=k=>k.now-k.w/2>-8&&k.now+k.w*.1<m,Oe=(k,H)=>{k.to=Uo(k.lo,-H.at),G()};for(let k of h){k.strip.addEventListener("dragstart",H=>H.preventDefault()),k.strip.addEventListener("pointerdown",H=>{$=!1,!H.button&&(Y={r:k,id:H.pointerId,x:H.clientX,y:H.clientY,from:k.turn,last:0,t:H.timeStamp,v:0,touch:H.pointerType!=="mouse"})}),k.strip.addEventListener("wheel",H=>{bn(H.deltaX)<=bn(H.deltaY)||(H.preventDefault(),k.held=!0,k.v=0,k.turn=ko(k.turn-H.deltaX,k.lo-30,30),clearTimeout(k.rest),k.rest=setTimeout(()=>{k.held=!1,k.to=ko(k.turn,k.lo,0),G()},90),G())},{passive:!1}),k.strip.addEventListener("click",H=>{if($){H.preventDefault(),H.stopPropagation(),$=!1;return}let Z=k.pieces.find(le=>le.el===H.target.closest(".piece"));Z&&H.detail&&!me(Z)&&!(H.metaKey||H.ctrlKey||H.shiftKey)&&(H.preventDefault(),e(),Oe(k,Z))},!0);for(let H of k.pieces)H.el.addEventListener("focus",()=>{H.el.matches(":focus-visible")&&Oe(k,H)}),H.el.addEventListener("pointerenter",Z=>{H.shut=!me(H),H.el.dataset.tag=H.shut?"Bring it over":H.says,Z.pointerType==="mouse"&&!n.matches&&(H.over=!0,G())},!0),H.el.addEventListener("pointerleave",()=>{H.over=!1,G()})}addEventListener("pointermove",k=>{if(!Y||k.pointerId!==Y.id)return;let H=k.clientX-Y.x,Z=k.clientY-Y.y,le=Y.r;if(!$){if(Y.touch&&bn(Z)>bn(H)){bn(Z)>6&&(Y=null);return}if(bn(H)<5)return;$=!0,s.dataset.held="",t.hide(),e(),le.held=!0,le.v=0}let he=Uo(.001,(k.timeStamp-Y.t)/1e3);Y.v+=((H-Y.last)/he-Y.v)*Bo(1,he*26),Y.last=H,Y.t=k.timeStamp;let ne=Y.from+H;le.turn=ne<le.lo?le.lo-(le.lo-ne)*.3:ne>0?ne*.3:ne,G()},{passive:!0});let ke=k=>{if(!Y||k.pointerId!==Y.id)return;let{r:H,v:Z,t:le}=Y,he=k.timeStamp-le>90?0:ko(Z,-2600,2600);Y=null,delete s.dataset.held,H.held=!1,$&&(H.to=oe(H,H.turn+he*.18),H.v=he,G(),setTimeout(()=>{$=!1},0))};addEventListener("pointerup",ke),addEventListener("pointercancel",ke);function Pe(){l=!0;for(let k of h)k.turn=k.to=ko(-k.strip.scrollLeft,-1e4,0),k.strip.scrollLeft=0;s.dataset.bent="";try{c=Ep(a)}catch{c=null}p.forEach(D),document.fonts.ready.then(X),c&&Promise.all([document.fonts.load("700 40px Satoshi"),document.fonts.load("500 40px Satoshi")]).then(()=>p.forEach(k=>k.plate&&O(k)))}return a.addEventListener("webglcontextlost",()=>{c=null;for(let k of p)delete k.el.dataset.drawn;X()}),{measure:X}}function Rp(n){return{kind:n.kind,mode:n.mode,mix:Math.min(1,Math.max(0,n.mix??(n.mode==="send"?.25:1))),tail:Math.max(0,n.tail??0),build:n.build}}var F1=.5,Su=new WeakMap;function Cp(n,e,t){let i=Su.get(n);i||Su.set(n,i=new Map);let s=i.get(e);if(s)return s;let r=e.build(n);r.output.connect(t);let o={nodes:r,users:0};return i.set(e,o),o}function Ip(n,e,t){return Cp(n,e,t).nodes}function Pp(n,e,t){let i=Cp(n,e,t);return i.timer!==void 0&&clearTimeout(i.timer),i.timer=void 0,i.users+=1,i.nodes}function Lp(n,e){let t=Su.get(n),i=t?.get(e);!t||!i||i.users===0||(i.users-=1,!(i.users>0)&&(i.timer=setTimeout(()=>{i.users>0||t.get(e)!==i||(t.delete(e),i.nodes.output.disconnect())},(e.tail+F1)*1e3)))}function Eu(n,e,t){let i=e.build(n),s=n.createGain();if(e.mix>=1)return t.connect(i.input),i.output.connect(s),s;let r=n.createGain();r.gain.value=1-e.mix;let o=n.createGain();return o.gain.value=e.mix,t.connect(r).connect(s),t.connect(i.input),i.output.connect(o).connect(s),s}function Tu(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/2**32}}var dl=(n,e=Math.random)=>1+(e()*2-1)*n,Fp=10,D1=.045;function k1(n,e,t,{decay:i=1.2,predelay:s=.01,damping:r=.5,width:o=1,seed:a=7}){let c=Math.log(1e3)/Math.max(.05,i),l=1+r*12,u=Math.floor(s*t);[n,e].forEach((d,g)=>{let y=Tu(a+g*7919),m=0,f=0;for(let v=u;v<d.length;v++){let x=(v-u)/t,T=Math.exp(-l*x/Math.max(.05,i));m+=T*(y()*2-1-m),d[v]=m*Math.exp(-c*x)}for(let v=0;v<Fp;v++){let x=u+Math.floor(y()*D1*t);x<d.length&&(d[x]=(d[x]??0)+(y()*2-1)*.6*(1-v/Fp))}for(let v=0;v<d.length;v++)f+=(d[v]??0)**2;let _=f>0?1/Math.sqrt(f):0;for(let v=0;v<d.length;v++)d[v]=(d[v]??0)*_});let p=Math.min(1,Math.max(0,o));for(let d=0;d<e.length;d++){let g=n[d]??0,y=e[d]??0,m=(g+y)/2;n[d]=m+(g-m)*p,e[d]=m+(y-m)*p}}function B1(n={}){let e=n.decay??1.2,t=n.predelay??.01;return Rp({kind:"reverb",mode:"send",mix:n.mix??.25,tail:e+t,build(i){let s=i.sampleRate,r=Math.max(1,Math.ceil((e+t)*s)),o=i.createBuffer(2,r,s);k1(o.getChannelData(0),o.getChannelData(1),s,n);let a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=n.tone??6e3,a.Q.value=.5;let c=i.createConvolver();return c.normalize=!1,c.buffer=o,a.connect(c),{input:a,output:c}}})}function Dp(n={}){return B1({decay:.32,predelay:.008,damping:.6,tone:3800,mix:.08,...n})}var Bp={subtle:.8,normal:1,strong:1.12},Au={subtle:0,normal:1,strong:2},U1=Dp();function Up(n,e=[]){for(let t of n)Array.isArray(t)?Up(t,e):e.push(t);return e}function No(n){return typeof n=="object"&&n!==null&&n.__ruido==="cue"}function fl(n){return typeof n=="object"&&n!==null&&n.__ruido==="theme"}function Np(n){return"layers"in n}function N1(n){return Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Np(t)?Ru(t):t]))}function O1(n){return Object.values(n.keys??{}).every(e=>!Np(e)||No(e))}function Ru(n){return No(n)&&O1(n)?n:{layers:Up(n.layers),gain:n.gain??1,...n.vary?{vary:n.vary}:{},room:n.room??1,retrigger:n.retrigger??"replace",minInterval:n.minInterval??.02,effects:n.effects??[],...n.keys?{keys:N1(n.keys)}:{},__ruido:"cue"}}function Op(n,e){let t=Au[e]??Au.normal;return n.filter(i=>!i.from||Au[i.from]<=t)}function Oo(n){let e=n.extends,t={...e?.cues??{}};for(let[i,s]of Object.entries(n.cues))t[i]=Ru(s);return{name:n.name,cues:t,gain:n.gain??e?.gain??1,room:n.room??e?.room??1,space:n.space!==void 0?n.space:e?.space??U1,__ruido:"theme"}}function kp(n,e){let t=e,i=e;for(let s of n)s.mode==="insert"?t+=s.tail:s.mix>0&&(i=Math.max(i,t+s.tail));return{tail:Math.max(i,t),linger:t}}function zp(n,e){return e.space&&e.space.mix*n.room*e.room>0?e.space:null}function Hp(n,e,t){let i=0,s=0,r=new Set;for(let a of e){if(!a.effects?.length||r.has(a.effects))continue;r.add(a.effects);let c=kp(a.effects,0);i=Math.max(i,c.tail),s=Math.max(s,c.linger)}let o=kp(n.effects,s);return i=Math.max(i,o.tail,t?o.linger+t.tail:0),{tail:i,linger:o.linger}}var z1=Math.log(1e3),zo=n=>Math.max(n,1e-4)/z1,H1=(n,e,t)=>Math.min(t,Math.max(e,n));function V1(n,e={}){let t=(i,s)=>n[i]??e[i]??s;return{attack:Math.max(5e-4,t("attack",.002)),decay:Math.max(.001,t("decay",.2)),sustain:H1(t("sustain",0),0,1),release:Math.max(.005,t("release",.15)),hold:Math.max(0,t("hold",.4)),peak:Math.max(0,t("peak",.2))}}function G1(n,e){return e===1?n:{...n,attack:n.attack*e,decay:n.decay*e,release:n.release*e,hold:n.hold*e}}function W1(n){return n.sustain>0?n.attack+n.hold+n.release:n.attack+n.decay}function Vp(n,e,t){if(t<=0)return 0;if(t<n.attack)return e*t/n.attack;let i=n.sustain*e;return i+(e-i)*Math.exp(-(t-n.attack)/zo(n.decay))}function X1(n,e,t,i,s){n.setValueAtTime(0,i),n.linearRampToValueAtTime(t,i+e.attack),n.setTargetAtTime(e.sustain*t,i+e.attack,zo(e.decay));let r=e.sustain>0?1/0:i+e.attack+e.decay,o=!1,a=i+e.attack,c=u=>{n.cancelScheduledValues(u),!(u<=i||u>=a)&&(n.linearRampToValueAtTime(Vp(e,t,u-i),u),a=u)},l=u=>{if(o||e.sustain===0)return r;o=!0;let h=Math.max(u,i);return c(h),n.setValueAtTime(Vp(e,t,h-i),h),n.setTargetAtTime(0,h,zo(e.release)),r=h+e.release,r};return!s&&e.sustain>0&&l(i+e.attack+e.hold),{get end(){return r},release:l,cut:c}}var Gp=.05,Wp=.006,q1=.12,Is=(n,e,t)=>Math.min(t,Math.max(e,n)),wr=(n,e)=>n!==void 0&&Number.isFinite(n)?n:e;function Xp(n,e){return Is(e,10,n.sampleRate/2*.95)}function Sr(n,e,t,i,s,r){e.setValueAtTime(Xp(n,t),r),i!==void 0&&e.exponentialRampToValueAtTime(Xp(n,i),r+Math.max(.001,s))}function Er(n,e,t,i){let{context:s,time:r}=n,o=s.createOscillator();o.frequency.value=e.rate;let a=s.createGain(),c=r+(e.delay??0)*n.stretch;return a.gain.setValueAtTime(0,r),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(i,c+q1),o.connect(a).connect(t),o.start(r),o}function Y1(n,e,t){let{context:i,time:s}=n,r=i.createBiquadFilter();r.type=e.type??"lowpass";let o=(e.track===!1?1:n.pitch)*n.force,a=e.glideTo===void 0?void 0:e.glideTo*o,c=e.glideTime===void 0?t.attack+t.decay:e.glideTime*n.stretch;return Sr(i,r.frequency,e.frequency*o,a,c,s),e.q!==void 0&&(r.Q.value=e.q),r}function Tr(n,e,t){let{context:i,time:s}=n,r=G1(t,n.stretch),o=i.createGain(),a=X1(o.gain,r,r.peak*n.force,s,n.held);if(e.pan){let u=i.createStereoPanner();u.pan.value=Is(e.pan,-1,1),o.connect(u).connect(n.destination)}else o.connect(n.destination);let c=o,l=[];if(e.tremolo&&e.tremolo.depth>0){let u=Is(e.tremolo.depth,0,1),h=i.createGain();h.gain.value=1-u/2,l.push(Er(n,e.tremolo,h.gain,u/2)),h.connect(c),c=h}if(e.filter){let u=Y1(n,e.filter,r);u.connect(c),c=u}return{input:c,env:r,voice(u){let h=[...u,...l],p=d=>{for(let g of h)try{g.stop(d)}catch{}};return Number.isFinite(a.end)&&p(a.end+Gp),{get end(){return a.end},release(d){let g=a.release(d);return Number.isFinite(g)&&p(g+Gp),g},stop(d){a.cut(d),o.gain.setTargetAtTime(0,d,Wp),p(d+Wp*8)}}}}}function Ar(n,e,t,i){let s=V1(e,t);return{kind:n,offset:Math.max(0,e.offset??0),length:W1(s),...e.from?{from:e.from}:{},...e.effects?.length?{effects:e.effects}:{},render:r=>i(r,s)}}function Xt(n={}){let e=n.frequency===void 0?void 0:{type:n.type??"bandpass",frequency:n.frequency,...n.q!==void 0?{q:n.q}:{},...n.glideTo!==void 0?{glideTo:n.glideTo}:{},...n.glideTime!==void 0?{glideTime:n.glideTime}:{},...n.track!==void 0?{track:n.track}:{}};return Ar("noise",n,{decay:.02},(t,i)=>{let s=Tr(t,{...n,...e?{filter:e}:{}},i),r=t.noise(n.color??"white"),o=t.context.createBufferSource();return o.buffer=r,o.loop=!0,o.connect(s.input),o.start(t.time,t.random()*r.duration),s.voice([o])})}function Mn(n){return Ar("tone",n,{},(e,t)=>{let i=Tr(e,n,t),{context:s,time:r}=e,o=s.createOscillator();o.type=n.waveform??"sine";let a=n.glideTime===void 0?i.env.attack+i.env.decay:n.glideTime*e.stretch;Sr(s,o.frequency,n.frequency*e.pitch,n.glideTo===void 0?void 0:n.glideTo*e.pitch,a,r),n.detune&&(o.detune.value=n.detune);let c=[o];return n.vibrato&&n.vibrato.depth>0&&c.push(Er(e,n.vibrato,o.detune,n.vibrato.depth)),o.connect(i.input),o.start(r),i.voice(c)})}var qp={glass:[[1,1],[2.756,.3],[5.404,.1]],marimba:[[1,1],[3.99,.22],[9.85,.04]],bell:[[.5,.3],[1,1],[1.19,.4],[1.5,.22],[2,.3],[2.51,.14],[3.01,.08]],metal:[[1,1],[1.594,.45],[2.136,.32],[2.296,.2],[2.653,.14]],wood:[[1,1],[2.57,.18],[4.2,.05]]},$1=.03,Z1=.5,J1=.0025;function wt(n){let{frequency:e,material:t="glass",hardness:i=2500,contact:s,damping:r=.75,ceiling:o=6e3,shimmer:a=0,decay:c=.4,peak:l=.1,attack:u=J1,from:h,offset:p,pan:d,effects:g}=n,y=typeof t=="string"?qp[t]:t,m={...p!==void 0?{offset:p}:{},...d!==void 0?{pan:d}:{},...g?{effects:g}:{}},f=y.filter(([_])=>e*_<=o).map(([_,v])=>{let T=v<Z1?h??"normal":h;return Mn({...m,frequency:e*_,attack:u,decay:Math.max($1,c/Math.max(_,1)**r),peak:l*v,...T?{from:T}:{}})});return a>0&&f.push(Mn({...m,frequency:e,detune:a,attack:u,decay:c*.9,peak:l*.5,from:h??"normal"})),i>0&&f.push(Xt({...m,type:"lowpass",frequency:i,q:.5,track:!1,attack:8e-4,decay:.004,peak:s??l*1.2,...h?{from:h}:{}})),f}var K1=1.6,Q1=.018;function en(n,e={}){return Mn({attack:.001,decay:.03,peak:.2,...e,frequency:n*K1,glideTo:n,glideTime:Q1})}function Jn(n,e={}){return Xt({type:"bandpass",q:1.2,attack:8e-4,decay:.005,peak:.25,...e,frequency:n})}function Cu(n,e={}){let t=e.peak??.3;return[Xt({type:"bandpass",q:8,attack:8e-4,decay:.006,...e,peak:t,frequency:n}),Xt({type:"bandpass",q:2,attack:8e-4,decay:.006,...e,peak:t*.5,frequency:n*.66})]}function Rr(n,e,t={}){let i=t.decay??.2;return Xt({type:"bandpass",q:1.4,attack:.012,peak:.2,color:"pink",...t,decay:i,frequency:n,glideTo:e,glideTime:t.attack!==void 0?t.attack+i:.012+i})}function Ps(n,e={}){return Xt({type:"lowpass",q:.7,attack:.001,decay:.05,peak:.3,color:"brown",...e,frequency:n})}var Ls=Oo({name:"glass",cues:{tap:{gain:.94,vary:{pitch:.012,level:.12},layers:[Jn(4500,{peak:.12,from:"normal"}),wt({frequency:1174.66,material:"glass",decay:.18,peak:.07,shimmer:9,hardness:0}),en(300,{decay:.026,peak:.16,from:"normal"}),wt({frequency:587.33,material:"glass",decay:.26,peak:.06,hardness:0,from:"strong"}),en(150,{decay:.05,peak:.14,from:"strong"})]},type:{gain:2.7,minInterval:.035,vary:{pitch:.07,level:.2},layers:[Xt({type:"bandpass",frequency:3900,q:1.4,attack:.0015,decay:.005,peak:.09}),Xt({type:"bandpass",frequency:1550,q:3.5,attack:8e-4,decay:.014,peak:.42,from:"normal"}),Xt({type:"bandpass",frequency:310,q:2.5,attack:.0015,decay:.026,peak:.6}),Xt({type:"bandpass",frequency:140,q:2,attack:.002,decay:.04,peak:.7,from:"strong"})]},select:{gain:1.23,vary:{pitch:.01,level:.08},layers:[Jn(2800,{q:2.2,decay:.0075,peak:.22,from:"normal"}),en(415,{decay:.02,peak:.24}),wt({frequency:1661,material:"glass",decay:.06,peak:.025,hardness:0,from:"normal"}),en(208,{decay:.032,peak:.2,from:"strong"})]},toggle:{gain:.81,layers:[Jn(1830,{q:1.6,decay:.015,peak:.24}),en(330,{decay:.034,peak:.3}),Jn(3150,{q:1.6,decay:.012,peak:.16,offset:.012,from:"normal"}),en(165,{decay:.04,peak:.2,from:"strong"})]},open:{gain:1.48,room:1.4,layers:[Rr(700,2600,{attack:.03,decay:.2,peak:.16}),wt({frequency:1318.5,material:"glass",decay:.32,peak:.05,offset:.05,hardness:1800,contact:.04}),wt({frequency:659.25,material:"glass",decay:.4,peak:.045,offset:.05,hardness:0,from:"strong"})]},close:{gain:1.74,layers:[Rr(2400,600,{attack:.01,decay:.18,peak:.15}),wt({frequency:587.33,material:"glass",decay:.16,peak:.055,offset:.03,hardness:1200,contact:.04}),Ps(220,{decay:.06,peak:.22,offset:.03,from:"strong"})]},success:{gain:.99,room:2,retrigger:"stack",layers:[wt({frequency:1046.5,material:"glass",decay:.7,peak:.07,shimmer:6,hardness:2200,contact:.05}),wt({frequency:1567.98,material:"glass",decay:.8,peak:.06,offset:.075,hardness:2200,contact:.04}),wt({frequency:2093,material:"glass",decay:.9,peak:.04,offset:.15,hardness:0,from:"strong"}),Mn({frequency:523.25,attack:.04,decay:.9,peak:.03,from:"strong"})]},warning:{gain:1.67,room:1.5,layers:[wt({frequency:880,material:"glass",decay:.45,peak:.07,hardness:2e3,contact:.05}),wt({frequency:880,material:"glass",decay:.5,peak:.055,offset:.14,hardness:2e3,contact:.04,from:"normal"}),wt({frequency:659.25,material:"glass",decay:.5,peak:.04,offset:.14,hardness:0,from:"strong"})]},error:{gain:1.04,layers:[wt({frequency:392,material:"marimba",decay:.24,peak:.12,hardness:1200,contact:.06}),wt({frequency:311.13,material:"marimba",decay:.32,peak:.12,offset:.09,hardness:1200,contact:.06}),Ps(380,{decay:.05,peak:.18,from:"normal"}),wt({frequency:155.56,material:"marimba",decay:.4,peak:.1,offset:.09,hardness:0,from:"strong"})]},notify:{gain:1.4,room:2.4,retrigger:"stack",layers:[wt({frequency:1760,material:"glass",decay:1.1,peak:.055,shimmer:5,hardness:3e3,contact:.04}),wt({frequency:2637,material:"glass",decay:1.2,peak:.04,offset:.09,hardness:0,from:"normal"}),wt({frequency:880,material:"glass",decay:1.3,peak:.04,hardness:0,from:"strong"})]},loading:{gain:1.41,room:1.5,minInterval:0,layers:[Mn({frequency:220,attack:.3,decay:.4,sustain:.7,release:.5,hold:1.2,peak:.05,tremolo:{rate:3.2,depth:.35}}),Mn({frequency:330,detune:4,attack:.4,decay:.4,sustain:.6,release:.6,hold:1.2,peak:.03,tremolo:{rate:2.4,depth:.4,delay:.1}}),Xt({color:"pink",type:"bandpass",frequency:1200,q:.8,attack:.4,decay:.3,sustain:.8,release:.5,hold:1.2,peak:.02,from:"normal"}),Mn({frequency:110,attack:.5,decay:.5,sustain:.7,release:.7,hold:1.2,peak:.04,from:"strong"})]}}});var ml=new Map([[Ls.name,Ls]]),gl=Ls;function Du(n){ml.set(n.name,n)}function ku(n){if(fl(n)){Du(n),gl=n;return}let e=ml.get(n);e&&(gl=e)}function Bu(n){return n===void 0?gl:fl(n)?(ml.has(n.name)||Du(n),n):ml.get(n)??gl}function j1(n,e){let t=Bu(e);if(No(n))return{cue:n,key:n,theme:t};if(typeof n!="string")return null;let i=Object.prototype.hasOwnProperty.call(t.cues,n)?t.cues[n]:void 0;return i?{cue:i,key:n,theme:t}:null}var ev=35,Iu=.75,Yp=2049,tv=2;function nv(n){let e=Math.abs(n)-Iu;if(e<=0)return n;let t=1-Iu;return Math.sign(n)*(Iu+t*Math.tanh(e/t))}function iv(n,e=1){let t=n.createGain(),i=n.createGain();i.gain.value=e;let s=n.createBiquadFilter();s.type="highpass",s.frequency.value=ev,s.Q.value=.5;let r=n.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=8,r.ratio.value=4,r.attack.value=.002,r.release.value=.12;let o=n.createWaveShaper();return o.curve=Float32Array.from({length:Yp},(a,c)=>nv(2*c/(Yp-1)-1)),t.connect(s).connect(r).connect(o).connect(i).connect(n.destination),{input:t,level:i}}var $p=new WeakMap,sv={white:1,pink:2,brown:3};function rv(n,e,t=sv[e]){let i=Tu(t);if(e==="white"){for(let r=0;r<n.length;r++)n[r]=i()*2-1;return}if(e==="pink"){let r=0,o=0,a=0,c=0,l=0,u=0,h=0;for(let p=0;p<n.length;p++){let d=i()*2-1;r=.99886*r+d*.0555179,o=.99332*o+d*.0750759,a=.969*a+d*.153852,c=.8665*c+d*.3104856,l=.55*l+d*.5329522,u=-.7616*u-d*.016898,n[p]=(r+o+a+c+l+u+h+d*.5362)*.11,h=d*.115926}return}let s=0;for(let r=0;r<n.length;r++)s=(s+.02*(i()*2-1))/1.02,n[r]=s*3.5}function Pu(n,e){let t=$p.get(n);t||$p.set(n,t=new Map);let i=t.get(e);if(i)return i;let s=Math.max(1,Math.floor(tv*n.sampleRate)),r=n.createBuffer(1,s,n.sampleRate);return rv(r.getChannelData(0),e),t.set(e,r),r}var ov=["subtle","normal","strong"];function av(n){return ov.includes(n)?n:"normal"}function cv(n,e,t,i,s,r,o){let a=av(s.emphasis),c=Op(t.layers,a);if(c.length===0)return null;let{vary:l}=t,u=2**(wr(s.pitch,0)/12)*(l?.pitch?dl(l.pitch):1),h=l?.level?dl(l.level):1,p=Math.max(.1,wr(s.stretch,1))*(l?.time?dl(l.time):1),d=n.createGain(),g=t.gain*i.gain*Bp[a]*Is(wr(s.volume,1),0,1);d.gain.value=g;let y=s.pan?Is(s.pan,-1,1):0,m=zp(t,i),{tail:f,linger:_}=Hp(t,c,m),v=[d],x=[d.gain],T=[],w=(N,K,Q,oe)=>{if(Q<=0)return null;let V=n.createGain();V.gain.value=Q,v.push(V);let G=N.connect(V);if(y&&!oe){let Y=n.createStereoPanner();Y.pan.value=y,v.push(Y),G=G.connect(Y)}return G.connect(Pp(n,K,e.input).input),T.push(K),V.gain},A=d,I=[];for(let N of t.effects)N.mode==="insert"?(A=Eu(n,N,A),v.push(A)):I.push({effect:N,from:A});let E=A;if(y){let N=n.createStereoPanner();N.pan.value=y,A.connect(N),A=N,v.push(N)}A.connect(e.input);for(let{effect:N,from:K}of I)K===E?w(A,N,N.mix,!0):w(K,N,N.mix,!1);m&&w(A,m,m.mix*t.room*i.room,!0);let S=new Map,D=N=>{let K=N.effects;if(!K?.length)return d;let Q=S.get(K);if(Q)return Q;let oe=n.createGain();v.push(oe);let V=oe;for(let G of K){if(G.mode==="insert"){V=Eu(n,G,V),v.push(V);continue}let Y=w(V,G,G.mix*g,!1);Y&&x.push(Y)}return V.connect(d),S.set(K,oe),oe},O={context:n,pitch:u,force:h,stretch:p,held:r,random:Math.random,noise:N=>Pu(n,N)},X=c.map(N=>N.render({...O,destination:D(N),time:o+N.offset*p}));return{get end(){return Math.max(...X.map(N=>N.end))},tail:f,linger:_,release(N){return Math.max(...X.map(K=>K.release(N)))},stop(N){for(let K of X)K.stop(N)},fade(N,K){for(let Q of x)Q.cancelScheduledValues(N),Q.setValueAtTime(Q.value,N),Q.setTargetAtTime(0,N,K/4);for(let Q of X)Q.stop(N+K)},disconnect(){for(let N of v)N.disconnect();for(let N of T)Lp(n,N);T=[]}}}var Kp=.004,lv=32,hv=.05,Uu=.02,uv=.25,dv=300,fv=3e3,pv=1500,Ot=null,Cr=null,Ir=!0,Lu=1,Zp=!1,Vo=!1,Fs=!1,Fu=0,Ho,os=new Set,Go=new Map,Jp=new Map;function mv(){if(typeof window>"u")return null;let n=window;return n.AudioContext??n.webkitAudioContext??null}var gv=()=>typeof performance<"u"?performance.now():Date.now();function yv(){if(Zp||typeof window>"u")return;Zp=!0;let n=()=>{!Vo||!Ir||!Ot||Ot.state==="running"||Ot.resume().then(()=>{Ot?.state==="running"&&(Vo=!1,Fs=!0)},()=>{})};for(let e of["pointerdown","keydown","touchend"])window.addEventListener(e,n,{capture:!0,passive:!0})}function Qp(){if(Ot&&Ot.state!=="closed")return Ot;let n=mv();if(!n)return null;try{Ot=new n({latencyHint:"interactive"})}catch{return null}return Cr=null,os.clear(),Go.clear(),Vo=!1,Fs=!1,yv(),Ot}function jp(n){return Cr||(Cr=iv(n,Lu)),Cr}function e0(n,e=Fs?fv:dv){return n.state==="running"?(Fs=!0,Promise.resolve(!0)):new Promise(t=>{let i=!1,s=o=>{i||(i=!0,clearTimeout(r),o?Fs=!0:Vo=!0,t(o))},r=setTimeout(()=>s(!1),e);n.resume().then(()=>s(n.state==="running"),()=>s(!1))})}function t0(){Ho!==void 0&&clearTimeout(Ho),Ho=void 0}function xv(){t0();let n=Ot;if(!n||os.size>0)return;let e=Math.max(pv,(Fu-n.currentTime+.5)*1e3);Ho=setTimeout(()=>{Ho=void 0,os.size===0&&n.state==="running"&&(Fs=!0,n.suspend().catch(()=>{}))},e)}function _v(n){n.ended||(n.ended=!0,n.timer!==void 0&&clearTimeout(n.timer),n.rendered.disconnect(),os.delete(n),Go.get(n.key)===n&&Go.delete(n.key),os.size===0&&xv())}function Nu(n,e){let t=Ot;if(!t||!Number.isFinite(e))return;n.timer!==void 0&&clearTimeout(n.timer);let{tail:i,linger:s}=n.rendered;Fu=Math.max(Fu,e+i),n.timer=setTimeout(()=>_v(n),Math.max(0,e+s-t.currentTime+uv)*1e3)}function yl(n,e,t){n.ended||(n.fading=!0,n.rendered.fade(e,t),Nu(n,e+t))}function vv(n,e,t,i){t0();let s=jp(n),r=n.currentTime+Kp+Math.max(0,wr(t.delay,0));if(e.cue.retrigger==="replace"){let u=Go.get(e.key);u&&yl(u,r,hv)}let o,a=0;for(let u of os)u.fading||(o??=u,a++);o&&a>=lv&&yl(o,r,Uu);let c=cv(n,s,e.cue,e.theme,t,i,r);if(!c)return null;let l={key:e.key,rendered:c,ended:!1};return os.add(l),Go.set(e.key,l),Nu(l,c.end),l}var bv=class{voice=null;releasedEarly=!1;cancelled=!1;get playing(){return this.cancelled?!1:this.voice?!this.voice.ended:!0}attach(n){if(!n){this.cancelled=!0;return}this.voice=n,this.releasedEarly&&this.release()}get isCancelled(){return this.cancelled}release(){let n=this.voice;if(!n){this.releasedEarly=!0;return}n.ended||!Ot||Nu(n,n.rendered.release(Ot.currentTime+Kp))}stop(){this.cancelled=!0;let n=this.voice;!n||n.ended||!Ot||yl(n,Ot.currentTime,Uu)}},pl=Object.freeze({playing:!1,release(){},stop(){}});function Mv(n,e,t){if(!Ir)return pl;let i=j1(n,e.theme);if(!i)return pl;let s=Qp();if(!s)return pl;if(!t&&i.cue.minInterval>0){let a=i.cue.minInterval*1e3,c=gv(),l=c+Math.max(0,wr(e.delay,0))*1e3,u=(Jp.get(i.key)??[]).filter(h=>c-h<a);if(u.some(h=>Math.abs(l-h)<a))return pl;Jp.set(i.key,[...u,l])}let r=new bv,o=(a=!0)=>{r.isCancelled||r.attach(a&&Ir?vv(s,i,e,t):null)};return s.state==="running"?(Fs=!0,o()):e0(s).then(o),r}function xl(n="tap",e={}){return Mv(n,e,!1)}function n0(){let n=Ot;if(n)for(let e of[...os])yl(e,n.currentTime,Uu)}function _l(n){Ir=!!n,Ir||n0()}function vl(){return Ir}function Ou(n){Number.isFinite(n)&&(Lu=Is(n,0,1),Ot&&Cr&&Cr.level.gain.setTargetAtTime(Lu,Ot.currentTime,.02))}async function bl(){let n=Qp();if(!n||!await e0(n,2e3))return!1;Vo=!1;let t=jp(n);Pu(n,"white"),Pu(n,"pink");let{space:i}=Bu();return i&&Ip(n,i,t.input),!0}function zu(n){let e=n.ratio??2,t=n.index??2;return Ar("fm",n,{},(i,s)=>{let r=Tr(i,n,s),{context:o,time:a}=i,c=n.frequency*i.pitch,l=n.glideTo===void 0?void 0:n.glideTo*i.pitch,u=n.glideTime===void 0?r.env.attack+r.env.decay:n.glideTime*i.stretch,h=o.createOscillator();h.type=n.waveform??"sine",Sr(o,h.frequency,c,l,u,a);let p=o.createOscillator();p.type=n.modulatorWaveform??"sine",Sr(o,p.frequency,c*e,l===void 0?void 0:l*e,u,a);let d=o.createGain(),g=Math.sqrt(i.force),y=t*c*e*g;if(d.gain.setValueAtTime(y,a),n.indexTo!==void 0){let f=(n.indexTime??r.env.decay)*i.stretch;d.gain.setTargetAtTime(n.indexTo*c*e*g,a,zo(f))}p.connect(d).connect(h.frequency);let m=[h,p];return n.vibrato&&n.vibrato.depth>0&&(m.push(Er(i,n.vibrato,h.detune,n.vibrato.depth)),m.push(Er(i,n.vibrato,p.detune,n.vibrato.depth))),h.connect(r.input),h.start(a),p.start(a),r.voice(m)})}var{min:wv,max:Sv}=Math,i0=Oo({name:"workshop",extends:Ls,cues:{hum:{gain:.58,minInterval:.07,layers:[Mn({frequency:88,glideTo:114,glideTime:.5,waveform:"triangle",attack:.16,decay:.35,sustain:.72,hold:.42,release:.24,peak:.11}),zu({frequency:176,glideTo:228,glideTime:.5,ratio:2,index:.6,indexTo:.2,attack:.18,decay:.35,sustain:.6,hold:.4,release:.24,peak:.055}),Xt({color:"pink",type:"bandpass",frequency:340,q:1.2,attack:.15,decay:.35,sustain:.65,hold:.42,release:.24,peak:.055})]},lock:{gain:.85,minInterval:.07,vary:{pitch:.015,level:.08},layers:[en(142,{decay:.032,peak:.26}),wt({frequency:286,material:"metal",decay:.07,peak:.07,hardness:1400,contact:.04}),Jn(920,{q:1.5,decay:.008,peak:.16}),en(198,{decay:.022,peak:.12,offset:.062}),Jn(1500,{q:2,decay:.005,peak:.08,offset:.062})]},land:{gain:.9,minInterval:.07,vary:{pitch:.015,level:.08},layers:[Ps(480,{decay:.045,peak:.28}),en(104,{decay:.042,peak:.3}),Mn({frequency:188,decay:.024,peak:.1}),en(118,{decay:.028,peak:.12,offset:.118}),Ps(540,{decay:.024,peak:.1,offset:.118})]},latch:{gain:.78,minInterval:.07,vary:{pitch:.02,level:.1},layers:[Cu(1700,{decay:.006,peak:.14}),wt({frequency:520,material:"metal",decay:.032,peak:.06,hardness:1800,contact:.03})]},pop:{gain:.85,minInterval:.07,vary:{pitch:.018,level:.08},layers:[en(230,{decay:.018,peak:.22}),Jn(850,{decay:.008,peak:.14}),wt({frequency:460,material:"glass",decay:.03,peak:.04,hardness:0}),en(185,{decay:.018,peak:.15,offset:.07}),Jn(1300,{decay:.005,peak:.09,offset:.07})]},slide:{gain:1,minInterval:.07,vary:{pitch:.025,level:.1},layers:[Rr(420,720,{attack:.045,decay:.15,q:1,peak:.18,color:"pink"})]},notch:{gain:.78,minInterval:.05,vary:{pitch:.012,level:.08},layers:[en(246,{decay:.016,peak:.22}),wt({frequency:655,material:"glass",decay:.028,peak:.04,hardness:0}),Jn(1100,{decay:.005,peak:.09})]}}}),Ev={down:"tap"},Tv="#ways a, #bar a, #leave, .icons a";function s0(){let n=!0,e=!1,t="mouse",i={};try{n=localStorage.getItem("sound")!=="off"}catch{}ku(i0),Ou(.45),_l(n);let s=l=>{l?.pointerType&&(t=l.pointerType),!(!n||e)&&(e=!0,bl().then(u=>{u||(e=!1)}))};for(let l of["pointerdown","keydown","touchend"])addEventListener(l,s,{capture:!0,passive:!0});let r=(l,u=1,h=0,p,d)=>{if(!n||!vl()||!e&&navigator.userActivation&&!navigator.userActivation.hasBeenActive&&!navigator.userActivation.isActive)return;let g=Ev[l]??l;i[g]=performance.now();let y={volume:Sv(0,wv(1,u))};h>0&&(y.delay=h),p!==void 0&&(y.pitch=p*12),d&&Object.assign(y,d),xl(g,y)},o=l=>{let u=l.target?.closest?.("button:not([data-own]):not([data-sound])");return u&&!u.closest("#viewer")?u:null},a=l=>{let u=l.target?.closest?.(Tv);return!u||u.matches("#bar a[data-to=work]")&&"project"in document.documentElement.dataset?null:u},c=l=>{o(l)?r("tap",.85):a(l)&&r("tap",.78,0,void 0,{emphasis:"subtle"})};return addEventListener("pointerdown",l=>{t=l.pointerType||"mouse",!l.button&&t==="mouse"&&c(l)},{capture:!0,passive:!0}),addEventListener("click",l=>{(!l.detail||t!=="mouse")&&c(l)},{capture:!0}),{play:r,get on(){return n},toggle(){n=!n;try{localStorage.setItem("sound",n?"on":"off")}catch{}return _l(n),n&&(e=!0,bl().then(l=>{l||(e=!1)}),i.toggle=performance.now(),xl("toggle",{volume:.9})),n},get state(){return{theme:i0.name,enabled:vl(),unlocked:e,last:i}}}}var{min:r0,max:Av}=Math;function o0(){let n=document.getElementById("tag"),e=null,t=!1,i=0,s=0,r=0,o=0,a=0,c="",l=()=>{if(a=0,!e)return;let h,p;if(t){let d=e.getClientRects()[0]??e.getBoundingClientRect();h=r0(Av(8,d.left+d.width/2-r/2),innerWidth-r-8),p=d.top-o-5}else h=i+16+r>innerWidth-8?i-r-12:i+16,p=r0(s+20,innerHeight-o-10);n.style.transform=`translate(${Math.round(h)}px,${Math.round(p)}px)`},u=h=>{if(h!==e){if(e=h,!h){n.style.opacity=0;return}t=h.dataset.at==="above",c!==h.dataset.tag&&(n.textContent=c=h.dataset.tag),r=n.offsetWidth,o=n.offsetHeight,l(),n.style.opacity=1}};return addEventListener("pointerover",h=>{h.pointerType==="mouse"&&(i=h.clientX,s=h.clientY,u(h.target.closest?.("[data-tag]")))},{passive:!0}),addEventListener("pointermove",h=>{h.pointerType==="mouse"&&(i=h.clientX,s=h.clientY,e&&!t&&(a||=requestAnimationFrame(l)))},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>u(null)),addEventListener("focusin",h=>{let p=h.target.closest?.("[data-at]");p?.matches(":focus-visible")&&u(p)}),addEventListener("focusout",()=>{t&&u(null)}),addEventListener("scroll",()=>{t&&u(null)},{passive:!0}),{hide(){u(null)},refresh(){if(e){let h=e;e=null,u(h)}}}}function a0({still:n,fx:e}){let t=_=>document.getElementById(_),i=document.documentElement,s=[...t("about").querySelectorAll(".peek")],r=t("top-stage"),o=t("top-stage-in"),a=0,c=0,l=!1,u="",h=null,p=_=>{clearTimeout(a),clearTimeout(c);for(let v of s)v.classList.toggle("on",v===_||v===h)},d=_=>{clearTimeout(a),a=setTimeout(()=>p(null),_)},g=[{src:"/hot-wheels/ferrari-testarossa.png",name:"Ferrari Testarossa"},{src:"/hot-wheels/forza-porsche.png",name:"Forza Porsche 911"},{src:"/hot-wheels/vw-t2-pickup.png",name:"VW T2 Pickup"},{src:"/hot-wheels/ferrari-12-cillindri.png",name:"Ferrari 12Cilindri"}];function y(_=!1){if(!u)return;let v=u,x=h;if(u="",h=null,x&&x.classList.remove("out","on"),delete i.dataset.top,window.react?.stop?.(),!r){window.__car?.takeFromBox?.(v,!1);return}if(_||n.matches){r.classList.remove("show","leaving"),r.hidden=!0,o.innerHTML="",window.__car?.takeFromBox?.(v,!1);return}let[T,w]=window.__car?.boxSeat?.(v)??[innerWidth*.8,innerHeight*.74],A=r.getBoundingClientRect(),I=T-(A.left+A.width/2),E=w-(A.top+A.height/2);r.style.setProperty("--fx",`${I.toFixed(1)}px`),r.style.setProperty("--fy",`${E.toFixed(1)}px`),r.classList.remove("show"),r.classList.add("leaving"),e?.play("close",.75),setTimeout(()=>{u||(r.classList.remove("leaving"),r.hidden=!0,o.innerHTML="",window.__car?.takeFromBox?.(v,!1))},320)}function m(_,v){if(!r)return;if(u===_){y();return}if(window.closeThing?.(),u&&y(!0),u=_,h=v,i.dataset.top=_,v.classList.add("out","on"),window.__car?.takeFromBox?.(_,!0),o.innerHTML="",o.dataset.kind=_,_==="cars"){let S=document.createElement("div");S.className="hw-fan",g.forEach((D,O)=>{let X=document.createElement("figure");X.style.setProperty("--i",O);let N=document.createElement("img");N.src=`/_next/image?url=${encodeURIComponent(D.src)}&w=384&q=75`,N.alt=D.name;let K=document.createElement("figcaption");K.textContent=D.name,X.append(N,K),S.append(X)}),o.append(S)}else if(_==="united"){let S=document.createElement("div");S.className="utd-stage";let D=v.querySelector(".box");if(D){let oe=D.cloneNode(!0);oe.classList.add("utd-box"),S.append(oe)}else{let oe=document.createElement("div");oe.className="utd-note",oe.textContent="Manchester United",S.append(oe)}let O=document.createElement("p");O.className="utd-sub";let X=(v.getAttribute("aria-label")||"").replace(/^Manchester United\.?\s*/i,""),N=X.split(","),K=N[0]?.split(":")[0]?.trim(),Q=N.slice(1).join(",").trim();O.textContent=K&&Q?`${K} \xB7 ${Q}`:X||"Manchester United",S.append(O),o.append(S)}let x=window.__car?.topZone?.()??{cx:innerWidth*.55,cy:innerHeight*.22,maxW:innerWidth*.72,maxH:innerHeight*.36};r.hidden=!1,r.classList.remove("leaving","show"),r.style.left=`${x.cx.toFixed(1)}px`,r.style.top=`${x.cy.toFixed(1)}px`,r.style.maxWidth=`${Math.min(760,x.maxW).toFixed(0)}px`,r.style.maxHeight=`${x.maxH.toFixed(0)}px`;let[T,w]=window.__car?.boxSeat?.(_)??[innerWidth*.8,innerHeight*.74],A=r.getBoundingClientRect(),I=T-(A.left+A.width/2),E=w-(A.top+A.height/2);if(r.style.setProperty("--fx",`${I.toFixed(1)}px`),r.style.setProperty("--fy",`${E.toFixed(1)}px`),r.offsetWidth,r.classList.add("show"),e?.play("slide",.65),_==="united"&&v.dataset.react){let S=o.querySelector(".utd-box");S&&setTimeout(()=>{u==="united"&&window.react?.start?.(S,v.dataset.react)},340)}}for(let _ of s){let v=!!_.dataset.thing,x=_.classList.contains("united"),T=v?_.dataset.thing:x?"united":"cars";_.addEventListener("pointerenter",w=>{w.pointerType!=="touch"&&(l=!0,p(_))}),_.addEventListener("pointerleave",w=>{w.pointerType!=="touch"&&d(180)}),_.addEventListener("focus",()=>{_.matches(":focus-visible")&&p(_)}),_.addEventListener("blur",()=>d(60)),v||(_.style.cursor="pointer",_.addEventListener("click",w=>{w.stopPropagation(),l=!0,m(T,_)}))}document.addEventListener("click",_=>{u&&(_.target.closest?.("#top-stage,.peek,#in-box")||y())}),addEventListener("keydown",_=>{_.key==="Escape"&&u&&y()}),addEventListener("resize",()=>{u&&y(!0)});let f=()=>{l||n.matches||i.dataset.view!=="about"||(c=setTimeout(()=>{l||i.dataset.view!=="about"||(l=!0,p(s[0]),d(1800))},900))};return f(),{hint:f,shut:()=>{y(!0),p(null)},shutTop:y}}var {
  PI: Oi,
  min: ci,
  max: Tt,
  abs: as,
  exp: Ml,
  sin: Lr,
  cos: Rv,
  round: p0,
  floor: Wo,
  ceil: Hu,
  sqrt: Cv,
  atan2: At2,
  hypot: Hy,
} = Math,
  Iv = (n, e = 0, t = 1) => ci(t, Tt(e, n)),
  ai = (n, e, t) => n + (e - n) * t,
  Et = (n, e, t) => Iv((n - e) / (t - e)),
  Pr = (n) => n * n * (3 - 2 * n),
  Nr = (n) => (n < 0.5 ? 4 * n ** 3 : 1 - (2 - 2 * n) ** 3 / 2),
  Q5 = (n) => n * n * n * (n * (6 * n - 15) + 10);
var kl = (n) => 1 + 2.1 * (n - 1) ** 3 + 1.1 * (n - 1) ** 2,
  st = (n) => document.getElementById(n),
  Pv = document.documentElement,
  qt = Pv.dataset,
  Sl = qt.base ?? "",
  m0 = { home: Sl || "/", work: Sl + "/work", about: Sl + "/about" },
  $u = { home: "Home", work: "Work", about: "About" },
  wn = matchMedia("(prefers-reduced-motion: reduce)"),
  mT = new URLSearchParams(location.search),
  Dt = () => qt.view,
  hn = s0(() => !Br && !gt),
  Or = o0(),
  Bl = st("car"),
  Lv = st("stage");
window.__car = { fx: hn };
var Ul = Ap({
    still: wn,
    slid: () => hn.play("slide"),
    tag: { hide: () => Or.hide(), refresh: () => Or.refresh() },
  }),
  Zu = a0({ still: wn, fx: hn }),
  Cl = 0.8,
  c0 = [-Rv(Cl), Lr(Cl)],
  Fv = 1.14,
  Dv = -0.42,
  kv = 1.16,
  Bv = 0.95,
  Uv = 0.085,
  Nv = 0.16,
  Xu = 0.13,
  Ds = { yaw: 0.25, pitch: 0.36, lid: 1.75 },
  l0 = [0.48, 1.27],
  pt,
  Ni,
  ks,
  skSet,
  smSet,
  Pt,
  qo,
  El,
  Qn,
  Fr,
  Tl,
  tt = window.PLACE();
try {
  pt = ep({ canvas: Bl, pitch: Xu });
  Ni = pt.set();
  ks = pt.set();
  ks.shadow.uniforms.uA.value = 0;
  skSet = pt.set();
  skSet.shadow.uniforms.uA.value = 0;
  skSet.on = !1;
  smSet = pt.set();
  smSet.shadow.uniforms.uA.value = 0;
  smSet.on = !1;
  Pt = xp(pt, Ni.scene);
  qo = _p(pt, Ni.scene);
  Qn = Mp(pt, Pt.seat);
  El = vp(pt, Ni.scene);
  El.node.position.set(l0[0], 0, l0[1]);
  El.node.rotation.y = Oi + 0.1;
  Fr = wp(pt, Ni.scene);
  Fr.node.rotation.y = Cl + Oi;
  Tl = Sp(pt, ks.scene);
} catch {
  pt = null;
}

/* Twin rear-tire rubber skid ribbons (ground plane, no outline/shadow, occluded by car) */
var skid = (() => {
  if (!pt || !skSet)
    return {
      reset() {},
      add() {},
      setFade() {},
      active: () => !1,
    };
  let MAX = 260,
    HW = 0.105,
    mat = new Kt({
      vertexShader:
        "attribute float aAlpha; varying float vA; void main(){ vA=aAlpha; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader:
        "uniform vec3 uCol; uniform float uFade; varying float vA; void main(){ float a=vA*uFade; if(a<.004)discard; gl_FragColor=vec4(uCol*a,a); }",
      uniforms: {
        uCol: { value: Io("#231f33") },
        uFade: { value: 1 },
      },
      ...sl,
      side: Vn,
      depthTest: !0,
      depthWrite: !1,
    }),
    tracks = [0, 1].map(() => {
      let g = new rn(),
        pos = new Float32Array(MAX * 2 * 3),
        alp = new Float32Array(MAX * 2),
        idx = [];
      for (let i = 0; i < MAX - 1; i++)
        idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      g.setAttribute("position", new Rn(pos, 3));
      g.setAttribute("aAlpha", new Rn(alp, 1));
      g.setIndex(idx);
      g.setDrawRange(0, 0);
      let m = pt.extra(g, skSet.scene, mat);
      m.renderOrder = 3;
      return { g, pos, alp, n: 0, lx: 0, lz: 0 };
    });
  return {
    reset() {
      mat.uniforms.uFade.value = 1;
      for (let t of tracks) {
        t.n = 0;
        t.g.setDrawRange(0, 0);
      }
    },
    add(i, x, z, a) {
      let t = tracks[i];
      if (!t || t.n >= MAX) return;
      if (t.n > 0) {
        let dx = x - t.lx,
          dz = z - t.lz,
          d = Hy(dx, dz);
        if (d < 0.12) return;
        let nx = (-dz / d) * HW,
          nz = (dx / d) * HW;
        if (t.n === 1) {
          t.pos[0] = t.lx - nx;
          t.pos[1] = 0.004;
          t.pos[2] = t.lz - nz;
          t.pos[3] = t.lx + nx;
          t.pos[4] = 0.004;
          t.pos[5] = t.lz + nz;
        }
        let k = t.n * 2,
          aa = a * ci(1, t.n / 4);
        t.pos[k * 3] = x - nx;
        t.pos[k * 3 + 1] = 0.004;
        t.pos[k * 3 + 2] = z - nz;
        t.pos[(k + 1) * 3] = x + nx;
        t.pos[(k + 1) * 3 + 1] = 0.004;
        t.pos[(k + 1) * 3 + 2] = z + nz;
        t.alp[k] = t.alp[k + 1] = aa;
        t.n++;
        t.lx = x;
        t.lz = z;
        t.g.attributes.position.needsUpdate = !0;
        t.g.attributes.aAlpha.needsUpdate = !0;
        t.g.setDrawRange(0, (t.n - 1) * 6);
      } else {
        t.pos[0] = t.pos[3] = x;
        t.pos[1] = t.pos[4] = 0.004;
        t.pos[2] = t.pos[5] = z;
        t.alp[0] = t.alp[1] = 0;
        t.lx = x;
        t.lz = z;
        t.n = 1;
      }
    },
    setFade(v) {
      mat.uniforms.uFade.value = v;
    },
    active: () => tracks[0].n > 1 || tracks[1].n > 1,
  };
})();

/* Cel-shaded billowing anime tire smoke pool (solid outlines, zero shadow casting) */
var smoke = (() => {
  if (!pt || !smSet)
    return {
      emit() {},
      step: () => !1,
      clear() {},
    };
  let b = new Ue();
  for (let [sx, sy, sz, sr] of [
    [0, 0.1, 0, 0.72],
    [-0.58, -0.08, 0.08, 0.48],
    [0.56, -0.05, 0.05, 0.52],
    [-0.26, 0.44, -0.04, 0.44],
    [0.32, 0.4, 0.08, 0.4],
    [0.04, -0.2, 0.36, 0.48],
  ])
    b.geo(new an(sr, 12, 8), "white", "smoke", { at: [sx, sy, sz] });
  let geo = b.build(),
    grp = Ke(smSet.scene),
    pool = Array.from({ length: 42 }, () => {
      let m = pt.solid(geo, grp, PS);
      m.visible = !1;
      m.scale.setScalar(0);
      return { m, t: 9, life: 1, size: 0, v: new B() };
    }),
    cur = 0;
  return {
    emit(x, z, vx, vz, size, life) {
      let p = pool[(cur = (cur + 1) % pool.length)];
      p.m.position.set(
        x + (Math.random() - 0.5) * 0.16,
        0.09 + Math.random() * 0.08,
        z + (Math.random() - 0.5) * 0.16,
      );
      p.m.rotation.set(
        (Math.random() - 0.5) * 0.8,
        Math.random() * Oi * 2,
        (Math.random() - 0.5) * 0.8,
      );
      p.v.set(
        vx + (Math.random() - 0.5) * 0.65,
        0.26 + Math.random() * 0.34,
        vz + (Math.random() - 0.5) * 0.65,
      );
      p.t = 0;
      p.life = life;
      p.size = size;
      p.m.visible = !0;
      p.m.scale.setScalar(0.01);
    },
    step(dt) {
      let any = !1;
      for (let p of pool) {
        if (p.t >= p.life) {
          if (p.m.visible) {
            p.m.visible = !1;
            p.m.scale.setScalar(0);
          }
          continue;
        }
        any = !0;
        p.t += dt;
        let u = ci(1, p.t / p.life);
        p.v.multiplyScalar(Tt(0.1, 1 - 2.35 * dt));
        p.m.position.addScaledVector(p.v, dt);
        let sc =
          u < 0.28
            ? 1 - (1 - u / 0.28) ** 3
            : Tt(0, 1 - ((u - 0.28) / 0.72) ** 1.65);
        p.m.scale.setScalar(p.size * sc);
      }
      return any;
    },
    clear() {
      for (let p of pool) {
        p.t = 9;
        p.m.visible = !1;
        p.m.scale.setScalar(0);
      }
    },
  };
})();

var g0 = () => {
  pt = null;
  qt.plain = "";
  delete qt.painted;
  delete qt.intro;
  gt && Dl();
};
Bl.addEventListener("webglcontextlost", g0);
var ye = {
    p: 0,
    r: 0,
    hood: 0,
    tool: 0,
    lid: 0,
    spin: 0,
    wheel: 0,
    y: scrollY,
    dip: 0,
    dv: 0,
    nod: 0,
    nv: 0,
    wink: 0,
    in: 0,
    lamps: 1,
  },
  Kn = { car: 0, roof: 0, lift: 0 },
  gt = null,
  kr = null,
  Il = 0,
  Ju = 0,
  Vu = null,
  Br = 0,
  Dr = 0,
  tn = qt.project ?? "",
  Al = (n) => {
    ye.dv += n;
  },
  qu = (n, e, t, i, s, r) => ((e += ((t - n) * i - e * s) * r), [n + e * r, e]),
  Ov = 1.55,
  zv = 1.3;

/* Seamless Top-Down Donut Loading -> Drift-to-Park Camera & Physics Controller */
var ar = (() => {
  let R_D = 1.55,
    OMEGA = 6.4,
    V_DONUT = R_D * OMEGA,
    SLIP_D = 0.56,
    THETA_EXIT = -0.58,
    C_X = -1.45,
    C_Z = -5.65,
    T0X = -Lr(THETA_EXIT),
    T0Z = Rv(THETA_EXIT),
    P0X = C_X + R_D * Rv(THETA_EXIT),
    P0Z = C_Z + R_D * Lr(THETA_EXIT),
    T_DRIFT = 1.32,
    K0 = 2.65,
    K1 = 3.1,
    B0X = P0X,
    B0Z = P0Z,
    B1X = P0X + K0 * T0X,
    B1Z = P0Z + K0 * T0Z,
    B2X = -K1 * c0[0],
    B2Z = -K1 * c0[1],
    V0 = (V_DONUT * T_DRIFT) / (3 * K0),
    P_DONUT = 1.49;

  let bez = (u) => {
      let m = 1 - u,
        m2 = m * m,
        u2 = u * u;
      return [
        m2 * m * B0X + 3 * m2 * u * B1X + 3 * m * u2 * B2X,
        m2 * m * B0Z + 3 * m2 * u * B1Z + 3 * m * u2 * B2Z,
      ];
    },
    dbez = (u) => {
      let m = 1 - u;
      return [
        3 * m * m * (B1X - B0X) + 6 * m * u * (B2X - B1X) + 3 * u * u * -B2X,
        3 * m * m * (B1Z - B0Z) + 6 * m * u * (B2Z - B1Z) + 3 * u * u * -B2Z,
      ];
    },
    crane = (t) => {
      let s = Q5(t);
      return ai(s, 1 - (1 - s) ** 1.35, 0.45);
    },
    zoomEase = (t) => Q5(t) ** 1.12,
    wheelWorld = (idx, cx, cz, ry) => {
      let w = Pt.wheels[idx].s.position,
        cr = Rv(ry),
        sr = Lr(ry);
      return [cx + w.x * cr - w.y * sr, cz - w.x * sr - w.y * cr];
    };

  let s = {
    phase: 0,
    ready: !1,
    revealed: !1,
    theta: THETA_EXIT - 2 * Oi,
    exitTheta: THETA_EXIT,
    donutT: 0,
    driftT: 0,
    settleT: 0,
    smokeAcc: 0,
    x: P0X,
    z: P0Z,
    yaw: Cl + Oi,
    steer: 0,
    slip: 0,
    roll: 0,
    rv: 0,
    wFront: 0,
    wRear: 0,
    propIn: 1,
    toolIn: 1,
    skidFade: 0,
    tau: 0,
    syncPose() {
      let th = s.theta;
      s.x = C_X + R_D * Rv(th);
      s.z = C_Z + R_D * Lr(th);
      s.slip = SLIP_D;
      s.yaw = -(th + Oi / 2 + SLIP_D);
      s.steer = 0.5;
      s.roll = -0.056;
      s.rv = 0;
      ye.nod = -0.02;
      ye.nv = 0;
      s.propIn = 0;
      s.toolIn = 0;
      s.skidFade = 1;
      s.tau = 0;
    },
    start() {
      s.phase = 1;
      s.revealed = !1;
      s.theta = THETA_EXIT - 2 * Oi;
      s.exitTheta = THETA_EXIT;
      s.donutT = 0;
      s.driftT = 0;
      s.settleT = 0;
      s.smokeAcc = 0;
      s.wFront = 0;
      s.wRear = 0;
      ye.lamps = 0;
      skid.reset();
      smoke.clear();
      s.syncPose();
      qt.intro = "";
    },
    finish() {
      s.phase = 0;
      s.x = s.z = s.steer = s.slip = s.roll = s.rv = 0;
      s.yaw = Cl + Oi;
      s.propIn = s.toolIn = 1;
      s.skidFade = 0;
      s.tau = 1;
      ye.nod = ye.nv = 0;
      ye.lamps = 1;
      ye.wheel = s.wFront;
      delete qt.intro;
      if (skSet) skSet.on = !1;
      if (smSet) smSet.on = !1;
      if (!s.revealed) {
        s.revealed = !0;
        dispatchEvent(new Event("reveal"));
      }
    },
    cancel() {
      if (!s.phase) return;
      smoke.clear();
      skid.reset();
      s.finish();
    },
    emitDriftVfx(dt, intensity, speed, isDonut) {
      let fx = Rv(s.yaw),
        fz = -Lr(s.yaw);
      for (let i = 0; i < 2; i++) {
        let [wx, wz] = wheelWorld(2 + i, s.x, s.z, s.yaw);
        skid.add(i, wx, wz, (isDonut ? 0.42 : 0.34) * intensity);
      }
      s.smokeAcc -= dt * (0.45 + 0.55 * intensity);
      while (s.smokeAcc <= 0) {
        s.smokeAcc += isDonut ? 0.022 : 0.026;
        let wi = Math.random() < 0.5 ? 2 : 3,
          [wx, wz] = wheelWorld(wi, s.x, s.z, s.yaw),
          kick = (isDonut ? 1.55 : 1.15 + speed * 0.14) * (0.7 + Math.random() * 0.5),
          ox = -fz * (wi === 2 ? 0.55 : -0.55),
          oz = fx * (wi === 2 ? 0.55 : -0.55),
          sz = (isDonut ? 0.34 : 0.25) + Math.random() * (isDonut ? 0.18 : 0.14),
          lf = (isDonut ? 0.58 : 0.62) + Math.random() * 0.34;
        smoke.emit(
          wx - fx * 0.18,
          wz - fz * 0.18,
          -fx * kick + ox,
          -fz * kick + oz,
          sz * (0.65 + 0.35 * intensity),
          lf,
        );
      }
    },
    step(dt) {
      if (!s.phase) return !1;
      let justExited = !1;
      if (s.phase === 1) {
        s.donutT += dt;
        s.theta += OMEGA * dt;
        if (s.theta >= s.exitTheta) {
          if (s.ready || s.donutT >= 1.45) {
            let over = (s.theta - s.exitTheta) / OMEGA;
            s.phase = 2;
            s.driftT = over;
            justExited = !0;
          } else {
            s.exitTheta += 2 * Oi;
          }
        }
        if (s.phase === 1) {
          let th = s.theta;
          s.x = C_X + R_D * Rv(th);
          s.z = C_Z + R_D * Lr(th);
          s.slip = SLIP_D;
          s.yaw = -(th + Oi / 2 + SLIP_D);
          s.steer = 0.5;
          s.wFront -= (V_DONUT * dt) / Pt.rw;
          s.wRear -= (V_DONUT * 1.9 * dt) / Pt.rw;
          [s.roll, s.rv] = qu(s.roll, s.rv, -0.056, 150, 12, dt);
          [ye.nod, ye.nv] = qu(ye.nod, ye.nv, -0.022, 130, 11, dt);
          s.propIn = 0;
          s.toolIn = 0;
          s.skidFade = 1;
          s.tau = 0;
          s.emitDriftVfx(dt, 1, V_DONUT, !0);
          smoke.step(dt);
          return !0;
        }
      }
      if (s.phase === 2) {
        if (!justExited) s.driftT += dt;
        let tau = Iv(s.driftT / T_DRIFT);
        s.tau = tau;
        let u = V0 * tau + (3 - 2 * V0) * tau * tau + (V0 - 2) * tau ** 3,
          du =
            (V0 + 2 * (3 - 2 * V0) * tau + 3 * (V0 - 2) * tau * tau) / T_DRIFT,
          [px, pz] = bez(u),
          [dx, dz] = dbez(u),
          spd = Hy(dx, dz) * du,
          pAng = At2(dz, dx),
          slip =
            SLIP_D *
            (1 - tau) ** 1.75 *
            (1 + 0.35 * Lr(Oi * ci(1, tau / 0.72))),
          slide = Iv(slip / SLIP_D, 0, 1.15);
        s.x = px;
        s.z = pz;
        s.slip = slip;
        s.yaw = -(pAng + slip);
        s.steer = 0.5 * slide - 0.055 * Lr(Oi * Et(tau, 0.68, 0.94));
        s.wFront -= (spd * dt) / Pt.rw;
        s.wRear -= (spd * (1 + 0.85 * Iv(slide)) * dt) / Pt.rw;
        let rollTgt =
            -0.056 * slide + 0.014 * Lr(Oi * Et(tau, 0.72, 0.96)),
          nodTgt =
            ai(-0.022, 0.028, Pr(Et(tau, 0.52, 0.82))) *
            (1 - Et(tau, 0.94, 1));
        [s.roll, s.rv] = qu(s.roll, s.rv, rollTgt, 155, 11.5, dt);
        [ye.nod, ye.nv] = qu(ye.nod, ye.nv, nodTgt, 155, 11, dt);
        s.propIn = Pr(Et(tau, 0.4, 0.84));
        s.toolIn = Pr(Et(tau, 0.54, 0.88));
        s.skidFade = 1 - 0.16 * Et(tau, 0.58, 1);
        if (!s.revealed && tau >= 0.48) {
          s.revealed = !0;
          dispatchEvent(new Event("reveal"));
        }
        if (slip > 0.075) s.emitDriftVfx(dt, Iv(slide), spd, !1);
        smoke.step(dt);
        if (tau >= 1) {
          s.phase = 3;
          s.settleT = 0;
          s.x = s.z = s.steer = s.slip = 0;
          s.yaw = Cl + Oi;
          s.propIn = s.toolIn = 1;
        }
        return !0;
      }
      if (s.phase === 3) {
        s.settleT += dt;
        [s.roll, s.rv] = qu(s.roll, s.rv, 0, 160, 11, dt);
        [ye.nod, ye.nv] = qu(ye.nod, ye.nv, 0, 150, 11, dt);
        ye.lamps =
          kl(Et(s.settleT, 0.04, 0.34)) * (s.settleT > 0.04 ? 1 : 0);
        s.skidFade = 0.84 * (1 - Pr(Et(s.settleT, 0, 0.62)));
        let smAlive = smoke.step(dt);
        if (
          s.settleT >= 0.66 &&
          !smAlive &&
          as(s.roll) < 4e-4 &&
          as(s.rv) < 0.004 &&
          as(ye.nod) < 4e-4 &&
          as(ye.nv) < 0.004
        ) {
          s.finish();
          return !1;
        }
        return !0;
      }
      return !1;
    },
    view(home) {
      let W = tt.W,
        S = tt.S,
        sD = Iv(ci(W, S) * 0.022, 14.5, 20),
        dD = Iv(S / (sD * 0.9), 28, 48);
      if (s.phase === 1) {
        let p = P_DONUT,
          fDepth = dD - C_Z * Rv(p),
          gx = W * 0.5 - (sD * dD * C_X) / fDepth,
          gy = S * 0.5 + (sD * dD * (-C_Z * Lr(p))) / fDepth;
        return { s: sD, x: gx, y: gy, p, d: dD };
      }
      if (s.phase === 2) {
        let tau = s.tau,
          up = crane(tau),
          uz = zoomEase(tau),
          uxy = Q5(tau),
          p = ai(P_DONUT, Xu, up),
          sc = sD * (home.s / sD) ** uz,
          dist = dD * (yi / dD) ** uz,
          wCar = Lr(Oi * tau) ** 1.3 * 0.65,
          wHome = Q5(tau),
          wC = (1 - wHome) * (1 - wCar),
          fx = wC * C_X + wCar * s.x,
          fy = wCar * 0.35,
          fz = wC * C_Z + wCar * s.z,
          tx = ai(W * 0.5, home.x, uxy),
          ty = ai(S * 0.5, home.y, uxy),
          fDepth = dist - (fy * Lr(p) + fz * Rv(p)),
          gx = tx - (sc * dist * fx) / fDepth,
          gy = ty + (sc * dist * (fy * Rv(p) - fz * Lr(p))) / fDepth;
        return { s: sc, x: gx, y: gy, p, d: dist };
      }
      return { s: home.s, x: home.x, y: home.y, p: Xu, d: yi };
    },
  };
  return s;
})();

function Hv(n) {
  let e = Tt(0, kv * Nr(Et(n, 0.14, 0.88)) - Kn.lift * 0.035),
    t = Et(e, 0, 0.09);
  return (
    (qo.node.visible = n > 0.02),
    qo.node.scale.set(1, ai(0.05, 1, Et(n, 0.02, 0.12)), 1),
    qo.set(e),
    {
      h: e,
      low: t,
      yaw: ai(Cl, Fv, Pr(Et(n, 0.16, 0.9))),
      steer: Dv * Pr(Et(n, 0.34, 0.92)),
      open: Bv * kl(Et(n, 0.1, 0.46)) * (n > 0.1 ? 1 : 0),
      tool: Pr(Et(n, 0.16, 0.64)),
      lamps: 1 - Pr(Et(n, 0, 0.14)),
      k: Pr(Et(n, 0.18, 1)),
    }
  );
}
var y0 = (n, e, t) => ({
    s: n.s * (e.s / n.s) ** t,
    x: ai(n.x, e.x, t),
    y: ai(n.y, e.y, t),
  }),
  Vv = () => {
    let n = scrollY,
      e = { ...tt.home },
      t = { ...tt.work },
      i = { ...tt.about };
    return (
      gt &&
        ((e.y -= Il), tt.small && (t.y = Tt(t.y - n, -0.6 * t.s)), (i.y -= Ju)),
      { h: e, w: t, a: i }
    );
  },
  h0 = [0, 0, 0.7],
  Gv = (n, e, t) => {
    let [i, s] = wu(h0, e, Xu, t, n);
    return { at: h0, yaw: e, pitch: Xu, s: n.s, cx: i, cy: s };
  },
  Wv = (n, e) => e + 2 * Oi * p0((n - e) / (2 * Oi)),
  x0 = (n, e, t) => ({
    at: n.at.map((i, s) => ai(i, e.at[s], t)),
    yaw: ai(n.yaw, Wv(n.yaw, e.yaw), t),
    pitch: ai(n.pitch, e.pitch, t),
    s: n.s * (e.s / n.s) ** t,
    cx: ai(n.cx, e.cx, t),
    cy: ai(n.cy, e.cy, t),
  }),
  Xv = (n) => {
    let e = Mu[n],
      t = tt.part;
    return {
      at: e.at,
      yaw: e.yaw,
      pitch: e.pitch,
      s: ci(t.w / e.span, (t.h / e.span) * 1.12),
      cx: t.x,
      cy: t.y - (tt.small && gt ? scrollY : 0),
    };
  },
  _0 = { hood: 1, lamps: 0, left: 0, right: 0, hatch: 0, droop: 0, steer: 1 },
  u0 = { ..._0, hood: 0, steer: 0 },
  Pl = (n) =>
    n
      ? {
          ...u0,
          ...Object.fromEntries(Object.entries(Mu[n]).filter(([e]) => e in u0)),
        }
      : _0,
  qe = { from: null, to: tn, t: 1, long: 1.35, was: Pl(tn), now: Pl(tn) },
  v0 = null,
  b0 = (n, e = 1.35) => {
    (n === qe.to && qe.t >= 1) ||
      ((qe.from = qe.to || qe.t < 1 ? v0 : null),
      (qe.was = { ...qe.now }),
      (qe.to = n),
      (qe.t = 0),
      (qe.long = e),
      (un.k = ""),
      Rt());
  },
  Nl = (n) => {
    qe.from = null;
    qe.to = n;
    qe.t = 1;
    qe.was = qe.now = { ...Pl(n) };
    un.k = "";
  };
function d0(n) {
  let e = Nr(qe.t),
    t = Pl(qe.to);
  for (let s in t) {
    let r = qe.was[s],
      o = t[s];
    qe.now[s] =
      qe.t >= 1
        ? o
        : as(o) > as(r)
          ? ai(r, o, kl(Et(qe.t, 0.48, 0.96)) * (qe.t > 0.48 ? 1 : 0))
          : ai(r, o, Pr(Et(qe.t, 0, 0.42)));
  }
  let i = qe.to ? Xv(qe.to) : n;
  return qe.t >= 1 ? i : x0(qe.from ?? n, i, e);
}
var un = { k: "", t: 0 },
  M0 = {
    "hash-it": 0.62,
    baithak: 0.9,
    "order-book": 1.3,
    bide: 0.9,
    "git-pilot": 1.5,
    "dip-dash": 0.1,
    pathly: 2.1,
  },
  w0 = (n) => {
    !n ||
      un.k ||
      wn.matches ||
      ((un.k = n),
      (un.t = 0),
      n === "dip-dash" && (ye.spin = -8),
      n === "hash-it" && hn.play("pop", 0.8),
      Rt());
  },
  qv = () => {
    let n = un.k,
      e = n ? un.t / M0[n] : 0,
      t = { lamp: 1, nudge: 0, shake: 0, helm: 0, blink: 0 },
      i = Lr(e * Oi * 3) * (1 - e) ** 2;
    return (
      n === "hash-it" &&
        (t.lamp = e < 0.18 || (e > 0.36 && e < 0.54) ? 0.12 : 1),
      (n === "baithak" || n === "bide") && (t.nudge = 0.07 * i),
      n === "order-book" &&
        (t.shake = 0.0045 * Lr(un.t * 78) * Lr(Oi * e) ** 0.5),
      n === "git-pilot" && (t.helm = 0.75 * Lr(e * Oi * 2) * (1 - e) ** 0.6),
      n === "pathly" && (t.blink = un.t % 0.7 < 0.36 ? 1 : -1),
      t
    );
  },
  Gu = "";
function wl(n) {
  let [e, t, i, s, r] = n,
    o = n.join();
  if (o === Gu) return;
  let a = Gu.split(",");
  Gu = o;
  Bl.style.cssText = `left:${e}px;top:${t}px;width:${i}px;height:${s}px`;
  (+a[2] !== i || +a[3] !== s || +a[4] !== r) && pt.size(i, s, r);
  Ll[0] = e;
  Ll[1] = t;
}
var Ll = [0, 0];
function Yv() {
  let n = ci(2, devicePixelRatio || 1),
    { W: e, S: t } = tt,
    i = () =>
      wl([0, 0, e, innerHeight, ci(n, Tt(1, Cv(42e5 / (e * innerHeight))))]),
    s = Dt();
  if (((Bl.dataset.cut = s === "work" && (tn || qe.t < 1) ? "" : "no"), gt || ar.phase > 0))
    return i();
  if (s === "work" && (tn || qe.t < 1)) {
    let p = tt.small
        ? Tt(tt.part.tall, Hu(qe.t < 1 ? tt.work.y + 0.5 * tt.work.s : 0))
        : innerHeight,
      d = tt.small ? 0 : Tt(0, Wo(e - tt.col - 72));
    return wl([d, 0, e - d, p, n]);
  }
  if (s === "about") {
    let p = tt.about,
      d = Tt(0, Wo(p.x - 2.3 * p.s)),
      g = Tt(0, Wo(p.y - 1.45 * p.s));
    return wl([d, g, e - d, Tt(tt.H, innerHeight, Qu.offsetHeight) - g, n]);
  }
  let r = tt[s],
    [o, a, c, l] = { home: [3, 4.75, 9, 0.55], work: [2.05, 3.95, 2.5, 0.6] }[
      s
    ],
    u = Tt(0, Wo(r.x - o * r.s)),
    h = Tt(0, Wo(r.y - a * r.s));
  wl([u, h, ci(e, Hu(r.x + c * r.s)) - u, Hu(r.y + l * r.s) - h, n]);
}
var $v = (n) => {
  Pt.turn.rotation.y = qo.node.rotation.y = n.yaw + Oi;
};
function zr() {
  Yv();
  let { h: n, w: e, a: t } = Vv(),
    i = Hv(ye.p),
    s = ye.in,
    r = gt?.side === "work" ? y0(n, e, i.k) : Dt() === "work" ? e : n,
    o = Gv(r, i.yaw, i.h);
  (Dt() === "work" || gt?.side === "work") && (qe.to || qe.t < 1)
    ? (o = d0(o))
    : d0(o);
  v0 = o;
  let c = eb(ye.r);
  ye.r > 0 &&
    (o = x0(
      o,
      { at: ju(), yaw: Ds.yaw, pitch: Ds.pitch, s: t.s, cx: t.x, cy: t.y },
      c.cam,
    ));
  let l = qe.now,
    u = qv(),
    inIntro = ar.phase > 0 && Dt() === "home" && !gt;

  Pt.turn.position.y = i.h;
  if (inIntro) {
    Pt.turn.rotation.y = ar.yaw;
    qo.node.rotation.y = Cl + Oi;
  } else {
    $v(o);
  }

  for (let y of Pt.wheels) {
    y.s.position.z = Pt.rw - Uv * i.low - (y.front ? l.droop : 0);
    if (y.front) y.s.rotation.z = inIntro ? ar.steer : i.steer * l.steer;
    y.m.rotation.y = inIntro ? (y.front ? ar.wFront : ar.wRear) : ye.wheel;
  }
  for (let y of Pt.springs) y(l.droop);
  let h = Tt(ye.lamps * i.lamps, l.lamps * u.lamp);
  Pt.pods.forEach((y, m) => {
    let f = h * (m === 1 ? 1 - ye.wink : 1);
    y.set(Tt(f, l.lamps));
    y.u.value = f;
  });
  Pt.bonnet(Tt(i.open * l.hood, ye.hood));
  Pt.door(0, l.left && l.left + u.nudge);
  Pt.door(1, l.right && l.right + u.nudge);
  Pt.hatch(l.hatch && 0.86 * l.hatch + u.nudge * 0.6);
  Pt.helm.rotation.x = u.helm;
  gu.uBlink.value = u.blink;
  if (inIntro) {
    Pt.turn.position.x = ar.x;
    Pt.turn.position.z = ar.z;
    Pt.shell.rotation.x = ar.roll;
  } else {
    Pt.turn.position.x = -c0[0] * s;
    Pt.turn.position.z = -c0[1] * s;
    Pt.shell.rotation.x = 0;
  }
  Pt.shell.position.z = -Co - ye.dip + u.shake;
  Pt.shell.rotation.y = ye.nod;
  El.set(Tt(i.tool, ye.tool));
  if (inIntro) {
    let ti = ar.toolIn;
    El.node.visible = ti > 0.005;
    if (El.node.visible) {
      let invT = 1 - ti;
      El.node.position.set(l0[0], -0.45 * invT, l0[1]);
      El.node.scale.setScalar(1 - 0.32 * invT);
    }
  } else {
    El.node.visible = !0;
    El.node.position.set(l0[0], 0, l0[1]);
    El.node.scale.setScalar(1);
  }
  Qn.set(Tt(Ds.lid * c.lid, ye.lid));
  for (let [y, m] of Object.entries(Qn.things)) {
    let f = zl[y];
    m.g.position.z = 0.1 * f.x + c.hop(f.i);
    m.g.rotation.x = -0.1 * f.x;
  }
  if (Fr) {
    let y = ye.p < 0.36 && ye.r < 0.42 && (!inIntro || ar.propIn > 0.005);
    Fr.node.visible = y;
    ks && (ks.on = y);
    if (y) {
      let m = Nr(Et(ye.p, 0.02, 0.34)),
        f = Nr(Et(ye.r, 0.04, 0.38)),
        _ = Tt(m, f, inIntro ? 1 - ar.propIn : 0);
      Fr.node.position.y = -1.15 * _;
      Fr.node.scale.setScalar(1 - 0.25 * _);
      Tl &&
        ((Tl.node.position.y = hl.at[1] - 2.15 * _),
        Tl.node.scale.setScalar(1 - 0.22 * _));
    }
  }
  Ni.on = !0;
  Ni.shadow.uniforms.uA.value = inIntro
    ? ai(0.74, 1, ar.phase === 1 ? 0 : ar.phase === 2 ? ar.tau : 1)
    : 1 - Et(ye.r, 0.08, 0.3);

  if (inIntro) {
    let iv = ar.view(n);
    Ni.v = { s: iv.s, x: iv.x - Ll[0], y: iv.y - Ll[1], p: iv.p, d: iv.d };
    ks && (ks.v = Ni.v);
    if (skSet) {
      skSet.on = ar.skidFade > 0.005 && skid.active();
      skid.setFade(ar.skidFade);
      skSet.v = Ni.v;
    }
    if (smSet) {
      smSet.on = !0;
      smSet.v = Ni.v;
    }
  } else {
    let { s: p, x: d, y: g } = ul(o, i.h, o.s, o.cx, o.cy);
    Ni.v = { s: p, x: d - Ll[0], y: g - Ll[1], p: o.pitch };
    ks && (ks.v = Ni.v);
    if (skSet) skSet.on = !1;
    if (smSet) smSet.on = !1;
    gt?.side === "work"
      ? Jv(i.k, n, e)
      : gt && tb(c, n, ul(o, i.h, o.s, o.cx, o.cy));
  }
}
var Ol = st("back"),
  Ku = st("front"),
  Fl = st("words"),
  S0 = st("work-title"),
  E0 = st("shown"),
  T0 = st("pin"),
  A0 = st("veil"),
  Zv = st("home"),
  Qu = st("about"),
  R0 = st("blue"),
  gT = st("work");
function Jv(n, e, t) {
  let i = y0(e, t, n),
    s = `translate(${(i.x - e.x).toFixed(2)}px,${(i.y - e.y).toFixed(2)}px) scale(${(i.s / e.s).toFixed(4)})`,
    r = 1 - Et(n, 0.12, 0.55);
  for (let c of [Ol, Ku]) ((c.style.transform = s), (c.style.opacity = r));
  Fl.style.transform = `translateY(${(tt.small ? (i.y - e.y) * 0.8 : -n * tt.H * 0.2).toFixed(2)}px)`;
  Fl.style.opacity = 1 - Et(n, 0.02, 0.4);
  let o = (1 - n) * (tt.small ? e.y - tt.work.y + tt.H * 0.2 : tt.H * 0.3),
    a = Et(n, 0.3, 0.82);
  for (let c of [S0, E0])
    ((c.style.translate = `0 ${o.toFixed(2)}px`), (c.style.opacity = a));
  A0.style.opacity = a;
  T0.style.opacity = Et(n, 0.65, 1);
}
var Kv = () => {
    for (let n of [
      Ol,
      Ku,
      Fl,
      S0,
      E0,
      T0,
      A0,
      Zv,
      Qu,
      R0,
      Lv,
      st("say"),
      st("end"),
      st("leave"),
    ])
      for (let e of ["transform", "translate", "opacity"]) n.style[e] = "";
  },
  Qv = 1.6,
  jv = 1.35,
  ju = () => [Pt.seat.position.x, 0, Pt.seat.position.z - Co + 0.16],
  eb = (n) => ({
    cam: Nr(Et(n, 0.02, 0.78)),
    pan: Nr(Et(n, 0.04, 0.74)),
    lid: kl(Et(n, 0.6, 0.94)) * (n > 0.6 ? 1 : 0),
    hop: (e) => 0.055 * Lr(Oi * Et(n, 0.74 + e * 0.028, 0.88 + e * 0.028)),
  });
function tb({ pan: n }, e, t) {
  let i = innerHeight,
    s = Et(n, 0.5, 1);
  Fl.style.transform = `translateY(${(n * i).toFixed(1)}px)`;
  for (let r of [Ol, Ku])
    r.style.transform = `translate(${(t.x - e.x).toFixed(2)}px,${(t.y - e.y).toFixed(2)}px) scale(${(t.s / e.s).toFixed(4)})`;
  R0.style.transform = `translateY(${((n - 1) * i).toFixed(1)}px)`;
  Qu.style.transform = `translateY(${((n - 1) * i * 0.55 - Ju).toFixed(1)}px)`;
  for (let r of ["say", "end", "leave"]) st(r).style.opacity = s;
}
var zl = {},
  nb = st("in-box");
{
  let n = [...st("say").querySelectorAll(".peek")],
    e = {
      photos: "[data-thing=photos]",
      sketches: "[data-thing=sketches]",
      books: "[data-thing=books]",
    },
    t = n.filter((i) => !i.dataset.thing);
  ["photos", "sketches", "books", "cars", "united"].forEach((i, s) => {
    let r = e[i] ? st("say").querySelector(e[i]) : t[s - 3],
      o = document.createElement("button");
    o.type = "button";
    o.tabIndex = -1;
    o.dataset.own = "";
    o.className = "hit";
    nb.append(o);
    let a = (zl[i] = { i: s, x: 0, v: 0, on: 0, b: o }),
      c = (l) => r.dispatchEvent(new PointerEvent(l, { pointerType: "mouse" }));
    o.addEventListener("pointerenter", (l) => {
      l.pointerType !== "touch" && c("pointerenter");
    });
    o.addEventListener("pointerleave", (l) => {
      l.pointerType !== "touch" && c("pointerleave");
    });
    o.addEventListener("click", () => r.click());
    new MutationObserver(() => {
      let l = r.classList.contains("on") ? 1 : 0;
      l !== a.on && ((a.on = wn.matches ? 0 : l), Rt());
    }).observe(r, { attributes: !0, attributeFilter: ["class"] });
  });
}
function C0(n) {
  if (!pt || !Qn?.things?.[n]) return null;
  let e = tt.about,
    t = ju(),
    i = ul({ at: t, yaw: Ds.yaw, pitch: Ds.pitch }, 0, e.s, e.x, e.y),
    s = Qn.things[n].at.position,
    [r, o] = bp[n],
    [a, c] = wu([t[0] + s.x, s.y, t[2] - 0.13 + o / 2], Ds.yaw, Ds.pitch, 0, i);
  return { x: a, y: c, w: r * e.s, h: o * e.s };
}
function Hl() {
  if (!(!pt || Dt() !== "about"))
    for (let [n, e] of Object.entries(zl)) {
      let t = C0(n);
      t &&
        (e.b.style.cssText = `left:${(t.x - t.w / 2).toFixed(1)}px;top:${(t.y - t.h / 2).toFixed(1)}px;width:${t.w.toFixed(1)}px;height:${t.h.toFixed(1)}px`);
    }
}
window.__car.aboutStage = !0;
window.__car.boxSeat = (n) => {
  let e = C0(n);
  return e
    ? [e.x, e.y + e.h * 0.35, Tt(0.14, e.h / 260)]
    : [innerWidth * 0.78, innerHeight * 0.72, 0.22];
};
window.__car.takeFromBox = (n, e) => {
  Qn?.things?.[n] && ((Qn.things[n].g.visible = !e), Rt());
};
window.__car.topZone = () => {
  let n = innerWidth,
    e = innerHeight,
    t = st("say"),
    i = st("leave"),
    s = t?.getBoundingClientRect(),
    r = i?.getBoundingClientRect(),
    o = tt.small ? 66 : 24,
    a = tt.small ? 16 : Tt(24, (r?.right ?? 140) + 32),
    c = tt.small
      ? Tt(220, (s?.top ?? e * 0.36) - 10)
      : Tt(250, ci((s?.top ?? e * 0.44) - 14, e * 0.43)),
    l = n - a - (tt.small ? 16 : 36),
    u = Tt(160, c - o);
  return {
    cx: tt.small ? n / 2 : a + l * 0.52,
    cy: o + u * 0.58,
    top: o,
    bottom: c,
    maxW: l,
    maxH: u,
  };
};
window.__car.shutTop = () => Zu.shutTop?.();
function ib(n) {
  let e = !1,
    t = (o, a, c = 8e-4) => as(o - a) < c;
  if (gt?.side === "work") {
    let o = Dt() === "work" ? 1 : 0,
      a = ye.p;
    ye.p = o ? ci(1, ye.p + n / Ov) : Tt(0, ye.p - n / zv);
    let c = (l) => a < l != ye.p < l;
    e = !0;
    o && c(0.88) && (hn.play("lock"), Al(0.1), (ye.spin = -5));
    !o && c(0.15) && (hn.play("land"), Al(0.55));
    c(o ? 0.12 : 0.16) && hn.play("latch", o ? 1 : 0.8);
    ye.p === o && Dl();
  } else if (gt) {
    let o = Dt() === "about" ? 1 : 0,
      a = ye.r;
    ye.r = o ? ci(1, ye.r + n / Qv) : Tt(0, ye.r - n / jv);
    let c = (l) => a < l != ye.r < l;
    e = !0;
    c(o ? 0.6 : 0.64) && hn.play("latch", 0.9);
    o && c(0.92) && Al(-0.1);
    ye.r === o && Dl();
  }
  if (qe.t < 1) {
    let o = qe.t;
    qe.t = ci(1, qe.t + n / qe.long);
    e = !0;
    qe.to &&
      o < 0.5 &&
      qe.t >= 0.5 &&
      qe.to !== "pathly" &&
      qe.to !== "dip-dash" &&
      hn.play("latch", 0.8);
    if (qe.t === 1) {
      let a = qe.to;
      Nl(a);
      Dt() === "work" && w0(a);
    }
  }
  un.k && ((un.t += n), un.t >= M0[un.k] && (un.k = ""), (e = !0));
  for (let o of Object.values(zl)) {
    [o.x, o.v] = qu(o.x, o.v, o.on, 190, 15, n);
    !t(o.x, o.on, 0.002) || !t(o.v, 0, 0.01)
      ? (e = !0)
      : ((o.x = o.on), (o.v = 0));
  }
  [ye.dip, ye.dv] = qu(ye.dip, ye.dv, 0, 210, 11, n);
  !t(ye.dip, 0, 4e-4) || !t(ye.dv, 0, 0.004)
    ? (e = !0)
    : (ye.dip = ye.dv = 0);
  ar.step(n) && (e = !0);
  {
    let o = scrollY,
      a =
        gt || Dt() !== "work" || wn.matches
          ? 0
          : -sb * Math.tanh((o - ye.y) / n / 2e3);
    ye.y = o;
    a && (a * ye.spin < 0 || as(a) > as(ye.spin))
      ? (ye.spin += (a - ye.spin) * (1 - Ml(-n / 0.06)))
      : (ye.spin *= Ml(-n / 0.75));
  }
  ye.spin &&
    ((ye.wheel += ye.spin * n),
    as(ye.spin) < 0.06 || ye.p < 0.5 ? (ye.spin = 0) : (e = !0));
  let i = (o, a, c) => {
      if (t(ye[o], a)) {
        ye[o] = a;
        return;
      }
      ye[o] += (a - ye[o]) * (1 - Ml(-n / c));
      e = !0;
    },
    s = Dt() === "home" && !gt && !ar.phase;
  i("hood", s && Kn.car ? 0.13 : 0, 0.07);
  i("tool", s && Kn.car ? Nv : 0, 0.07);
  i("lid", s && Kn.roof ? 0.15 : 0, 0.08);
  i("wink", Rl > 0 ? 1 : 0, 0.035);
  Rl > 0 && ((Rl -= n), (e = !0));
  let r = !gt && Dt() === "work" && !tn && Vl ? 1 : 0;
  return (
    t(Kn.lift, r)
      ? (Kn.lift = r)
      : ((Kn.lift += (r - Kn.lift) * (1 - Ml(-n / 0.09))), (e = !0)),
    e
  );
}
var Rl = 0,
  Vl = !1,
  sb = 13,
  rb = (n) => {
    if (((Br = 0), !pt)) return;
    let e = Dr ? ci(0.034, (n - Dr) / 1e3) : 1 / 60;
    Dr = n;
    let t = ib(e);
    pt && (zr(), pt.draw(), t || gt ? Rt() : (Dr = 0));
  },
  Rt = () => {
    pt && ed && (Br ||= requestAnimationFrame(rb));
  },
  ed = !1;
var td = [
    ["home", "home"],
    ["front", "home"],
    ["work", "work"],
    ["pin", "work"],
    ["about", "about"],
  ],
  P0 = (n, e) => m0[n] + (e ? "/" + e : ""),
  Ur = (n) => (n ? st(n) : null),
  L0 = (n) => Ur(n)?.querySelector(".name span")?.textContent,
  Gl = (n) => {
    tn = n;
    n ? (qt.project = n) : delete qt.project;
    for (let t of document.querySelectorAll(".job"))
      t.classList.toggle("now", t.id === n);
    let e = st("on-lift");
    e.dataset.tag = n ? "Back to all my work" : "Back to home";
    e.ariaLabel = e.dataset.tag;
  };
function Dl() {
  let n = Dt(),
    e = gt?.side;
  gt = null;
  delete qt.moving;
  Kv();
  scrollTo(0, n === "home" ? Il : e !== "work" ? 0 : scrollY);
  n === "home" && (qt.side = "");
  n !== "work" && (Gl(""), Nl(""));
  ye.p = n === "work" ? 1 : 0;
  ye.r = n === "about" ? 1 : 0;
  ye.hood = ye.tool = ye.lid = 0;
  for (let [t, i] of td) st(t).inert = n !== i;
  tt = window.PLACE();
  n === "work" && Ul.measure();
  n === "about" && (Qn?.load().then(Rt), Hl(), Zu.hint());
  ye.y = scrollY;
  if (kr) {
    let [t, i, s] = kr;
    kr = null;
    Wl(t, i, s);
  }
  Rt();
}
function Wl(n, e, t = "") {
  let i = Dt();
  if (n === i && !kr) {
    n === "work" && !gt && Yo(t, e);
    return;
  }
  if (gt && n !== "home" && n !== gt.side) {
    kr = [n, e, t];
    return;
  }
  if (((kr = null), n === i)) return;
  Or.hide();
  Zu.shut();
  window.closeThing?.();
  e === "push" && history.pushState(null, "", P0(n, t));
  document.title = L0(t) ?? $u[n];
  let s = i !== "home" && n !== "home",
    r = s || !pt || wn.matches,
    o = () => {
      qt.side = n === "home" ? i : n;
      qt.view = n;
      n === "work"
        ? (Gl(t), (tt = window.PLACE()), Ul.measure())
        : n === "about" && (tt = window.PLACE());
    },
    a = () => {
      n === "home"
        ? st(i === "about" ? "go-about" : "go-work").focus({
            preventScroll: !0,
          })
        : (Ur(t)?.querySelector(".name") ?? st(n + "-title")).focus({
            preventScroll: !0,
          });
    };
  if (r) {
    ar.cancel();
    i === "home" && (Il = scrollY);
    let c = () => {
      o();
      Nl(n === "work" ? t : "");
      gt = { side: "swap" };
      Dl();
      a();
      pt && (zr(), pt.draw());
    };
    document.startViewTransition && !wn.matches
      ? document.startViewTransition(c)
      : c();
    return;
  }
  Kn.car = Kn.roof = 0;
  Vl = !1;
  ar.cancel();
  ye.in = ye.nod = ye.nv = 0;
  ye.lamps = 1;
  gt ||
    (i === "home" && (Il = scrollY),
    (Ju = i === "about" ? scrollY : 0),
    (gt = { side: n === "home" ? i : n }),
    gt.side === "about" && Qn.load().then(Rt));
  qt.moving = "";
  o();
  (n === "work" || tn) && b0(n === "work" ? t : "", n === "work" ? 1.7 : 1);
  i === "home" && scrollTo(0, 0);
  gt.side === "work" && hn.play("hum", n === "work" ? 1 : 0.7, 0.12);
  for (let [c] of td) st(c).inert = !1;
  a();
  zr();
  pt.draw();
  Rt();
}
var Wu = null;
function Yo(n, e) {
  if (Dt() !== "work" || gt || n === tn || (n && !Ur(n))) return;
  Or.hide();
  hn.play(n ? "open" : "close", n ? 0.85 : 0.8);
  e === "push" && history.pushState({ list: !tn }, "", P0("work", n));
  document.title = L0(n) ?? $u.work;
  let t = tn,
    i = Ur(n || t),
    s = i.querySelector(".piece"),
    r = i.querySelector(".hero"),
    o = i.querySelector(".about"),
    a = (d) => {
      let g = d?.getBoundingClientRect();
      return g?.width && g.bottom > 0 && g.top < innerHeight;
    },
    c = (d, g) => {
      d && (d.style.viewTransitionName = g);
    },
    l = "drawn" in s.dataset,
    u = () => {
      c(s, "");
      for (let d of document.querySelectorAll(".hero")) c(d, "");
      n && !t && (Vu = scrollY);
      ab();
      Gl(n);
      tt = window.PLACE();
      scrollTo(0, 0);
      n || (Vu === null ? i.scrollIntoView() : scrollTo(0, Vu));
      ye.y = scrollY;
      Ul.measure();
      c(n ? r : a(s) ? s : null, "shot");
      ((!t && "seen" in o.dataset) || (!n && a(o))) && c(o, "told");
      (n ? i.querySelector(".name") : i.querySelector(".about a.say")).focus({
        preventScroll: !0,
      });
      wn.matches || !pt ? (Nl(n), Rt()) : b0(n);
      pt && ed && (zr(), pt.draw());
    };
  if (!document.startViewTransition || wn.matches) {
    u();
    for (let d of [s, r, o]) c(d, "");
    return;
  }
  let h = t ? Ur(t).querySelector(".hero") : s;
  a(h) && c(h, "shot");
  o.toggleAttribute("data-seen", a(o));
  (!t || !n) && a(o) && c(o, "told");
  t || delete s.dataset.drawn;
  qt.turning = "";
  let p = (Wu = document.startViewTransition(u));
  p.finished.finally(() => {
    for (let d of [s, r, o]) c(d, "");
    l && (s.dataset.drawn = "");
    Wu === p && (delete qt.turning, (Wu = null));
  });
}
var Yu = new Map(),
  ab = () => {
    for (let [n, e] of Yu) n.replaceWith(e);
    Yu.clear();
  },
  f0 = (n, e) => {
    let t = document.createElement("div");
    t.className = "screen hero";
    t.append(e);
    Yu.set(t, n);
    n.replaceWith(t);
    Or.hide();
    e.focus({ preventScroll: !0 });
  };
st("shown").addEventListener("click", (n) => {
  if (
    n.defaultPrevented ||
    n.button ||
    n.metaKey ||
    n.ctrlKey ||
    n.shiftKey ||
    n.altKey
  )
    return;
  let e = n.target.closest("[data-film]"),
    t = n.target.closest("[data-play]"),
    i = n.target.closest("a[href]");
  if (e) {
    let r = document.createElement("video");
    r.src = e.dataset.film;
    r.poster = e.querySelector("img").currentSrc;
    r.controls = r.playsInline = !0;
    r.setAttribute("aria-label", e.getAttribute("aria-label"));
    f0(e, r);
    r.play().catch(() => {});
    return;
  }
  if (t) {
    if (!matchMedia("(min-width:900px)").matches) return;
    n.preventDefault();
    let r = document.createElement("iframe");
    r.src = t.dataset.play;
    r.title = t.getAttribute("aria-label");
    f0(t, r);
    r.addEventListener("load", () => r.contentWindow.focus());
    return;
  }
  if (i) {
    let [, r] = i.getAttribute("href").split(m0.work + "/");
    i.classList.contains("up")
      ? (n.preventDefault(), F0())
      : r && Ur(r) && (n.preventDefault(), Yo(r, "push"));
    return;
  }
  let s = n.target.closest(".piece");
  s && Yo(s.closest(".job").id, "push");
});
var F0 = () => {
  history.state?.list ? history.back() : Yo("", "push");
};
addEventListener(
  "click",
  (n) => {
    !tn ||
      n.metaKey ||
      n.ctrlKey ||
      n.shiftKey ||
      n.altKey ||
      !n.target.closest?.("#on-lift,#bar a[data-to=work]") ||
      (n.preventDefault(), n.stopPropagation(), F0());
  },
  !0,
);
addEventListener(
  "scroll",
  () => {
    Dt() === "work" && !(tt.small && scrollY > tt.work.y + 40) && Rt();
  },
  { passive: !0 },
);
addEventListener("click", (n) => {
  let e = n.target.closest?.("a[data-to]");
  !e ||
    n.defaultPrevented ||
    n.button ||
    n.metaKey ||
    n.ctrlKey ||
    n.shiftKey ||
    n.altKey ||
    (n.preventDefault(), Wl(e.dataset.to, "push"));
});
addEventListener("popstate", () => {
  let [n, e = ""] = (
    location.pathname.slice(Sl.length).replace(/^\//, "") || "home"
  ).split("/");
  n in $u && Wl(n, null, e);
});
history.scrollRestoration = "manual";
addEventListener("pagehide", () => {
  history.scrollRestoration = "auto";
});
var nd = (n) => n.pointerType === "touch",
  D0 = (n, e, t) => {
    for (let i of n) {
      let s = st(i),
        r = (o) => {
          Kn[e] !== o && ((Kn[e] = o), o && t?.(), Rt());
        };
      s.addEventListener("pointerenter", (o) => {
        !nd(o) && !wn.matches && !gt && !ar.phase && r(1);
      });
      s.addEventListener("pointerleave", () => r(0));
      s.addEventListener("focus", () => {
        !gt && !ar.phase && !wn.matches && s.matches(":focus-visible") && r(1);
      });
      s.addEventListener("blur", () => r(0));
    }
  };
D0(["go-work", "on-car", "on-tools"], "car", () => {
  Al(0.1);
});
D0(["go-about", "on-roof"], "roof", () => {
  Qn?.load().then(Rt);
});
st("on-lift").addEventListener("pointerenter", (n) => {
  if (!nd(n)) {
    if (tn) {
      qe.t >= 1 && w0(tn);
      return;
    }
    Vl = !0;
    Rt();
  }
});
st("on-lift").addEventListener("pointerleave", () => {
  Vl = !1;
  Rt();
});
{
  let n = 0;
  st("hi").addEventListener("pointerenter", (e) => {
    nd(e) ||
      wn.matches ||
      ar.phase ||
      e.timeStamp - n < 1500 ||
      ((n = e.timeStamp), (Rl = 0.16), Rt());
  });
}
{
  let n = st("city"),
    e = (i) =>
      i === 0
        ? "and clear"
        : i < 3
          ? "and partly cloudy"
          : i === 3
            ? "and cloudy"
            : i < 49
              ? "and foggy"
              : i < 68 || (i > 79 && i < 83)
                ? "and raining"
                : i > 94
                  ? "and stormy"
                  : "",
    t = () => {
      let i = window.WEATHER,
        s = new Intl.DateTimeFormat("en", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }).format(new Date());
      n.dataset.tag = i ? `${s}, ${p0(i.temp)}\xB0 ${e(i.code)}`.trim() : s;
    };
  t();
  n.addEventListener("pointerover", t, { capture: !0 });
  n.addEventListener("pointerdown", t, { capture: !0 });
}
{
  let n = document.querySelectorAll("button[data-sound]"),
    e = () => {
      qt.sound = hn.on ? "on" : "off";
      for (let t of n) {
        t.dataset.tag = hn.on ? "Sound on" : "Sound off";
        t.setAttribute("aria-pressed", hn.on);
      }
    };
  for (let t of n)
    t.addEventListener("click", () => {
      hn.toggle();
      e();
      Or.refresh();
    });
  e();
}
{
  let n = window.WEATHER?.code;
  if (
    !wn.matches &&
    ((n >= 51 && n <= 67) || (n >= 80 && n <= 82) || n >= 95)
  ) {
    let e = document.createElement("div");
    e.className = "rain";
    e.id = "rain";
    e.ariaHidden = "true";
    for (let t = 0; t < 18; t++) {
      let i = 0.85 + Math.random() * 0.45,
        s = document.createElement("i");
      s.style.cssText = `--x:${(((t + Math.random()) / 18) * 106).toFixed(1)}%;--h:${(14 + Math.random() * 14) | 0}px;--o:${(0.24 * (0.7 + Math.random() * 0.5)).toFixed(2)};--t:${i.toFixed(2)}s;--d:${(-Math.random() * 2).toFixed(2)}s`;
      e.append(s);
    }
    Ol.after(e);
  }
}
addEventListener("resize", () => {
  tt = window.PLACE();
  Hl();
  Rt();
});
document.addEventListener("visibilitychange", () => {
  Dr = 0;
  Rt();
});
for (let [n, e] of td) st(n).inert = Dt() !== e;
Ul.measure();
document.fonts?.ready.then(() => {
  tt = window.PLACE();
  Hl();
  Rt();
});
if (!pt) g0();
else {
  ye.p = Dt() === "work" ? 1 : 0;
  ye.r = Dt() === "about" ? 1 : 0;
  tn && Gl(tn);
  Hl();
  let runIntro = Dt() === "home" && "arrive" in qt && !wn.matches;
  let allReady = Promise.all([
    Pt.ready,
    document.fonts?.load('700 40px "Chakra Petch"'),
    document.fonts?.load('italic 800 40px "Barlow Condensed"'),
    document.fonts?.load('800 40px "Barlow Condensed"'),
    document.fonts?.load("700 40px Satoshi"),
    Dt() === "about" && Qn.load(),
  ]);
  if (runIntro) {
    /* Start the top-down donut loader immediately while fonts/decals load in parallel */
    ar.start();
    Promise.race([Pt.ready, new Promise((t) => setTimeout(t, 350))]).then(() => {
      if (!pt) return;
      pt.decals.forEach((t) => t.paint());
      ed = !0;
      zr();
      pt.draw();
      requestAnimationFrame(() => {
        qt.painted = "";
        dispatchEvent(new Event("painted"));
        Rt();
      });
    });
    Promise.race([allReady, new Promise((t) => setTimeout(t, 1100))]).then(() => {
      pt?.decals.forEach((t) => t.paint());
      ar.ready = !0;
      Rt();
    });
    allReady.then(() => {
      pt?.decals.forEach((t) => t.paint());
      Rt();
    });
    setTimeout(
      () =>
        (window.requestIdleCallback ?? setTimeout)(() => Qn?.load().then(Rt)),
      2600,
    );
  } else {
    Promise.race([allReady, new Promise((t) => setTimeout(t, 2e3))]).then(() => {
      pt &&
        (pt.decals.forEach((t) => t.paint()),
        (ed = !0),
        zr(),
        pt.draw(),
        allReady.then(() => {
          pt?.decals.forEach((t) => t.paint());
          Rt();
        }),
        requestAnimationFrame(() => {
          qt.painted = "";
          dispatchEvent(new Event("painted"));
          Rt();
        }),
        setTimeout(
          () =>
            (window.requestIdleCallback ?? setTimeout)(() => Qn?.load().then(Rt)),
          2500,
        ));
    });
  }
}
window.V = {
  get top() {
    return ju();
  },
  S: ye,
  F: qe,
  act: un,
  intro: ar,
  replayIntro() {
    if (!pt || Dt() !== "home" || gt) return;
    qt.wait = "";
    delete qt.in;
    ar.ready = !0;
    ar.start();
    Dr = 0;
    zr();
    pt.draw();
    Rt();
  },
  get L() {
    return tt;
  },
  get moving() {
    return gt;
  },
  go: Wl,
  open: Yo,
  hold(n) {
    cancelAnimationFrame(Br);
    Br = 1;
    n();
    zr();
    pt.draw();
  },
  free() {
    Br = 0;
    Dr = 0;
    Rt();
  },
};
})();
