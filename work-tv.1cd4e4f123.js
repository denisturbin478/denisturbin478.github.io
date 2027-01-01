var Cu=0,Hl=1,Pu=2,Vl=1,kl=2,Yi=3,hr=0,ai=1,Oi=2,cr=0,Jr=1,Ss=2,Gl=3,Wl=4,Lu=5,Cr=100,Uu=101,Iu=102,Nu=103,Du=104,Ou=200,zu=201,Fu=202,Bu=203,Ts=204,Es=205,Hu=206,Vu=207,ku=208,Gu=209,Wu=210,Xu=211,ju=212,qu=213,Yu=214,bs=0,ws=1,As=2,Zr=3,Rs=4,Cs=5,Ps=6,Ls=7,Xl=0,Ju=1,Zu=2,zi=0,Ku=1,Qu=2,$u=3,ed=4,td=5,id=6,rd=7,jl=300,Kr=301,Qr=302,Us=303,Is=304,fn=306,mn=1e3,Pr=1001,Ns=1002,oi=1003,ad=1004,gn=1005,wi=1006,Ds=1007,Ji=1008,Zi=1009,ql=1010,Yl=1011,Ba=1012,Os=1013,Lr=1014,Fi=1015,$r=1016,zs=1017,Fs=1018,ea=1020,Jl=35902,Zl=1021,Kl=1022,Ai=1023,Ql=1024,$l=1025,ta=1026,ia=1027,Bs=1028,Hs=1029,eh=1030,Vs=1031,ks=1033,vn=33776,_n=33777,xn=33778,yn=33779,Gs=35840,Ws=35841,Xs=35842,js=35843,qs=36196,Ys=37492,Js=37496,Zs=37808,Ks=37809,Qs=37810,$s=37811,eo=37812,to=37813,io=37814,ro=37815,ao=37816,no=37817,so=37818,oo=37819,lo=37820,ho=37821,Mn=36492,co=36494,uo=36495,th=36283,po=36284,fo=36285,mo=36286,Sn=2300,go=2301,vo=2302,ih=2400,rh=2401,ah=2402,nd=3200,sd=3201,nh=0,od=1,ur="",Rt="srgb",ra="srgb-linear",Tn="linear",gt="srgb",aa=7680,sh=519,ld=512,hd=513,cd=514,oh=515,ud=516,dd=517,pd=518,fd=519,lh=35044,_o=35048,hh="300 es",Ki=2e3,En=2001,na=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=Math.PI/180,yo=180/Math.PI;function sa(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Zt[e&255]+Zt[e>>8&255]+Zt[e>>16&255]+Zt[e>>24&255]+"-"+Zt[t&255]+Zt[t>>8&255]+"-"+Zt[t>>16&15|64]+Zt[t>>24&255]+"-"+Zt[i&63|128]+Zt[i>>8&255]+"-"+Zt[i>>16&255]+Zt[i>>24&255]+Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]).toLowerCase()}function kt(e,t,i){return Math.max(t,Math.min(i,e))}function md(e,t){return(e%t+t)%t}function Mo(e,t,i){return(1-i)*e+i*t}function Ha(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ni(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Ee=class uu{constructor(t=0,i=0){uu.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(kt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class du{constructor(t,i,r,a,n,s,o,l,h){du.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],g=r[8],v=a[0],m=a[3],f=a[6],x=a[1],_=a[4],T=a[7],L=a[2],b=a[5],w=a[8];return n[0]=s*v+o*x+l*L,n[3]=s*m+o*_+l*b,n[6]=s*f+o*T+l*w,n[1]=h*v+c*x+u*L,n[4]=h*m+c*_+u*b,n[7]=h*f+c*T+u*w,n[2]=d*v+p*x+g*L,n[5]=d*m+p*_+g*b,n[8]=d*f+p*T+g*w,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,g=i*u+r*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=p*v,t[7]=(r*l-h*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(So.makeScale(t,i)),this}rotate(t){return this.premultiply(So.makeRotation(-t)),this}translate(t,i){return this.premultiply(So.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},So=new it;function ch(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function gd(){let e=bn("canvas");return e.style.display="block",e}var uh={};function Va(e){e in uh||(uh[e]=!0,console.warn(e))}function vd(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function _d(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xd(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pt={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(e,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===gt&&(e.r=Qi(e.r),e.g=Qi(e.g),e.b=Qi(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===gt&&(e.r=oa(e.r),e.g=oa(e.g),e.b=oa(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===ur?Tn:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Qi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function oa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var dh=[.64,.33,.3,.6,.15,.06],ph=[.2126,.7152,.0722],fh=[.3127,.329],mh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[ra]:{primaries:dh,whitePoint:fh,transfer:Tn,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:ph,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:dh,whitePoint:fh,transfer:gt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:ph,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}});var la,yd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{la===void 0&&(la=bn("canvas")),la.width=e.width,la.height=e.height;let i=la.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=la}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Qi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,vh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(To(r[n].image)):a.push(To(r[n]))}else a=To(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function To(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?yd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sd=0,fi=class ms extends na{constructor(t=ms.DEFAULT_IMAGE,i=ms.DEFAULT_MAPPING,r=Pr,a=Pr,n=wi,s=Ji,o=Ai,l=Zi,h=ms.DEFAULT_ANISOTROPY,c=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=sa(),this.name="",this.source=new vh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case Pr:t.x=t.x<0?0:1;break;case Ns:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case Pr:t.y=t.y<0?0:1;break;case Ns:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null,fi.DEFAULT_MAPPING=jl,fi.DEFAULT_ANISOTROPY=1;var Nt=class pu{constructor(t=0,i=0,r=0,a=1){pu.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,x=(u+1)/2,_=(v+1)/2,T=(l+c)/4,L=(h+p)/4,b=(d+g)/4;return f>x&&f>_?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=T/r,n=L/r):x>_?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=T/a,n=b/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=L/n,a=b/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Td=class extends na{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new fi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dr=class extends Td{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_h=class extends fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ed=class extends fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=oi,this.minFilter=oi,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ri=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==p){let v=1-s,m=o*u+l*d+h*p+c*g,f=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let T=Math.sqrt(x),L=Math.atan2(T,m*f);v=Math.sin(v*L)/T,s=Math.sin(s*L)/T}let _=s*f;if(o=o*v+u*_,l=l*v+d*_,h=h*v+p*_,c=c*v+g*_,v===1-s){let T=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=T,l*=T,h*=T,c*=T}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class fu{constructor(t=0,i=0,r=0){fu.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(xh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(kt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new P,xh=new Ri,Ur=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ci):Ci.fromBufferAttribute(a,n),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wn.copy(i.boundingBox)),wn.applyMatrix4(e.matrixWorld),this.union(wn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),An.subVectors(this.max,ka),ha.subVectors(e.a,ka),ca.subVectors(e.b,ka),ua.subVectors(e.c,ka),pr.subVectors(ca,ha),fr.subVectors(ua,ca),Ir.subVectors(ha,ua);let t=[0,-pr.z,pr.y,0,-fr.z,fr.y,0,-Ir.z,Ir.y,pr.z,0,-pr.x,fr.z,0,-fr.x,Ir.z,0,-Ir.x,-pr.y,pr.x,0,-fr.y,fr.x,0,-Ir.y,Ir.x,0];return!bo(t,ha,ca,ua,An)||(t=[1,0,0,0,1,0,0,0,1],!bo(t,ha,ca,ua,An))?!1:(Rn.crossVectors(pr,fr),t=[Rn.x,Rn.y,Rn.z],bo(t,ha,ca,ua,An))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$i=[new P,new P,new P,new P,new P,new P,new P,new P],Ci=new P,wn=new Ur,ha=new P,ca=new P,ua=new P,pr=new P,fr=new P,Ir=new P,ka=new P,An=new P,Rn=new P,Nr=new P;function bo(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Nr.fromArray(e,n);let o=a.x*Math.abs(Nr.x)+a.y*Math.abs(Nr.y)+a.z*Math.abs(Nr.z),l=t.dot(Nr),h=i.dot(Nr),c=r.dot(Nr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var bd=new Ur,Ga=new P,wo=new P,da=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(wo)),this.expandByPoint(Ga.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},er=new P,Ao=new P,Cn=new P,mr=new P,Ro=new P,Pn=new P,Co=new P,Po=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ao.copy(e).add(t).multiplyScalar(.5),Cn.copy(t).sub(e).normalize(),mr.copy(this.origin).sub(Ao);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Cn),s=mr.dot(this.direction),o=-mr.dot(Cn),l=mr.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ao).addScaledVector(Cn,u),d}intersectSphere(e,t){er.subVectors(e.center,this.origin);let i=er.dot(this.direction),r=er.dot(er)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,r,a){Ro.subVectors(t,e),Pn.subVectors(i,e),Co.crossVectors(Ro,Pn);let n=this.direction.dot(Co),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;mr.subVectors(this.origin,e);let o=s*this.direction.dot(Pn.crossVectors(mr,Pn));if(o<0)return null;let l=s*this.direction.dot(Ro.cross(mr));if(l<0||o+l>n)return null;let h=-s*mr.dot(Co);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class Ul{constructor(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m){Ul.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/pa.setFromMatrixColumn(t,0).length(),n=1/pa.setFromMatrixColumn(t,1).length(),s=1/pa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+g*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=g+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d+v*o,i[4]=g*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-g,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d-v*o,i[4]=-s*u,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=g*h-p,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=s*c,i[9]=p*u-g,i[2]=g*u-p,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Ad)}lookAt(t,i,r){let a=this.elements;return li.subVectors(t,i),li.lengthSq()===0&&(li.z=1),li.normalize(),gr.crossVectors(r,li),gr.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),gr.crossVectors(r,li)),gr.normalize(),Ln.crossVectors(li,gr),a[0]=gr.x,a[4]=Ln.x,a[8]=li.x,a[1]=gr.y,a[5]=Ln.y,a[9]=li.y,a[2]=gr.z,a[6]=Ln.z,a[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],g=r[2],v=r[6],m=r[10],f=r[14],x=r[3],_=r[7],T=r[11],L=r[15],b=a[0],w=a[4],U=a[8],E=a[12],M=a[1],R=a[5],z=a[9],O=a[13],Z=a[2],ie=a[6],q=a[10],se=a[14],Q=a[3],pe=a[7],_e=a[11],ze=a[15];return n[0]=s*b+o*M+l*Z+h*Q,n[4]=s*w+o*R+l*ie+h*pe,n[8]=s*U+o*z+l*q+h*_e,n[12]=s*E+o*O+l*se+h*ze,n[1]=c*b+u*M+d*Z+p*Q,n[5]=c*w+u*R+d*ie+p*pe,n[9]=c*U+u*z+d*q+p*_e,n[13]=c*E+u*O+d*se+p*ze,n[2]=g*b+v*M+m*Z+f*Q,n[6]=g*w+v*R+m*ie+f*pe,n[10]=g*U+v*z+m*q+f*_e,n[14]=g*E+v*O+m*se+f*ze,n[3]=x*b+_*M+T*Z+L*Q,n[7]=x*w+_*R+T*ie+L*pe,n[11]=x*U+_*z+T*q+L*_e,n[15]=x*E+_*O+T*se+L*ze,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*p-r*l*p)+v*(+i*l*p-i*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+m*(+i*h*u-i*o*p-n*s*u+r*s*p+n*o*c-r*h*c)+f*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=u*m*h-v*d*h+v*l*p-o*m*p-u*l*f+o*d*f,_=g*d*h-c*m*h-g*l*p+s*m*p+c*l*f-s*d*f,T=c*v*h-g*u*h+g*o*p-s*v*p-c*o*f+s*u*f,L=g*u*l-c*v*l-g*o*d+s*v*d+c*o*m-s*u*m,b=i*x+r*_+a*T+n*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=x*w,t[1]=(v*d*n-u*m*n-v*a*p+r*m*p+u*a*f-r*d*f)*w,t[2]=(o*m*n-v*l*n+v*a*h-r*m*h-o*a*f+r*l*f)*w,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*p-r*l*p)*w,t[4]=_*w,t[5]=(c*m*n-g*d*n+g*a*p-i*m*p-c*a*f+i*d*f)*w,t[6]=(g*l*n-s*m*n-g*a*h+i*m*h+s*a*f-i*l*f)*w,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*p+i*l*p)*w,t[8]=T*w,t[9]=(g*u*n-c*v*n-g*r*p+i*v*p+c*r*f-i*u*f)*w,t[10]=(s*v*n-g*o*n+g*r*h-i*v*h-s*r*f+i*o*f)*w,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*p-i*o*p)*w,t[12]=L*w,t[13]=(c*v*a-g*u*a+g*r*d-i*v*d-c*r*m+i*u*m)*w,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*m-i*o*m)*w,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*w,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,g=n*u,v=s*c,m=s*u,f=o*u,x=l*h,_=l*c,T=l*u,L=r.x,b=r.y,w=r.z;return a[0]=(1-(v+f))*L,a[1]=(p+T)*L,a[2]=(g-_)*L,a[3]=0,a[4]=(p-T)*b,a[5]=(1-(d+f))*b,a[6]=(m+x)*b,a[7]=0,a[8]=(g+_)*w,a[9]=(m-x)*w,a[10]=(1-(d+v))*w,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=pa.set(a[0],a[1],a[2]).length(),s=pa.set(a[4],a[5],a[6]).length(),o=pa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Pi.copy(this);let l=1/n,h=1/s,c=1/o;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=c,Pi.elements[9]*=c,Pi.elements[10]*=c,i.setFromRotationMatrix(Pi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Ki){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),p,g;if(o===Ki)p=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===En)p=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ki){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,p=(r+a)*c,g,v;if(o===Ki)g=(s+n)*u,v=-2*u;else if(o===En)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},pa=new P,Pi=new mt,wd=new P(0,0,0),Ad=new P(1,1,1),gr=new P,Ln=new P,li=new P,yh=new mt,Mh=new Ri,vr=class mu{constructor(t=0,i=0,r=0,a=mu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,Sh=new P,fa=new Ri,tr=new mt,Un=new P,Wa=new P,Cd=new P,Pd=new Ri,Th=new P(1,0,0),Eh=new P(0,1,0),bh=new P(0,0,1),wh={type:"added"},Ld={type:"removed"},ma={type:"childadded",child:null},Uo={type:"childremoved",child:null},hi=class gs extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gs.DEFAULT_UP.clone();let t=new P,i=new vr,r=new Ri,a=new P(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new mt},normalMatrix:{value:new it}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=gs.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return fa.setFromAxisAngle(t,i),this.quaternion.multiply(fa),this}rotateOnWorldAxis(t,i){return fa.setFromAxisAngle(t,i),this.quaternion.premultiply(fa),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,i){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Un.copy(t):Un.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Wa,Un,this.up):tr.lookAt(Un,Wa,this.up),this.quaternion.setFromRotationMatrix(tr),a&&(tr.extractRotation(a.matrixWorld),fa.setFromRotationMatrix(tr),this.quaternion.premultiply(fa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),ma.child=t,this.dispatchEvent(ma),ma.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Ld),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(tr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),ma.child=t,this.dispatchEvent(ma),ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};hi.DEFAULT_UP=new P(0,1,0),hi.DEFAULT_MATRIX_AUTO_UPDATE=!0,hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new P,ir=new P,Io=new P,rr=new P,ga=new P,va=new P,Ah=new P,No=new P,Do=new P,Oo=new P,zo=new Nt,Fo=new Nt,Bo=new Nt,Xa=class za{constructor(t=new P,i=new P,r=new P){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Li.subVectors(t,i),a.cross(Li);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Li.subVectors(a,i),ir.subVectors(r,i),Io.subVectors(t,i);let s=Li.dot(Li),o=Li.dot(ir),l=Li.dot(Io),h=ir.dot(ir),c=ir.dot(Io),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,rr.x),l.addScaledVector(s,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return zo.setScalar(0),Fo.setScalar(0),Bo.setScalar(0),zo.fromBufferAttribute(t,i),Fo.fromBufferAttribute(t,r),Bo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(zo,n.x),s.addScaledVector(Fo,n.y),s.addScaledVector(Bo,n.z),s}static isFrontFacing(t,i,r,a){return Li.subVectors(r,i),ir.subVectors(t,i),Li.cross(ir).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Li.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return za.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return za.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return za.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return za.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return za.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;ga.subVectors(a,r),va.subVectors(n,r),No.subVectors(t,r);let l=ga.dot(No),h=va.dot(No);if(l<=0&&h<=0)return i.copy(r);Do.subVectors(t,a);let c=ga.dot(Do),u=va.dot(Do);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(ga,s);Oo.subVectors(t,n);let p=ga.dot(Oo),g=va.dot(Oo);if(g>=0&&p<=g)return i.copy(n);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(va,o);let m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return Ah.subVectors(n,a),o=(u-c)/(u-c+(p-g)),i.copy(a).addScaledVector(Ah,o);let f=1/(m+v+d);return s=v*f,o=d*f,i.copy(r).addScaledVector(ga,s).addScaledVector(va,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},In={h:0,s:0,l:0};function Ho(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=md(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Ho(n,a,e+1/3),this.g=Ho(n,a,e),this.b=Ho(n,a,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=Rt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=Rh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return pt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(kt(Kt.r*255,0,255))*65536+Math.round(kt(Kt.g*255,0,255))*256+Math.round(kt(Kt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,r=Kt.g,a=Kt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Rt){pt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,r=Kt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(In);let i=Mo(_r.h,In.h,t),r=Mo(_r.s,In.s,t),a=Mo(_r.l,In.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ge;Ge.NAMES=Rh;var Ud=0,_a=class extends na{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=sa(),this.name="",this.blending=Jr,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ts,this.blendDst=Es,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ts&&(i.blendSrc=this.blendSrc),this.blendDst!==Es&&(i.blendDst=this.blendDst),this.blendEquation!==Cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==aa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==aa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==aa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xr=class extends _a{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dt=new P,Nn=new Ee,St=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lh,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXY(t,Nn.x,Nn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ha(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ni(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ha(t,this.array)),t}setX(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ha(t,this.array)),t}setY(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ha(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ha(t,this.array)),t}setW(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),i=ni(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),i=ni(i,this.array),r=ni(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),i=ni(i,this.array),r=ni(r,this.array),a=ni(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lh&&(e.usage=this.usage),e}},Ch=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ph=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}},xt=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}},Id=0,mi=new mt,Vo=new hi,xa=new P,ci=new Ur,ja=new Ur,Gt=new P,Wt=class gu extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?Ph:Ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new it().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,i,r){return mi.makeTranslation(t,i,r),this.applyMatrix4(mi),this}scale(t,i,r){return mi.makeScale(t,i,r),this.applyMatrix4(mi),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new xt(r,3))}else{for(let r=0,a=i.count;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new da);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let r=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(ci.min,ja.min),ci.expandByPoint(Gt),Gt.addVectors(ci.max,ja.max),ci.expandByPoint(Gt)):(ci.expandByPoint(ja.min),ci.expandByPoint(ja.max))}ci.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Gt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Gt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Gt.fromBufferAttribute(o,h),l&&(xa.fromBufferAttribute(t,h),Gt.add(xa)),a=Math.max(a,r.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<r.count;U++)o[U]=new P,l[U]=new P;let h=new P,c=new P,u=new P,d=new Ee,p=new Ee,g=new Ee,v=new P,m=new P;function f(U,E,M){h.fromBufferAttribute(r,U),c.fromBufferAttribute(r,E),u.fromBufferAttribute(r,M),d.fromBufferAttribute(n,U),p.fromBufferAttribute(n,E),g.fromBufferAttribute(n,M),c.sub(h),u.sub(h),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(R),o[U].add(v),o[E].add(v),o[M].add(v),l[U].add(m),l[E].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let U=0,E=x.length;U<E;++U){let M=x[U],R=M.start,z=M.count;for(let O=R,Z=R+z;O<Z;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new P,T=new P,L=new P,b=new P;function w(U){L.fromBufferAttribute(a,U),b.copy(L);let E=o[U];_.copy(E),_.sub(L.multiplyScalar(L.dot(E))).normalize(),T.crossVectors(b,E);let M=T.dot(l[U])<0?-1:1;s.setXYZW(U,_.x,_.y,_.z,M)}for(let U=0,E=x.length;U<E;++U){let M=x[U],R=M.start,z=M.count;for(let O=R,Z=R+z;O<Z;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new St(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new P,n=new P,s=new P,o=new P,l=new P,h=new P,c=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Gt.fromBufferAttribute(t,i),Gt.normalize(),t.setXYZ(i,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new St(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new gu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new mt,Dr=new Po,Dn=new da,Uh=new P,On=new P,zn=new P,Fn=new P,ko=new P,Bn=new P,Ih=new P,Hn=new P,bt=class extends hi{constructor(e=new Wt,t=new xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Bn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(ko.fromBufferAttribute(c,e),n?Bn.addScaledVector(ko,h):Bn.addScaledVector(ko.sub(t),h))}t.add(Bn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dn.copy(i.boundingSphere),Dn.applyMatrix4(a),Dr.copy(e.ray).recast(e.near),!(Dn.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Dn,Uh)===null||Dr.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Lh.copy(a).invert(),Dr.copy(e.ray).applyMatrix4(Lh),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),x=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let _=f,T=x;_<T;_+=3){let L=s.getX(_),b=s.getX(_+1),w=s.getX(_+2);r=Vn(this,m,e,i,l,h,c,L,b,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let f=s.getX(v),x=s.getX(v+1),_=s.getX(v+2);r=Vn(this,n,e,i,l,h,c,f,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let _=f,T=x;_<T;_+=3){let L=_,b=_+1,w=_+2;r=Vn(this,m,e,i,l,h,c,L,b,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let f=v,x=v+1,_=v+2;r=Vn(this,n,e,i,l,h,c,f,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Nd(e,t,i,r,a,n,s,o){let l;if(t.side===ai?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===hr,o),l===null)return null;Hn.copy(o),Hn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Hn);return h<i.near||h>i.far?null:{distance:h,point:Hn.clone(),object:e}}function Vn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,On),e.getVertexPosition(l,zn),e.getVertexPosition(h,Fn);let c=Nd(e,t,i,r,On,zn,Fn,Ih);if(c){let u=new P;Xa.getBarycoord(Ih,On,zn,Fn,u),a&&(c.uv=Xa.getInterpolatedAttribute(a,o,l,h,u,new Ee)),n&&(c.uv1=Xa.getInterpolatedAttribute(n,o,l,h,u,new Ee)),s&&(c.normal=Xa.getInterpolatedAttribute(s,o,l,h,u,new P),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new P,materialIndex:0};Xa.getNormal(On,zn,Fn,d.normal),c.face=d,c.barycoord=u}return c}var yr=class vu extends Wt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(u,2));function g(v,m,f,x,_,T,L,b,w,U,E){let M=T/w,R=L/U,z=T/2,O=L/2,Z=b/2,ie=w+1,q=U+1,se=0,Q=0,pe=new P;for(let _e=0;_e<q;_e++){let ze=_e*R-O;for(let je=0;je<ie;je++){let te=je*M-z;pe[v]=te*x,pe[m]=ze*_,pe[f]=Z,h.push(pe.x,pe.y,pe.z),pe[v]=0,pe[m]=0,pe[f]=b>0?1:-1,c.push(pe.x,pe.y,pe.z),u.push(je/w),u.push(1-_e/U),se+=1}}for(let _e=0;_e<U;_e++)for(let ze=0;ze<w;ze++){let je=d+ze+ie*_e,te=d+ze+ie*(_e+1),ae=d+(ze+1)+ie*(_e+1),k=d+(ze+1)+ie*_e;l.push(je,te,k),l.push(te,ae,k),Q+=6}o.addGroup(p,Q,E),p+=Q,d+=se}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ya(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function ri(e){let t={};for(let i=0;i<e.length;i++){let r=ya(e[i]);for(let a in r)t[a]=r[a]}return t}function Dd(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Nh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pt.workingColorSpace}var Od={clone:ya,merge:ri},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends _a{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ya(e.uniforms),this.uniformsGroups=Dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Dh=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mr=new P,Oh=new Ee,zh=new Ee,ui=class extends Dh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,zh),t.subVectors(zh,Oh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ma=-90,Sa=1,Bd=class extends hi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ui(Ma,Sa,e,t);r.layers=this.layers,this.add(r);let a=new ui(Ma,Sa,e,t);a.layers=this.layers,this.add(a);let n=new ui(Ma,Sa,e,t);n.layers=this.layers,this.add(n);let s=new ui(Ma,Sa,e,t);s.layers=this.layers,this.add(s);let o=new ui(Ma,Sa,e,t);o.layers=this.layers,this.add(o);let l=new ui(Ma,Sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===En)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fh=class extends fi{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hd=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yr(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:cr});a.uniforms.tEquirect.value=t;let n=new bt(r,a),s=t.minFilter;return t.minFilter===Ji&&(t.minFilter=wi),new Bd(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Go=new P,Vd=new P,kd=new it,Or=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Go.subVectors(i,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Go),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kd.getNormalMatrix(e),r=this.coplanarPoint(Go).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new da,kn=new P,Wo=class{constructor(e=new Or,t=new Or,i=new Or,r=new Or,a=new Or,n=new Or){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ki){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],p=r[9],g=r[10],v=r[11],m=r[12],f=r[13],x=r[14],_=r[15];if(i[0].setComponents(o-a,u-l,v-d,_-m).normalize(),i[1].setComponents(o+a,u+l,v+d,_+m).normalize(),i[2].setComponents(o+n,u+h,v+p,_+f).normalize(),i[3].setComponents(o-n,u-h,v-p,_-f).normalize(),i[4].setComponents(o-s,u-c,v-g,_-x).normalize(),t===Ki)i[5].setComponents(o+s,u+c,v+g,_+x).normalize();else if(t===En)i[5].setComponents(s,c,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(kn.x=r.normal.x>0?e.max.x:e.min.x,kn.y=r.normal.y>0?e.max.y:e.min.y,kn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Gd(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var vi=class _u extends Wt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,p=[],g=[],v=[],m=[];for(let f=0;f<c;f++){let x=f*d-s;for(let _=0;_<h;_++){let T=_*u-n;g.push(T,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let _=x+h*f,T=x+h*(f+1),L=x+1+h*(f+1),b=x+1+h*f;p.push(_,T,b),p.push(T,L,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _u(t.width,t.height,t.widthSegments,t.heightSegments)}},Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,fp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#endif`,Op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,kp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Gp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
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
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,Uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`#include <common>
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
}`,Kf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qf=`#define DISTANCE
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
}`,$f=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Wd,alphahash_pars_fragment:Xd,alphamap_fragment:jd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Jd,aomap_fragment:Zd,aomap_pars_fragment:Kd,batching_pars_vertex:Qd,batching_vertex:$d,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:ip,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:np,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:cp,color_pars_vertex:up,color_vertex:dp,common:pp,cube_uv_reflection_fragment:fp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:vp,emissivemap_fragment:_p,emissivemap_pars_fragment:xp,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ep,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Op,envmap_vertex:wp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Up,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Np,lights_pars_begin:Dp,lights_toon_fragment:zp,lights_toon_pars_fragment:Fp,lights_phong_fragment:Bp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:kp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Jp,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:Qp,map_particle_pars_fragment:$p,metalnessmap_fragment:ef,metalnessmap_pars_fragment:tf,morphinstance_vertex:rf,morphcolor_vertex:af,morphnormal_vertex:nf,morphtarget_pars_vertex:sf,morphtarget_vertex:of,normal_fragment_begin:lf,normal_fragment_maps:hf,normal_pars_fragment:cf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:vf,opaque_fragment:_f,packing:xf,premultiplied_alpha_fragment:yf,project_vertex:Mf,dithering_fragment:Sf,dithering_pars_fragment:Tf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:bf,shadowmap_pars_fragment:wf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:Lf,skinning_vertex:Uf,skinnormal_vertex:If,specularmap_fragment:Nf,specularmap_pars_fragment:Df,tonemapping_fragment:Of,tonemapping_pars_fragment:zf,transmission_fragment:Ff,transmission_pars_fragment:Bf,uv_pars_fragment:Hf,uv_pars_vertex:Vf,uv_vertex:kf,worldpos_vertex:Gf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:jf,backgroundCube_frag:qf,cube_vert:Yf,cube_frag:Jf,depth_vert:Zf,depth_frag:Kf,distanceRGBA_vert:Qf,distanceRGBA_frag:$f,equirect_vert:em,equirect_frag:tm,linedashed_vert:im,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:nm,meshlambert_vert:sm,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:hm,meshnormal_vert:cm,meshnormal_frag:um,meshphong_vert:dm,meshphong_frag:pm,meshphysical_vert:fm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:_m,points_frag:xm,shadow_vert:ym,shadow_frag:Mm,sprite_vert:Sm,sprite_frag:Tm},Ce={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Bi={basic:{uniforms:ri([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ri([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ri([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ri([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ri([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ri([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ri([Ce.points,Ce.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ri([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ri([Ce.common,Ce.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ri([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ri([Ce.sprite,Ce.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:ri([Ce.common,Ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:ri([Ce.lights,Ce.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Bi.physical={uniforms:ri([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Gn={r:0,b:0,g:0},Fr=new vr,Em=new mt;function bm(e,t,i,r,a,n,s){let o=new Ge(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?i:t).get(_)),_}function v(x){let _=!1,T=g(x);T===null?f(o,l):T&&T.isColor&&(f(T,1),_=!0);let L=e.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,s):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===fn)?(c===void 0&&(c=new bt(new yr(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:ya(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Fr.copy(_.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),c.material.uniforms.envMap.value=T,c.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(Fr)),c.material.toneMapped=pt.getTransfer(T.colorSpace)!==gt,(u!==T||d!==T.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new bt(new vi(2,2),new gi({name:"BackgroundMaterial",uniforms:ya(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=pt.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function f(x,_){x.getRGB(Gn,Nh(e)),r.buffers.color.setClear(Gn.r,Gn.g,Gn.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:v,addToRenderList:m}}function wm(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(M,R,z,O,Z){let ie=!1,q=u(O,z,R);n!==q&&(n=q,h(n.object)),ie=p(M,O,z,Z),ie&&g(M,O,z,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(ie||s)&&(s=!1,T(M,R,z,O),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return e.createVertexArray()}function h(M){return e.bindVertexArray(M)}function c(M){return e.deleteVertexArray(M)}function u(M,R,z){let O=z.wireframe===!0,Z=r[M.id];Z===void 0&&(Z={},r[M.id]=Z);let ie=Z[R.id];ie===void 0&&(ie={},Z[R.id]=ie);let q=ie[O];return q===void 0&&(q=d(l()),ie[O]=q),q}function d(M){let R=[],z=[],O=[];for(let Z=0;Z<i;Z++)R[Z]=0,z[Z]=0,O[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:O,object:M,attributes:{},index:null}}function p(M,R,z,O){let Z=n.attributes,ie=R.attributes,q=0,se=z.getAttributes();for(let Q in se)if(se[Q].location>=0){let pe=Z[Q],_e=ie[Q];if(_e===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),pe===void 0||pe.attribute!==_e||_e&&pe.data!==_e.data)return!0;q++}return n.attributesNum!==q||n.index!==O}function g(M,R,z,O){let Z={},ie=R.attributes,q=0,se=z.getAttributes();for(let Q in se)if(se[Q].location>=0){let pe=ie[Q];pe===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let _e={};_e.attribute=pe,pe&&pe.data&&(_e.data=pe.data),Z[Q]=_e,q++}n.attributes=Z,n.attributesNum=q,n.index=O}function v(){let M=n.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){let z=n.newAttributes,O=n.enabledAttributes,Z=n.attributeDivisors;z[M]=1,O[M]===0&&(e.enableVertexAttribArray(M),O[M]=1),Z[M]!==R&&(e.vertexAttribDivisor(M,R),Z[M]=R)}function x(){let M=n.newAttributes,R=n.enabledAttributes;for(let z=0,O=R.length;z<O;z++)R[z]!==M[z]&&(e.disableVertexAttribArray(z),R[z]=0)}function _(M,R,z,O,Z,ie,q){q===!0?e.vertexAttribIPointer(M,R,z,Z,ie):e.vertexAttribPointer(M,R,z,O,Z,ie)}function T(M,R,z,O){v();let Z=O.attributes,ie=z.getAttributes(),q=R.defaultAttributeValues;for(let se in ie){let Q=ie[se];if(Q.location>=0){let pe=Z[se];if(pe===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){let _e=pe.normalized,ze=pe.itemSize,je=t.get(pe);if(je===void 0)continue;let te=je.buffer,ae=je.type,k=je.bytesPerElement,H=ae===e.INT||ae===e.UNSIGNED_INT||pe.gpuType===Os;if(pe.isInterleavedBufferAttribute){let W=pe.data,ce=W.stride,re=pe.offset;if(W.isInstancedInterleavedBuffer){for(let me=0;me<Q.locationSize;me++)f(Q.location+me,W.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let me=0;me<Q.locationSize;me++)m(Q.location+me);e.bindBuffer(e.ARRAY_BUFFER,te);for(let me=0;me<Q.locationSize;me++)_(Q.location+me,ze/Q.locationSize,ae,_e,ce*k,(re+ze/Q.locationSize*me)*k,H)}else{if(pe.isInstancedBufferAttribute){for(let W=0;W<Q.locationSize;W++)f(Q.location+W,pe.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let W=0;W<Q.locationSize;W++)m(Q.location+W);e.bindBuffer(e.ARRAY_BUFFER,te);for(let W=0;W<Q.locationSize;W++)_(Q.location+W,ze/Q.locationSize,ae,_e,ze*k,ze/Q.locationSize*W*k,H)}}else if(q!==void 0){let _e=q[se];if(_e!==void 0)switch(_e.length){case 2:e.vertexAttrib2fv(Q.location,_e);break;case 3:e.vertexAttrib3fv(Q.location,_e);break;case 4:e.vertexAttrib4fv(Q.location,_e);break;default:e.vertexAttrib1fv(Q.location,_e)}}}}x()}function L(){U();for(let M in r){let R=r[M];for(let z in R){let O=R[z];for(let Z in O)c(O[Z].object),delete O[Z];delete R[z]}delete r[M]}}function b(M){if(r[M.id]===void 0)return;let R=r[M.id];for(let z in R){let O=R[z];for(let Z in O)c(O[Z].object),delete O[Z];delete R[z]}delete r[M.id]}function w(M){for(let R in r){let z=r[R];if(z[M.id]===void 0)continue;let O=z[M.id];for(let Z in O)c(O[Z].object),delete O[Z];delete z[M.id]}}function U(){E(),s=!0,n!==a&&(n=a,h(n.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Am(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)s(h[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rm(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==Ai&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let U=w===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Zi&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Fi&&!U)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:T,vertexTextures:L,maxSamples:b}}function Cm(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Or,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!a||g===null||g.length===0||n&&!m)n?c(null):h();else{let x=n?0:r,_=x*4,T=f.clippingState||null;l.value=T,T=c(g,d,_,p);for(let L=0;L!==_;++L)T[L]=i[L];f.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,T=p;_!==v;++_,T+=4)s.copy(u[_]).applyMatrix4(x,o),s.normal.toArray(m,T),m[T+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Pm(e){let t=new WeakMap;function i(s,o){return o===Us?s.mapping=Kr:o===Is&&(s.mapping=Qr),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===Us||o===Is)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Hd(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Xo=class extends Dh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ta=4,Hh=[.125,.215,.35,.446,.526,.582],Br=20,jo=new Xo,Vh=new Ge,qo=null,Yo=0,Jo=0,Zo=!1,Hr=(1+Math.sqrt(5))/2,Ea=1/Hr,kh=[new P(-Hr,Ea,0),new P(Hr,Ea,0),new P(-Ea,0,Hr),new P(Ea,0,Hr),new P(0,Hr,-Ea),new P(0,Hr,Ea),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){qo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qo,Yo,Jo),this._renderer.xr.enabled=Zo,e.scissorTest=!1,Wn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:$r,format:Ai,colorSpace:ra,depthBuffer:!1},r=Gh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(a)),this._blurMaterial=Um(a,e,t)}return r}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,jo)}_sceneToCubeUV(e,t,i,r){let a=new ui(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(Vh),o.toneMapping=zi,o.autoClear=!1;let c=new xr({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),u=new bt(new yr,c),d=!1,p=e.background;p?p.isColor&&(c.color.copy(p),e.background=null,d=!0):(c.color.copy(Vh),d=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,n[g],0),a.lookAt(s[g],0,0)):v===1?(a.up.set(0,0,n[g]),a.lookAt(0,s[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,s[g]));let m=this._cubeSize;Wn(r,v*m,g>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Kr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new bt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;Wn(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,jo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=kh[(r-a-1)%kh.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new bt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Br-1),g=a/p,v=isFinite(a)?1+Math.floor(h*g):Br;v>Br&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Br}`);let m=[],f=0;for(let b=0;b<Br;++b){let w=b/g,U=Math.exp(-w*w/2);m.push(U),b===0?f+=U:b<v&&(f+=2*U)}for(let b=0;b<m.length;b++)m[b]=m[b]/f;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let _=this._sizeLods[r],T=3*_*(r>x-Ta?r-x+Ta:0),L=4*(this._cubeSize-_);Wn(t,T,L,3*_,2*_),o.setRenderTarget(t),o.render(c,jo)}};function Lm(e){let t=[],i=[],r=[],a=e,n=e-Ta+1+Hh.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-Ta?l=Hh[s-e+Ta-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),_=new Float32Array(m*g*p),T=new Float32Array(f*g*p);for(let b=0;b<p;b++){let w=b%3*2/3-1,U=b>2?0:-1,E=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];x.set(E,v*g*b),_.set(d,m*g*b);let M=[b,b,b,b,b,b];T.set(M,f*g*b)}let L=new Wt;L.setAttribute("position",new St(x,v)),L.setAttribute("uv",new St(_,m)),L.setAttribute("faceIndex",new St(T,f)),t.push(L),a>Ta&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Gh(e,t,i){let r=new dr(e,t,i);return r.texture.mapping=fn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Wn(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Um(e,t,i){let r=new Float32Array(Br),a=new P(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Wh(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Xh(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function Im(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===Us||l===Is,c=l===Kr||l===Qr;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new Ko(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(i===null&&(i=new Ko(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Nm(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Va("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Dm(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],e.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let x=p.array;v=p.version;for(let _=0,T=x.length;_<T;_+=3){let L=x[_+0],b=x[_+1],w=x[_+2];d.push(L,b,b,w,w,L)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,T=x.length/3-1;_<T;_+=3){let L=_+0,b=_+1,w=_+2;d.push(L,b,b,w,w,L)}}else return;let m=new(ch(d)?Ph:Ch)(d,1);m.version=v;let f=n.get(u);f&&t.remove(f),n.set(u,m)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Om(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,n,d*s),i.update(p,r,1)}function h(d,p,g){g!==0&&(e.drawElementsInstanced(r,p,n,d*s,g),i.update(p,r,g))}function c(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,g);let v=0;for(let m=0;m<g;m++)v+=p[m];i.update(v,r,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/s,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,n,d,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];i.update(f,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function zm(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Fm(e,t,i){let r=new WeakMap,a=new Nt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){U.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;g===!0&&(T=1),v===!0&&(T=2),m===!0&&(T=3);let L=o.attributes.position.count*T,b=1;L>t.maxTextureSize&&(b=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let w=new Float32Array(L*b*4*u),U=new _h(w,L,b,u);U.type=Fi,U.needsUpdate=!0;let E=T*4;for(let M=0;M<u;M++){let R=f[M],z=x[M],O=_[M],Z=L*b*4*M;for(let ie=0;ie<R.count;ie++){let q=ie*E;g===!0&&(a.fromBufferAttribute(R,ie),w[Z+q+0]=a.x,w[Z+q+1]=a.y,w[Z+q+2]=a.z,w[Z+q+3]=0),v===!0&&(a.fromBufferAttribute(z,ie),w[Z+q+4]=a.x,w[Z+q+5]=a.y,w[Z+q+6]=a.z,w[Z+q+7]=0),m===!0&&(a.fromBufferAttribute(O,ie),w[Z+q+8]=a.x,w[Z+q+9]=a.y,w[Z+q+10]=a.z,w[Z+q+11]=O.itemSize===4?a.w:1)}}d={count:u,texture:U,size:new Ee(L,b)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Bm(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var jh=class extends fi{constructor(e,t,i,r,a,n,s,o,l,h=ta){if(h!==ta&&h!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ta&&(i=Lr),i===void 0&&h===ia&&(i=ea),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:oi,this.minFilter=o!==void 0?o:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qh=new fi,Yh=new jh(1,1),Jh=new _h,Zh=new Ed,Kh=new Fh,Qh=[],$h=[],ec=new Float32Array(16),tc=new Float32Array(9),ic=new Float32Array(4);function ba(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Qh[a];if(n===void 0&&(n=new Float32Array(a),Qh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Bt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ht(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Xn(e,t){let i=$h[t];i===void 0&&(i=new Int32Array(t),$h[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Hm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Vm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bt(i,t))return;e.uniform2fv(this.addr,t),Ht(i,t)}}function km(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Bt(i,t))return;e.uniform3fv(this.addr,t),Ht(i,t)}}function Gm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bt(i,t))return;e.uniform4fv(this.addr,t),Ht(i,t)}}function Wm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Bt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(i,t)}else{if(Bt(i,r))return;ic.set(r),e.uniformMatrix2fv(this.addr,!1,ic),Ht(i,r)}}function Xm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Bt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(i,t)}else{if(Bt(i,r))return;tc.set(r),e.uniformMatrix3fv(this.addr,!1,tc),Ht(i,r)}}function jm(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Bt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(i,t)}else{if(Bt(i,r))return;ec.set(r),e.uniformMatrix4fv(this.addr,!1,ec),Ht(i,r)}}function qm(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Ym(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bt(i,t))return;e.uniform2iv(this.addr,t),Ht(i,t)}}function Jm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Bt(i,t))return;e.uniform3iv(this.addr,t),Ht(i,t)}}function Zm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bt(i,t))return;e.uniform4iv(this.addr,t),Ht(i,t)}}function Km(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Qm(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Bt(i,t))return;e.uniform2uiv(this.addr,t),Ht(i,t)}}function $m(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Bt(i,t))return;e.uniform3uiv(this.addr,t),Ht(i,t)}}function eg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Bt(i,t))return;e.uniform4uiv(this.addr,t),Ht(i,t)}}function tg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Yh.compareFunction=oh,n=Yh):n=qh,i.setTexture2D(t||n,a)}function ig(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Zh,a)}function rg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Kh,a)}function ag(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Jh,a)}function ng(e){switch(e){case 5126:return Hm;case 35664:return Vm;case 35665:return km;case 35666:return Gm;case 35674:return Wm;case 35675:return Xm;case 35676:return jm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Jm;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return Qm;case 36295:return $m;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function sg(e,t){e.uniform1fv(this.addr,t)}function og(e,t){let i=ba(t,this.size,2);e.uniform2fv(this.addr,i)}function lg(e,t){let i=ba(t,this.size,3);e.uniform3fv(this.addr,i)}function hg(e,t){let i=ba(t,this.size,4);e.uniform4fv(this.addr,i)}function cg(e,t){let i=ba(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function ug(e,t){let i=ba(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function dg(e,t){let i=ba(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function pg(e,t){e.uniform1iv(this.addr,t)}function fg(e,t){e.uniform2iv(this.addr,t)}function mg(e,t){e.uniform3iv(this.addr,t)}function gg(e,t){e.uniform4iv(this.addr,t)}function vg(e,t){e.uniform1uiv(this.addr,t)}function _g(e,t){e.uniform2uiv(this.addr,t)}function xg(e,t){e.uniform3uiv(this.addr,t)}function yg(e,t){e.uniform4uiv(this.addr,t)}function Mg(e,t,i){let r=this.cache,a=t.length,n=Xn(i,a);Bt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||qh,n[s])}function Sg(e,t,i){let r=this.cache,a=t.length,n=Xn(i,a);Bt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Zh,n[s])}function Tg(e,t,i){let r=this.cache,a=t.length,n=Xn(i,a);Bt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Kh,n[s])}function Eg(e,t,i){let r=this.cache,a=t.length,n=Xn(i,a);Bt(r,n)||(e.uniform1iv(this.addr,n),Ht(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Jh,n[s])}function bg(e){switch(e){case 5126:return sg;case 35664:return og;case 35665:return lg;case 35666:return hg;case 35674:return cg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return fg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return _g;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}var wg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ng(t.type)}},Ag=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}},Rg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},$o=/(\w+)(\])?(\[|\.)?/g;function rc(e,t){e.seq.push(t),e.map[t.id]=t}function Cg(e,t,i){let r=e.name,a=r.length;for($o.lastIndex=0;;){let n=$o.exec(r),s=$o.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){rc(i,h===void 0?new wg(o,e,t):new Ag(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Rg(o),rc(i,c)),i=c}}}var jn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Cg(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function ac(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Pg=37297,Lg=0;function Ug(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var nc=new it;function Ig(e){pt._getMatrix(nc,pt.workingColorSpace,e);let t=`mat3( ${nc.elements.map(i=>i.toFixed(4))} )`;switch(pt.getTransfer(e)){case Tn:return[t,"LinearTransferOETF"];case gt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function sc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Ug(e.getShaderSource(t),s)}else return a}function Ng(e,t){let i=Ig(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Dg(e,t){let i;switch(t){case Ku:i="Linear";break;case Qu:i="Reinhard";break;case $u:i="Cineon";break;case ed:i="ACESFilmic";break;case id:i="AgX";break;case rd:i="Neutral";break;case td:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var qn=new P;function Og(){pt.getLuminanceCoefficients(qn);let e=qn.x.toFixed(4),t=qn.y.toFixed(4),i=qn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Fg(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Bg(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function qa(e){return e!==""}function oc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(e){return e.replace(Hg,kg)}var Vg=new Map;function kg(e,t){let i=tt[t];if(i===void 0){let r=Vg.get(t);if(r!==void 0)i=tt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return el(i)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(e){return e.replace(Gg,Wg)}function Wg(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function cc(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xg(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Kr:case Qr:t="ENVMAP_TYPE_CUBE";break;case fn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qg(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Qr&&(t="ENVMAP_MODE_REFRACTION"),t}function Yg(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Xl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ju:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function Jg(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Zg(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Xg(i),h=jg(i),c=qg(i),u=Yg(i),d=Jg(i),p=zg(i),g=Fg(n),v=a.createProgram(),m,f,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(qa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(qa).join(`
`),f.length>0&&(f+=`
`)):(m=[cc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),f=[cc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==zi?"#define TONE_MAPPING":"",i.toneMapping!==zi?tt.tonemapping_pars_fragment:"",i.toneMapping!==zi?Dg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Ng("linearToOutputTexel",i.outputColorSpace),Og(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qa).join(`
`)),s=el(s),s=oc(s,i),s=lc(s,i),o=el(o),o=oc(o,i),o=lc(o,i),s=hc(s),o=hc(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+m+s,T=x+f+o,L=ac(a,a.VERTEX_SHADER,_),b=ac(a,a.FRAGMENT_SHADER,T);a.attachShader(v,L),a.attachShader(v,b),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function w(R){if(e.debug.checkShaderErrors){let z=a.getProgramInfoLog(v).trim(),O=a.getShaderInfoLog(L).trim(),Z=a.getShaderInfoLog(b).trim(),ie=!0,q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(ie=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,L,b);else{let se=sc(a,L,"vertex"),Q=sc(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+se+`
`+Q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||Z==="")&&(q=!1);q&&(R.diagnostics={runnable:ie,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:Z,prefix:f}})}a.deleteShader(L),a.deleteShader(b),U=new jn(a,v),E=Bg(a,v)}let U;this.getUniforms=function(){return U===void 0&&w(this),U};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let M=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(v,Pg)),M},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=b,this}var Kg=0,Qg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $g(e),t.set(e,i)),i}},$g=class{constructor(e){this.id=Kg++,this.code=e,this.usedTimes=0}};function e0(e,t,i,r,a,n,s){let o=new Lo,l=new Qg,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return h.add(E),E===0?"uv":`uv${E}`}function m(E,M,R,z,O){let Z=z.fog,ie=O.geometry,q=E.isMeshStandardMaterial?z.environment:null,se=(E.isMeshStandardMaterial?i:t).get(E.envMap||q),Q=se&&se.mapping===fn?se.image.height:null,pe=g[E.type];E.precision!==null&&(p=a.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let _e=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ze=_e!==void 0?_e.length:0,je=0;ie.morphAttributes.position!==void 0&&(je=1),ie.morphAttributes.normal!==void 0&&(je=2),ie.morphAttributes.color!==void 0&&(je=3);let te,ae,k,H;if(pe){let Oe=Bi[pe];te=Oe.vertexShader,ae=Oe.fragmentShader}else te=E.vertexShader,ae=E.fragmentShader,l.update(E),k=l.getVertexShaderID(E),H=l.getFragmentShaderID(E);let W=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),re=O.isInstancedMesh===!0,me=O.isBatchedMesh===!0,K=!!E.map,ue=!!E.matcap,C=!!se,Se=!!E.aoMap,he=!!E.lightMap,fe=!!E.bumpMap,oe=!!E.normalMap,ye=!!E.displacementMap,J=!!E.emissiveMap,ge=!!E.metalnessMap,A=!!E.roughnessMap,y=E.anisotropy>0,I=E.clearcoat>0,G=E.dispersion>0,ee=E.iridescence>0,le=E.sheen>0,j=E.transmission>0,ne=y&&!!E.anisotropyMap,Te=I&&!!E.clearcoatMap,Ve=I&&!!E.clearcoatNormalMap,Me=I&&!!E.clearcoatRoughnessMap,Pe=ee&&!!E.iridescenceMap,Ze=ee&&!!E.iridescenceThicknessMap,be=le&&!!E.sheenColorMap,Le=le&&!!E.sheenRoughnessMap,qe=!!E.specularMap,Ye=!!E.specularColorMap,ut=!!E.specularIntensityMap,B=j&&!!E.transmissionMap,xe=j&&!!E.thicknessMap,D=!!E.gradientMap,V=!!E.alphaMap,$=E.alphaTest>0,de=!!E.alphaHash,Ue=!!E.extensions,He=zi;E.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(He=e.toneMapping);let Je={shaderID:pe,shaderType:E.type,shaderName:E.name,vertexShader:te,fragmentShader:ae,defines:E.defines,customVertexShaderID:k,customFragmentShaderID:H,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:me,batchingColor:me&&O._colorsTexture!==null,instancing:re,instancingColor:re&&O.instanceColor!==null,instancingMorph:re&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?e.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ra,alphaToCoverage:!!E.alphaToCoverage,map:K,matcap:ue,envMap:C,envMapMode:C&&se.mapping,envMapCubeUVHeight:Q,aoMap:Se,lightMap:he,bumpMap:fe,normalMap:oe,displacementMap:d&&ye,emissiveMap:J,normalMapObjectSpace:oe&&E.normalMapType===od,normalMapTangentSpace:oe&&E.normalMapType===nh,metalnessMap:ge,roughnessMap:A,anisotropy:y,anisotropyMap:ne,clearcoat:I,clearcoatMap:Te,clearcoatNormalMap:Ve,clearcoatRoughnessMap:Me,dispersion:G,iridescence:ee,iridescenceMap:Pe,iridescenceThicknessMap:Ze,sheen:le,sheenColorMap:be,sheenRoughnessMap:Le,specularMap:qe,specularColorMap:Ye,specularIntensityMap:ut,transmission:j,transmissionMap:B,thicknessMap:xe,gradientMap:D,opaque:E.transparent===!1&&E.blending===Jr&&E.alphaToCoverage===!1,alphaMap:V,alphaTest:$,alphaHash:de,combine:E.combine,mapUv:K&&v(E.map.channel),aoMapUv:Se&&v(E.aoMap.channel),lightMapUv:he&&v(E.lightMap.channel),bumpMapUv:fe&&v(E.bumpMap.channel),normalMapUv:oe&&v(E.normalMap.channel),displacementMapUv:ye&&v(E.displacementMap.channel),emissiveMapUv:J&&v(E.emissiveMap.channel),metalnessMapUv:ge&&v(E.metalnessMap.channel),roughnessMapUv:A&&v(E.roughnessMap.channel),anisotropyMapUv:ne&&v(E.anisotropyMap.channel),clearcoatMapUv:Te&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(E.sheenRoughnessMap.channel),specularMapUv:qe&&v(E.specularMap.channel),specularColorMapUv:Ye&&v(E.specularColorMap.channel),specularIntensityMapUv:ut&&v(E.specularIntensityMap.channel),transmissionMapUv:B&&v(E.transmissionMap.channel),thicknessMapUv:xe&&v(E.thicknessMap.channel),alphaMapUv:V&&v(E.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(oe||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ie.attributes.uv&&(K||V),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:je,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:K&&E.map.isVideoTexture===!0&&pt.getTransfer(E.map.colorSpace)===gt,decodeVideoTextureEmissive:J&&E.emissiveMap.isVideoTexture===!0&&pt.getTransfer(E.emissiveMap.colorSpace)===gt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Oi,flipSided:E.side===ai,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ue&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&E.extensions.multiDraw===!0||me)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Je.vertexUv1s=h.has(1),Je.vertexUv2s=h.has(2),Je.vertexUv3s=h.has(3),h.clear(),Je}function f(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)M.push(R),M.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(x(M,E),_(M,E),M.push(e.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function x(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function T(E){let M=g[E.type],R;if(M){let z=Bi[M];R=Od.clone(z.uniforms)}else R=E.uniforms;return R}function L(E,M){let R;for(let z=0,O=c.length;z<O;z++){let Z=c[z];if(Z.cacheKey===M){R=Z,++R.usedTimes;break}}return R===void 0&&(R=new Zg(e,M,E,n),c.push(R)),R}function b(E){if(--E.usedTimes===0){let M=c.indexOf(E);c[M]=c[c.length-1],c.pop(),E.destroy()}}function w(E){l.remove(E)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:T,acquireProgram:L,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:U}}function t0(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function i0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function uc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function dc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,g,v,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function h(u,d){i.length>1&&i.sort(u||i0),r.length>1&&r.sort(d||uc),a.length>1&&a.sort(d||uc)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function r0(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new dc,e.set(r,[s])):a>=n.length?(s=new dc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function a0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new P,color:new Ge};break;case"SpotLight":i={position:new P,direction:new P,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new P,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new P,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=i,i}}}function n0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var s0=0;function o0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function l0(e){let t=new a0,i=n0(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new P);let a=new P,n=new mt,s=new mt;function o(h){let c=0,u=0,d=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,_=0,T=0,L=0,b=0,w=0;h.sort(o0);for(let E=0,M=h.length;E<M;E++){let R=h[E],z=R.color,O=R.intensity,Z=R.distance,ie=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=z.r*O,u+=z.g*O,d+=z.b*O;else if(R.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(R.sh.coefficients[q],O);w++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let se=R.shadow,Q=i.get(R);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,r.directionalShadow[p]=Q,r.directionalShadowMap[p]=ie,r.directionalShadowMatrix[p]=R.shadow.matrix,x++}r.directional[p]=q,p++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(O),q.distance=Z,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,r.spot[v]=q;let se=R.shadow;if(R.map&&(r.spotLightMap[L]=R.map,L++,se.updateMatrices(R),R.castShadow&&b++),r.spotLightMatrix[v]=se.matrix,R.castShadow){let Q=i.get(R);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,r.spotShadow[v]=Q,r.spotShadowMap[v]=ie,T++}v++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(z).multiplyScalar(O),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),r.rectArea[m]=q,m++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let se=R.shadow,Q=i.get(R);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,Q.shadowCameraNear=se.camera.near,Q.shadowCameraFar=se.camera.far,r.pointShadow[g]=Q,r.pointShadowMap[g]=ie,r.pointShadowMatrix[g]=R.shadow.matrix,_++}r.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(O),q.groundColor.copy(R.groundColor).multiplyScalar(O),r.hemi[f]=q,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ce.LTC_FLOAT_1,r.rectAreaLTC2=Ce.LTC_FLOAT_2):(r.rectAreaLTC1=Ce.LTC_HALF_1,r.rectAreaLTC2=Ce.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let U=r.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==x||U.numPointShadows!==_||U.numSpotShadows!==T||U.numSpotMaps!==L||U.numLightProbes!==w)&&(r.directional.length=p,r.spot.length=v,r.rectArea.length=m,r.point.length=g,r.hemi.length=f,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=T+L-b,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=w,U.directionalLength=p,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=x,U.numPointShadows=_,U.numSpotShadows=T,U.numSpotMaps=L,U.numLightProbes=w,r.version=s0++)}function l(h,c){let u=0,d=0,p=0,g=0,v=0,m=c.matrixWorldInverse;for(let f=0,x=h.length;f<x;f++){let _=h[f];if(_.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(m),u++}else if(_.isSpotLight){let T=r.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let T=r.rectArea[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let T=r.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let T=r.hemi[v];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function pc(e){let t=new l0(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function h0(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new pc(e),t.set(a,[o])):n>=s.length?(o=new pc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var c0=class extends _a{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},u0=class extends _a{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`;function f0(e,t,i){let r=new Wo,a=new Ee,n=new Ee,s=new Nt,o=new c0({depthPacking:sd}),l=new u0,h={},c=i.maxTextureSize,u={[hr]:ai,[ai]:hr,[Oi]:Oi},d=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:d0,fragmentShader:p0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new bt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let f=this.type;this.render=function(b,w,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let E=e.getRenderTarget(),M=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),z=e.state;z.setBlending(cr),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=f!==Yi&&this.type===Yi,Z=f===Yi&&this.type!==Yi;for(let ie=0,q=b.length;ie<q;ie++){let se=b[ie],Q=se.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;a.copy(Q.mapSize);let pe=Q.getFrameExtents();if(a.multiply(pe),n.copy(Q.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/pe.x),a.x=n.x*pe.x,Q.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/pe.y),a.y=n.y*pe.y,Q.mapSize.y=n.y)),Q.map===null||O===!0||Z===!0){let ze=this.type!==Yi?{minFilter:oi,magFilter:oi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new dr(a.x,a.y,ze),Q.map.texture.name=se.name+".shadowMap",Q.camera.updateProjectionMatrix()}e.setRenderTarget(Q.map),e.clear();let _e=Q.getViewportCount();for(let ze=0;ze<_e;ze++){let je=Q.getViewport(ze);s.set(n.x*je.x,n.y*je.y,n.x*je.z,n.y*je.w),z.viewport(s),Q.updateMatrices(se,ze),r=Q.getFrustum(),T(w,U,Q.camera,se,this.type)}Q.isPointLightShadow!==!0&&this.type===Yi&&x(Q,U),Q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(E,M,R)};function x(b,w){let U=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new dr(a.x,a.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(w,null,U,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(w,null,U,p,v,null)}function _(b,w,U,E){let M=null,R=U.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)M=R;else if(M=U.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=M.uuid,O=w.uuid,Z=h[z];Z===void 0&&(Z={},h[z]=Z);let ie=Z[O];ie===void 0&&(ie=M.clone(),Z[O]=ie,w.addEventListener("dispose",L)),M=ie}if(M.visible=w.visible,M.wireframe=w.wireframe,E===Yi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=e.properties.get(M);z.light=U}return M}function T(b,w,U,E,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Yi)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld);let z=t.update(b),O=b.material;if(Array.isArray(O)){let Z=z.groups;for(let ie=0,q=Z.length;ie<q;ie++){let se=Z[ie],Q=O[se.materialIndex];if(Q&&Q.visible){let pe=_(b,Q,E,M);b.onBeforeShadow(e,b,w,U,z,pe,se),e.renderBufferDirect(U,null,z,pe,b,se),b.onAfterShadow(e,b,w,U,z,pe,se)}}}else if(O.visible){let Z=_(b,O,E,M);b.onBeforeShadow(e,b,w,U,z,Z,null),e.renderBufferDirect(U,null,z,Z,b,null),b.onAfterShadow(e,b,w,U,z,Z,null)}}let R=b.children;for(let z=0,O=R.length;z<O;z++)T(R[z],w,U,E,M)}function L(b){b.target.removeEventListener("dispose",L);for(let w in h){let U=h[w],E=b.target.uuid;E in U&&(U[E].dispose(),delete U[E])}}}var m0={[bs]:ws,[As]:Ps,[Rs]:Ls,[Zr]:Cs,[ws]:bs,[Ps]:As,[Ls]:Rs,[Cs]:Zr};function g0(e,t){function i(){let B=!1,xe=new Nt,D=null,V=new Nt(0,0,0,0);return{setMask:function($){D!==$&&!B&&(e.colorMask($,$,$,$),D=$)},setLocked:function($){B=$},setClear:function($,de,Ue,He,Je){Je===!0&&($*=He,de*=He,Ue*=He),xe.set($,de,Ue,He),V.equals(xe)===!1&&(e.clearColor($,de,Ue,He),V.copy(xe))},reset:function(){B=!1,D=null,V.set(-1,0,0,0)}}}function r(){let B=!1,xe=!1,D=null,V=null,$=null;return{setReversed:function(de){if(xe!==de){let Ue=t.get("EXT_clip_control");xe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let He=$;$=null,this.setClear(He)}xe=de},getReversed:function(){return xe},setTest:function(de){de?W(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(de){D!==de&&!B&&(e.depthMask(de),D=de)},setFunc:function(de){if(xe&&(de=m0[de]),V!==de){switch(de){case bs:e.depthFunc(e.NEVER);break;case ws:e.depthFunc(e.ALWAYS);break;case As:e.depthFunc(e.LESS);break;case Zr:e.depthFunc(e.LEQUAL);break;case Rs:e.depthFunc(e.EQUAL);break;case Cs:e.depthFunc(e.GEQUAL);break;case Ps:e.depthFunc(e.GREATER);break;case Ls:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}V=de}},setLocked:function(de){B=de},setClear:function(de){$!==de&&(xe&&(de=1-de),e.clearDepth(de),$=de)},reset:function(){B=!1,D=null,V=null,$=null,xe=!1}}}function a(){let B=!1,xe=null,D=null,V=null,$=null,de=null,Ue=null,He=null,Je=null;return{setTest:function(Oe){B||(Oe?W(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(Oe){xe!==Oe&&!B&&(e.stencilMask(Oe),xe=Oe)},setFunc:function(Oe,ht,Tt){(D!==Oe||V!==ht||$!==Tt)&&(e.stencilFunc(Oe,ht,Tt),D=Oe,V=ht,$=Tt)},setOp:function(Oe,ht,Tt){(de!==Oe||Ue!==ht||He!==Tt)&&(e.stencilOp(Oe,ht,Tt),de=Oe,Ue=ht,He=Tt)},setLocked:function(Oe){B=Oe},setClear:function(Oe){Je!==Oe&&(e.clearStencil(Oe),Je=Oe)},reset:function(){B=!1,xe=null,D=null,V=null,$=null,de=null,Ue=null,He=null,Je=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,T=null,L=null,b=null,w=new Ge(0,0,0),U=0,E=!1,M=null,R=null,z=null,O=null,Z=null,ie=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,se=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=se>=1):Q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=se>=2);let pe=null,_e={},ze=e.getParameter(e.SCISSOR_BOX),je=e.getParameter(e.VIEWPORT),te=new Nt().fromArray(ze),ae=new Nt().fromArray(je);function k(B,xe,D,V){let $=new Uint8Array(4),de=e.createTexture();e.bindTexture(B,de),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ue=0;Ue<D;Ue++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(xe,0,e.RGBA,1,1,V,0,e.RGBA,e.UNSIGNED_BYTE,$):e.texImage2D(xe+Ue,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,$);return de}let H={};H[e.TEXTURE_2D]=k(e.TEXTURE_2D,e.TEXTURE_2D,1),H[e.TEXTURE_CUBE_MAP]=k(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[e.TEXTURE_2D_ARRAY]=k(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),H[e.TEXTURE_3D]=k(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),W(e.DEPTH_TEST),s.setFunc(Zr),fe(!1),oe(Hl),W(e.CULL_FACE),Se(cr);function W(B){c[B]!==!0&&(e.enable(B),c[B]=!0)}function ce(B){c[B]!==!1&&(e.disable(B),c[B]=!1)}function re(B,xe){return u[B]!==xe?(e.bindFramebuffer(B,xe),u[B]=xe,B===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=xe),B===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=xe),!0):!1}function me(B,xe){let D=p,V=!1;if(B){D=d.get(xe),D===void 0&&(D=[],d.set(xe,D));let $=B.textures;if(D.length!==$.length||D[0]!==e.COLOR_ATTACHMENT0){for(let de=0,Ue=$.length;de<Ue;de++)D[de]=e.COLOR_ATTACHMENT0+de;D.length=$.length,V=!0}}else D[0]!==e.BACK&&(D[0]=e.BACK,V=!0);V&&e.drawBuffers(D)}function K(B){return g!==B?(e.useProgram(B),g=B,!0):!1}let ue={[Cr]:e.FUNC_ADD,[Uu]:e.FUNC_SUBTRACT,[Iu]:e.FUNC_REVERSE_SUBTRACT};ue[Nu]=e.MIN,ue[Du]=e.MAX;let C={[Ou]:e.ZERO,[zu]:e.ONE,[Fu]:e.SRC_COLOR,[Ts]:e.SRC_ALPHA,[Wu]:e.SRC_ALPHA_SATURATE,[ku]:e.DST_COLOR,[Hu]:e.DST_ALPHA,[Bu]:e.ONE_MINUS_SRC_COLOR,[Es]:e.ONE_MINUS_SRC_ALPHA,[Gu]:e.ONE_MINUS_DST_COLOR,[Vu]:e.ONE_MINUS_DST_ALPHA,[Xu]:e.CONSTANT_COLOR,[ju]:e.ONE_MINUS_CONSTANT_COLOR,[qu]:e.CONSTANT_ALPHA,[Yu]:e.ONE_MINUS_CONSTANT_ALPHA};function Se(B,xe,D,V,$,de,Ue,He,Je,Oe){if(B===cr){v===!0&&(ce(e.BLEND),v=!1);return}if(v===!1&&(W(e.BLEND),v=!0),B!==Lu){if(B!==m||Oe!==E){if((f!==Cr||T!==Cr)&&(e.blendEquation(e.FUNC_ADD),f=Cr,T=Cr),Oe)switch(B){case Jr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ss:e.blendFunc(e.ONE,e.ONE);break;case Gl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Wl:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Jr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ss:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Gl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Wl:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,_=null,L=null,b=null,w.set(0,0,0),U=0,m=B,E=Oe}return}$=$||xe,de=de||D,Ue=Ue||V,(xe!==f||$!==T)&&(e.blendEquationSeparate(ue[xe],ue[$]),f=xe,T=$),(D!==x||V!==_||de!==L||Ue!==b)&&(e.blendFuncSeparate(C[D],C[V],C[de],C[Ue]),x=D,_=V,L=de,b=Ue),(He.equals(w)===!1||Je!==U)&&(e.blendColor(He.r,He.g,He.b,Je),w.copy(He),U=Je),m=B,E=!1}function he(B,xe){B.side===Oi?ce(e.CULL_FACE):W(e.CULL_FACE);let D=B.side===ai;xe&&(D=!D),fe(D),B.blending===Jr&&B.transparent===!1?Se(cr):Se(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),n.setMask(B.colorWrite);let V=B.stencilWrite;o.setTest(V),V&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),J(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?W(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(B){M!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),M=B)}function oe(B){B!==Cu?(W(e.CULL_FACE),B!==R&&(B===Hl?e.cullFace(e.BACK):B===Pu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),R=B}function ye(B){B!==z&&(q&&e.lineWidth(B),z=B)}function J(B,xe,D){B?(W(e.POLYGON_OFFSET_FILL),(O!==xe||Z!==D)&&(e.polygonOffset(xe,D),O=xe,Z=D)):ce(e.POLYGON_OFFSET_FILL)}function ge(B){B?W(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function A(B){B===void 0&&(B=e.TEXTURE0+ie-1),pe!==B&&(e.activeTexture(B),pe=B)}function y(B,xe,D){D===void 0&&(pe===null?D=e.TEXTURE0+ie-1:D=pe);let V=_e[D];V===void 0&&(V={type:void 0,texture:void 0},_e[D]=V),(V.type!==B||V.texture!==xe)&&(pe!==D&&(e.activeTexture(D),pe=D),e.bindTexture(B,xe||H[B]),V.type=B,V.texture=xe)}function I(){let B=_e[pe];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function G(){try{e.compressedTexImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{e.compressedTexImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{e.texSubImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{e.texSubImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(){try{e.texStorage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{e.texStorage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{e.texImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ze(){try{e.texImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(B){te.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),te.copy(B))}function Le(B){ae.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),ae.copy(B))}function qe(B,xe){let D=h.get(xe);D===void 0&&(D=new WeakMap,h.set(xe,D));let V=D.get(B);V===void 0&&(V=e.getUniformBlockIndex(xe,B.name),D.set(B,V))}function Ye(B,xe){let D=h.get(xe).get(B);l.get(xe)!==D&&(e.uniformBlockBinding(xe,D,B.__bindingPointIndex),l.set(xe,D))}function ut(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},pe=null,_e={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,T=null,L=null,b=null,w=new Ge(0,0,0),U=0,E=!1,M=null,R=null,z=null,O=null,Z=null,te.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:W,disable:ce,bindFramebuffer:re,drawBuffers:me,useProgram:K,setBlending:Se,setMaterial:he,setFlipSided:fe,setCullFace:oe,setLineWidth:ye,setPolygonOffset:J,setScissorTest:ge,activeTexture:A,bindTexture:y,unbindTexture:I,compressedTexImage2D:G,compressedTexImage3D:ee,texImage2D:Pe,texImage3D:Ze,updateUBOMapping:qe,uniformBlockBinding:Ye,texStorage2D:Ve,texStorage3D:Me,texSubImage2D:le,texSubImage3D:j,compressedTexSubImage2D:ne,compressedTexSubImage3D:Te,scissor:be,viewport:Le,reset:ut}}function fc(e,t,i,r){let a=v0(r);switch(i){case Zl:return e*t;case Ql:return e*t;case $l:return e*t*2;case Bs:return e*t/a.components*a.byteLength;case Hs:return e*t/a.components*a.byteLength;case eh:return e*t*2/a.components*a.byteLength;case Vs:return e*t*2/a.components*a.byteLength;case Kl:return e*t*3/a.components*a.byteLength;case Ai:return e*t*4/a.components*a.byteLength;case ks:return e*t*4/a.components*a.byteLength;case vn:case _n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ws:case js:return Math.max(e,16)*Math.max(t,8)/4;case Gs:case Xs:return Math.max(e,8)*Math.max(t,8)/2;case qs:case Ys:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Js:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ks:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Qs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case $s:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Mn:case co:case uo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case th:case po:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fo:case mo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function v0(e){switch(e){case Zi:case ql:return{byteLength:1,components:1};case Ba:case Yl:case $r:return{byteLength:2,components:1};case zs:case Fs:return{byteLength:2,components:4};case Lr:case Os:case Fi:return{byteLength:4,components:1};case Jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function _0(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ee,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return p?new OffscreenCanvas(A,y):bn("canvas")}function v(A,y,I){let G=1,ee=ge(A);if((ee.width>I||ee.height>I)&&(G=I/Math.max(ee.width,ee.height)),G<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let le=Math.floor(G*ee.width),j=Math.floor(G*ee.height);u===void 0&&(u=g(le,j));let ne=y?g(le,j):u;return ne.width=le,ne.height=j,ne.getContext("2d").drawImage(A,0,0,le,j),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+j+")."),ne}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){e.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?e.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(A,y,I,G,ee=!1){if(A!==null){if(e[A]!==void 0)return e[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le=y;if(y===e.RED&&(I===e.FLOAT&&(le=e.R32F),I===e.HALF_FLOAT&&(le=e.R16F),I===e.UNSIGNED_BYTE&&(le=e.R8)),y===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(le=e.R8UI),I===e.UNSIGNED_SHORT&&(le=e.R16UI),I===e.UNSIGNED_INT&&(le=e.R32UI),I===e.BYTE&&(le=e.R8I),I===e.SHORT&&(le=e.R16I),I===e.INT&&(le=e.R32I)),y===e.RG&&(I===e.FLOAT&&(le=e.RG32F),I===e.HALF_FLOAT&&(le=e.RG16F),I===e.UNSIGNED_BYTE&&(le=e.RG8)),y===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(le=e.RG8UI),I===e.UNSIGNED_SHORT&&(le=e.RG16UI),I===e.UNSIGNED_INT&&(le=e.RG32UI),I===e.BYTE&&(le=e.RG8I),I===e.SHORT&&(le=e.RG16I),I===e.INT&&(le=e.RG32I)),y===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(le=e.RGB8UI),I===e.UNSIGNED_SHORT&&(le=e.RGB16UI),I===e.UNSIGNED_INT&&(le=e.RGB32UI),I===e.BYTE&&(le=e.RGB8I),I===e.SHORT&&(le=e.RGB16I),I===e.INT&&(le=e.RGB32I)),y===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(le=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(le=e.RGBA16UI),I===e.UNSIGNED_INT&&(le=e.RGBA32UI),I===e.BYTE&&(le=e.RGBA8I),I===e.SHORT&&(le=e.RGBA16I),I===e.INT&&(le=e.RGBA32I)),y===e.RGB&&I===e.UNSIGNED_INT_5_9_9_9_REV&&(le=e.RGB9_E5),y===e.RGBA){let j=ee?Tn:pt.getTransfer(G);I===e.FLOAT&&(le=e.RGBA32F),I===e.HALF_FLOAT&&(le=e.RGBA16F),I===e.UNSIGNED_BYTE&&(le=j===gt?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(le=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(le=e.RGB5_A1)}return(le===e.R16F||le===e.R32F||le===e.RG16F||le===e.RG32F||le===e.RGBA16F||le===e.RGBA32F)&&t.get("EXT_color_buffer_float"),le}function T(A,y){let I;return A?y===null||y===Lr||y===ea?I=e.DEPTH24_STENCIL8:y===Fi?I=e.DEPTH32F_STENCIL8:y===Ba&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Lr||y===ea?I=e.DEPTH_COMPONENT24:y===Fi?I=e.DEPTH_COMPONENT32F:y===Ba&&(I=e.DEPTH_COMPONENT16),I}function L(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==oi&&A.minFilter!==wi?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function b(A){let y=A.target;y.removeEventListener("dispose",b),U(y),y.isVideoTexture&&c.delete(y)}function w(A){let y=A.target;y.removeEventListener("dispose",w),M(y)}function U(A){let y=r.get(A);if(y.__webglInit===void 0)return;let I=A.source,G=d.get(I);if(G){let ee=G[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(A),Object.keys(G).length===0&&d.delete(I)}r.remove(A)}function E(A){let y=r.get(A);e.deleteTexture(y.__webglTexture);let I=A.source,G=d.get(I);delete G[y.__cacheKey],s.memory.textures--}function M(A){let y=r.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),r.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let ee=0;ee<y.__webglFramebuffer[G].length;ee++)e.deleteFramebuffer(y.__webglFramebuffer[G][ee]);else e.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)e.deleteFramebuffer(y.__webglFramebuffer[G]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let I=A.textures;for(let G=0,ee=I.length;G<ee;G++){let le=r.get(I[G]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),s.memory.textures--),r.remove(I[G])}r.remove(A)}let R=0;function z(){R=0}function O(){let A=R;return A>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures),R+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ie(A,y){let I=r.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.version>0&&I.__version!==A.version){let G=A.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(I,A,y);return}}i.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+y)}function q(A,y){let I=r.get(A);if(A.version>0&&I.__version!==A.version){ae(I,A,y);return}i.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+y)}function se(A,y){let I=r.get(A);if(A.version>0&&I.__version!==A.version){ae(I,A,y);return}i.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+y)}function Q(A,y){let I=r.get(A);if(A.version>0&&I.__version!==A.version){k(I,A,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+y)}let pe={[mn]:e.REPEAT,[Pr]:e.CLAMP_TO_EDGE,[Ns]:e.MIRRORED_REPEAT},_e={[oi]:e.NEAREST,[ad]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[wi]:e.LINEAR,[Ds]:e.LINEAR_MIPMAP_NEAREST,[Ji]:e.LINEAR_MIPMAP_LINEAR},ze={[ld]:e.NEVER,[fd]:e.ALWAYS,[hd]:e.LESS,[oh]:e.LEQUAL,[cd]:e.EQUAL,[pd]:e.GEQUAL,[ud]:e.GREATER,[dd]:e.NOTEQUAL};function je(A,y){if(y.type===Fi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===wi||y.magFilter===Ds||y.magFilter===gn||y.magFilter===Ji||y.minFilter===wi||y.minFilter===Ds||y.minFilter===gn||y.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(A,e.TEXTURE_WRAP_S,pe[y.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,pe[y.wrapT]),(A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)&&e.texParameteri(A,e.TEXTURE_WRAP_R,pe[y.wrapR]),e.texParameteri(A,e.TEXTURE_MAG_FILTER,_e[y.magFilter]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,_e[y.minFilter]),y.compareFunction&&(e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,ze[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===oi||y.minFilter!==gn&&y.minFilter!==Ji||y.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function te(A,y){let I=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",b));let G=y.source,ee=d.get(G);ee===void 0&&(ee={},d.set(G,ee));let le=Z(y);if(le!==A.__cacheKey){ee[le]===void 0&&(ee[le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),ee[le].usedTimes++;let j=ee[A.__cacheKey];j!==void 0&&(ee[A.__cacheKey].usedTimes--,j.usedTimes===0&&E(y)),A.__cacheKey=le,A.__webglTexture=ee[le].texture}return I}function ae(A,y,I){let G=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=e.TEXTURE_3D);let ee=te(A,y),le=y.source;i.bindTexture(G,A.__webglTexture,e.TEXTURE0+I);let j=r.get(le);if(le.version!==j.__version||ee===!0){i.activeTexture(e.TEXTURE0+I);let ne=pt.getPrimaries(pt.workingColorSpace),Te=y.colorSpace===ur?null:pt.getPrimaries(y.colorSpace),Ve=y.colorSpace===ur||ne===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Me=v(y.image,!1,a.maxTextureSize);Me=J(y,Me);let Pe=n.convert(y.format,y.colorSpace),Ze=n.convert(y.type),be=_(y.internalFormat,Pe,Ze,y.colorSpace,y.isVideoTexture);je(G,y);let Le,qe=y.mipmaps,Ye=y.isVideoTexture!==!0,ut=j.__version===void 0||ee===!0,B=le.dataReady,xe=L(y,Me);if(y.isDepthTexture)be=T(y.format===ia,y.type),ut&&(Ye?i.texStorage2D(e.TEXTURE_2D,1,be,Me.width,Me.height):i.texImage2D(e.TEXTURE_2D,0,be,Me.width,Me.height,0,Pe,Ze,null));else if(y.isDataTexture)if(qe.length>0){Ye&&ut&&i.texStorage2D(e.TEXTURE_2D,xe,be,qe[0].width,qe[0].height);for(let D=0,V=qe.length;D<V;D++)Le=qe[D],Ye?B&&i.texSubImage2D(e.TEXTURE_2D,D,0,0,Le.width,Le.height,Pe,Ze,Le.data):i.texImage2D(e.TEXTURE_2D,D,be,Le.width,Le.height,0,Pe,Ze,Le.data);y.generateMipmaps=!1}else Ye?(ut&&i.texStorage2D(e.TEXTURE_2D,xe,be,Me.width,Me.height),B&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Me.width,Me.height,Pe,Ze,Me.data)):i.texImage2D(e.TEXTURE_2D,0,be,Me.width,Me.height,0,Pe,Ze,Me.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ye&&ut&&i.texStorage3D(e.TEXTURE_2D_ARRAY,xe,be,qe[0].width,qe[0].height,Me.depth);for(let D=0,V=qe.length;D<V;D++)if(Le=qe[D],y.format!==Ai)if(Pe!==null)if(Ye){if(B)if(y.layerUpdates.size>0){let $=fc(Le.width,Le.height,y.format,y.type);for(let de of y.layerUpdates){let Ue=Le.data.subarray(de*$/Le.data.BYTES_PER_ELEMENT,(de+1)*$/Le.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,D,0,0,de,Le.width,Le.height,1,Pe,Ue)}y.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,D,0,0,0,Le.width,Le.height,Me.depth,Pe,Le.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,D,be,Le.width,Le.height,Me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?B&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,D,0,0,0,Le.width,Le.height,Me.depth,Pe,Ze,Le.data):i.texImage3D(e.TEXTURE_2D_ARRAY,D,be,Le.width,Le.height,Me.depth,0,Pe,Ze,Le.data)}else{Ye&&ut&&i.texStorage2D(e.TEXTURE_2D,xe,be,qe[0].width,qe[0].height);for(let D=0,V=qe.length;D<V;D++)Le=qe[D],y.format!==Ai?Pe!==null?Ye?B&&i.compressedTexSubImage2D(e.TEXTURE_2D,D,0,0,Le.width,Le.height,Pe,Le.data):i.compressedTexImage2D(e.TEXTURE_2D,D,be,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?B&&i.texSubImage2D(e.TEXTURE_2D,D,0,0,Le.width,Le.height,Pe,Ze,Le.data):i.texImage2D(e.TEXTURE_2D,D,be,Le.width,Le.height,0,Pe,Ze,Le.data)}else if(y.isDataArrayTexture)if(Ye){if(ut&&i.texStorage3D(e.TEXTURE_2D_ARRAY,xe,be,Me.width,Me.height,Me.depth),B)if(y.layerUpdates.size>0){let D=fc(Me.width,Me.height,y.format,y.type);for(let V of y.layerUpdates){let $=Me.data.subarray(V*D/Me.data.BYTES_PER_ELEMENT,(V+1)*D/Me.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,V,Me.width,Me.height,1,Pe,Ze,$)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Pe,Ze,Me.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,be,Me.width,Me.height,Me.depth,0,Pe,Ze,Me.data);else if(y.isData3DTexture)Ye?(ut&&i.texStorage3D(e.TEXTURE_3D,xe,be,Me.width,Me.height,Me.depth),B&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Pe,Ze,Me.data)):i.texImage3D(e.TEXTURE_3D,0,be,Me.width,Me.height,Me.depth,0,Pe,Ze,Me.data);else if(y.isFramebufferTexture){if(ut)if(Ye)i.texStorage2D(e.TEXTURE_2D,xe,be,Me.width,Me.height);else{let D=Me.width,V=Me.height;for(let $=0;$<xe;$++)i.texImage2D(e.TEXTURE_2D,$,be,D,V,0,Pe,Ze,null),D>>=1,V>>=1}}else if(qe.length>0){if(Ye&&ut){let D=ge(qe[0]);i.texStorage2D(e.TEXTURE_2D,xe,be,D.width,D.height)}for(let D=0,V=qe.length;D<V;D++)Le=qe[D],Ye?B&&i.texSubImage2D(e.TEXTURE_2D,D,0,0,Pe,Ze,Le):i.texImage2D(e.TEXTURE_2D,D,be,Pe,Ze,Le);y.generateMipmaps=!1}else if(Ye){if(ut){let D=ge(Me);i.texStorage2D(e.TEXTURE_2D,xe,be,D.width,D.height)}B&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Pe,Ze,Me)}else i.texImage2D(e.TEXTURE_2D,0,be,Pe,Ze,Me);m(y)&&f(G),j.__version=le.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function k(A,y,I){if(y.image.length!==6)return;let G=te(A,y),ee=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+I);let le=r.get(ee);if(ee.version!==le.__version||G===!0){i.activeTexture(e.TEXTURE0+I);let j=pt.getPrimaries(pt.workingColorSpace),ne=y.colorSpace===ur?null:pt.getPrimaries(y.colorSpace),Te=y.colorSpace===ur||j===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ve=y.isCompressedTexture||y.image[0].isCompressedTexture,Me=y.image[0]&&y.image[0].isDataTexture,Pe=[];for(let V=0;V<6;V++)!Ve&&!Me?Pe[V]=v(y.image[V],!0,a.maxCubemapSize):Pe[V]=Me?y.image[V].image:y.image[V],Pe[V]=J(y,Pe[V]);let Ze=Pe[0],be=n.convert(y.format,y.colorSpace),Le=n.convert(y.type),qe=_(y.internalFormat,be,Le,y.colorSpace),Ye=y.isVideoTexture!==!0,ut=le.__version===void 0||G===!0,B=ee.dataReady,xe=L(y,Ze);je(e.TEXTURE_CUBE_MAP,y);let D;if(Ve){Ye&&ut&&i.texStorage2D(e.TEXTURE_CUBE_MAP,xe,qe,Ze.width,Ze.height);for(let V=0;V<6;V++){D=Pe[V].mipmaps;for(let $=0;$<D.length;$++){let de=D[$];y.format!==Ai?be!==null?Ye?B&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$,0,0,de.width,de.height,be,de.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$,qe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$,0,0,de.width,de.height,be,Le,de.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$,qe,de.width,de.height,0,be,Le,de.data)}}}else{if(D=y.mipmaps,Ye&&ut){D.length>0&&xe++;let V=ge(Pe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,xe,qe,V.width,V.height)}for(let V=0;V<6;V++)if(Me){Ye?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Pe[V].width,Pe[V].height,be,Le,Pe[V].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,qe,Pe[V].width,Pe[V].height,0,be,Le,Pe[V].data);for(let $=0;$<D.length;$++){let de=D[$].image[V].image;Ye?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$+1,0,0,de.width,de.height,be,Le,de.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$+1,qe,de.width,de.height,0,be,Le,de.data)}}else{Ye?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,be,Le,Pe[V]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,qe,be,Le,Pe[V]);for(let $=0;$<D.length;$++){let de=D[$];Ye?B&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$+1,0,0,be,Le,de.image[V]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+V,$+1,qe,be,Le,de.image[V])}}}m(y)&&f(e.TEXTURE_CUBE_MAP),le.__version=ee.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function H(A,y,I,G,ee,le){let j=n.convert(I.format,I.colorSpace),ne=n.convert(I.type),Te=_(I.internalFormat,j,ne,I.colorSpace),Ve=r.get(y),Me=r.get(I);if(Me.__renderTarget=y,!Ve.__hasExternalTextures){let Pe=Math.max(1,y.width>>le),Ze=Math.max(1,y.height>>le);ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?i.texImage3D(ee,le,Te,Pe,Ze,y.depth,0,j,ne,null):i.texImage2D(ee,le,Te,Pe,Ze,0,j,ne,null)}i.bindFramebuffer(e.FRAMEBUFFER,A),oe(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,G,ee,Me.__webglTexture,0,fe(y)):(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,G,ee,Me.__webglTexture,le),i.bindFramebuffer(e.FRAMEBUFFER,null)}function W(A,y,I){if(e.bindRenderbuffer(e.RENDERBUFFER,A),y.depthBuffer){let G=y.depthTexture,ee=G&&G.isDepthTexture?G.type:null,le=T(y.stencilBuffer,ee),j=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=fe(y);oe(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,le,y.width,y.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,le,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,le,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,A)}else{let G=y.textures;for(let ee=0;ee<G.length;ee++){let le=G[ee],j=n.convert(le.format,le.colorSpace),ne=n.convert(le.type),Te=_(le.internalFormat,j,ne,le.colorSpace),Ve=fe(y);I&&oe(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ve,Te,y.width,y.height):oe(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ve,Te,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Te,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=r.get(y.depthTexture);I.__renderTarget=y,(!I.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ie(y.depthTexture,0);let G=I.__webglTexture,ee=fe(y);if(y.depthTexture.format===ta)oe(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,G,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,G,0);else if(y.depthTexture.format===ia)oe(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,G,0,ee):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function re(A){let y=r.get(A),I=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let G=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",ee)};G.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=G}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ce(y.__webglFramebuffer,A)}else if(I){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=e.createRenderbuffer(),W(y.__webglDepthbuffer[G],A,!1);else{let ee=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[G];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,le)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),W(y.__webglDepthbuffer,A,!1);else{let G=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,G,e.RENDERBUFFER,ee)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function me(A,y,I){let G=r.get(A);y!==void 0&&H(G.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&re(A)}function K(A){let y=A.texture,I=r.get(A),G=r.get(y);A.addEventListener("dispose",w);let ee=A.textures,le=A.isWebGLCubeRenderTarget===!0,j=ee.length>1;if(j||(G.__webglTexture===void 0&&(G.__webglTexture=e.createTexture()),G.__version=y.version,s.memory.textures++),le){I.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[ne]=[];for(let Te=0;Te<y.mipmaps.length;Te++)I.__webglFramebuffer[ne][Te]=e.createFramebuffer()}else I.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)I.__webglFramebuffer[ne]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(j)for(let ne=0,Te=ee.length;ne<Te;ne++){let Ve=r.get(ee[ne]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=e.createTexture(),s.memory.textures++)}if(A.samples>0&&oe(A)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ne=0;ne<ee.length;ne++){let Te=ee[ne];I.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[ne]);let Ve=n.convert(Te.format,Te.colorSpace),Me=n.convert(Te.type),Pe=_(Te.internalFormat,Ve,Me,Te.colorSpace,A.isXRRenderTarget===!0),Ze=fe(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze,Pe,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,I.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),W(I.__webglDepthRenderbuffer,A,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){i.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture),je(e.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)H(I.__webglFramebuffer[ne][Te],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te);else H(I.__webglFramebuffer[ne],A,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(y)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(j){for(let ne=0,Te=ee.length;ne<Te;ne++){let Ve=ee[ne],Me=r.get(Ve);i.bindTexture(e.TEXTURE_2D,Me.__webglTexture),je(e.TEXTURE_2D,Ve),H(I.__webglFramebuffer,A,Ve,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,0),m(Ve)&&f(e.TEXTURE_2D)}i.unbindTexture()}else{let ne=e.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ne,G.__webglTexture),je(ne,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)H(I.__webglFramebuffer[Te],A,y,e.COLOR_ATTACHMENT0,ne,Te);else H(I.__webglFramebuffer,A,y,e.COLOR_ATTACHMENT0,ne,0);m(y)&&f(ne),i.unbindTexture()}A.depthBuffer&&re(A)}function ue(A){let y=A.textures;for(let I=0,G=y.length;I<G;I++){let ee=y[I];if(m(ee)){let le=x(A),j=r.get(ee).__webglTexture;i.bindTexture(le,j),f(le),i.unbindTexture()}}}let C=[],Se=[];function he(A){if(A.samples>0){if(oe(A)===!1){let y=A.textures,I=A.width,G=A.height,ee=e.COLOR_BUFFER_BIT,le=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=r.get(A),ne=y.length>1;if(ne)for(let Te=0;Te<y.length;Te++)i.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=e.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,j.__webglColorRenderbuffer[Te]);let Ve=r.get(y[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ve,0)}e.blitFramebuffer(0,0,I,G,0,0,I,G,ee,e.NEAREST),l===!0&&(C.length=0,Se.length=0,C.push(e.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(C.push(le),Se.push(le),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Se)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,C))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let Te=0;Te<y.length;Te++){i.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,j.__webglColorRenderbuffer[Te]);let Ve=r.get(y[Te]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,j.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,Ve,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function fe(A){return Math.min(a.maxSamples,A.samples)}function oe(A){let y=r.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ye(A){let y=s.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function J(A,y){let I=A.colorSpace,G=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||I!==ra&&I!==ur&&(pt.getTransfer(I)===gt?(G!==Ai||ee!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=ie,this.setTexture2DArray=q,this.setTexture3D=se,this.setTextureCube=Q,this.rebindTextures=me,this.setupRenderTarget=K,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=H,this.useMultisampledRTT=oe}function x0(e,t){function i(r,a=ur){let n,s=pt.getTransfer(a);if(r===Zi)return e.UNSIGNED_BYTE;if(r===zs)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Fs)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Jl)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===ql)return e.BYTE;if(r===Yl)return e.SHORT;if(r===Ba)return e.UNSIGNED_SHORT;if(r===Os)return e.INT;if(r===Lr)return e.UNSIGNED_INT;if(r===Fi)return e.FLOAT;if(r===$r)return e.HALF_FLOAT;if(r===Zl)return e.ALPHA;if(r===Kl)return e.RGB;if(r===Ai)return e.RGBA;if(r===Ql)return e.LUMINANCE;if(r===$l)return e.LUMINANCE_ALPHA;if(r===ta)return e.DEPTH_COMPONENT;if(r===ia)return e.DEPTH_STENCIL;if(r===Bs)return e.RED;if(r===Hs)return e.RED_INTEGER;if(r===eh)return e.RG;if(r===Vs)return e.RG_INTEGER;if(r===ks)return e.RGBA_INTEGER;if(r===vn||r===_n||r===xn||r===yn)if(s===gt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===vn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_n)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===vn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_n)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gs||r===Ws||r===Xs||r===js)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Gs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ws)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Xs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===js)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qs||r===Ys||r===Js)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===qs||r===Ys)return s===gt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Js)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Zs||r===Ks||r===Qs||r===$s||r===eo||r===to||r===io||r===ro||r===ao||r===no||r===so||r===oo||r===lo||r===ho)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Zs)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ks)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Qs)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$s)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===eo)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===to)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===io)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ro)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ao)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===no)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===so)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===oo)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===lo)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ho)return s===gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mn||r===co||r===uo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Mn)return s===gt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===co)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===th||r===po||r===fo||r===mo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Mn)return n.COMPRESSED_RED_RGTC1_EXT;if(r===po)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===mo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ea?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var y0=class extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vr=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new fi,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gi({vertexShader:S0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},b0=class extends na{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,g=new E0,v=t.getContextAttributes(),m=null,f=null,x=[],_=[],T=new Ee,L=null,b=new ui;b.viewport=new Nt;let w=new ui;w.viewport=new Nt;let U=[b,w],E=new y0,M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ae=x[te];return ae===void 0&&(ae=new tl,x[te]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(te){let ae=x[te];return ae===void 0&&(ae=new tl,x[te]=ae),ae.getGripSpace()},this.getHand=function(te){let ae=x[te];return ae===void 0&&(ae=new tl,x[te]=ae),ae.getHandSpace()};function z(te){let ae=_.indexOf(te.inputSource);if(ae===-1)return;let k=x[ae];k!==void 0&&(k.update(te.inputSource,te.frame,l||n),k.dispatchEvent({type:te.type,data:te.inputSource}))}function O(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let te=0;te<x.length;te++){let ae=_[te];ae!==null&&(_[te]=null,x[te].disconnect(ae))}M=null,R=null,g.reset(),e.setRenderTarget(m),d=null,u=null,c=null,r=null,f=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new dr(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ae=null,k=null,H=null;v.depth&&(H=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?ia:ta,k=v.stencil?ea:Lr);let W={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(W),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),f=new dr(u.textureWidth,u.textureHeight,{format:Ai,type:Zi,depthTexture:new jh(u.textureWidth,u.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),je.setContext(r),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(te){for(let ae=0;ae<te.removed.length;ae++){let k=te.removed[ae],H=_.indexOf(k);H>=0&&(_[H]=null,x[H].disconnect(k))}for(let ae=0;ae<te.added.length;ae++){let k=te.added[ae],H=_.indexOf(k);if(H===-1){for(let ce=0;ce<x.length;ce++)if(ce>=_.length){_.push(k),H=ce;break}else if(_[ce]===null){_[ce]=k,H=ce;break}if(H===-1)break}let W=x[H];W&&W.connect(k)}}let ie=new P,q=new P;function se(te,ae,k){ie.setFromMatrixPosition(ae.matrixWorld),q.setFromMatrixPosition(k.matrixWorld);let H=ie.distanceTo(q),W=ae.projectionMatrix.elements,ce=k.projectionMatrix.elements,re=W[14]/(W[10]-1),me=W[14]/(W[10]+1),K=(W[9]+1)/W[5],ue=(W[9]-1)/W[5],C=(W[8]-1)/W[0],Se=(ce[8]+1)/ce[0],he=re*C,fe=re*Se,oe=H/(-C+Se),ye=oe*-C;if(ae.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ye),te.translateZ(oe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),W[10]===-1)te.projectionMatrix.copy(ae.projectionMatrix),te.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let J=re+oe,ge=me+oe,A=he-ye,y=fe+(H-ye),I=K*me/ge*J,G=ue*me/ge*J;te.projectionMatrix.makePerspective(A,y,I,G,J,ge),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function Q(te,ae){ae===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ae.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ae=te.near,k=te.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(k=g.depthFar)),E.near=w.near=b.near=ae,E.far=w.far=b.far=k,(M!==E.near||R!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),M=E.near,R=E.far),b.layers.mask=te.layers.mask|2,w.layers.mask=te.layers.mask|4,E.layers.mask=b.layers.mask|w.layers.mask;let H=te.parent,W=E.cameras;Q(E,H);for(let ce=0;ce<W.length;ce++)Q(W[ce],H);W.length===2?se(E,b,w):E.projectionMatrix.copy(b.projectionMatrix),pe(te,E,H)};function pe(te,ae,k){k===null?te.matrix.copy(ae.matrixWorld):(te.matrix.copy(k.matrixWorld),te.matrix.invert(),te.matrix.multiply(ae.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ae.projectionMatrix),te.projectionMatrixInverse.copy(ae.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=yo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(te){o=te,u!==null&&(u.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let _e=null;function ze(te,ae){if(h=ae.getViewerPose(l||n),p=ae,h!==null){let k=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let H=!1;k.length!==E.cameras.length&&(E.cameras.length=0,H=!0);for(let ce=0;ce<k.length;ce++){let re=k[ce],me=null;if(d!==null)me=d.getViewport(re);else{let ue=c.getViewSubImage(u,re);me=ue.viewport,ce===0&&(e.setRenderTargetTextures(f,ue.colorTexture,u.ignoreDepthValues?void 0:ue.depthStencilTexture),e.setRenderTarget(f))}let K=U[ce];K===void 0&&(K=new ui,K.layers.enable(ce),K.viewport=new Nt,U[ce]=K),K.matrix.fromArray(re.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(re.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(me.x,me.y,me.width,me.height),ce===0&&(E.matrix.copy(K.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),H===!0&&E.cameras.push(K)}let W=r.enabledFeatures;if(W&&W.includes("depth-sensing")){let ce=c.getDepthInformation(k[0]);ce&&ce.isValid&&ce.texture&&g.init(e,ce,r.renderState)}}for(let k=0;k<x.length;k++){let H=_[k],W=x[k];H!==null&&W!==void 0&&W.update(H,ae,l||n)}_e&&_e(te,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let je=new Bh;je.setAnimationLoop(ze),this.setAnimationLoop=function(te){_e=te},this.dispose=function(){}}},kr=new vr,w0=new mt;function A0(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Nh(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,x,_,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),c(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,T)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),v(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ai&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ai&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),_=x.envMap,T=x.envMapRotation;_&&(m.envMap.value=_,kr.copy(T),kr.x*=-1,kr.y*=-1,kr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),m.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(kr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=_*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ai&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function R0(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let T=_.program;r.uniformBlockBinding(x,T)}function h(x,_){let T=a[x.id];T===void 0&&(g(x),T=c(x),a[x.id]=T,x.addEventListener("dispose",m));let L=_.program;r.updateUBOMapping(x,L);let b=t.render.frame;n[x.id]!==b&&(d(x),n[x.id]=b)}function c(x){let _=u();x.__bindingPointIndex=_;let T=e.createBuffer(),L=x.__size,b=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,L,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,T),T}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=a[x.id],T=x.uniforms,L=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let b=0,w=T.length;b<w;b++){let U=Array.isArray(T[b])?T[b]:[T[b]];for(let E=0,M=U.length;E<M;E++){let R=U[E];if(p(R,b,E,L)===!0){let z=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],Z=0;for(let ie=0;ie<O.length;ie++){let q=O[ie],se=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,e.bufferSubData(e.UNIFORM_BUFFER,z+Z,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,Z),Z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,z,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,_,T,L){let b=x.value,w=_+"_"+T;if(L[w]===void 0)return typeof b=="number"||typeof b=="boolean"?L[w]=b:L[w]=b.clone(),!0;{let U=L[w];if(typeof b=="number"||typeof b=="boolean"){if(U!==b)return L[w]=b,!0}else if(U.equals(b)===!1)return U.copy(b),!0}return!1}function g(x){let _=x.uniforms,T=0,L=16;for(let w=0,U=_.length;w<U;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,R=E.length;M<R;M++){let z=E[M],O=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,ie=O.length;Z<ie;Z++){let q=O[Z],se=v(q),Q=T%L,pe=Q%se.boundary,_e=Q+pe;T+=pe,_e!==0&&L-_e<se.storage&&(T+=L-_e),z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=T,T+=se.storage}}}let b=T%L;return b>0&&(T+=L-b),x.__size=T,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let T=s.indexOf(_.__bindingPointIndex);s.splice(T,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function f(){for(let x in a)e.deleteBuffer(a[x]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}var mc=class{constructor(e={}){let{canvas:t=gd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,T=!1,L=0,b=0,w=null,U=-1,E=null,M=new Nt,R=new Nt,z=null,O=new Ge(0),Z=0,ie=t.width,q=t.height,se=1,Q=null,pe=null,_e=new Nt(0,0,ie,q),ze=new Nt(0,0,ie,q),je=!1,te=new Wo,ae=!1,k=!1,H=new mt,W=new mt,ce=new P,re=new Nt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ue(){return w===null?se:1}let C=i;function Se(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",$,!1),C===null){let N="webgl2";if(C=Se(N,S),C===null)throw Se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let he,fe,oe,ye,J,ge,A,y,I,G,ee,le,j,ne,Te,Ve,Me,Pe,Ze,be,Le,qe,Ye,ut;function B(){he=new Nm(C),he.init(),qe=new x0(C,he),fe=new Rm(C,he,e,qe),oe=new g0(C,he),fe.reverseDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),ye=new zm(C),J=new t0,ge=new _0(C,he,oe,J,fe,qe,ye),A=new Pm(_),y=new Im(_),I=new Gd(C),Ye=new wm(C,I),G=new Dm(C,I,ye,Ye),ee=new Bm(C,G,I,ye),Ze=new Fm(C,fe,ge),Ve=new Cm(J),le=new e0(_,A,y,he,fe,Ye,Ve),j=new A0(_,J),ne=new r0,Te=new h0(he),Pe=new bm(_,A,y,oe,ee,d,o),Me=new f0(_,ee,fe),ut=new R0(C,ye,fe,oe),be=new Am(C,he,ye),Le=new Om(C,he,ye),ye.programs=le.programs,_.capabilities=fe,_.extensions=he,_.properties=J,_.renderLists=ne,_.shadowMap=Me,_.state=oe,_.info=ye}B();let xe=new b0(_,C);this.xr=xe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(S){S!==void 0&&(se=S,this.setSize(ie,q,!1))},this.getSize=function(S){return S.set(ie,q)},this.setSize=function(S,N,Y=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=S,q=N,t.width=Math.floor(S*se),t.height=Math.floor(N*se),Y===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ie*se,q*se).floor()},this.setDrawingBufferSize=function(S,N,Y){ie=S,q=N,se=Y,t.width=Math.floor(S*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,N,Y,X){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,N,Y,X),oe.viewport(M.copy(_e).multiplyScalar(se).round())},this.getScissor=function(S){return S.copy(ze)},this.setScissor=function(S,N,Y,X){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,N,Y,X),oe.scissor(R.copy(ze).multiplyScalar(se).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(S){oe.setScissorTest(je=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(S=!0,N=!0,Y=!0){let X=0;if(S){let F=!1;if(w!==null){let ve=w.texture.format;F=ve===ks||ve===Vs||ve===Hs}if(F){let ve=w.texture.type,Ie=ve===Zi||ve===Lr||ve===Ba||ve===ea||ve===zs||ve===Fs,Ne=Pe.getClearColor(),Be=Pe.getClearAlpha(),Qe=Ne.r,Ke=Ne.g,We=Ne.b;Ie?(p[0]=Qe,p[1]=Ke,p[2]=We,p[3]=Be,C.clearBufferuiv(C.COLOR,0,p)):(g[0]=Qe,g[1]=Ke,g[2]=We,g[3]=Be,C.clearBufferiv(C.COLOR,0,g))}else X|=C.COLOR_BUFFER_BIT}N&&(X|=C.DEPTH_BUFFER_BIT),Y&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",$,!1),ne.dispose(),Te.dispose(),J.dispose(),A.dispose(),y.dispose(),ee.dispose(),Ye.dispose(),ut.dispose(),le.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Tt),xe.removeEventListener("sessionend",ct),st.stop()};function D(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=ye.autoReset,N=Me.enabled,Y=Me.autoUpdate,X=Me.needsUpdate,F=Me.type;B(),ye.autoReset=S,Me.enabled=N,Me.autoUpdate=Y,Me.needsUpdate=X,Me.type=F}function $(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function de(S){let N=S.target;N.removeEventListener("dispose",de),Ue(N)}function Ue(S){He(S),J.remove(S)}function He(S){let N=J.get(S).programs;N!==void 0&&(N.forEach(function(Y){le.releaseProgram(Y)}),S.isShaderMaterial&&le.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,X,F,ve){N===null&&(N=me);let Ie=F.isMesh&&F.matrixWorld.determinant()<0,Ne=rt(S,N,Y,X,F);oe.setMaterial(X,Ie);let Be=Y.index,Qe=1;if(X.wireframe===!0){if(Be=G.getWireframeAttribute(Y),Be===void 0)return;Qe=2}let Ke=Y.drawRange,We=Y.attributes.position,ot=Ke.start*Qe,vt=(Ke.start+Ke.count)*Qe;ve!==null&&(ot=Math.max(ot,ve.start*Qe),vt=Math.min(vt,(ve.start+ve.count)*Qe)),Be!==null?(ot=Math.max(ot,0),vt=Math.min(vt,Be.count)):We!=null&&(ot=Math.max(ot,0),vt=Math.min(vt,We.count));let _t=vt-ot;if(_t<0||_t===1/0)return;Ye.setup(F,X,Ne,Y,Be);let $e,ke=be;if(Be!==null&&($e=I.get(Be),ke=Le,ke.setIndex($e)),F.isMesh)X.wireframe===!0?(oe.setLineWidth(X.wireframeLinewidth*ue()),ke.setMode(C.LINES)):ke.setMode(C.TRIANGLES);else if(F.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),oe.setLineWidth(Re*ue()),F.isLineSegments?ke.setMode(C.LINES):F.isLineLoop?ke.setMode(C.LINE_LOOP):ke.setMode(C.LINE_STRIP)}else F.isPoints?ke.setMode(C.POINTS):F.isSprite&&ke.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ke.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))ke.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Re=F._multiDrawStarts,Si=F._multiDrawCounts,ii=F._multiDrawCount,Mt=Be?I.get(Be).bytesPerElement:1,Ti=J.get(X).currentProgram.getUniforms();for(let zt=0;zt<ii;zt++)Ti.setValue(C,"_gl_DrawID",zt),ke.render(Re[zt]/Mt,Si[zt])}else if(F.isInstancedMesh)ke.renderInstances(ot,_t,F.count);else if(Y.isInstancedBufferGeometry){let Re=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Si=Math.min(Y.instanceCount,Re);ke.renderInstances(ot,_t,Si)}else ke.render(ot,_t)};function Je(S,N,Y){S.transparent===!0&&S.side===Oi&&S.forceSinglePass===!1?(S.side=ai,S.needsUpdate=!0,di(S,N,Y),S.side=hr,S.needsUpdate=!0,di(S,N,Y),S.side=Oi):di(S,N,Y)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),m=Te.get(Y),m.init(N),x.push(m),Y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),S!==Y&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let X=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ve=F.material;if(ve)if(Array.isArray(ve))for(let Ie=0;Ie<ve.length;Ie++){let Ne=ve[Ie];Je(Ne,Y,F),X.add(Ne)}else Je(ve,Y,F),X.add(ve)}),x.pop(),m=null,X},this.compileAsync=function(S,N,Y=null){let X=this.compile(S,N,Y);return new Promise(F=>{function ve(){if(X.forEach(function(Ie){J.get(Ie).currentProgram.isReady()&&X.delete(Ie)}),X.size===0){F(S);return}setTimeout(ve,10)}he.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Oe=null;function ht(S){Oe&&Oe(S)}function Tt(){st.stop()}function ct(){st.start()}let st=new Bh;st.setAnimationLoop(ht),typeof self<"u"&&st.setContext(self),this.setAnimationLoop=function(S){Oe=S,xe.setAnimationLoop(S),S===null?st.stop():st.start()},xe.addEventListener("sessionstart",Tt),xe.addEventListener("sessionend",ct),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(N),N=xe.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,N,w),m=Te.get(S,x.length),m.init(N),x.push(m),W.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(W),k=this.localClippingEnabled,ae=Ve.init(this.clippingPlanes,k),v=ne.get(S,f.length),v.init(),f.push(v),xe.enabled===!0&&xe.isPresenting===!0){let ve=_.xr.getDepthSensingMesh();ve!==null&&$t(ve,N,-1/0,_.sortObjects)}$t(S,N,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Q,pe),K=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,K&&Pe.addToRenderList(v,S),this.info.render.frame++,ae===!0&&Ve.beginShadows();let Y=m.state.shadowsArray;Me.render(Y,S,N),ae===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=v.opaque,F=v.transmissive;if(m.setupLights(),N.isArrayCamera){let ve=N.cameras;if(F.length>0)for(let Ie=0,Ne=ve.length;Ie<Ne;Ie++){let Be=ve[Ie];ei(X,F,S,Be)}K&&Pe.render(S);for(let Ie=0,Ne=ve.length;Ie<Ne;Ie++){let Be=ve[Ie];yt(v,S,Be,Be.viewport)}}else F.length>0&&ei(X,F,S,N),K&&Pe.render(S),yt(v,S,N);w!==null&&(ge.updateMultisampleRenderTarget(w),ge.updateRenderTargetMipmap(w)),S.isScene===!0&&S.onAfterRender(_,S,N),Ye.resetDefaultState(),U=-1,E=null,x.pop(),x.length>0?(m=x[x.length-1],ae===!0&&Ve.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function $t(S,N,Y,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||te.intersectsSprite(S)){X&&re.setFromMatrixPosition(S.matrixWorld).applyMatrix4(W);let ve=ee.update(S),Ie=S.material;Ie.visible&&v.push(S,ve,Ie,Y,re.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||te.intersectsObject(S))){let ve=ee.update(S),Ie=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),re.copy(S.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),re.copy(ve.boundingSphere.center)),re.applyMatrix4(S.matrixWorld).applyMatrix4(W)),Array.isArray(Ie)){let Ne=ve.groups;for(let Be=0,Qe=Ne.length;Be<Qe;Be++){let Ke=Ne[Be],We=Ie[Ke.materialIndex];We&&We.visible&&v.push(S,ve,We,Y,re.z,Ke)}}else Ie.visible&&v.push(S,ve,Ie,Y,re.z,null)}}let F=S.children;for(let ve=0,Ie=F.length;ve<Ie;ve++)$t(F[ve],N,Y,X)}function yt(S,N,Y,X){let F=S.opaque,ve=S.transmissive,Ie=S.transparent;m.setupLightsView(Y),ae===!0&&Ve.setGlobalState(_.clippingPlanes,Y),X&&oe.viewport(M.copy(X)),F.length>0&&ti(F,N,Y),ve.length>0&&ti(ve,N,Y),Ie.length>0&&ti(Ie,N,Y),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function ei(S,N,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new dr(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?$r:Zi,minFilter:Ji,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let F=m.state.transmissionRenderTarget[X.id],ve=X.viewport||M;F.setSize(ve.z,ve.w);let Ie=_.getRenderTarget();_.setRenderTarget(F),_.getClearColor(O),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),K&&Pe.render(Y);let Ne=_.toneMapping;_.toneMapping=zi;let Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),ae===!0&&Ve.setGlobalState(_.clippingPlanes,X),ti(S,Y,X),ge.updateMultisampleRenderTarget(F),ge.updateRenderTargetMipmap(F),he.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ke=0,We=N.length;Ke<We;Ke++){let ot=N[Ke],vt=ot.object,_t=ot.geometry,$e=ot.material,ke=ot.group;if($e.side===Oi&&vt.layers.test(X.layers)){let Re=$e.side;$e.side=ai,$e.needsUpdate=!0,Mi(vt,Y,X,_t,$e,ke),$e.side=Re,$e.needsUpdate=!0,Qe=!0}}Qe===!0&&(ge.updateMultisampleRenderTarget(F),ge.updateRenderTargetMipmap(F))}_.setRenderTarget(Ie),_.setClearColor(O,Z),Be!==void 0&&(X.viewport=Be),_.toneMapping=Ne}function ti(S,N,Y){let X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ve=S.length;F<ve;F++){let Ie=S[F],Ne=Ie.object,Be=Ie.geometry,Qe=X===null?Ie.material:X,Ke=Ie.group;Ne.layers.test(Y.layers)&&Mi(Ne,N,Y,Be,Qe,Ke)}}function Mi(S,N,Y,X,F,ve){S.onBeforeRender(_,N,Y,X,F,ve),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(_,N,Y,X,S,ve),F.transparent===!0&&F.side===Oi&&F.forceSinglePass===!1?(F.side=ai,F.needsUpdate=!0,_.renderBufferDirect(Y,N,X,F,S,ve),F.side=hr,F.needsUpdate=!0,_.renderBufferDirect(Y,N,X,F,S,ve),F.side=Oi):_.renderBufferDirect(Y,N,X,F,S,ve),S.onAfterRender(_,N,Y,X,F,ve)}function di(S,N,Y){N.isScene!==!0&&(N=me);let X=J.get(S),F=m.state.lights,ve=m.state.shadowsArray,Ie=F.state.version,Ne=le.getParameters(S,F.state,ve,N,Y),Be=le.getProgramCacheKey(Ne),Qe=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?y:A).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Qe===void 0&&(S.addEventListener("dispose",de),Qe=new Map,X.programs=Qe);let Ke=Qe.get(Be);if(Ke!==void 0){if(X.currentProgram===Ke&&X.lightsStateVersion===Ie)return Ae(S,Ne),Ke}else Ne.uniforms=le.getUniforms(S),S.onBeforeCompile(Ne,_),Ke=le.acquireProgram(Ne,Be),Qe.set(Be,Ke),X.uniforms=Ne.uniforms;let We=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(We.clippingPlanes=Ve.uniform),Ae(S,Ne),X.needsLights=at(S),X.lightsStateVersion=Ie,X.needsLights&&(We.ambientLightColor.value=F.state.ambient,We.lightProbe.value=F.state.probe,We.directionalLights.value=F.state.directional,We.directionalLightShadows.value=F.state.directionalShadow,We.spotLights.value=F.state.spot,We.spotLightShadows.value=F.state.spotShadow,We.rectAreaLights.value=F.state.rectArea,We.ltc_1.value=F.state.rectAreaLTC1,We.ltc_2.value=F.state.rectAreaLTC2,We.pointLights.value=F.state.point,We.pointLightShadows.value=F.state.pointShadow,We.hemisphereLights.value=F.state.hemi,We.directionalShadowMap.value=F.state.directionalShadowMap,We.directionalShadowMatrix.value=F.state.directionalShadowMatrix,We.spotShadowMap.value=F.state.spotShadowMap,We.spotLightMatrix.value=F.state.spotLightMatrix,We.spotLightMap.value=F.state.spotLightMap,We.pointShadowMap.value=F.state.pointShadowMap,We.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Ke,X.uniformsList=null,Ke}function we(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=jn.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Ae(S,N){let Y=J.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function rt(S,N,Y,X,F){N.isScene!==!0&&(N=me),ge.resetTextureUnits();let ve=N.fog,Ie=X.isMeshStandardMaterial?N.environment:null,Ne=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ra,Be=(X.isMeshStandardMaterial?y:A).get(X.envMap||Ie),Qe=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ke=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),We=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,vt=!!Y.morphAttributes.color,_t=zi;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(_t=_.toneMapping);let $e=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ke=$e!==void 0?$e.length:0,Re=J.get(X),Si=m.state.lights;if(ae===!0&&(k===!0||S!==E)){let Ut=S===E&&X.id===U;Ve.setState(X,S,Ut)}let ii=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Si.state.version||Re.outputColorSpace!==Ne||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==Be||X.fog===!0&&Re.fog!==ve||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Ve.numPlanes||Re.numIntersection!==Ve.numIntersection)||Re.vertexAlphas!==Qe||Re.vertexTangents!==Ke||Re.morphTargets!==We||Re.morphNormals!==ot||Re.morphColors!==vt||Re.toneMapping!==_t||Re.morphTargetsCount!==ke)&&(ii=!0):(ii=!0,Re.__version=X.version);let Mt=Re.currentProgram;ii===!0&&(Mt=di(X,N,F));let Ti=!1,zt=!1,Ei=!1,ft=Mt.getUniforms(),Ft=Re.uniforms;if(oe.useProgram(Mt.program)&&(Ti=!0,zt=!0,Ei=!0),X.id!==U&&(U=X.id,zt=!0),Ti||E!==S){oe.buffers.depth.getReversed()?(H.copy(S.projectionMatrix),_d(H),xd(H),ft.setValue(C,"projectionMatrix",H)):ft.setValue(C,"projectionMatrix",S.projectionMatrix),ft.setValue(C,"viewMatrix",S.matrixWorldInverse);let Ut=ft.map.cameraPosition;Ut!==void 0&&Ut.setValue(C,ce.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&ft.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ft.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),E!==S&&(E=S,zt=!0,Ei=!0)}if(F.isSkinnedMesh){ft.setOptional(C,F,"bindMatrix"),ft.setOptional(C,F,"bindMatrixInverse");let Ut=F.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ft.setValue(C,"boneTexture",Ut.boneTexture,ge))}F.isBatchedMesh&&(ft.setOptional(C,F,"batchingTexture"),ft.setValue(C,"batchingTexture",F._matricesTexture,ge),ft.setOptional(C,F,"batchingIdTexture"),ft.setValue(C,"batchingIdTexture",F._indirectTexture,ge),ft.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(C,"batchingColorTexture",F._colorsTexture,ge));let Di=Y.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&Ze.update(F,Y,Mt),(zt||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,ft.setValue(C,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ft.envMap.value=Be,Ft.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Ft.envMapIntensity.value=N.environmentIntensity),zt&&(ft.setValue(C,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&dt(Ft,Ei),ve&&X.fog===!0&&j.refreshFogUniforms(Ft,ve),j.refreshMaterialUniforms(Ft,X,se,q,m.state.transmissionRenderTarget[S.id]),jn.upload(C,we(Re),Ft,ge)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jn.upload(C,we(Re),Ft,ge),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ft.setValue(C,"center",F.center),ft.setValue(C,"modelViewMatrix",F.modelViewMatrix),ft.setValue(C,"normalMatrix",F.normalMatrix),ft.setValue(C,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ut=X.uniformsGroups;for(let sr=0,bi=Ut.length;sr<bi;sr++){let Rr=Ut[sr];ut.update(Rr,Mt),ut.bind(Rr,Mt)}}return Mt}function dt(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function at(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(S,N,Y){J.get(S.texture).__webglTexture=N,J.get(S.depthTexture).__webglTexture=Y;let X=J.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=Y===void 0,X.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let Y=J.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Y=0){w=S,L=N,b=Y;let X=!0,F=null,ve=!1,Ie=!1;if(S){let Ne=J.get(S);if(Ne.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Ne.__webglFramebuffer===void 0)ge.setupRenderTarget(S);else if(Ne.__hasExternalTextures)ge.rebindTextures(S,J.get(S.texture).__webglTexture,J.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ke=S.depthTexture;if(Ne.__boundDepthTexture!==Ke){if(Ke!==null&&J.has(Ke)&&(S.width!==Ke.image.width||S.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(S)}}let Be=S.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);let Qe=J.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Qe[N])?F=Qe[N][Y]:F=Qe[N],ve=!0):S.samples>0&&ge.useMultisampledRTT(S)===!1?F=J.get(S).__webglMultisampledFramebuffer:Array.isArray(Qe)?F=Qe[Y]:F=Qe,M.copy(S.viewport),R.copy(S.scissor),z=S.scissorTest}else M.copy(_e).multiplyScalar(se).floor(),R.copy(ze).multiplyScalar(se).floor(),z=je;if(oe.bindFramebuffer(C.FRAMEBUFFER,F)&&X&&oe.drawBuffers(S,F),oe.viewport(M),oe.scissor(R),oe.setScissorTest(z),ve){let Ne=J.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ne.__webglTexture,Y)}else if(Ie){let Ne=J.get(S.texture),Be=N||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ne.__webglTexture,Y||0,Be)}U=-1},this.readRenderTargetPixels=function(S,N,Y,X,F,ve,Ie){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){oe.bindFramebuffer(C.FRAMEBUFFER,Ne);try{let Be=S.texture,Qe=Be.format,Ke=Be.type;if(!fe.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&Y>=0&&Y<=S.height-F&&C.readPixels(N,Y,X,F,qe.convert(Qe),qe.convert(Ke),ve)}finally{let Be=w!==null?J.get(w).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,X,F,ve,Ie){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){let Be=S.texture,Qe=Be.format,Ke=Be.type;if(!fe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-X&&Y>=0&&Y<=S.height-F){oe.bindFramebuffer(C.FRAMEBUFFER,Ne);let We=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,We),C.bufferData(C.PIXEL_PACK_BUFFER,ve.byteLength,C.STREAM_READ),C.readPixels(N,Y,X,F,qe.convert(Qe),qe.convert(Ke),0);let ot=w!==null?J.get(w).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,ot);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vd(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,We),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ve),C.deleteBuffer(We),C.deleteSync(vt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,Y=0){S.isTexture!==!0&&(Va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let X=Math.pow(2,-Y),F=Math.floor(S.image.width*X),ve=Math.floor(S.image.height*X),Ie=N!==null?N.x:0,Ne=N!==null?N.y:0;ge.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,Ie,Ne,F,ve),oe.unbindTexture()},this.copyTextureToTexture=function(S,N,Y=null,X=null,F=0){S.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,Y=null);let ve,Ie,Ne,Be,Qe,Ke,We,ot,vt,_t=S.isCompressedTexture?S.mipmaps[F]:S.image;Y!==null?(ve=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Ne=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Qe=Y.min.y,Ke=Y.isBox3?Y.min.z:0):(ve=_t.width,Ie=_t.height,Ne=_t.depth||1,Be=0,Qe=0,Ke=0),X!==null?(We=X.x,ot=X.y,vt=X.z):(We=0,ot=0,vt=0);let $e=qe.convert(N.format),ke=qe.convert(N.type),Re;N.isData3DTexture?(ge.setTexture3D(N,0),Re=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ge.setTexture2DArray(N,0),Re=C.TEXTURE_2D_ARRAY):(ge.setTexture2D(N,0),Re=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let Si=C.getParameter(C.UNPACK_ROW_LENGTH),ii=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Mt=C.getParameter(C.UNPACK_SKIP_PIXELS),Ti=C.getParameter(C.UNPACK_SKIP_ROWS),zt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,_t.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ke);let Ei=S.isDataArrayTexture||S.isData3DTexture,ft=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ft=J.get(S),Di=J.get(N),Ut=J.get(Ft.__renderTarget),sr=J.get(Di.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Ut.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let bi=0;bi<Ne;bi++)Ei&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J.get(S).__webglTexture,F,Ke+bi),S.isDepthTexture?(ft&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J.get(N).__webglTexture,F,vt+bi),C.blitFramebuffer(Be,Qe,ve,Ie,We,ot,ve,Ie,C.DEPTH_BUFFER_BIT,C.NEAREST)):ft?C.copyTexSubImage3D(Re,F,We,ot,vt+bi,Be,Qe,ve,Ie):C.copyTexSubImage2D(Re,F,We,ot,vt+bi,Be,Qe,ve,Ie);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ft?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Re,F,We,ot,vt,ve,Ie,Ne,$e,ke,_t.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Re,F,We,ot,vt,ve,Ie,Ne,$e,_t.data):C.texSubImage3D(Re,F,We,ot,vt,ve,Ie,Ne,$e,ke,_t):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,We,ot,ve,Ie,$e,ke,_t.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,We,ot,_t.width,_t.height,$e,_t.data):C.texSubImage2D(C.TEXTURE_2D,F,We,ot,ve,Ie,$e,ke,_t);C.pixelStorei(C.UNPACK_ROW_LENGTH,Si),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ii),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ti),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zt),F===0&&N.generateMipmaps&&C.generateMipmap(Re),oe.unbindTexture()},this.copyTextureToTexture3D=function(S,N,Y=null,X=null,F=0){return S.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,X=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),Va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,Y,X,F)},this.initRenderTarget=function(S){J.get(S).__webglFramebuffer===void 0&&ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ge.setTextureCube(S,0):S.isData3DTexture?ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ge.setTexture2DArray(S,0):ge.setTexture2D(S,0),oe.unbindTexture()},this.resetState=function(){L=0,b=0,w=null,oe.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}},C0=class xu{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ge(t),this.near=i,this.far=r}clone(){return new xu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yn=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},P0=class extends fi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=oi,h=oi,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gc=class extends St{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wa=new mt,vc=new mt,Jn=[],_c=new Ur,L0=new mt,Ya=new bt,Ja=new da,Sr=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wa),_c.copy(e.boundingBox).applyMatrix4(wa),this.boundingBox.union(_c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new da),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wa),Ja.copy(e.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),e.ray.intersectsSphere(Ja)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,wa),vc.multiplyMatrices(i,wa),Ya.matrixWorld=vc,Ya.raycast(e,Jn);for(let n=0,s=Jn.length;n<s;n++){let o=Jn[n];o.instanceId=a,o.object=this,t.push(o)}Jn.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new P0(new Float32Array(r*this.count),r,this.count,Bs,Fi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},U0=class extends _a{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xc=new mt,il=new Po,Zn=new da,Kn=new P,I0=class extends hi{constructor(e=new Wt,t=new U0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zn.copy(i.boundingSphere),Zn.applyMatrix4(r),Zn.radius+=a,e.ray.intersectsSphere(Zn)===!1)return;xc.copy(r).invert(),il.copy(e.ray).applyMatrix4(xc);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,p=u;d<p;d++){let g=l.getX(d);Kn.fromBufferAttribute(h,g),yc(Kn,g,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,p=u;d<p;d++)Kn.fromBufferAttribute(h,d),yc(Kn,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function yc(e,t,i,r,a,n,s){let o=il.distanceSqToPoint(e);if(o<i){let l=new P;il.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Tr=class extends fi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Ee:new P);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,r=[],a=[],n=[],s=new P,o=new mt;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new P)}a[0]=new P,n[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(kt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(kt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rl=class extends Hi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Ee){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},N0=class extends rl{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function al(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Qn=new P,nl=new al,sl=new al,ol=new al,D0=class extends Hi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Qn.subVectors(r[0],r[1]).add(r[0]),l=Qn);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Qn.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Qn),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),nl.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,g,v),sl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,g,v),ol.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,g,v)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),sl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),ol.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(nl.calc(o),sl.calc(o),ol.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function O0(e,t){let i=1-e;return i*i*t}function z0(e,t){return 2*(1-e)*e*t}function F0(e,t){return e*e*t}function Za(e,t,i,r){return O0(e,t)+z0(e,i)+F0(e,r)}function B0(e,t){let i=1-e;return i*i*i*t}function H0(e,t){let i=1-e;return 3*i*i*e*t}function V0(e,t){return 3*(1-e)*e*e*t}function k0(e,t){return e*e*e*t}function Ka(e,t,i,r,a){return B0(e,t)+H0(e,i)+V0(e,r)+k0(e,a)}var Sc=class extends Hi{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ka(e,r.x,a.x,n.x,s.x),Ka(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},G0=class extends Hi{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ka(e,r.x,a.x,n.x,s.x),Ka(e,r.y,a.y,n.y,s.y),Ka(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Hi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},W0=class extends Hi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Hi{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Za(e,r.x,a.x,n.x),Za(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},X0=class extends Hi{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Za(e,r.x,a.x,n.x),Za(e,r.y,a.y,n.y),Za(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Mc(s,o.x,l.x,h.x,c.x),Mc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:N0,CatmullRomCurve3:D0,CubicBezierCurve:Sc,CubicBezierCurve3:G0,EllipseCurve:rl,LineCurve:Tc,LineCurve3:W0,QuadraticBezierCurve:Ec,QuadraticBezierCurve3:X0,SplineCurve:bc}),j0=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ll[r.type]().fromJSON(r))}return this}},Er=class extends j0{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Tc(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ec(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Sc(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new bc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new rl(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wc=class yu extends Wt{constructor(t=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=kt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new P,d=new Ee,p=new P,g=new P,v=new P,m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=i;x++){let _=r+x*c*a,T=Math.sin(_),L=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*T,u.y=t[b].y,u.z=t[b].x*L,s.push(u.x,u.y,u.z),d.x=x/i,d.y=b/(t.length-1),o.push(d.x,d.y);let w=l[3*b+0]*T,U=l[3*b+1],E=l[3*b+0]*L;h.push(w,U,E)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let T=_+x*t.length,L=T,b=T+t.length,w=T+t.length+1,U=T+1;n.push(L,b,U),n.push(w,U,b)}this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yu(t.points,t.segments,t.phiStart,t.phiLength)}},q0=class Mu extends Wt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new P,c=new Ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mu(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$n=class Su extends Wt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],g=0,v=[],m=r/2,f=0;x(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(p,2));function x(){let T=new P,L=new P,b=0,w=(i-t)/r;for(let U=0;U<=n;U++){let E=[],M=U/n,R=M*(i-t)+t;for(let z=0;z<=a;z++){let O=z/a,Z=O*l+o,ie=Math.sin(Z),q=Math.cos(Z);L.x=R*ie,L.y=-M*r+m,L.z=R*q,u.push(L.x,L.y,L.z),T.set(ie,w,q).normalize(),d.push(T.x,T.y,T.z),p.push(O,1-M),E.push(g++)}v.push(E)}for(let U=0;U<a;U++)for(let E=0;E<n;E++){let M=v[E][U],R=v[E+1][U],z=v[E+1][U+1],O=v[E][U+1];(t>0||E!==0)&&(c.push(M,R,O),b+=3),(i>0||E!==n-1)&&(c.push(R,z,O),b+=3)}h.addGroup(f,b,0),f+=b}function _(T){let L=g,b=new Ee,w=new P,U=0,E=T===!0?t:i,M=T===!0?1:-1;for(let z=1;z<=a;z++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let R=g;for(let z=0;z<=a;z++){let O=z/a*l+o,Z=Math.cos(O),ie=Math.sin(O);w.x=E*ie,w.y=m*M,w.z=E*Z,u.push(w.x,w.y,w.z),d.push(0,M,0),b.x=Z*.5+.5,b.y=ie*.5*M+.5,p.push(b.x,b.y),g++}for(let z=0;z<a;z++){let O=L+z,Z=R+z;T===!0?c.push(Z,Z+1,O):c.push(Z+1,Z,O),U+=3}h.addGroup(f,U,T===!0?1:2),f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Su(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Y0=class Tu extends $n{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Tu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class extends Er{constructor(e){super(e),this.uuid=sa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Er().fromJSON(r))}return this}},J0={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Ac(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,p;if(r&&(n=ev(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let g=i;g<a;g+=i)u=e[g],d=e[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);p=Math.max(h-o,c-l),p=p!==0?32767/p:0}return Qa(n,s,i,o,l,p,0),s}};function Ac(e,t,i,r,a){let n,s;if(a===uv(e,t,i,r)>0)for(n=t;n<i;n+=r)s=Pc(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=Pc(n,e[n],e[n+1],s);return s&&es(s,s.next)&&(en(s),s=s.next),s}function Gr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(es(i,i.next)||Ct(i.prev,i,i.next)===0)){if(en(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Qa(e,t,i,r,a,n,s){if(!e)return;!s&&n&&nv(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?K0(e,r,a,n):Z0(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),en(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Q0(Gr(e),t,i),Qa(e,t,i,r,a,n,2)):s===2&&$0(e,t,i,r,a,n):Qa(Gr(e),t,i,r,a,n,1);break}}}function Z0(e){let t=e.prev,i=e,r=e.next;if(Ct(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,p=o>l?o>h?o:h:l>h?l:h,g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=p&&Aa(a,o,n,l,s,h,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K0(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Ct(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,f=hl(p,g,t,i,r),x=hl(v,m,t,i,r),_=e.prevZ,T=e.nextZ;for(;_&&_.z>=f&&T&&T.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Aa(o,c,l,u,h,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,T.x>=p&&T.x<=v&&T.y>=g&&T.y<=m&&T!==a&&T!==s&&Aa(o,c,l,u,h,d,T.x,T.y)&&Ct(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Aa(o,c,l,u,h,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;T&&T.z<=x;){if(T.x>=p&&T.x<=v&&T.y>=g&&T.y<=m&&T!==a&&T!==s&&Aa(o,c,l,u,h,d,T.x,T.y)&&Ct(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Q0(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!es(a,n)&&Rc(a,r,r.next,n)&&$a(a,n)&&$a(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),en(r),en(r.next),r=e=n),r=r.next}while(r!==e);return Gr(r)}function $0(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&lv(s,o)){let l=Cc(s,o);s=Gr(s,s.next),l=Gr(l,l.next),Qa(s,t,i,r,a,n,0),Qa(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function ev(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=Ac(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(ov(h));for(a.sort(tv),n=0;n<a.length;n++)i=iv(a[n],i);return i}function tv(e,t){return e.x-t.x}function iv(e,t){let i=rv(e,t);if(!i)return t;let r=Cc(i,e);return Gr(r,r.next),Gr(i,i.next)}function rv(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&Aa(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),$a(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&av(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function av(e,t){return Ct(e.prev,e,t.prev)<0&&Ct(t.next,e,e.next)<0}function nv(e,t,i,r){let a=e;do a.z===0&&(a.z=hl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,sv(a)}function sv(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function hl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ov(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Aa(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function lv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hv(e,t)&&($a(e,t)&&$a(t,e)&&cv(e,t)&&(Ct(e.prev,e,t.prev)||Ct(e,t.prev,t))||es(e,t)&&Ct(e.prev,e,e.next)>0&&Ct(t.prev,t,t.next)>0)}function Ct(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function es(e,t){return e.x===t.x&&e.y===t.y}function Rc(e,t,i,r){let a=is(Ct(e,t,i)),n=is(Ct(e,t,r)),s=is(Ct(i,r,e)),o=is(Ct(i,r,t));return!!(a!==n&&s!==o||a===0&&ts(e,i,t)||n===0&&ts(e,r,t)||s===0&&ts(i,e,r)||o===0&&ts(i,t,r))}function ts(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function is(e){return e>0?1:e<0?-1:0}function hv(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Rc(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function $a(e,t){return Ct(e.prev,e,e.next)<0?Ct(e,t,e.next)>=0&&Ct(e,e.prev,t)>=0:Ct(e,t,e.prev)<0||Ct(e,e.next,t)<0}function cv(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Cc(e,t){let i=new cl(e.i,e.x,e.y),r=new cl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Pc(e,t,i,r){let a=new cl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function en(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cl(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uv(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Ra=class Eu{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Eu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Lc(t),Uc(r,t);let s=t.length;i.forEach(Lc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Uc(r,i[l]);let o=J0.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Lc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Uc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var tn=class bu extends Wt{constructor(t=new Vi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:dv,_,T=!1,L,b,w,U;f&&(_=f.getSpacedPoints(c),T=!0,d=!1,L=f.computeFrenetFrames(c,!1),b=new P,w=new P,U=new P),d||(m=0,p=0,g=0,v=0);let E=o.extractPoints(h),M=E.shape,R=E.holes;if(!Ra.isClockWise(M)){M=M.reverse();for(let K=0,ue=R.length;K<ue;K++){let C=R[K];Ra.isClockWise(C)&&(R[K]=C.reverse())}}let z=Ra.triangulateShape(M,R),O=M;for(let K=0,ue=R.length;K<ue;K++){let C=R[K];M=M.concat(C)}function Z(K,ue,C){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ue,C)}let ie=M.length,q=z.length;function se(K,ue,C){let Se,he,fe,oe=K.x-ue.x,ye=K.y-ue.y,J=C.x-K.x,ge=C.y-K.y,A=oe*oe+ye*ye,y=oe*ge-ye*J;if(Math.abs(y)>Number.EPSILON){let I=Math.sqrt(A),G=Math.sqrt(J*J+ge*ge),ee=ue.x-ye/I,le=ue.y+oe/I,j=C.x-ge/G,ne=C.y+J/G,Te=((j-ee)*ge-(ne-le)*J)/(oe*ge-ye*J);Se=ee+oe*Te-K.x,he=le+ye*Te-K.y;let Ve=Se*Se+he*he;if(Ve<=2)return new Ee(Se,he);fe=Math.sqrt(Ve/2)}else{let I=!1;oe>Number.EPSILON?J>Number.EPSILON&&(I=!0):oe<-Number.EPSILON?J<-Number.EPSILON&&(I=!0):Math.sign(ye)===Math.sign(ge)&&(I=!0),I?(Se=-ye,he=oe,fe=Math.sqrt(A)):(Se=oe,he=ye,fe=Math.sqrt(A/2))}return new Ee(Se/fe,he/fe)}let Q=[];for(let K=0,ue=O.length,C=ue-1,Se=K+1;K<ue;K++,C++,Se++)C===ue&&(C=0),Se===ue&&(Se=0),Q[K]=se(O[K],O[C],O[Se]);let pe=[],_e,ze=Q.concat();for(let K=0,ue=R.length;K<ue;K++){let C=R[K];_e=[];for(let Se=0,he=C.length,fe=he-1,oe=Se+1;Se<he;Se++,fe++,oe++)fe===he&&(fe=0),oe===he&&(oe=0),_e[Se]=se(C[Se],C[fe],C[oe]);pe.push(_e),ze=ze.concat(_e)}for(let K=0;K<m;K++){let ue=K/m,C=p*Math.cos(ue*Math.PI/2),Se=g*Math.sin(ue*Math.PI/2)+v;for(let he=0,fe=O.length;he<fe;he++){let oe=Z(O[he],Q[he],Se);H(oe.x,oe.y,-C)}for(let he=0,fe=R.length;he<fe;he++){let oe=R[he];_e=pe[he];for(let ye=0,J=oe.length;ye<J;ye++){let ge=Z(oe[ye],_e[ye],Se);H(ge.x,ge.y,-C)}}}let je=g+v;for(let K=0;K<ie;K++){let ue=d?Z(M[K],ze[K],je):M[K];T?(w.copy(L.normals[0]).multiplyScalar(ue.x),b.copy(L.binormals[0]).multiplyScalar(ue.y),U.copy(_[0]).add(w).add(b),H(U.x,U.y,U.z)):H(ue.x,ue.y,0)}for(let K=1;K<=c;K++)for(let ue=0;ue<ie;ue++){let C=d?Z(M[ue],ze[ue],je):M[ue];T?(w.copy(L.normals[K]).multiplyScalar(C.x),b.copy(L.binormals[K]).multiplyScalar(C.y),U.copy(_[K]).add(w).add(b),H(U.x,U.y,U.z)):H(C.x,C.y,u/c*K)}for(let K=m-1;K>=0;K--){let ue=K/m,C=p*Math.cos(ue*Math.PI/2),Se=g*Math.sin(ue*Math.PI/2)+v;for(let he=0,fe=O.length;he<fe;he++){let oe=Z(O[he],Q[he],Se);H(oe.x,oe.y,u+C)}for(let he=0,fe=R.length;he<fe;he++){let oe=R[he];_e=pe[he];for(let ye=0,J=oe.length;ye<J;ye++){let ge=Z(oe[ye],_e[ye],Se);T?H(ge.x,ge.y+_[c-1].y,_[c-1].x+C):H(ge.x,ge.y,u+C)}}}te(),ae();function te(){let K=a.length/3;if(d){let ue=0,C=ie*ue;for(let Se=0;Se<q;Se++){let he=z[Se];W(he[2]+C,he[1]+C,he[0]+C)}ue=c+m*2,C=ie*ue;for(let Se=0;Se<q;Se++){let he=z[Se];W(he[0]+C,he[1]+C,he[2]+C)}}else{for(let ue=0;ue<q;ue++){let C=z[ue];W(C[2],C[1],C[0])}for(let ue=0;ue<q;ue++){let C=z[ue];W(C[0]+ie*c,C[1]+ie*c,C[2]+ie*c)}}r.addGroup(K,a.length/3-K,0)}function ae(){let K=a.length/3,ue=0;k(O,ue),ue+=O.length;for(let C=0,Se=R.length;C<Se;C++){let he=R[C];k(he,ue),ue+=he.length}r.addGroup(K,a.length/3-K,1)}function k(K,ue){let C=K.length;for(;--C>=0;){let Se=C,he=C-1;he<0&&(he=K.length-1);for(let fe=0,oe=c+m*2;fe<oe;fe++){let ye=ie*fe,J=ie*(fe+1),ge=ue+Se+ye,A=ue+he+ye,y=ue+he+J,I=ue+Se+J;ce(ge,A,y,I)}}}function H(K,ue,C){l.push(K),l.push(ue),l.push(C)}function W(K,ue,C){re(K),re(ue),re(C);let Se=a.length/3,he=x.generateTopUV(r,a,Se-3,Se-2,Se-1);me(he[0]),me(he[1]),me(he[2])}function ce(K,ue,C,Se){re(K),re(ue),re(Se),re(ue),re(C),re(Se);let he=a.length/3,fe=x.generateSideWallUV(r,a,he-6,he-3,he-2,he-1);me(fe[0]),me(fe[1]),me(fe[3]),me(fe[1]),me(fe[2]),me(fe[3])}function re(K){a.push(l[K*3+0]),a.push(l[K*3+1]),a.push(l[K*3+2])}function me(K){n.push(K.x),n.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return pv(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new ll[a.type]().fromJSON(a)),new bu(r,t.options)}},dv={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Ee(n,s),new Ee(o,l),new Ee(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],g=t[a*3+2],v=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Ee(s,1-l),new Ee(h,1-u),new Ee(d,1-g),new Ee(v,1-f)]:[new Ee(o,1-l),new Ee(c,1-u),new Ee(p,1-g),new Ee(m,1-f)]}};function pv(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var ul=class wu extends Wt{constructor(t=new Vi([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(n,3)),this.setAttribute("uv",new xt(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),p=d.shape,g=d.holes;Ra.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];Ra.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Ra.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){let x=p[m];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let m=0,f=v.length;m<f;m++){let x=v[m],_=x[0]+u,T=x[1]+u,L=x[2]+u;r.push(_,T,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return fv(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new wu(r,t.curveSegments)}};function fv(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var rn=class Au extends Wt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new P,d=new P,p=[],g=[],v=[],m=[];for(let f=0;f<=r;f++){let x=[],_=f/r,T=0;f===0&&s===0?T=.5/i:f===r&&l===Math.PI&&(T=-.5/i);for(let L=0;L<=i;L++){let b=L/i;u.x=-t*Math.cos(a+b*n)*Math.sin(s+_*o),u.y=t*Math.cos(s+_*o),u.z=t*Math.sin(a+b*n)*Math.sin(s+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+T,1-_),x.push(h++)}c.push(x)}for(let f=0;f<r;f++)for(let x=0;x<i;x++){let _=c[f][x+1],T=c[f][x],L=c[f+1][x],b=c[f+1][x+1];(f!==0||s>0)&&p.push(_,T,b),(f!==r-1||l<Math.PI)&&p.push(T,L,b)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Au(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ic=class Ru extends Wt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new P,u=new P,d=new P;for(let p=0;p<=r;p++)for(let g=0;g<=a;g++){let v=g/a*n,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(v),u.y=(t+i*Math.cos(m))*Math.sin(v),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let g=1;g<=a;g++){let v=(a+1)*p+g-1,m=(a+1)*(p-1)+g-1,f=(a+1)*(p-1)+g,x=(a+1)*p+g;s.push(v,m,x),s.push(m,f,x)}this.setIndex(s),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ru(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Qt=class extends _a{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mv=class extends Qt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function rs(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function gv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var as=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vv=class extends as{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case rh:a=e,s=2*t-i;break;case ah:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case rh:n=e,o=2*i-t;break;case ah:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),g=p*p,v=g*p,m=-u*v+2*u*g-u*p,f=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,x=(-1-d)*v+(1.5+d)*g+.5*p,_=d*v-d*g;for(let T=0;T!==s;++T)a[T]=m*n[h+T]+f*n[l+T]+x*n[o+T]+_*n[c+T];return a}},_v=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},xv=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ar=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _v(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sn:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sn;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&gv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===vo,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let g=t[c+p];if(g!==t[u+p]||g!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ar.prototype.TimeBufferType=Float32Array,ar.prototype.ValueBufferType=Float32Array,ar.prototype.DefaultInterpolation=go;var an=class extends ar{constructor(e,t,i){super(e,t,i)}};an.prototype.ValueTypeName="bool",an.prototype.ValueBufferType=Array,an.prototype.DefaultInterpolation=Sn,an.prototype.InterpolantFactoryMethodLinear=void 0,an.prototype.InterpolantFactoryMethodSmooth=void 0;var yv=class extends ar{};yv.prototype.ValueTypeName="color";var Mv=class extends ar{};Mv.prototype.ValueTypeName="number";var Sv=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Ri.slerpFlat(a,0,n,l-s,n,l,o);return a}},Nc=class extends ar{InterpolantFactoryMethodLinear(e){return new Sv(this.times,this.values,this.getValueSize(),e)}};Nc.prototype.ValueTypeName="quaternion",Nc.prototype.InterpolantFactoryMethodSmooth=void 0;var nn=class extends ar{constructor(e,t,i){super(e,t,i)}};nn.prototype.ValueTypeName="string",nn.prototype.ValueBufferType=Array,nn.prototype.DefaultInterpolation=Sn,nn.prototype.InterpolantFactoryMethodLinear=void 0,nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tv=class extends ar{};Tv.prototype.ValueTypeName="vector";var Ev=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},bv=new Ev,wv=class{constructor(e){this.manager=e!==void 0?e:bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wv.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dc=class extends hi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dl=new mt,Oc=new P,zc=new P,Av=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rv=class extends Av{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fc=class extends Dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new Rv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bc=class extends Dc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},pl="\\[\\]\\.:\\/",Cv=new RegExp("["+pl+"]","g"),fl="[^"+pl+"]",Pv="[^"+pl.replace("\\.","")+"]",Lv=/((?:WC+[\/:])*)/.source.replace("WC",fl),Uv=/(WCOD+)?/.source.replace("WCOD",Pv),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),Dv=new RegExp("^"+Lv+Uv+Iv+Nv+"$"),Ov=["material","materials","bones","map"],zv=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class Fa{constructor(t,i,r){this.path=i,this.parsedPath=r||Fa.parseTrackName(i),this.node=Fa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Fa.Composite(t,i,r):new Fa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(t){let i=Dv.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Ov.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Fa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=zv,Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray],Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1),Hc=new mt,Fv=class{constructor(e,t,i=0,r=1/0){this.ray=new Po(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,i=[]){return ml(e,this,i,t),i.sort(Vc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)ml(e[r],this,i,t);return i.sort(Vc),i}};function Vc(e,t){return e.distance-t.distance}function ml(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)ml(n[s],t,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var sn=new P;function _i(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;sn.copy(t),sn[r]=0,sn.normalize();let h=.5*s/(s+o),c=1-sn.angleTo(e)/l;return Math.sign(sn[i])===1?c*h:o/(s+o)+h+h*(1-c)}var kc=class extends yr{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let s=new P,o=new P,l=new P(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new P,g=.5/r;for(let v=0,m=0;v<h.length;v+=3,m+=2)switch(s.fromArray(h,v),o.copy(s),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[v+0]=l.x*Math.sign(s.x)+o.x*a,h[v+1]=l.y*Math.sign(s.y)+o.y*a,h[v+2]=l.z*Math.sign(s.z)+o.z*a,c[v+0]=o.x,c[v+1]=o.y,c[v+2]=o.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[m+0]=_i(p,o,"z","y",a,i),u[m+1]=1-_i(p,o,"y","z",a,t);break;case 1:p.set(-1,0,0),u[m+0]=1-_i(p,o,"z","y",a,i),u[m+1]=1-_i(p,o,"y","z",a,t);break;case 2:p.set(0,1,0),u[m+0]=1-_i(p,o,"x","z",a,e),u[m+1]=_i(p,o,"z","x",a,i);break;case 3:p.set(0,-1,0),u[m+0]=1-_i(p,o,"x","z",a,e),u[m+1]=1-_i(p,o,"z","x",a,i);break;case 4:p.set(0,0,1),u[m+0]=1-_i(p,o,"x","y",a,e),u[m+1]=1-_i(p,o,"y","x",a,t);break;case 5:p.set(0,0,-1),u[m+0]=_i(p,o,"x","y",a,e),u[m+1]=1-_i(p,o,"y","x",a,t);break}}};function gl(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new Wt,h=0;for(let c=0;c<e.length;++c){let u=e[c],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;n[p]===void 0&&(n[p]=[]),n[p].push(u.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(t){let p;if(i)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(i){let c=0,u=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+c);c+=e[d].attributes.position.count}l.setIndex(u)}for(let c in n){let u=Gc(n[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<s[c].length;++v)p.push(s[c][v][d]);let g=Gc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Gc(e){let t,i,r,a=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*i}let s=new t(n),o=new St(s,i,r),l=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let u=l/i;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<i;g++){let v=c.getComponent(d,g);o.setComponent(d+u,g,v)}}else s.set(c.array,l);l+=c.count*i}return a!==void 0&&(o.gpuType=a),o}function vl(e,t=1e-4){t=Math.max(t,Number.EPSILON);let i={},r=e.getIndex(),a=e.getAttribute("position"),n=r?r.count:a.count,s=0,o=Object.keys(e.attributes),l={},h={},c=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,_=o.length;x<_;x++){let T=o[x],L=e.attributes[T];l[T]=new L.constructor(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);let b=e.morphAttributes[T];b&&(h[T]||(h[T]=[]),b.forEach((w,U)=>{let E=new w.array.constructor(w.count*w.itemSize);h[T][U]=new w.constructor(E,w.itemSize,w.normalized)}))}let p=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=p*v;for(let x=0;x<n;x++){let _=r?r.getX(x):x,T="";for(let L=0,b=o.length;L<b;L++){let w=o[L],U=e.getAttribute(w),E=U.itemSize;for(let M=0;M<E;M++)T+=`${~~(U[u[M]](_)*v+m)},`}if(T in i)c.push(i[T]);else{for(let L=0,b=o.length;L<b;L++){let w=o[L],U=e.getAttribute(w),E=e.morphAttributes[w],M=U.itemSize,R=l[w],z=h[w];for(let O=0;O<M;O++){let Z=u[O],ie=d[O];if(R[ie](s,U[Z](_)),E)for(let q=0,se=E.length;q<se;q++)z[q][ie](s,E[q][Z](_))}}i[T]=s,c.push(s),s++}}let f=e.clone();for(let x in e.attributes){let _=l[x];if(f.setAttribute(x,new _.constructor(_.array.slice(0,s*_.itemSize),_.itemSize,_.normalized)),x in h)for(let T=0;T<h[x].length;T++){let L=h[x][T];f.morphAttributes[x][T]=new L.constructor(L.array.slice(0,s*L.itemSize),L.itemSize,L.normalized)}}return f.setIndex(c),f}var De="#101010",Fe="#f4f3ee",on='"DT Punk", Impact, sans-serif',_l='"Inter Tight", "Arial Black", Arial, sans-serif',Bv=(e,t,i)=>Math.max(t,Math.min(i,e)),Wc=()=>{let e=document.createElement("canvas");return e.width=e.height=512,e},Hv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function It(e,t,i){e.beginPath(),t.forEach(([r,a],n)=>n?e.lineTo(r,a):e.moveTo(r,a)),e.closePath(),i&&(e.fillStyle=i,e.fill())}function Xt(e,t,i,r,a,n,s){e.beginPath(),e.roundRect(t,i,r,a,n),s&&(e.fillStyle=s,e.fill())}function wt(e,t,i,r,a){e.beginPath(),e.arc(t,i,r,0,Math.PI*2),e.fillStyle=a,e.fill()}function Ca(e,t,i,r,a,n=128,s=128){let o=[];for(let l=0;l<t*2;l++){let h=l/(t*2)*Math.PI*2-Math.PI/2,c=l%2?r:i;o.push([n+Math.cos(h)*c,s+Math.sin(h)*c])}It(e,o,a)}function jt(e,t,{x:i=128,y:r=128,width:a=190,size:n=60,color:s=De,font:o=_l,weight:l=900,gap:h=1,stroke:c=null,strokeWidth:u=0}={}){let d=n,p=()=>{e.font=`${l} ${d}px ${o}`};for(p();d>10&&Math.max(...t.map(v=>e.measureText(v).width))>a;)d-=1,p();e.textAlign="center",e.textBaseline="middle";let g=d*h;return t.forEach((v,m)=>{let f=r+(m-(t.length-1)/2)*g;c&&(e.lineJoin="round",e.lineWidth=u,e.strokeStyle=c,e.strokeText(v,i,f)),e.fillStyle=s,e.fillText(v,i,f)}),d}function Xc(e,t,i,r,a,n,{font:s=_l,weight:o=900,spacing:l=1.16,bottom:h=!1,cx:c=128,cy:u=128}={}){e.save(),e.font=`${o} ${a}px ${s}`,e.fillStyle=n,e.textAlign="center",e.textBaseline="middle";let d=[...t],p=d.map(m=>e.measureText(m).width*l),g=p.reduce((m,f)=>m+f,0),v=r+(h?g/2/i:-g/2/i);d.forEach((m,f)=>{let x=p[f]/2/i;v+=h?-x:x,e.save(),e.translate(c+Math.cos(v)*i,u+Math.sin(v)*i),e.rotate(h?v-Math.PI/2:v+Math.PI/2),e.fillText(m,0,0),e.restore(),v+=h?-x:x}),e.restore()}function xl(e,t,i,{angle:r=.55,step:a=7,weight:n=.62,from:s=-.15}={}){e.save(),t(),e.clip(),e.translate(128,128),e.rotate(r),e.fillStyle=i;for(let o=-200;o<200;o+=a){let l=Math.round(o/a)%2?a/2:0;for(let h=-200;h<200;h+=a){let c=Bv((h+l)/230+o/420+.5+s,0,1),u=c*a*n;u<.45||(e.beginPath(),e.arc(h+l,o,u,0,7),e.fill())}}e.restore()}function ns(e,t,i,r,a){let n=[];for(let s=0;s<10;s++){let o=s*Math.PI/5-Math.PI/2,l=s%2?r*.42:r;n.push([t+Math.cos(o)*l,i+Math.sin(o)*l])}It(e,n,a)}function Vv(e,t,i,r,a,n){e.save(),e.translate(t,i),e.scale(r,r),e.beginPath(),e.roundRect(-30,-36,60,50,22),e.fillStyle=a,e.fill(),e.fillRect(-17,8,34,22),wt(e,-13,-8,10,n),wt(e,13,-8,10,n),It(e,[[0,2],[-5,12],[5,12]],n),e.fillStyle=n;for(let s=-1;s<2;s++)e.fillRect(s*9-1.2,18,2.4,12);e.restore()}function kv(e,t,i,r,a,n,s){e.fillStyle=n;for(let o=0;o<r;){let l=1+s()*3;e.fillRect(t+o,i,l,a),o+=l+1+s()*3}}var jc=(e,t,i,r,a,n,s,o=14)=>{e.save(),e.beginPath(),e.rect(t,i,r,a),e.clip(),e.fillStyle=n,e.fillRect(t,i,r,a),e.fillStyle=s;for(let l=-a;l<r+a;l+=o*2)It(e,[[t+l,i+a],[t+l+o,i+a],[t+l+o+a,i],[t+l+a,i]],s);e.restore()};function br(e){let t=/rgb\((\d+),(\d+),(\d+)\)/.exec(e);return t?+t[1]*.3+ +t[2]*.59+ +t[3]*.11>140?De:Fe:e===De?Fe:De}var Gv={ask(e,t){Xt(e,26,40,204,140,34,t),It(e,[[70,170],[58,226],[124,172]],t),jt(e,["ASK","DEN"],{y:110,size:62,color:br(t),font:on,weight:400})},bandaid(e,t){e.save(),e.translate(128,112),e.rotate(-.5),e.translate(-128,-128),Xt(e,18,84,220,88,44,t),Xt(e,88,84,80,88,4,Fe);for(let[i,r]of[[104,106],[128,106],[152,106],[104,150],[128,150],[152,150],[116,128],[140,128]])wt(e,i,r,5,De);e.restore(),jt(e,["OUCH"],{y:222,size:44,font:on,weight:400,color:Fe})},camera(e,t){Xt(e,28,76,200,130,16,De),Xt(e,86,52,70,34,8,De),wt(e,128,142,48,Fe),wt(e,128,142,34,De),wt(e,116,130,9,Fe),wt(e,200,98,9,t)},file(e,t){It(e,[[60,26],[160,26],[200,66],[200,230],[60,230]],Fe),It(e,[[160,26],[200,66],[160,66]],"#9c9c98"),jt(e,["FINAL","FINAL","v7"],{y:148,width:124,size:40,color:t===Fe?De:t,gap:1.1})},cursor(e,t){Ca(e,12,112,88,t),e.save(),e.translate(92,58),e.scale(2.1,2.1),It(e,[[0,0],[0,54],[14,42],[24,62],[34,57],[24,38],[42,38]],De),e.lineWidth=2.4,e.strokeStyle=Fe,e.stroke(),e.restore()},receipt(e,t){let i=[[52,22],[204,22]];for(let r=0;r<=8;r++)i.push([204-r*19,232-(r%2?14:0)]);It(e,i,Fe),e.fillStyle="#7d7d79";for(let r=0;r<4;r++)e.fillRect(70,48+r*22,r%2?76:116,8);jt(e,["$$$"],{y:176,size:62,color:t===Fe?De:t})},bonjour(e,t){e.beginPath(),e.ellipse(128,118,112,86,0,0,7),e.fillStyle=Fe,e.fill(),It(e,[[176,186],[214,236],[136,200]],Fe),jt(e,["BONJOUR!"],{y:118,width:186,size:56,color:t===Fe?De:t,font:on,weight:400})},root(e){Xt(e,24,44,208,168,8,De),e.lineWidth=12,e.lineCap="round",e.lineJoin="round",e.strokeStyle=Fe,e.beginPath(),e.moveTo(52,132),e.lineTo(76,118),e.lineTo(104,182),e.lineTo(130,76),e.lineTo(204,76),e.stroke(),jt(e,["x"],{y:130,width:60,size:60,color:Fe,font:on,weight:400})},sun(e,t){Ca(e,14,118,84,t),wt(e,128,128,70,Fe),Xt(e,66,100,54,36,12,De),Xt(e,136,100,54,36,12,De),e.fillRect(114,108,28,6),e.lineWidth=7,e.strokeStyle=De,e.lineCap="round",e.beginPath(),e.arc(128,150,24,.25,Math.PI-.25),e.stroke()},wrench(e,t){Ca(e,10,114,92,t),e.save(),e.translate(128,128),e.rotate(.78),Xt(e,-16,-40,32,130,12,De),wt(e,0,-56,38,De),e.fillStyle=t,e.fillRect(-13,-100,26,46),e.restore()},eraser(e,t){e.save(),e.translate(128,128),e.rotate(-.42),Xt(e,-92,-48,184,96,12,Fe),e.fillStyle=t===Fe?De:t,e.fillRect(-24,-48,116,96),e.restore(),jt(e,["CTRL+Z"],{width:150,size:36,color:De})},pencil(e,t){e.save(),e.translate(128,128),e.rotate(-.78),e.fillStyle=t,e.fillRect(-84,-22,136,44),e.fillStyle=De,e.fillRect(-112,-22,28,44),It(e,[[52,-22],[100,0],[52,22]],Fe),It(e,[[84,-7],[100,0],[84,7]],De),e.restore()},car(e,t){Xt(e,22,118,212,64,22,t),It(e,[[66,122],[96,72],[168,72],[198,122]],t),It(e,[[86,118],[104,86],[128,86],[128,118]],De),It(e,[[138,118],[138,86],[162,86],[180,118]],De),wt(e,78,184,24,De),wt(e,180,184,24,De),wt(e,78,184,9,Fe),wt(e,180,184,9,Fe)},house(e,t){It(e,[[128,30],[234,124],[22,124]],t),e.fillStyle=Fe,e.fillRect(52,122,152,100),e.fillStyle=De,e.fillRect(112,156,38,66),e.fillRect(66,142,32,32),e.fillRect(164,142,28,32)},nodes(e,t){Xt(e,26,26,204,204,26,De),e.lineWidth=7,e.strokeStyle=Fe,e.beginPath(),e.moveTo(74,80),e.bezierCurveTo(140,70,110,180,182,176),e.moveTo(74,80),e.bezierCurveTo(130,100,150,70,184,86),e.moveTo(72,180),e.bezierCurveTo(120,180,130,90,184,86),e.stroke();for(let[i,r]of[[74,80],[72,180],[184,86],[182,176]])wt(e,i,r,18,t)},fork(e,t){wt(e,128,128,112,Fe),e.beginPath(),e.arc(128,128,76,0,7),e.lineWidth=8,e.strokeStyle=t===Fe?"#b5b5b1":t,e.stroke(),e.fillStyle=De,e.fillRect(84,66,8,44),e.fillRect(98,66,8,44),e.fillRect(112,66,8,44),Xt(e,84,106,36,22,10,De),e.fillRect(96,124,12,70),e.beginPath(),e.ellipse(166,96,15,34,0,0,7),e.fill(),e.fillRect(160,120,12,74)},scissors(e,t){Ca(e,18,118,98,t),e.save(),e.translate(128,128),e.rotate(.2),e.strokeStyle=De,e.lineWidth=15,e.lineCap="round",e.beginPath(),e.moveTo(-34,50),e.lineTo(58,-72),e.moveTo(34,50),e.lineTo(-58,-72),e.stroke(),e.lineWidth=12,e.beginPath(),e.arc(-44,68,25,0,7),e.moveTo(69,68),e.arc(44,68,25,0,7),e.stroke(),e.restore()},wave(e,t){Xt(e,22,62,212,132,66,De),[28,58,92,46,76,34,54,22].forEach((i,r)=>Xt(e,52+r*21.5,128-i/2,11,i,5.5,r%3===2?t:Fe))},mug(e,t){e.save(),e.translate(112,132),e.rotate(-.09),e.lineWidth=22,e.strokeStyle=De,e.beginPath(),e.ellipse(74,14,40,44,.16,0,7),e.stroke(),e.beginPath(),e.moveTo(-92,-76),e.quadraticCurveTo(-86,40,-66,88),e.quadraticCurveTo(-4,108,60,84),e.quadraticCurveTo(84,20,80,-92),e.closePath(),e.fillStyle=Fe,e.fill(),e.save(),e.clip(),e.beginPath(),e.moveTo(-110,-110),e.lineTo(110,-110),e.lineTo(110,22),e.bezierCurveTo(70,18,66,30,60,52),e.bezierCurveTo(56,74,40,74,38,50),e.bezierCurveTo(36,26,20,22,2,26),e.bezierCurveTo(-12,30,-14,44,-24,44),e.bezierCurveTo(-36,44,-32,24,-50,22),e.lineTo(-110,18),e.closePath(),e.fillStyle=De,e.fill(),e.restore(),e.beginPath(),e.ellipse(-6,-84,88,22,-.09,0,7),e.fillStyle=Fe,e.fill(),e.beginPath(),e.ellipse(-6,-84,72,14,-.09,0,7),e.fillStyle=t===Fe?"#8a8a86":t,e.fill(),e.restore()},bot(e,t){Xt(e,40,62,176,152,28,Fe),e.fillStyle=De,e.fillRect(122,28,12,38),wt(e,128,26,12,t===Fe?De:t),wt(e,94,124,18,De),wt(e,162,124,18,De),e.fillStyle=De,e.fillRect(88,172,80,12)}};function Wv(e,t,i,r,a){let n=r===Fe?"#cfcfca":r;wt(e,128,128,122,De),wt(e,128,128,86,n),xl(e,()=>{e.beginPath(),e.arc(128,128,86,0,7)},De,{step:6.5,weight:.5,angle:.7,from:-.22}),e.lineWidth=2,e.strokeStyle=Fe,e.beginPath(),e.arc(128,128,117,0,7),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(128,128,89,0,7),e.stroke();let[s,o]=i;Xc(e,s,103,-Math.PI/2,19,Fe),Xc(e,o,103,Math.PI/2,15,Fe,{bottom:!0}),ns(e,22,128,8,Fe),ns(e,234,128,8,Fe),e.save(),e.translate(128,128),e.rotate((a()-.5)*.24),e.scale(.56,.56),e.translate(-128,-128),Gv[t](e,r===Fe?"#8a8a86":r),e.restore()}var Pa=(e,t)=>{let i=[];for(let r of e.split(" ")){let a=i[i.length-1];a&&`${a} ${r}`.length<=t?i[i.length-1]=`${a} ${r}`:i.push(r)}return i},qc=[(e,t,i,r)=>{let a=i===Fe?Fe:i,n=br(a);Ca(e,18,122,98,De,133,134),Ca(e,18,118,94,a),xl(e,()=>{let s=[];for(let o=0;o<36;o++){let l=o/36*Math.PI*2-Math.PI/2,h=o%2?94:118;s.push([128+Math.cos(l)*h,128+Math.sin(l)*h])}It(e,s)},n===De?"rgba(0,0,0,.72)":"rgba(255,255,255,.5)",{step:7,weight:.52}),e.save(),e.translate(128,128),e.rotate(-.1+r()*.1),e.translate(-128,-128),jt(e,Pa(t,8),{width:164,size:66,y:126,color:n,gap:1.02,stroke:n===De?Fe:De,strokeWidth:6}),e.restore(),jt(e,["NOT RATED"],{y:200,width:90,size:13,color:n})},(e,t,i,r)=>{let a=i===Fe?De:i;e.save(),e.translate(128,128),e.rotate(-.12),e.translate(-128,-128),e.beginPath(),e.roundRect(8,58,240,140,10),e.fillStyle=Fe,e.fill();for(let[n,s]of[[8,128],[248,128]])e.save(),e.globalCompositeOperation="destination-out",wt(e,n,s,15,"#000"),e.restore();e.fillStyle=a,e.fillRect(16,66,224,25),jt(e,["ADMIT ONE"],{y:79,width:200,size:18,color:br(a)===De?De:Fe,weight:800});for(let n=95;n<190;n+=8)e.fillStyle="#8c8c88",e.fillRect(190,n,2.4,4.4);jt(e,Pa(t,11),{x:102,y:136,width:158,size:42,color:De,gap:1.05}),kv(e,198,100,40,62,De,r),jt(e,["N\xBA 00"+(10+Math.floor(r()*89))],{x:218,y:176,width:40,size:12,color:De}),e.restore()},(e,t,i)=>{let r=i===Fe?"#cfcfca":i;e.save(),e.translate(128,128),e.rotate(.08),e.translate(-128,-128),Xt(e,6,44,244,168,12,De),jc(e,14,52,228,26,r,De),jc(e,14,178,228,26,r,De),It(e,[[46,96],[62,124],[30,124]],r),jt(e,["!"],{x:46,y:113,size:22,color:br(r)}),jt(e,["WARNING"],{x:146,y:98,width:150,size:30,color:r,weight:900}),jt(e,Pa(t,13),{x:128,y:146,width:214,size:38,color:Fe,gap:1.05}),e.restore()},(e,t,i,r)=>{let a=Pa(t,9),n=i===Fe?"#cfcfca":i,s=[[_l,900],[on,400],['Georgia, "Times New Roman", serif',700]],o=a.length,l=Math.min(64,190/o),h=0;a.forEach((c,u)=>{let d=c.split(" "),p=128+(u-(o-1)/2)*l,g=d.map((x,_)=>{let[T,L]=s[(h+_)%s.length];return e.font=`${L} ${l*.62}px ${T}`,e.measureText(x).width+18}),v=g.reduce((x,_)=>x+_,0),m=Math.min(1,226/v),f=128-v*m/2;d.forEach((x,_)=>{let[T,L]=s[h%s.length],b=[De,Fe,n,Fe][h%4];h++,e.save();let w=f+g[_]*m/2;e.translate(w,p+(r()-.5)*6),e.rotate((r()-.5)*.16);let U=g[_]*m/2,E=l*.47,M=[];for(let R=0;R<=10;R++)M.push([-U+R/10*U*2,-E+(r()-.5)*3.4]);for(let R=0;R<=10;R++)M.push([U-R/10*U*2,E+(r()-.5)*3.4]);It(e,M,b),jt(e,[x],{x:0,y:1,width:g[_]*m-10,size:l*.62,color:br(b),font:T,weight:L}),e.restore(),f+=g[_]*m})})},(e,t,i,r)=>{let a=i===Fe?"#cfcfca":i;wt(e,128,118,104,De),wt(e,128,118,96,a),xl(e,()=>{e.beginPath(),e.arc(128,118,96,0,7)},br(a)===De?"rgba(0,0,0,.6)":"rgba(255,255,255,.45)",{step:6,weight:.55,angle:-.5}),Vv(e,128,70,1.05,Fe,De),ns(e,52,70,13,Fe),ns(e,204,70,13,Fe);let n=Pa(t,12),s=n.length>1?74:54;It(e,[[6,150-s/2+12],[38,150-s/2+12],[38,150+s/2+12],[6,150+s/2+12],[20,162]],De),It(e,[[250,150-s/2+12],[218,150-s/2+12],[218,150+s/2+12],[250,150+s/2+12],[236,162]],De),Xt(e,26,150-s/2,204,s,3,Fe),e.strokeStyle=De,e.lineWidth=3,e.strokeRect(31,150-s/2+5,194,s-10),jt(e,n,{y:150,width:180,size:44,color:De,gap:1.04})}],Yc=["$2.99","1 NIGHT","$0.99","NEW","REWIND","50\xA2","STAFF PICK","2 FOR 1"];function Xv(e,t,i){let r=i===Fe?Fe:i;wt(e,128,128,116,r),e.lineWidth=5,e.strokeStyle=br(r),e.setLineDash([3,9]),e.lineCap="round",e.beginPath(),e.arc(128,128,100,0,7),e.stroke(),e.setLineDash([]),jt(e,Pa(t,6),{width:170,size:84,color:br(r),gap:.98})}var jv={portfolio:["ask","MAKE THE LOGO BIGGER",["APPROVED BY NOBODY","NO REVISIONS"]],human:["ask","ASK YOUR CLINICIAN",["NOT MEDICAL ADVICE","DRINK SOME WATER"]],lopsided:["mug","HANDLE WITH CARE",["PERFECTLY CROOKED","FIRED TWICE"]],basepoint:["bandaid","TAKE YOUR VITAMINS",["DOCTOR NOT INCLUDED","SHAKE WELL"]],"street-observations":["camera","SAY CHEESE",["NO FLASH NO MERCY","SHOT ON THE RUN"]],template:["file","BE KIND REWIND",["FINAL FINAL FINAL","DO NOT OVERWRITE"]],prime:["cursor","ONE MORE CLICK",["ADD TO CART OR ELSE","NO REFUNDS"]],sabsus:["receipt","CA-CHING!",["CASH ONLY FOREVER","KEEP THE CHANGE"]],janna:["bonjour","MERCI BEAUCOUP",["LE\xC7ON NUM\xC9RO UN","R\xC9P\xC9TEZ"]],"root-framer":["root","SHOW YOUR WORK",["MATH IS PUNK","NO CALCULATORS"]],sunfreaks:["sun","WEAR SUNSCREEN",["SPF 50 FOREVER","STAY WEIRD"]],airtexno:["wrench","IT WORKS ON MY MACHINE",["HAVE YOU TRIED RESTARTING","SERVICE DUE"]],"concept-undo-studio":["eraser","NEW RELEASE",["NOTHING IS PERMANENT","CTRL+Z"]],"concept-root-square-explorations":["pencil","STILL A SKETCH",["DO NOT ERASE","DRAFT 41"]],"concept-al-futtaim-themes":["car","CAN IT POP MORE?",["CHECK ENGINE LIGHT","NO PARKING"]],"sabsus-platform":["fork","ORDER UP!",["THE KITCHEN IS OPEN","TABLE 12"]],mortgage:["house","SWEET LOAN",["INTEREST NOT INCLUDED","SIGN HERE"]],node:["nodes","IF THIS THEN WHY",["ALL WIRED UP","DO NOT UNPLUG"]],restaurant:["fork","TABLE FOR TWO",["NO SUBSTITUTIONS","TIP YOUR WAITER"]],wallet:["scissors","BAD HAIR DAY",["JUST THE ENDS PLEASE","WALK-INS OK"]],wave:["wave","TURN IT UP",["LOUD IS A FEATURE","NO SKIPPING"]],"experiment-chat-portfolio":["bot","NOT A BOT",["ASK ME ANYTHING","BEEP BOOP"]]};function qv(e,t){let i=Wc(),r=i.getContext("2d"),a=14;for(let s=0;s<32;s++){let o=s/32*Math.PI*2;r.drawImage(e,Math.cos(o)*a,Math.sin(o)*a)}r.globalCompositeOperation="source-in",r.fillStyle=Fe,r.fillRect(0,0,512,512),r.globalCompositeOperation="source-over",r.drawImage(e,0,0),r.globalCompositeOperation="source-atop";for(let s=0;s<1500;s++){r.globalAlpha=.08+t()*.3,r.fillStyle=t()<.5?"#000":"#fff";let o=.6+t()*t()*3;r.fillRect(t()*512,t()*512,o,o)}r.strokeStyle="#fff";for(let s=0;s<16;s++){r.globalAlpha=.12+t()*.3,r.lineWidth=.6+t()*.9;let o=t()*512,l=t()*512,h=-.7+t()*.4,c=30+t()*140;r.beginPath(),r.moveTo(o,l),r.lineTo(o+Math.cos(h)*c,l+Math.sin(h)*c),r.stroke()}for(let s=0;s<90;s++){let o=t()*7,l=512*(.36+t()*.14);r.globalAlpha=.2+t()*.5,r.fillStyle=Fe,r.fillRect(512/2+Math.cos(o)*l,512/2+Math.sin(o)*l,1+t()*5,1+t()*3)}r.globalAlpha=.13;let n=r.createLinearGradient(512*.1,0,512*.72,512*.9);return n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.46,"rgba(255,255,255,1)"),n.addColorStop(.6,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,512,512),r.globalAlpha=1,r.globalCompositeOperation="source-over",i}function yl(e,t){let i=Wc(),r=Hv(t),a=i.getContext("2d");return a.scale(2,2),e(a,r),qv(i,r)}function Jc(e){let t=document.createElement("canvas");t.width=t.height=12;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0,12,12);let r=i.getImageData(0,0,12,12).data,a=0,n=null;for(let o=0;o<r.length;o+=4){let l=r[o],h=r[o+1],c=r[o+2],u=Math.max(l,h,c),d=u-Math.min(l,h,c);d>a&&u>50&&(a=d,n=[l,h,c])}if(a<60)return null;let s=238/Math.max(...n);return`rgb(${n.map(o=>Math.round(o*s)).join(",")})`}function Zc(e,t=0,i=null){let r=jv[e];if(!r)return[];let[a,n,s]=r,o=i||Fe,l=t*131+7;return[yl((h,c)=>qc[t%qc.length](h,n,o,c),l),yl((h,c)=>Wv(h,a,s,o,c),l+1),yl(h=>Xv(h,Yc[t%Yc.length],o),l+2)]}var Ui=16,La=48,ss=[3,11,9,8,7],Ml=ss.reduce((e,t)=>e+t,0),ln=22,Sl=2,Ua=5,Wr=Ml*Ui,Yv=ln*La,hn=Wr*Ua+Yv,Jt=()=>new P,Ii=e=>e*e*(3-2*e),Jv=e=>Math.max(0,Math.min(1,e));function Zv(e,t){let i=hn*Sl,r=new Float32Array(i*3),a=new Float32Array(i*3),n=new Float32Array(i*4),s=new Wt,o=new St(r,3).setUsage(_o),l=new St(a,3).setUsage(_o),h=new St(n,4).setUsage(_o);s.setAttribute("position",o),s.setAttribute("normal",l),s.setAttribute("aG",h);let c=[],u=(ae,k,H)=>{for(let W=0;W<k-1;W++)for(let ce=0;ce<H;ce++){let re=ae+W*H+ce,me=ae+W*H+(ce+1)%H,K=re+H,ue=me+H;c.push(re,me,K,me,ue,K)}};for(let ae=0;ae<Sl;ae++){let k=ae*hn;for(let H=0;H<Ua;H++)u(k+H*Wr,Ml,Ui);u(k+Ua*Wr,ln,La)}s.setIndex(c);let d={value:0},p=new Qt({color:1184278,roughness:.5,metalness:0,envMap:e,envMapIntensity:1.65}),g=t(.1);p.onBeforeCompile=(ae,k)=>{g(ae,k),ae.uniforms.uRubber=d,ae.vertexShader=ae.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aG;varying vec4 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vG = aG;`).replace("vBoneY = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;","vBoneY = (modelMatrix * vec4(transformed, 1.)).y;"),ae.fragmentShader=ae.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRubber;varying vec4 vG;
float gh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
float line(float d,float w){return 1.-smoothstep(w*.5,w,abs(d));}
// x: across the part (finger: -.5 to .5 with the top at 0; back of the hand: -1 to 1). y: how far along, in the units of the scene.
// z: nearness to a joint. w: 1 on a finger, 0 on the hand. Height is what catches the light; ink is where it goes dark; thread is pale stitching.
void gloveSurface(out float height,out float ink,out float thread){
 float x=vG.x,y=vG.y,joint=vG.z,finger=vG.w;
 vec2 uv=vec2(x*(finger>.5?2.:3.2),y);
 // Pebbled hide: broad, soft bumps with fine pores in them. Enough to break up the highlight, not enough to read as cloth.
 float grain=gn(uv*13.)*.62+gn(uv*29.)*.28+gn(uv*71.)*.1;
 height=(grain-.5)*.012*(1.-uRubber);
 ink=(1.-smoothstep(.3,.52,grain))*.12*(1.-uRubber);
 thread=0.;
 float top=1.-smoothstep(.2,.34,abs(x));
 // Creases over the joints: where the skin of the glove folds when the finger bends.
 float folds=sin(y*(31.+uRubber*5.)+x*4.);
 float crease=step(.5,finger)*smoothstep(.25,.95,joint)*top;
 height-=crease*smoothstep(.15,1.,folds)*(.014+uRubber*.01);
 ink+=crease*smoothstep(.7,1.,folds)*(.32-uRubber*.16);
 if(finger>.5){
  // A seam down each side of the finger, with the thread beside it. Rubber is dipped, so it has neither.
  float seam=line(abs(x)-.27,.016);
  float dash=step(.42,fract(y*11.));
  height-=seam*.05*(1.-uRubber);
  ink+=seam*.75*(1.-uRubber);
  thread=line(abs(x)-.235,.012)*dash*(1.-uRubber);
 }else{
  // The back of the hand. A stitched panel over the knuckles, three points of stitching towards the wrist, and a strap at the wrist.
  float at=y/max(vG.z,.001);
  float panel=smoothstep(.62,.64,at)*smoothstep(.985,.965,at)*(1.-smoothstep(.86,.9,abs(x)));
  float edge=max(line(at-.63,.012),line(at-.975,.012))*(1.-smoothstep(.84,.9,abs(x)))+line(abs(x)-.87,.018)*smoothstep(.6,.64,at)*smoothstep(1.,.96,at);
  height+=panel*.03*(1.-uRubber);
  ink+=edge*.55*(1.-uRubber);
  thread+=(max(line(at-.645,.007),line(at-.96,.007))*(1.-smoothstep(.8,.86,abs(x)))+line(abs(x)-.83,.012)*smoothstep(.65,.66,at)*smoothstep(.96,.95,at))*step(.4,fract((abs(x)*2.2+y)*5.2))*(1.-uRubber);
  for(int i=-1;i<=1;i++){
   float px=float(i)*.46;
   float p=line(x-px,.012)*smoothstep(.2,.26,at)*smoothstep(.62,.56,at);
   height-=p*.02*(1.-uRubber);
   ink+=p*.5*(1.-uRubber);
   thread+=line(x-px-.035,.009)*step(.45,fract(y*9.))*smoothstep(.22,.26,at)*smoothstep(.61,.57,at)*(1.-uRubber);
  }
  float strap=smoothstep(.07,.075,at)*smoothstep(.2,.195,at);
  height+=strap*.05;
  ink+=max(line(at-.075,.008),line(at-.195,.008))*.8;
  thread+=max(line(at-.09,.005),line(at-.182,.005))*step(.4,fract(x*16.))*(1.-uRubber);
 }
 thread=min(thread,1.);
}
`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 float gH,gI,gT;gloveSurface(gH,gI,gT);
 roughnessFactor=mix(mix(.4,.54,gI),.18,uRubber);`).replace("#include <color_fragment>",`#include <color_fragment>
 float gH0,gI0,gT0;gloveSurface(gH0,gI0,gT0);
 diffuseColor.rgb*=1.-min(gI0,.9);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.44,.4),gT0*.85);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {
  float gH1,gI1,gT1;gloveSurface(gH1,gI1,gT1);
  vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);
  float hx=dFdx(gH1),hy=dFdy(gH1);
  vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);
  float det=dot(dpx,r1);
  vec3 grad=sign(det)*(hx*r1+hy*r2);
  normal=normalize(abs(det)*normal-grad);
 }`)};let v=new bt(s,p);v.frustumCulled=!1,v.visible=!1;let m=Jt(),f=Jt(),x=Jt(),_=Jt(),T=Jt(),L=Jt(),b=Jt(),w=Jt(),U=Jt(),E=Jt(),M=Jt(),R=(ae,k,H,W,ce,re)=>{r[ae*3]=k.x,r[ae*3+1]=k.y,r[ae*3+2]=k.z,n[ae*4]=H,n[ae*4+1]=W,n[ae*4+2]=ce,n[ae*4+3]=re},z=(ae,k,H,W,ce,re)=>{let me=re*re,K=me*re;return ae.x=.5*(2*H.x+(W.x-k.x)*re+(2*k.x-5*H.x+4*W.x-ce.x)*me+(3*H.x-k.x-3*W.x+ce.x)*K),ae.y=.5*(2*H.y+(W.y-k.y)*re+(2*k.y-5*H.y+4*W.y-ce.y)*me+(3*H.y-k.y-3*W.y+ce.y)*K),ae.z=.5*(2*H.z+(W.z-k.z)*re+(2*k.z-5*H.z+4*W.z-ce.z)*me+(3*H.z-k.z-3*W.z+ce.z)*K),ae},O=Array.from({length:8},Jt),Z=[1.3,1.17,1.05,.95];function ie(ae,k,H,W,ce,re,me){let K=ae*hn+k*Wr;O[1].copy(H[0]),O[2].copy(H[1]),O[3].copy(H[2]),O[4].copy(H[3]),O[5].copy(H[4]),O[0].copy(O[1]).multiplyScalar(2).sub(O[2]),b.copy(O[5]).sub(O[4]).normalize(),O[6].copy(O[5]).addScaledVector(b,W*1.05),O[7].copy(O[6]).addScaledVector(b,W);let ue=0,C=0,Se=[0,0,0,0];T.copy(O[1]);let he=0;for(let ge=1;ge<=4;ge++)he+=O[ge].distanceTo(O[ge+1]||O[ge]),ge<=4&&(Se[ge-1]=he);let fe=0,oe=ss.length-1,ye=!1,J=0;for(let ge=0;ge<ss.length;ge++){let A=ss[ge];for(let y=0;y<A;y++,C++){let I=y/A;z(_,O[ge],O[ge+1],O[ge+2],O[Math.min(7,ge+3)],I),z(b,O[ge],O[ge+1],O[ge+2],O[Math.min(7,ge+3)],I+.02),m.copy(b).sub(_).normalize(),ue+=C?_.distanceTo(T):0,T.copy(_),f.copy(me).addScaledVector(m,-me.dot(m)).normalize(),x.copy(m).cross(f).normalize();let G;ge===0?G=Z[0]*(1.02+.1*I):ge<oe?G=(Z[ge-1]+(Z[ge]-Z[ge-1])*Ii(I))*(1-.075*Math.sin(Math.PI*I)):G=Z[3]*Math.sqrt(Math.max(0,1-I*I)),fe=W*G*re;let ee=ge===1?I:ge>1?1:0,le=ce&&ge===1&&ee>ce-.16&&ee<=ce;if(ce&&(ge>1||ge===1&&ee>ce)){ye||(ye=!0,J=fe),z(_,O[1],O[2],O[3],O[4],ce),b.copy(_),z(_,O[0],O[1],O[2],O[3],0),_.copy(b),fe=W*.94*re;for(let ne=0;ne<Ui;ne++){let Te=ne/Ui*Math.PI*2;M.copy(_).addScaledVector(f,Math.cos(Te)*fe*.92).addScaledVector(x,Math.sin(Te)*fe),R(K+C*Ui+ne,M,(ne/Ui+.5)%1-.5,ue,0,1)}continue}le&&(fe*=1+.1*Ii(Jv(1-Math.abs((ee-(ce-.08))/.08))));let j=0;for(let ne=0;ne<3;ne++)j=Math.max(j,Math.exp(-(((ue-Se[ne+1-1])/(.22*(ne?.85:1)))**2)));for(let ne=0;ne<Ui;ne++){let Te=ne/Ui*Math.PI*2;M.copy(_).addScaledVector(f,Math.cos(Te)*fe*.93).addScaledVector(x,Math.sin(Te)*fe),R(K+C*Ui+ne,M,(ne/Ui+.5)%1-.5,ue,j,1)}}}}let q=Jt(),se=Jt(),Q=Jt(),pe=Jt(),_e=Jt(),ze=[0,0,0,0];function je(ae,k,H,W,ce,re,me,K){let ue=ae*hn+Ua*Wr;q.set(0,0,0),se.set(0,0,0);for(let oe=0;oe<4;oe++)q.add(k[oe]),se.add(H[oe]);q.multiplyScalar(.25),se.multiplyScalar(.25),pe.copy(k[0]).sub(k[3]);let C=pe.length()/2+re*1.28;pe.normalize(),_e.copy(H[0]).sub(H[3]);let Se=_e.length()/2+.46;_e.normalize(),Q.copy(W);let he=Q.distanceTo(se)+se.distanceTo(q)+.32,fe=0;for(let oe=0;oe<ln;oe++){let ye=oe/(ln-1),J,ge,A;if(ye<.3){let I=ye/.3;_.copy(Q).addScaledVector(ce,.7*(1-I)).lerp(se,Ii(I)*.55),J=.98+(Se-.98)*Ii(I)*.6,ge=.72+(.56-.72)*Ii(I)}else if(ye<.5){let I=(ye-.3)/.2;T.copy(Q).lerp(se,.55),_.copy(T).lerp(se,Ii(I)),J=.98+(Se-.98)*.6+(Se-(.98+(Se-.98)*.6))*Ii(I),ge=.56+(.5-.56)*Ii(I)}else{let I=(ye-.5)/.5;if(_.copy(se).lerp(q,I),I>.9&&_.addScaledVector(b.copy(q).sub(se).normalize(),(I-.9)*2.4),J=Se+(C-Se)*Ii(I),ge=.5+(.42-.5)*Ii(I),I>.92){let G=(I-.92)/.08,ee=Math.sqrt(Math.max(0,1-G*G*.86));J*=.9+.1*ee,ge*=ee}}oe&&(fe+=_.distanceTo(T.copy(E))),E.copy(_),ye<.5?m.copy(se).sub(Q).normalize():m.copy(q).sub(se).normalize(),U.copy(K).addScaledVector(m,-K.dot(m)).normalize(),x.copy(m).cross(U).normalize();let y=me;for(let I=0;I<4;I++)ze[I]=b.copy(k[I]).sub(q).dot(x);for(let I=0;I<La;I++){let G=I/La*Math.PI*2,ee=Math.cos(G),le=Math.sin(G),j=Math.sign(le)*Math.abs(le)**.62*J*y,ne=Math.sign(ee)*Math.abs(ee)**.82*ge*y;if(ee>0&&ye>.62){let Te=0;for(let Ve=0;Ve<4;Ve++)Te=Math.max(Te,Math.exp(-(((j-ze[Ve])/.24)**2)));ne+=Te*.16*Ii((ye-.62)/.3)*y}M.copy(_).addScaledVector(x,j).addScaledVector(U,ne),R(ue+oe*La+I,M,J?Math.max(-1,Math.min(1,j/(J*y||1))):0,fe,he,0)}}}function te(){let ae=(k,H,W)=>{for(let ce=0;ce<H;ce++)for(let re=0;re<W;re++){let me=k+ce*W+re,K=k+ce*W+(re+1)%W,ue=k+ce*W+(re+W-1)%W,C=k+Math.min(H-1,ce+1)*W+re,Se=k+Math.max(0,ce-1)*W+re,he=r[K*3]-r[ue*3],fe=r[K*3+1]-r[ue*3+1],oe=r[K*3+2]-r[ue*3+2],ye=r[C*3]-r[Se*3],J=r[C*3+1]-r[Se*3+1],ge=r[C*3+2]-r[Se*3+2],A=fe*ge-oe*J,y=oe*ye-he*ge,I=he*J-fe*ye,G=Math.hypot(A,y,I);if(G<1e-7){A=ye,y=J,I=ge;let ee=Math.hypot(A,y,I)||1;A/=ee,y/=ee,I/=ee}else A/=G,y/=G,I/=G;a[me*3]=A,a[me*3+1]=y,a[me*3+2]=I}};for(let k=0;k<Sl;k++){let H=k*hn;for(let W=0;W<Ua;W++)ae(H+W*Wr,Ml,Ui);ae(H+Ua*Wr,ln,La)}}return{mesh:v,finger:ie,palm:je,commit(ae){d.value=ae==="full"?1:0,te(),o.needsUpdate=!0,l.needsUpdate=!0,h.needsUpdate=!0,v.visible=!0},hide(){v.visible=!1}}}var Kc=(e,t,i)=>Math.max(t,Math.min(i,e)),lt=(e,t,i)=>e+(t-e)*i,qt=(e,t,i)=>{let r=Kc((i-e)/(t-e),0,1);return r*r*(3-2*r)};function Ia(e,t,i,r=30,a=9,n=new P(0,1,0)){let s=[],o=[],l=[],h=[],c=new P,u=new P,d=new P,p=new P,g=new P,v=new P,m=new P;for(let x=0;x<=r;x++){let _=x/r;c.copy(e(_)),u.copy(e(Math.max(0,_-.01))),d.copy(e(Math.min(1,_+.01))),p.copy(d).sub(u).normalize(),g.copy(n).addScaledVector(p,-n.dot(p)).normalize(),v.copy(p).cross(g).normalize();let[T,L]=t(_),b=i(_,c);for(let w=0;w<a;w++){let U=w/a*Math.PI*2,E=Math.cos(U),M=Math.sin(U);m.copy(g).multiplyScalar(E/T).addScaledVector(v,M/L).normalize(),s.push(c.x+g.x*E*T+v.x*M*L,c.y+g.y*E*T+v.y*M*L,c.z+g.z*E*T+v.z*M*L),o.push(m.x,m.y,m.z);let R=typeof b=="function"?b(m):b;l.push(R,R,R)}}for(let x=0;x<r;x++)for(let _=0;_<a;_++){let T=x*a+_,L=x*a+(_+1)%a;h.push(T,L,T+a,L,L+a,T+a)}let f=new Wt;return f.setAttribute("position",new St(new Float32Array(s),3)),f.setAttribute("normal",new St(new Float32Array(o),3)),f.setAttribute("color",new St(new Float32Array(l),3)),f.setIndex(h),f}var os=(e,t)=>{let i=e.index?e:vl(e);Object.keys(i.attributes).forEach(n=>{n!=="position"&&n!=="normal"&&i.deleteAttribute(n)});let r=i.attributes.position,a=new Float32Array(r.count*3);for(let n=0;n<r.count;n++){let s=typeof t=="function"?t(r.getX(n),r.getY(n),r.getZ(n)):t;a[n*3]=a[n*3+1]=a[n*3+2]=s}return i.setAttribute("color",new St(a,3)),i},Na=(e,t,i,r,a,n,s,o=0,l=0)=>{let h=new rn(1,16,12);return h.scale(r,a,n),l&&h.rotateX(l),o&&h.rotateZ(o),h.translate(e,t,i),h.computeVertexNormals(),os(h,s)},Tl=[5.05,-.12,-.1];function Kv(){let e=[];for(let n=0;n<7;n++){let s=n/6,o=lt(2.05,4,Math.sin(Math.min(1,s*1.25+.06)*Math.PI/2)),l=lt(1.35,2.55,Math.sin(Math.min(1,s*1.3+.05)*Math.PI/2)),h=.1-n*.92,c=1.05+n*.13;for(let u of[-1,1]){let d=v=>{let m=v*Math.PI*.955,f=qt(0,.8,v)*c-qt(.76,1,v)*(.22+n*.13);return new P(u*o*Math.sin(m)**.8+u*.1,h-f,-l*Math.cos(m)-.1)},p=v=>{let m=qt(0,.05,v),f=qt(.77,.83,v),x=Math.exp(-(((v-.79)/.025)**2))*.05;return[(.13+.11*qt(.05,.4,v))*lt(.55,1,m)*lt(1,.76,f)+x,.085*lt(1,1.25,f)+x]},g=(v,m)=>{let f=qt(-2.2,1.9,m.z);return x=>{let _=(x.x*m.x+x.z*(m.z+.1))/(Math.hypot(m.x,m.z+.1)||1);return lt(.1,1,f)*lt(.32,1,qt(-.5,.45,_))*lt(1,.74,qt(.77,.83,v))}};e.push(Ia(d,p,g,44,9))}}let t=(n,s,o,l)=>{let h=new Vi;return h.moveTo(-s,-o),h.quadraticCurveTo(0,-o-s*.7,s,-o),h.quadraticCurveTo(s*1.15,-o*.5,n,-.05),h.quadraticCurveTo(n*.8,.16,l,.1),h.quadraticCurveTo(0,-.12,-l,.1),h.quadraticCurveTo(-n*.8,.16,-n,-.05),h.quadraticCurveTo(-s*1.15,-o*.5,-s,-o),new tn(h,{depth:.12,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:3,curveSegments:8})},i=t(.82,.4,.95,.42);i.rotateX(-.32),i.translate(0,-.5,1.28);let r=t(.38,.46,2.5,.2);r.rotateX(-.16),r.translate(0,-1.66,1.72),e.push(os(i,.96),os(r,.92),Na(0,-4.4,2.18,.17,.4,.12,.8));for(let n of[-1,1]){e.push(Ia(l=>new P(n*lt(.55,4.75,l),-.52+.62*qt(0,.75,l)-.1*qt(.8,1,l),1.62+.36*Math.sin(l*Math.PI*1.15)-1.62*l*l),l=>{let h=Math.exp(-((l/.07)**2))*.12+Math.exp(-(((l-1)/.1)**2))*.1;return[.17+h+.03*Math.sin(l*9),.15+h*.8]},()=>1,28,10));let s=new Vi;s.moveTo(0,0),s.quadraticCurveTo(1.15,.5,2.3,.25),s.quadraticCurveTo(2.35,-.35,1.75,-1.1),s.quadraticCurveTo(1.2,-2.6,.5,-3.6),s.quadraticCurveTo(.05,-2.2,0,0);let o=new tn(s,{depth:.06,bevelEnabled:!0,bevelSize:.09,bevelThickness:.07,bevelSegments:2,curveSegments:8});if(n<0){o.scale(-1,1,1);let l=(o.toNonIndexed,o).attributes.position;for(let h=0;h<l.count;h+=3){let c=l.getX(h),u=l.getY(h),d=l.getZ(h);l.setXYZ(h,l.getX(h+1),l.getY(h+1),l.getZ(h+1)),l.setXYZ(h+1,c,u,d)}o.computeVertexNormals()}o.rotateY(n*.42),o.translate(n*2.35,-.35,-1.9),e.push(os(o,(l,h,c)=>lt(.22,.6,qt(2.2,4.6,Math.abs(l))))),e.push(Ia(l=>new P(n*lt(3.3,5.05,l),lt(-.35,.26,qt(0,1,l)),lt(-1.95,-.1,l)),l=>[lt(.12,.3,l)*(1-.5*qt(.9,1,l)),lt(.1,.19,l)*(1-.5*qt(.9,1,l))],l=>lt(.35,.95,l),14,9))}for(let n=0;n<11;n++){let s=2.5-n*.74,o=n<5,l=o?-.75-.12*n+.1*Math.sin(n):-1.35,h=o?lt(.9,.5,n/5):.24,c=o?.5+n*.03:.66;e.push(Na(0,s,l,c,.27,c*.78,h),Na(0,s-.32,l,c*.74,.14,c*.6,h*.38)),e.push(Na(-c*1.02,s-.06,l-.18,c*.5,.14,.2,h*.82,.24),Na(c*1.02,s-.06,l-.18,c*.5,.14,.2,h*.82,-.24))}let a=gl(e.map(n=>n.index?n:vl(n)));return e.forEach(n=>n.dispose()),a}var Qv=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},$v=(e,t,i,r,a,n,s=.3)=>Ia(o=>new P(e.x+t.x*r*o+i.x*a*(1.7*Math.sin(o*2.3)-.3)+(n*o*o+Math.sin(o*5.2+n*9)*.055)*r,e.y+t.y*r*o+i.y*a*(1.7*Math.sin(o*2.3)-.3),e.z+t.z*r*o+i.z*a*(1.7*Math.sin(o*2.3)-.3)),o=>{let l=Math.max(.003,a*Math.min(1,.5+o*2.2)*(1-o**1.9)**.85);return[l,l*.85]},(o,l)=>h=>lt(s,1,qt(.02,.55,o))*lt(.45,1,qt(-.35,.5,h.x*i.x+h.y*i.y+h.z*i.z)),14,8,new P(1,0,0)),e_=e=>{let t=gl(e);return e.forEach(i=>i.dispose()),t};function t_(e){let t=()=>new Qt({color:16184558,roughness:.82,metalness:0,envMap:e,envMapIntensity:.5,vertexColors:!0}),i=(m,f)=>{let x=Math.abs(m),_=m*1.36,T=lt(-1.1,-.36,x**2),L=lt(-1.92,-.92,x**1.4),b=Math.sin(Math.PI*Math.min(1,f*1.05))**.8,w=1-.34*f*f*(1-x*.5);return new P(Math.sin(_)*(.9+.08*b)*w,lt(T,L,f),.1+Math.cos(_)*(.74+.2*b-.16*f*f))},r=[];for(let m=6;m>=0;m--){let f=m/6,x=25-m*2;for(let _=0;_<x;_++){let T=Qv(m*31+_*7+1),L=Kc(((_+.5+(m%2?.25:-.25))/x-.5)*2,-.98,.98),b=i(L,f),w=i(L,Math.min(1,f+.05)),U=i(Math.min(1,L+.05),f),E=w.sub(b.clone()).lengthSq()>1e-7?w.normalize():new P(0,-1,0);f>.97&&E.set(-L*.55,-1,.05).normalize();let M=U.sub(b).cross(E).normalize();M.z<0&&Math.abs(L)<.8&&M.negate();let R=lt(.8,1.1,T)*lt(.82,1.12,Math.sin(f*Math.PI))*(1-.3*Math.abs(L)**3);r.push($v(b,E,M,.74*R,.098*R,(T-.5)*.55-L*.16,lt(.2,.4,T)))}}let a=[];for(let m=0;m<=12;m++){let f=(m/12-.5)*1.9,x=i(f,.35);a.push(Na(x.x*.93,x.y,x.z*.93,.2,.36,.13,.26))}let n=[];for(let m of[-1,1])for(let f=0;f<4;f++){let x=f/3,_=new P(m*(.03+x*.07),-.74-x*.1,1.06-x*.03);n.push(Ia(T=>new P(_.x+m*(.62-x*.16)*T,_.y-(.12+x*.05)*Math.sin(T*2.6)+(.2-x*.13)*T*T,_.z-.34*T*T+.05*Math.sin(T*3.1)),T=>{let L=Math.max(.004,.115*Math.sin(Math.min(1,.2+T*.84)*Math.PI)**.7*(1-.3*T));return[L,L]},T=>lt(.55,1,qt(0,.45,T))*(1-x*.12),16,9))}let s=(m,f,x)=>{let _=Math.sin(m*127.1+f*311.7+x*74.7)*43758.5453;return _-Math.floor(_)},o=(m,f,x)=>{let _=Math.floor(m),T=Math.floor(f),L=Math.floor(x),b=R=>R*R*(3-2*R),w=b(m-_),U=b(f-T),E=b(x-L),M=(R,z,O)=>s(_+R,T+z,L+O);return lt(lt(lt(M(0,0,0),M(1,0,0),w),lt(M(0,1,0),M(1,1,0),w),U),lt(lt(M(0,0,1),M(1,0,1),w),lt(M(0,1,1),M(1,1,1),w),U),E)},l=(m,f,x)=>{let _=vl(m.deleteAttribute("uv")&&m),T=_.attributes.position,L=_.attributes.normal,b=new Float32Array(T.count*3);for(let w=0;w<T.count;w++){let U=T.getX(w),E=T.getY(w),M=T.getZ(w),R=o(U*x+9,E*x+9,M*x+9)*.68+o(U*x*2.3+30,E*x*2.3,M*x*2.3+7)*.32;T.setXYZ(w,U+L.getX(w)*(R-.4)*f,E+L.getY(w)*(R-.4)*f,M+L.getZ(w)*(R-.4)*f),b[w*3]=b[w*3+1]=b[w*3+2]=lt(.42,1.04,qt(.22,.62,R))}return _.setAttribute("color",new St(b,3)),_.computeVertexNormals(),_},h=new Ic(1.1,.19,26,150);h.rotateX(Math.PI/2),h.scale(1.02,1.05,1.03),h.rotateX(-.09),h.translate(0,.62,-.06);let c=[l(h,.13,7)],u=[l(new rn(.27,40,30),.15,8)],d=m=>{let f=new bt(e_(m),t());return f.frustumCulled=!1,f.castShadow=!0,f},p=new Qt({color:10165019,roughness:.86,metalness:0,envMap:e,envMapIntensity:.55}),g=new wc([[1.12,.6],[1.13,.78],[1.06,1.02],[.9,1.26],[.66,1.46],[.36,1.58],[.001,1.62]].map(([m,f])=>new Ee(m,f)),40),v=Ia(m=>new P(-1.02*Math.sin(m*1.62)-.1*m,.2*Math.sin(m*3.1)-1.36*m**1.8,.22*m),m=>{let f=lt(.62,.1,m**.72)*(1+.05*Math.sin(m*24));return[f,f*.82]},()=>1,30,14,new P(0,0,1));return{beard:d([...r,...a]),moustache:d(n),brim:d(c),pom:d(u),cloth:p,crown:g,tail:v,pivot:[-.62,1.34,.1],tip:[-1.12,-1.34,.22],charcoal:new Ge(3158070)}}var Da=new P(0,0,1),Qc=new P(1,0,0),Ot=(e,t,i)=>Math.max(t,Math.min(i,e)),At=(e,t,i)=>e+(t-e)*i,cn=e=>e*e*(3-2*e),El=e=>cn(Ot(e,0,1));function bl(e,t=0){let i=new Yn;i.background=new Ge(526346);let r=(s,o,l,h,c,u)=>{let d=new bt(new vi(s,o),new xr({color:new Ge(u,u,u),side:Oi}));d.position.set(l,h,c),d.lookAt(0,0,0),i.add(d)};r(10,2.4,0,7,4,9),r(1.6,8,-8,1,3,6),r(1,7,8,-1,4,3.4),r(8,1,0,-6,5,1.2),t&&r(14,10,0,1,10,t);let a=new Ko(e),n=a.fromScene(i,.025).texture;return a.dispose(),n}function $c(e=256,t=3){let i=document.createElement("canvas");i.width=i.height=e;let r=i.getContext("2d"),a=r.createImageData(e,e);for(let s=0;s<a.data.length;s+=4){let o=120+Math.random()*90;a.data[s]=a.data[s+1]=a.data[s+2]=o,a.data[s+3]=255}r.putImageData(a,0,0);let n=new Tr(i);return n.wrapS=n.wrapT=mn,n.repeat.set(t,t),n}var nr=(e,t,i,r,a=0,n=0,s=0)=>(a&&e.rotateX(a),n&&e.rotateY(n),s&&e.rotateZ(s),e.translate(t,i,r),e),i_=e=>e.index?e.toNonIndexed():e,wl=e=>{let t=e.map(i_);return t.forEach(i=>{Object.keys(i.attributes).forEach(r=>{r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r)})}),gl(t)};function ls(e,t,i,r,a,n,s,o,l){return e.moveTo(t+n,i),e.lineTo(r-s,i),e.quadraticCurveTo(r,i,r,i+s),e.lineTo(r,a-o),e.quadraticCurveTo(r,a,r-o,a),e.lineTo(t+l,a),e.quadraticCurveTo(t,a,t,a-l),e.lineTo(t,i+n),e.quadraticCurveTo(t,i,t+n,i),e}function Al(e,t,i,r=0,a=0){return ls(new Vi,r-e/2,a-t/2,r+e/2,a+t/2,i,i,i,i)}function r_(e,t,i,r=0,a=0){return ls(new Er,r-e/2,a-t/2,r+e/2,a+t/2,i,i,i,i)}var ki=18.7,Gi=10.3,hs=2.5,a_={x0:4.62,x1:8.95,y0:-2.55,y1:2.25,outer:1.85,inner:.28},Ni={w:7.9,h:4.9,y:-.15},cs={x:5.25,y:-.15},wr=(e,t,i=0)=>{let{x0:r,x1:a,y0:n,y1:s,outer:o,inner:l}=a_,h=r-i,c=a+i,u=n-i,d=s+i,p=o+i*.6,g=l+i*.6,v=new e;return t<0?ls(v,-c,u,-h,d,p,g,g,p):ls(v,h,u,c,d,g,p,p,g)};function n_(){let e=1024/ki,t=564/Gi,i=1024/2048,r=x=>(x+ki/2)*e,a=x=>(Gi/2-x)*t,n=()=>{let x=document.createElement("canvas");return x.width=1024,x.height=564,x},s=n(),o=n(),l=n(),h=s.getContext("2d"),c=o.getContext("2d"),u=l.getContext("2d"),d=x=>{let _=document.createElement("canvas");return _.width=_.height=6,x(_.getContext("2d")),_};h.fillStyle=h.createPattern(d(x=>{x.fillStyle="#050505",x.fillRect(0,0,6,6),x.fillStyle="#121212",x.fillRect(.5,.5,5,5),x.fillStyle="#1f1f1f",x.fillRect(.5,.5,5,1),x.fillRect(.5,.5,1,5)}),"repeat"),h.fillRect(0,0,1024,564),c.fillStyle=c.createPattern(d(x=>{x.fillStyle="#242424",x.fillRect(0,0,6,6),x.fillStyle="#c8c8c8",x.fillRect(1,1,4,4)}),"repeat"),c.fillRect(0,0,1024,564),u.fillStyle="#a8a8a8",u.fillRect(0,0,1024,564);let p=x=>{x.beginPath(),x.roundRect(r(-9.15),a(2.6),18.3*e,5.5*t,2.2*e),x.fill()};h.fillStyle="#0b0b0b",p(h),c.fillStyle="#808080",p(c),u.fillStyle="#5c5c5c",p(u);let g=3.5;h.fillStyle="#0e0e0e",h.fillRect(0,0,1024,a(g)),c.fillStyle="#909090",c.fillRect(0,0,1024,a(g)),u.fillStyle="#707070",u.fillRect(0,0,1024,a(g)),h.fillStyle="#050505",h.fillRect(0,a(g),1024,7*i),h.fillStyle="#242424",h.fillRect(0,a(g)-3*i,1024,3*i),c.fillStyle="#000",c.fillRect(0,a(g),1024,8*i);let v='"Inter Tight", Arial, sans-serif',m=(x,_)=>{x.fillStyle=_,x.font=`500 ${37*i}px ${v}`,x.textBaseline="middle","letterSpacing"in x&&(x.letterSpacing=`${4*i}px`),x.textAlign="right",x.fillText("INSERT THIS SIDE INTO RECORDER",r(-.75),a(4.35)),x.textAlign="left",x.fillText("DO NOT TOUCH THE TAPE INSIDE",r(.75),a(4.35)),x.beginPath(),x.moveTo(r(0),a(4.72)),x.lineTo(r(.34),a(4.05)),x.lineTo(r(-.34),a(4.05)),x.closePath(),x.fill()};m(h,"#3a3a3a"),m(c,"#f0f0f0");for(let x=0;x<240;x++){h.globalAlpha=.02+Math.random()*.05,h.strokeStyle="#fff",h.lineWidth=(.6+Math.random()*.9)*i*1.4;let _=Math.random()*1024,T=Math.random()*564,L=Math.random()*6.28,b=(10+Math.random()*120)*i;h.beginPath(),h.moveTo(_,T),h.lineTo(_+Math.cos(L)*b,T+Math.sin(L)*b),h.stroke()}for(let x=0;x<420;x++)h.globalAlpha=.05+Math.random()*.12,h.fillStyle="#b8b8b8",h.fillRect(Math.random()*1024,Math.random()*564,.6+Math.random(),.6+Math.random());h.globalAlpha=1;let f=(x,_)=>{let T=new Tr(x);return _&&(T.colorSpace=Rt),T.anisotropy=8,T};return{map:f(s,!0),bump:f(o),rough:f(l)}}function s_(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#17120e",t.fillRect(0,0,256,256);for(let r=4;r<128;r+=1.5)t.strokeStyle=`rgba(255,255,255,${.012+Math.random()*.05})`,t.lineWidth=1,t.beginPath(),t.arc(128,128,r,0,6.2832),t.stroke();let i=new Tr(e);return i.colorSpace=Rt,i}function Rl(e){let t=hs/2,i=n_(),r=new Qt({map:i.map,bumpMap:i.bump,bumpScale:1.2,roughnessMap:i.rough,roughness:1,metalness:0,envMap:e,envMapIntensity:.95}),a=new Qt({color:921102,roughness:.38,envMap:e,envMapIntensity:1,roughnessMap:$c(256,5)}),n=new Qt({color:789516,roughness:.24,envMap:e,envMapIntensity:1.25}),s=new Qt({color:131586,roughness:.8,envMap:e,envMapIntensity:.12}),o=new Qt({color:14868697,roughness:.46,envMap:e,envMapIntensity:.8}),l=new Qt({map:s_(),roughness:.3,metalness:.62,envMap:e,envMapIntensity:1}),h=new mv({color:9079434,roughness:.05,metalness:0,transparent:!0,opacity:.045,envMap:e,envMapIntensity:2.2,depthWrite:!1}),c=.3,u=nr(new kc(ki,Gi,hs-c,3,.14),0,0,-c/2),d=Al(ki-.06,Gi-.06,.2);d.holes.push(wr(Er,-1),wr(Er,1));let p=new tn(d,{depth:c-.03,bevelEnabled:!0,bevelSize:.025,bevelThickness:.03,bevelSegments:2,curveSegments:12}),g=p.attributes.position,v=p.attributes.uv;for(let R=0;R<g.count;R++)v.setXY(R,(g.getX(R)+ki/2)/ki,(g.getY(R)+Gi/2)/Gi);p.translate(0,0,t-c);let m=(R,z)=>{let O=R;return O.holes.push(z),new tn(O,{depth:.03,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:12})},f=[nr(m(wr(Vi,-1,.16),wr(Er,-1)),0,0,t),nr(m(wr(Vi,1,.16),wr(Er,1)),0,0,t),nr(m(Al(Ni.w+.36,Ni.h+.36,.16,0,Ni.y),r_(Ni.w+.06,Ni.h+.06,.08,0,Ni.y)),0,0,t),nr(new yr(ki-.5,.09,.06),0,3.5,t+.02)],x=new Vi;x.absarc(0,0,.98,0,Math.PI*2,!1);let _=new Er;_.absarc(0,0,.6,0,Math.PI*2,!0),x.holes.push(_);let T=[new tn(x,{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:28})];for(let R=0;R<6;R++){let z=R/6*Math.PI*2;T.push(nr(new yr(.2,.44,.1),Math.cos(z)*.46,Math.sin(z)*.46,.05,0,0,z+Math.PI/2))}T.push(nr(new $n(.06,.06,.08,12),0,0,.04,Math.PI/2));let L=new q0(1,56),b=wl([new ul(wr(Vi,-1),12),new ul(wr(Vi,1),12)]);b.translate(0,0,t+.012);let w=Al(Ni.w,Ni.h,.06,0,0),U=new ul(w,6),E=U.attributes.position,M=U.attributes.uv;for(let R=0;R<E.count;R++)M.setXY(R,E.getX(R)/Ni.w+.5,E.getY(R)/Ni.h+.5);return{FRONT:t,WALL:c,env:e,body:u,plastic:a,slab:p,front:r,lips:wl(f),gloss:n,floor:nr(new vi(ki-.4,Gi-.4),0,0,t-c+.004),cavity:s,hub:wl(T),white:o,pack:L,packMat:l,glassGeo:b,glass:h,labelGeo:U,spineGeo:nr(new vi(16.6,1.72),0,-Gi/2-.006,-.08,Math.PI/2),stickerGeo:new vi(1,1),hit:new yr(ki,Gi,hs)}}var o_=[{x:-7.1,y:3.46,size:3.7,turn:-.13,over:!0},{x:7.1,y:3.46,size:3.7,turn:.11,over:!0},{x:3.3,y:-3.84,size:2.42,turn:-.2}],eu=e=>{let t=document.createElement("canvas");t.width=t.height=1;let i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,1,1);let r=new Tr(t);return r.colorSpace=Rt,r},Ar=eu("#ffffff"),tu=eu("rgba(0,0,0,0)");function Cl(e,t=0){let i=new Vr,r=(h,c)=>{let u=new bt(h,c);return i.add(u),u};r(e.body,e.plastic),r(e.floor,e.cavity),r(e.slab,e.front),r(e.lips,e.gloss);let a=[-cs.x,cs.x].map(h=>{let c=r(e.pack,e.packMat);c.position.set(h,cs.y,e.FRONT-e.WALL+.012);let u=r(e.hub,e.white);return u.position.set(h,cs.y,e.FRONT-e.WALL+.02),{pack:c,hub:u}});r(e.glassGeo,e.glass);let n=()=>new Qt({map:Ar,emissiveMap:Ar,color:14079180,emissive:16777215,emissiveIntensity:.1,roughness:.84,envMap:e.env,envMapIntensity:.3,alphaTest:.5}),s=r(e.labelGeo,n());s.position.set(0,Ni.y,e.FRONT+.008),s.rotation.z=t;let o=r(e.spineGeo,n()),l=o_.map((h,c)=>{let u=r(e.stickerGeo,new Qt({map:tu,emissiveMap:tu,color:16777215,emissive:16777215,emissiveIntensity:.42,roughness:.36,envMap:e.env,envMapIntensity:.75,alphaTest:.5}));return u.position.set(h.x+t*3,h.y-t*2,e.FRONT+(h.over?.085:.03)+c*.004),u.scale.setScalar(h.size),u.rotation.z=h.turn+t*9,u});return{group:i,reels:a,label:s,spine:o,stickers:l}}function iu(e){let t=document.createElement("canvas");t.width=t.height=12;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0,12,12);let r=i.getImageData(0,0,12,12).data,a=0,n=[16,16,16];for(let l=0;l<r.length;l+=4){let h=r[l],c=r[l+1],u=r[l+2],d=Math.max(h,c,u),p=Math.min(h,c,u),g=d-p;g>a&&d>50&&(a=g,n=[h,c,u])}if(a<60)return"#141414";let s=Math.max(...n),o=135/s;return`rgb(${n.map(l=>Math.round(l*o)).join(",")})`}function ru(e,t,i){for(let r=0;r<700;r++)e.globalAlpha=.03+Math.random()*.07,e.fillStyle=Math.random()<.5?"#6d6a62":"#ffffff",e.fillRect(Math.random()*t,Math.random()*i,1+Math.random()*3,1+Math.random()*2);e.globalAlpha=1}function au(e,t,i,r,a){let n=i;for(e.font=`400 ${n}px ${a}`;e.measureText(t).width>r&&n>14;)n-=2,e.font=`400 ${n}px ${a}`;return n}var un=(e,t=8)=>{let i=new Tr(e);return i.colorSpace=Rt,i.anisotropy=t,i};function us(e,t){if(e.width<=t)return e;let i=document.createElement("canvas");i.width=t,i.height=Math.max(1,Math.round(e.height*t/e.width));let r=i.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,i.width,i.height),i}function l_(e,t,i){return un(nu(e,t,i))}function nu(e,t,i){let r=document.createElement("canvas");r.width=790,r.height=490;let a=r.getContext("2d");a.fillStyle="#e8e6df",a.fillRect(0,0,790,490);let n=getComputedStyle(document.body).fontFamily;if(e){let l=e.naturalWidth/e.naturalHeight,h=746/268,c=l>h?e.naturalHeight*h:e.naturalWidth,u=l>h?e.naturalHeight:e.naturalWidth/h;a.save(),a.translate(790/2,22+268/2),a.rotate(-.006),a.drawImage(e,(e.naturalWidth-c)/2,(e.naturalHeight-u)/2,c,u,-746/2,-268/2,746,268),a.restore()}a.strokeStyle="#a8a59c",a.lineWidth=2,[352,414].forEach(l=>{a.beginPath(),a.moveTo(24,l),a.lineTo(766,l),a.stroke()});let s='"DT Punk", cursive';a.fillStyle=i;let o=au(a,t.name.toUpperCase(),66,640,s);return a.save(),a.translate(30,402),a.rotate(-.012),a.font=`400 ${o}px ${s}`,a.textBaseline="alphabetic",a.fillText(t.name.toUpperCase(),0,0),a.restore(),a.font=`400 ${Math.min(o,56)}px ${s}`,a.textAlign="right",a.fillText(t.code,762,402),a.textAlign="left",a.fillStyle="#3c3a35",a.font=`500 21px ${n}`,a.textBaseline="middle",["SP","LP","EP"].forEach((l,h)=>{let c=30+h*104;a.strokeStyle="#3c3a35",a.lineWidth=2,a.strokeRect(c,440,22,22),a.fillText(l,c+32,452)}),a.strokeStyle=i,a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(26,436),a.lineTo(56,466),a.moveTo(56,436),a.lineTo(26,466),a.stroke(),a.fillStyle="#3c3a35",a.textAlign="right",a.fillText(t.kind,762,452),a.textAlign="left",ru(a,790,490),a.globalCompositeOperation="destination-out",a.beginPath(),a.moveTo(790,490),a.lineTo(764,490),a.lineTo(776,481),a.lineTo(790,460),a.closePath(),a.fill(),a.globalCompositeOperation="source-over",r}function h_(e,t){return un(su(e,t))}function su(e,t){let i=document.createElement("canvas");i.width=1660,i.height=172;let r=i.getContext("2d");r.fillStyle="#e8e6df",r.fillRect(0,0,1660,172),r.fillStyle="#121212",r.fillRect(0,0,150,172);let a=getComputedStyle(document.body).fontFamily,n='"DT Punk", cursive';r.fillStyle="#efefe9",r.textBaseline="middle",r.font='400 92px "DT Punk", cursive',r.textAlign="center",r.fillText(e.code,75,172/2+6),r.textAlign="left",r.strokeStyle="#b6b3aa",r.lineWidth=2,r.beginPath(),r.moveTo(176,138),r.lineTo(1420,138),r.stroke(),r.fillStyle=t;let s=au(r,e.name.toUpperCase(),112,1210,n);return r.font=`400 ${s}px ${n}`,r.fillText(e.name.toUpperCase(),186,172/2+2),r.fillStyle="#3c3a35",r.font=`500 30px ${a}`,r.textAlign="right",r.fillText(e.kind,1630,172/2-22),r.font=`500 24px ${a}`,r.fillText("TRBN \xB7 SP 120",1630,172/2+24),ru(r,1660,172),i}var c_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",u_=`precision highp float;varying vec2 vUv;uniform sampler2D map;uniform float time;uniform float glitch;uniform float power;uniform float bend;uniform float light;
float h(float x){return fract(sin(x*91.17)*43758.5453);}
vec3 toSRGB(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
void main(){
 vec2 cc=vUv-.5;
 vec2 q=cc*2.;
 float d=dot(q,q)*.5;
 // The whole screen is bent by a filter where the browser can. Where it can't, the picture bows by itself.
 float past=max(0.,d*2.-1.);
 vec2 uv=.5+cc*mix(1.,1.+.045*past*past,bend);
 // Now and then the tracking slips: a band rolls through the picture and drags it, the lines inside pulled long, the colours coming apart.
 float cyc=time/11.,slip=1.25-fract(cyc)*6.5;
 float by=(uv.y-slip)/.075,band=exp(-by*by)*step(.45,h(floor(cyc)+3.));
 uv.y=mix(uv.y,slip+(uv.y-slip)*.14,band);
 uv.x+=band*(sin(uv.y*190.+time*21.)*.0026+(h(floor(uv.y*260.)+floor(time*24.))-.5)*.008);
 float row=floor(uv.y*70.);
 uv.x+=(h(row+floor(time*18.))-.5)*glitch*.05*step(.52,h(row*.37+floor(time*11.)));
 // Beams drift out of line towards the edge of a real tube.
 float split=.0004+d*.0026+glitch*.0055+band*.0075;
 vec2 dir=normalize(cc+.0001);
 vec3 c=vec3(texture2D(map,uv+dir*split).r,texture2D(map,uv).g,texture2D(map,uv-dir*split).b);
 // Phosphor bloom from the picture's own light.
 c+=(textureLod(map,uv,3.5).rgb*.15+textureLod(map,uv,5.).rgb*.1)*(1.-light*.85);
 c=toSRGB(max(c,0.));
 c*=.985+.015*sin(time*72.);
 vec2 e=abs(cc*2.);
 float pillow=pow(pow(e.x,4.6)+pow(e.y,4.6),1./4.6);
 float rim=mix(1.,1.-smoothstep(.955,.99,pillow),bend);
 c=mix(c*rim,mix(vec3(1.),c,rim),light)*power;
 // Half a step of noise, so the soft light behind the picture never breaks into bands.
 c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/200.;
 gl_FragColor=vec4(c,1.);
}`,d_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.9999,1.);}",p_=`precision highp float;varying vec2 vUv;uniform sampler2D a;uniform sampler2D b;uniform float fade;uniform float time;uniform vec2 focus;uniform float light;
float s(vec2 p){return sin(p.x)*sin(p.y);}
// Seven looks at the cover around each point: one look at a tiny copy of it shows the squares it is made of.
vec3 soft(sampler2D m,vec2 u){
 vec3 c=textureLod(m,u,5.).rgb*1.6;
 for(int i=0;i<6;i++){float a=float(i)*1.0472+.4;c+=textureLod(m,u+vec2(cos(a),sin(a))*.115,5.4).rgb;}
 return c/7.6;
}
void main(){
 vec2 p=vUv*3.;float t=time*.13;
 vec2 w=vec2(s(p+vec2(t,1.7))+.5*s(p*2.1-vec2(t*1.3,.4)),s(p.yx+vec2(.8,-t))+.5*s(p.yx*1.9+vec2(t,2.1)))*.11;
 vec2 uv=(vUv-.5)*.62+.5+w;
 vec3 c=mix(soft(b,uv),soft(a,uv),fade);
 float l=dot(c,vec3(.3,.59,.11));
 c=max(mix(vec3(l),c,1.7),0.);
 vec2 g=(vUv-focus)*vec2(1.25,1.45);
 float d=dot(g,g),near=exp(-d*3.4);
 // Brightest right behind the picture, falling away fast, so the dark around it has depth.
 float halo=near*near*.42+exp(-d*13.)*.34;
 gl_FragColor=vec4(mix(c*(.022+halo),mix(vec3(.78,.78,.76),c,.55*near*near),light),1.);
}`,f_=`precision highp float;varying vec2 vUv;uniform sampler2D a;uniform sampler2D b;uniform float roll;uniform float dir;uniform float speed;uniform float time;uniform float sheen;uniform float show;
float h(float x){return fract(sin(x*91.17)*43758.5453);}
vec3 film(vec2 uv){
 float y=uv.y+dir*roll*1.06;
 vec3 old=texture2D(b,vec2(uv.x,y)).rgb,next=texture2D(a,vec2(uv.x,y-dir*1.06)).rgb;
 float z=y-dir*1.06;
 float isOld=step(0.,y)*step(y,1.),isNext=step(0.,z)*step(z,1.);
 return mix(vec3(.004)*(1.-isNext)+next*isNext,old,isOld*(1.-isNext));
}
void main(){
 vec2 uv=vUv;
 float row=floor(uv.y*84.);
 uv.x+=(h(row+floor(time*30.))-.5)*speed*.05*step(.5,h(row*.37+floor(time*20.)));
 vec3 c;
 if(speed>.004){c=vec3(0.);for(int i=0;i<5;i++)c+=film(uv+vec2(0.,(float(i)-2.)*speed*.013));c*=.2*(1.+speed*.35);}
 else c=film(uv);
 float s=vUv.x*.92+vUv.y*.4-sheen;
 c+=exp(-s*s*46.)*.013+exp(-(s-.17)*(s-.17)*700.)*.016;
 gl_FragColor=vec4(c,show);
}`,m_=`attribute vec3 seed;uniform float time;uniform float flow;uniform float px;varying float v;
void main(){
 vec3 p=position;
 p.z=mod(p.z+flow+time*(.18+seed.x*.2),36.)-17.;
 p.x+=sin(time*(.1+seed.y*.13)+seed.x*6.28)*.9;
 p.y+=sin(time*(.08+seed.z*.11)+seed.y*6.28)*.7;
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;
 v=(.3+.7*pow(.5+.5*sin(time*(.35+seed.z*.6)+seed.x*40.),2.))*smoothstep(-17.,-11.,p.z)*smoothstep(19.,12.,p.z);
 gl_PointSize=clamp((.035+.06*seed.y*seed.y)*px/-q.z,1.,7.);
}`,g_="precision mediump float;varying float v;uniform vec3 tint;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.08,length(q));gl_FragColor=vec4(tint*a*v,1.);}",v_=[[0,0],[.55,0],[.92,.03],[1,.09],[.82,.2],[.6,.33],[.52,.5],[.56,.68],[.74,.84],[.84,.93],[.62,.995],[0,1]],__=[[0,0],[.55,0],[.92,.04],[1,.11],[.8,.27],[.62,.5],[.6,.68],[.72,.82],[.7,.93],[.42,.995],[0,1]],ds=e=>new wc(e.map(([t,i])=>new Ee(Math.max(.001,t),i)),14);function x_(){let e=document.createElement("canvas");e.width=128,e.height=64;let t=e.getContext("2d");t.fillStyle="rgba(0,0,0,.075)";for(let i=0;i<16;i++){let r=16-i;t.beginPath(),t.roundRect(26-r,26-r,76+r*2,12+r*2,6+r),t.fill()}return new Tr(e)}var Vt=1,ou=.5,lu=[{k:[1.32,.42],phi:.4,L:[1.62,1.06,.78],r:.29,base:[3.07,-2.34,-.75]},{k:[1.24,-.16],phi:.33,L:[1.78,1.16,.8],r:.3,base:[2.83,-2.52,-.75]},{k:[1.08,-.72],phi:.26,L:[1.62,1.08,.78],r:.28,base:[2.59,-2.7,-.75]},{k:[.86,-1.22],phi:.17,L:[1.24,.82,.66],r:.25,base:[2.35,-2.88,-.75]}],y_=[[2.2,-2.4,-.8],[.75,-1.55,-1.05],[-.7,-1.15,-.95],[-1.7,-.9,-.8]],M_=[[3.34,-2.65,-.85],[3.08,-2.84,-.85],[2.82,-3.02,-.85],[2.56,-3.21,-.85],[3.52,-3.08,-1],[3.31,-3.23,-1],[3.11,-3.37,-1],[2.9,-3.52,-1]],xi=[3.45,-3.62,-1.2],S_=[[.36,.26,.6],[-.36,-.26,.52]],dn=7.2,Oa=[xi[0]+dn*.24,xi[1]-dn*.8,xi[2]-dn*.55],hu=-6.8,Pl=2.6,T_=1,Ll=[-8.2,-1.6],yi=[-.2404,.9707],E_=[[0,0],[.5,0],[.72,.012],[.78,.03],[.7,.06],[.58,.1],[.5,.17],[.46,.3],[.44,.55],[.48,.76],[.6,.87],[.88,.94],[1,.975],[.7,1],[0,1]],Yt={wrist:[3.5,-2.1,.75],knuckle:[[-.94,2.56],[-.31,2.74],[.31,2.64],[.9,2.36]],spread:[-.2,-.06,.07,.22],base:[[-.52,.78],[-.17,.84],[.17,.82],[.52,.74]],carpal:[[-.62,.5],[-.21,.56],[.21,.55],[.62,.48],[-.56,.08],[-.19,.12],[.19,.11],[.56,.06]],thumb:[[-.72,.5],[-1.62,1.16],[-2.4,1.78],[-2.86,2.42]]};function b_(e){let t=document.createElement("canvas");t.width=t.height=24;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0,24,24);let r=i.getImageData(0,0,24,24).data,a=Array.from({length:12},()=>[0,0,0,0]),n=0;for(let c=0;c<r.length;c+=4){let u=r[c],d=r[c+1],p=r[c+2],g=Math.max(u,d,p),v=Math.min(u,d,p),m=g-v;if(n+=1,m<40)continue;let f=g===u?(d-p)/m%6:g===d?(p-u)/m+2:(u-d)/m+4;f<0&&(f+=6);let x=a[Math.floor(f*2)%12],_=m*g;x[0]+=u*_,x[1]+=d*_,x[2]+=p*_,x[3]+=_}let s=a.reduce((c,u)=>u[3]>c[3]?u:c);if(s[3]<n*2600)return null;let o=s.slice(0,3).map(c=>c/s[3]),l=Math.max(...o),h=Math.min(...o);return o.map(c=>Math.max(0,Math.min(1,(c-h*.55)/(l-h*.55))))}var w_={portfolio:{glove:"cut",studs:!0,cuff:"spikes",rings:[0,2]},airtexno:{glove:"cut",cuff:"studs"},wave:{cuff:"spikes",rings:[1]},"concept-undo-studio":{glove:"full"},sabsus:{rings:[0,1,2,3]},basepoint:{band:!0},sunfreaks:{beads:2},"root-framer":{beads:1},janna:{beads:1},wallet:{tie:!0},mortgage:{charm:"key"},"concept-al-futtaim-themes":{charm:"fob"},template:{charm:"cassette"},"street-observations":{charm:"film"},"sabsus-platform":{charm:"tag"}},A_=[[0,0],[.62,.01],[.93,.05],[1,.14],[1,.82],[.94,.93],[.66,.99],[0,1]],ps=new Ge(1052692),Wi=new Ge(15263982),Xi=new Ge(7171446),fs=new Ge(15328988);function R_(e){let t={value:0},i={value:0},r={value:new Ge(0,0,0)},a=new Ge(0,0,0),n=new Qt({color:15328470,roughness:.52,metalness:0,envMap:e,envMapIntensity:.42}),s=we=>Ae=>{Ae.uniforms.uTime=t,Ae.uniforms.uRim={value:we},Ae.uniforms.uPaper=i,Ae.uniforms.uGlow=r,Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
varying float vBoneY;`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
 vBoneY = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;
#else
 vBoneY = (modelMatrix * vec4(transformed, 1.)).y;
#endif`),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform float uRim;uniform float uPaper;uniform vec3 uGlow;varying float vBoneY;`).replace("#include <opaque_fragment>",`
        float boneFace = saturate(dot(normal, normalize(vViewPosition)));
        float boneRim = pow(1. - boneFace, 2.6);
        #ifdef USE_COLOR
        boneRim *= vColor.r * vColor.r;
        float boneOpen = vColor.r;
        #else
        float boneOpen = 1.;
        #endif
        float boneScan = smoothstep(.1, .0, abs(fract(vBoneY * .06 - uTime * .17) - .5));
        // Bright bone rolls off softly instead of burning out to a flat white.
        outgoingLight = 1. - exp(-outgoingLight * 1.55);
        // The picture's light comes round him from behind in the project's own colour, and a little of it up from below.
        outgoingLight += uGlow * (boneRim * 2.6 * uRim + max(0., -normal.y) * .16 * uRim * boneOpen) * (1. - uPaper * .5);
        outgoingLight += vec3(uRim * .3 * (1. - uPaper * .8)) * boneRim + vec3(.42) * boneScan * boneOpen * (.12 + boneRim) * min(1., uRim * 3.);
        #include <opaque_fragment>`)};n.onBeforeCompile=s(.4);let o=new Vr,l=new Sr(ds(v_),n,28),h=new Sr(ds(__),n,10),c=new Sr(new rn(1,16,12),n,20),u=new Sr(new vi(1,1),new xr({map:x_(),transparent:!0,depthWrite:!1,fog:!1,opacity:.8}),48);u.renderOrder=2;let d=new Sr(ds(E_),n,6);[l,h,c,u,d].forEach(we=>{we.frustumCulled=!1,o.add(we)});let p=n.clone();p.vertexColors=!0,p.onBeforeCompile=s(.34);let g=new bt(Kv(),p);g.frustumCulled=!1,g.matrixAutoUpdate=!1,o.add(g);let v=Zv(e,s);o.add(v.mesh);let m=Array.from({length:4},()=>new P),f=Array.from({length:4},()=>new P),x=Array.from({length:5},()=>new P),_=new Qt({color:16777215,roughness:.56,metalness:0,envMap:e,envMapIntensity:.8}),T=new Qt({color:16777215,roughness:.22,metalness:1,envMap:e,envMapIntensity:1.6});_.onBeforeCompile=s(.07),T.onBeforeCompile=s(.16);let L=new Ic(1,.18,8,26),b=new rn(1,12,10),w=new kc(1,1,1,2,.12),U={},E={stall:[ds(A_),_,60],band:[new $n(1,1,1,30),_,4],bead:[b,_,60],tie:[L,_,4],block:[w,_,8],spike:[new Y0(1,1,10).translate(0,.5,0),T,44],loop:[L,T,30],pin:[b,T,16],plate:[w,T,10],sleeve:[new $n(1,1,1,22),T,8]};Object.entries(E).forEach(([we,[Ae,rt,dt]])=>{let at=new Sr(Ae,rt,dt);at.setColorAt(0,Wi),at.count=0,at.visible=!1,at.frustumCulled=!1,at.userData.most=dt,U[we]=at,o.add(at)});let M={},R=(we,Ae,rt,dt,at,S,N)=>{let Y=U[we],X=M[we]||0;X>=Y.userData.most||(Q.set(dt,at,S),Y.setMatrixAt(X,ie.compose(Ae,rt,Q)),Y.setColorAt(X,N),M[we]=X+1)},z=new mt,O=new mt,Z=new mt,ie=new mt,q=new Ri,se=new P,Q=new P,pe=new P,_e=new P(0,1,0),ze=(we,Ae,rt,dt,at)=>{pe.copy(dt).sub(rt);let S=pe.length();pe.divideScalar(S),q.setFromUnitVectors(_e,pe),se.copy(rt).addScaledVector(pe,S*.025),Q.set(at,S*.95,at*.9),we.setMatrixAt(Ae,ie.compose(se,q,Q))},je=(we,Ae,rt,dt)=>{pe.copy(rt).sub(Ae);let at=pe.length();q.setFromUnitVectors(_e,pe.divideScalar(at)),Q.set(dt,at,dt*.9),d.setMatrixAt(we,ie.compose(Ae,q,Q))},te=()=>{$=Math.random()<.5?0:1,de=0},ae=(we,Ae,rt)=>{q.identity(),Q.set(rt,rt*1.2,rt*.82),c.setMatrixAt(we,ie.compose(Ae,q,Q))},k=(we,Ae,rt,dt)=>{let at=Ae.x+Ae.z*.3,S=Ae.y-Ae.z*.72,N=rt.x+rt.z*.3,Y=rt.y-rt.z*.72,X=N-at,F=Y-S,ve=Math.hypot(X,F);q.setFromAxisAngle(Da,Math.atan2(F,X)),se.set((at+N)/2,(S+Y)/2,.022),Q.set(ve*1.68,dt,1),u.setMatrixAt(we,ie.compose(se,q,Q))},H=[new P,new P,new P,new P],W=new P,ce=new P,re=new P,me=new P,K=new P,ue=new P,C=new P,Se=new P,he=new P,fe=new P,oe=new P,ye=new Ri,J=new Ri,ge=new Ri().setFromAxisAngle(_e,Math.PI/2),A=new Ge(15328988),y=new Ge(15328988),I=(we,Ae,rt,dt,at)=>{pe.copy(rt).sub(Ae);let S=pe.length();S<1e-4||(ye.setFromUnitVectors(_e,pe.divideScalar(S)),R(we,Ae,ye,dt,S,dt,at))},G=0,ee=(we,Ae,rt,dt,at,S,N,Y)=>{let X=1.65*G;ue.set(Ae*X,rt*X,dt*X).applyQuaternion(J).add(K),R(we,ue,J,at*X,S*X,N*X,Y)},le={key(){return ee("loop",0,-.42,0,.36,.36,.46,Xi),ee("plate",0,-1.36,0,.17,1.3,.09,Xi),ee("plate",.15,-1.84,0,.2,.13,.08,Xi),ee("plate",.13,-1.58,0,.15,.12,.08,Xi),2},fob(){return ee("plate",0,-.86,0,.86,1.28,.2,Wi),ee("block",0,-.86,.04,.72,1.14,.24,ps),ee("pin",0,-.62,.17,.15,.15,.05,Wi),ee("pin",0,-1.02,.17,.15,.15,.05,Wi),1.5},cassette(){return ee("block",0,-.62,0,1.3,.86,.17,ps),ee("block",0,-.44,.09,1.06,.28,.02,A),ee("loop",-.3,-.78,.1,.13,.13,.06,Xi),ee("loop",.3,-.78,.1,.13,.13,.06,Xi),1.1},film(){return ee("block",0,-.62,0,.7,.92,.7,A),ee("plate",0,-.13,0,.78,.1,.78,Wi),ee("plate",0,-1.11,0,.78,.1,.78,Wi),ee("block",.46,-.68,0,.34,.5,.03,A),1.2},tag(){return ee("plate",0,-.8,0,.84,1.16,.07,Xi),ee("block",0,-.9,.05,.62,.4,.02,ps),1.4}},j={upper:null,jaw:null,eyes:null,hinge:new P,yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0,notice:0,wide:0,duck:0,open:0,bite:0,blink:0,nextBlink:2600,glance:0,nextGlance:5e3,gaze:0,gazeY:0},ne=null,Te=!1,Ve=0,Me=0,Pe=n.clone();Pe.vertexColors=!0,Pe.onBeforeCompile=s(.36);try{let we=new Worker("/skull-model.js?v=2");we.onmessage=({data:Ae})=>{we.terminate();let rt=dt=>{let at=new Wt,S=new Float32Array(dt.occ.length*3);dt.occ.forEach((Y,X)=>{S[X*3]=S[X*3+1]=S[X*3+2]=.1+.9*Y*Y}),at.setAttribute("position",new St(dt.position,3)),at.setAttribute("normal",new St(dt.normal,3)),at.setAttribute("color",new St(S,3)),at.setIndex(new St(dt.index,1));let N=new Sr(at,Pe,1);return N.frustumCulled=!1,N.castShadow=N.receiveShadow=!0,o.add(N),N};if(j.hinge.fromArray(Ae.hinge),j.upper=rt(Ae.upper),j.jaw=rt(Ae.jaw),j.eyes=new Sr(new rn(1,12,10),new xr({color:16777215,fog:!1}),2),j.eyes.frustumCulled=!1,o.add(j.eyes),window.trbnCharacter?.name==="santa"){let dt=t_(e);dt.cloth.onBeforeCompile=s(.22);let at=S=>{let N=new bt(S,dt.cloth);return N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1,N};ne={...dt,crown:at(dt.crown),tail:at(dt.tail),all:[]},ne.all=[ne.beard,ne.moustache,ne.brim,ne.pom,ne.crown,ne.tail],ne.wool=[ne.beard,ne.moustache,ne.brim,ne.pom].map(S=>S.material),ne.wool.forEach(S=>{S.onBeforeCompile=s(.2)}),ne.all.forEach(S=>{S.matrixAutoUpdate=!1,S.receiveShadow=!0,S.visible=!1,o.add(S)}),di.theme(i.value)}},we.postMessage({})}catch{}let Ze=null,be=null,Le=1,qe=0,Ye=0,ut=0,B=7,xe=5,D=0,V=!1,$=-1,de=0,Ue=0,He=0,Je=13,Oe={half:7,tall:5},ht=new P,Tt=-1,ct=0,st=0,$t=new mt,yt=new P,ei=new Ri,ti=new P,Mi=new mt;[l,h,c,d,g,v.mesh,...Object.values(U)].forEach(we=>{we.castShadow=we.receiveShadow=!0});let di={group:o,get tilt(){return $<0?0:($?-1:1)*Ue},wave(we=Math.random()<.5?0:1){$<0&&($=we,de=0)},place(we,Ae,rt){Oe.half=we,Oe.tall=Ae,rt&&(Je=rt),V||(V=!0,B=we,xe=Ae)},theme(we){i.value=we;for(let Ae of[n,Pe,p])Ae.color.set(we?3816e3:15328470),Ae.envMapIntensity=we?.5:.42;ne?.wool.forEach(Ae=>{Ae.color.set(we?12171709:16184558)})},drum(we=Math.random()<.5?0:1){Tt<0&&(Tt=we,ct=0)},dress(we,Ae){let rt=w_[we]||null;Ae?y.setRGB(Ae[0],Ae[1],Ae[2],Rt):y.copy(fs),rt!==Ze&&(Ze=rt,Ye+=.9),Te=!!Ae,Ae?a.setRGB(Ae[0],Ae[1],Ae[2],Rt):a.setRGB(.42,.42,.44),j.bite=j.notice=j.wide=1,Me+=(Math.random()<.5?-1:1)*3.2},update(we,Ae,rt,dt=0,at=0){let S=1-Math.exp(-Ae/180);B+=(Oe.half-B)*S,xe+=(Oe.tall-xe)*S,D+=(Math.min(1,rt*20)-D)*(1-Math.exp(-Ae/140)),t.value=we/1e3;let N=0,Y=0,X=0,F=0;be!==Ze?(Le=Math.max(0,Le-Ae/110),Le||(be=Ze,A.copy(y))):Le=Math.min(1,Le+Ae/260);let ve=Le-1;G=be?Math.max(0,1+2.7*ve*ve*ve+1.7*ve*ve):0,Object.keys(M).forEach($e=>{M[$e]=0});let Ie=be&&(be.cuff||be.beads||be.tie||be.band);if(ut+=((Ie?1.25:be?.charm?.9:0)-ut)*(1-Math.exp(-Ae/320)),Ye+=(-qe*26-Ye*2.4+D*2.2*Math.sin(we*.012))*(Ae/1e3),qe+=Ye*(Ae/1e3),He||(He=we+12e3+Math.random()*16e3),$<0&&we>He&&rt<.01&&te(),$>=0){de+=Ae;let $e=Ot(de/640,0,1),ke=Ot((3500-de)/640,0,1);Ue=cn(Math.min($e,ke)),de>3500&&($=-1,Ue=0,He=we+24e3+Math.random()*42e3)}r.value.lerp(a,1-Math.exp(-Ae/420)),st||(st=we+6500+Math.random()*6e3),Tt<0&&$<0&&we>st&&rt<.01&&(Tt=Math.random()<.5?0:1,ct=0),Tt>=0&&(ct+=Ae,(ct>1500||rt>.02)&&(Tt=-1,st=we+11e3+Math.random()*15e3));let Ne=Math.sin(we*.00125);j.duck+=(D*.42-j.duck)*(1-Math.exp(-Ae/160));let Be=Math.max(-10.9,-xe*1.16-.1*Pl-.2-T_)-j.duck,Qe=Be-1.38*Pl,Ke=$<0?0:($?1:-1)*Ue;yt.set(Math.sin(we*37e-5)*.05,Qe-.28+Ne*.05+j.duck*.35,hu-.35),ei.setFromAxisAngle(_e,j.yaw*.2-Ke*.08).multiply(ye.setFromAxisAngle(Da,Ke*.055+j.roll*.3)).multiply(J.setFromAxisAngle(Qc,.05+Ne*.006)),ti.set(1+Ne*.006,1,1+Ne*.022),g.matrix.compose(yt,ei,ti);let We=.06+Math.sin(we*.0105)*.14,ot=We+Math.sin(we*.0105-.8)*.18,vt=Math.cos(ot),_t=Math.sin(ot);if([-1,1].forEach(($e,ke)=>{let Re=$e*B,Si=-xe*(ke?.2:.1)+Math.sin(we*7e-4+ke*2)*.05,ii=(Xe,et,nt,Et)=>Xe.set(Re+$e*et*Vt,Si+ut+nt*Vt,Et),Mt=ke===$?Ue:0,Ti=Ot(Je-B-4,-1.6,Yt.wrist[0])-.41,zt=Ti+dn*.944*Math.sin(We),Ei=Ll[0]+dn*.944*Math.cos(We),ft=(Xe,et)=>zt+Xe*vt+et*_t,Ft=(Xe,et)=>Ei-Xe*_t+et*vt,Di=xi[0]+(zt-xi[0])*Mt,Ut=xi[1]+(Ei-xi[1])*Mt,sr=xi[2]+(Yt.wrist[2]-xi[2])*Mt,bi=Math.PI*Mt,Rr=Math.cos(bi),vs=Math.sin(bi),pn=(Xe,et,nt,Et)=>{let si=(yi[0]*et+yi[1]*nt)*(1-Rr);return Xe.set($e*(et*Rr+yi[1]*Et*vs+yi[0]*si),nt*Rr-yi[0]*Et*vs+yi[1]*si,Et*Rr+(yi[0]*nt-yi[1]*et)*vs)};pn(oe,0,0,1);let _s=(Xe,et,nt,Et,si,pi,or)=>{if(!Mt)return ii(Xe,et,nt,Et);let ji=si-zt,lr=pi-Ei,qi=or-Yt.wrist[2],Xr=2*(yi[0]*ji+yi[1]*lr),jr=et-xi[0],qr=nt-xi[1],Yr=Et-xi[2];return pn(fe,jr+(yi[0]*Xr-ji-jr)*Mt,qr+(yi[1]*Xr-lr-qr)*Mt,Yr+(-qi-Yr)*Mt),ii(Xe,Di,Ut,sr).add(fe)},xs=(Xe,et,nt,Et,si)=>_s(Xe,et[0],et[1],et[2],ft(nt,Et),Ft(nt,Et),si);lu.forEach((Xe,et)=>{let nt=Math.sin(we*.0013+et*1.3+ke*2.4)*.012-D*.07,Et=Math.cos(Xe.phi),si=Math.sin(Xe.phi),pi=ke===1&&et>=2,or=ke===Tt&&!pi?Math.max(0,Math.sin((ct-(3-et)*85)*.0137))**1.5*El(ct/160)*El((1400-ct)/220):0,ji=pi?[.12,-.98,-1.1,-.86]:[.52+nt*.4,1.2+nt+or*.16,.92+nt*1.3+or*.46,.3+nt*.4+or*.66],lr=Xe.k[0],qi=Xe.k[1],Xr=ot+Yt.spread[et],jr=ft(Yt.knuckle[et][0],Yt.knuckle[et][1]),qr=Ft(Yt.knuckle[et][0],Yt.knuckle[et][1]),Yr=Yt.wrist[2]+.06;_s(H[0],lr,qi,ji[0],jr,qr,Yr);let Il=lr,Nl=qi,Dl=ji[0];for(let Pt=0;Pt<3;Pt++){let Ms=ji[Pt+1]-ji[Pt],Ol=Math.sqrt(Math.max(.03,Xe.L[Pt]*Xe.L[Pt]-Ms*Ms)),zl=lr-Ol*Et,Fl=qi+Ol*si;if(Pt===0){let Bl=Il/(Il-zl);Nl=qi+(Fl-qi)*Bl,Dl=ji[0]+Ms*Bl}lr=zl,qi=Fl,jr+=Math.sin(Xr)*Xe.L[Pt],qr+=Math.cos(Xr)*Xe.L[Pt],Yr+=.14*(Pt+1)*(.5+Pt*.25),Xr+=.05,_s(H[Pt+1],lr,qi,ji[Pt+1],jr,qr,Yr)}if(ii(ce,0,Nl,Dl),ze(l,N++,H[0],H[1],Xe.r*Vt),ze(l,N++,H[1],H[2],Xe.r*.86*Vt),ze(h,Y++,H[2],H[3],Xe.r*.8*Vt),xs(W,Xe.base,Yt.base[et][0],Yt.base[et][1],Yt.wrist[2]),ze(l,N++,W,H[0],.34*Vt),be){if(be.glove){m[et].copy(H[0]),f[et].copy(W),x[0].copy(W).lerp(H[0],.72);for(let Pt=0;Pt<4;Pt++)x[Pt+1].copy(H[Pt]);v.finger(ke,et,x,Xe.r*Vt,be.glove==="full"?0:.5,G,oe)}if(be.studs&&(re.copy(H[0]).addScaledVector(oe,Xe.r*1.2),pn(me,.5,.35,.8).normalize(),ye.setFromUnitVectors(_e,me),R("spike",re,ye,.2*G,.66*G,.2*G,Wi)),be.rings?.includes(et)){re.copy(H[0]).lerp(H[1],.6),me.copy(H[1]).sub(H[0]).normalize(),ye.setFromUnitVectors(_e,me);let Pt=Xe.r*.84*G;R("sleeve",re,ye,Pt,.32*G,Pt,Wi),re.addScaledVector(oe,Pt*.92),ye.identity(),R("pin",re,ye,.17*G,.17*G,.09*G,Wi)}ke===1&&et===1&&(C.copy(H[1]).lerp(H[2],.3),Se.copy(H[2]).sub(H[1]).normalize())}!pi&&Mt<.3&&(k(F++,ce,H[1],1.1+H[1].z*.55),k(F++,H[1],H[2],.95+H[2].z*.5),k(F++,H[2],H[3],.8),K.copy(H[3]),K.z=.05,ue.copy(H[3]).lerp(H[2],.3),ue.z=.12,k(F++,ue,K,.46))});for(let Xe=0;Xe<4;Xe++)xs(H[Xe],y_[Xe],Yt.thumb[Xe][0],Yt.thumb[Xe][1],Yt.wrist[2]+.05+Xe*.05);ze(l,N++,H[0],H[1],.37*Vt),ze(l,N++,H[1],H[2],.33*Vt),ze(h,Y++,H[2],H[3],.29*Vt),M_.forEach((Xe,et)=>ae(X++,xs(W,Xe,Yt.carpal[et][0],Yt.carpal[et][1],Yt.wrist[2]-.02),(.27+et%3*.04)*Vt));let ys=Xe=>ii(Xe,Di,Ut,sr);if(ii(re,Oa[0]+(Ti-Oa[0])*Mt,Oa[1]+(Ll[0]-Oa[1])*Mt,Oa[2]+(Ll[1]-Oa[2])*Mt),ys(me),ht.copy(re).sub(me).normalize(),S_.forEach(([Xe,et,nt],Et)=>{W.copy(me).add(pn(fe,Xe,et,0)),ce.set(re.x+$e*Xe*.4,re.y+et*.4,re.z),je(Et+ke*3,W,ce,nt*Vt)}),K.set($e*Tl[0],Tl[1],Tl[2]).applyMatrix4(g.matrix),je(2+ke*3,K,re,.74*Vt),ae(X++,re,.56*Vt),ae(X++,K,.66*Vt),be){if(be.glove){x[0].copy(H[0]).lerp(H[1],-.45);for(let nt=0;nt<4;nt++)x[nt+1].copy(H[nt]);v.finger(ke,4,x,.4*Vt,be.glove==="full"?0:.55,G,oe),v.palm(ke,m,f,ys(re),ht,lu[0].r*Vt,G,oe)}let Xe=.98*Vt;ys(re).addScaledVector(ht,be.glove?.3:.45),me.copy(ht).cross(Da).normalize(),K.copy(me).cross(ht);let et=(nt,Et)=>ue.copy(re).addScaledVector(me,Math.cos(nt)*Et).addScaledVector(K,Math.sin(nt)*Et);if(ye.setFromUnitVectors(_e,ht),be.cuff){R("band",re,ye,Xe*G,.9*G,Xe*G,ps);let nt=be.cuff==="spikes"?11:16;for(let Et=0;Et<nt;Et++){let si=Et/nt*Math.PI*2;et(si,Xe*.97),K.copy(ue).sub(re).normalize(),J.setFromUnitVectors(_e,K);let pi=be.cuff==="spikes"?.62:.2,or=be.cuff==="spikes"?.17:.13;R("spike",ue,J,or*G,pi*G,or*G,Wi),K.copy(me).cross(ht)}}if(be.beads)for(let nt=0;nt<be.beads;nt++){let Et=nt*.46,si=13+nt;for(let pi=0;pi<si;pi++)re.addScaledVector(ht,Et),et(pi/si*Math.PI*2+nt,Xe),re.addScaledVector(ht,-Et),J.identity(),R("bead",ue,J,.23*G,.23*G,.23*G,(pi+nt)%3?A:fs)}ye.setFromUnitVectors(Da,ht),be.tie&&R("tie",re,ye,Xe*G,Xe*G,Xe*.9*G,A),be.band&&(J.setFromUnitVectors(_e,ht),R("band",re,J,Xe*.99*G,.5*G,Xe*.99*G,fs),et(Math.PI/2,Xe),R("block",ue,J,.9*G,.34*G,.12*G,fs))}}),be?.charm){let $e=qe+Math.sin(we*9e-4)*.05;he.set(Math.sin($e),-Math.cos($e),.07).normalize(),ye.setFromUnitVectors(Da,Se),R("loop",C,ye,.38*G,.38*G,.42*G,Xi),re.copy(C).addScaledVector(he,.34*G),me.copy(he).negate(),ye.setFromUnitVectors(_e,me);for(let Re=0;Re<4;Re++)re.addScaledVector(he,.33*G),J.copy(ye),Re%2&&J.multiply(ge),R("loop",re,J,.17*G,.27*G,.17*G,Xi);K.copy(re).addScaledVector(he,.3*G),J.copy(ye),me.set(0,1,0),J.multiply(q.setFromAxisAngle(me,Math.sin(we*.0011)*.36+qe*1.5)),ee("loop",0,0,0,.12,.12,.1,Xi);let ke=le[be.charm]();me.copy(C).addScaledVector(he,(1.8+ke*1.65)*G),k(F++,C,me,1.1*Vt)}if(u.count=F,j.upper){let $e=Ke,ke=Math.min(.05,Ae/1e3);we>j.nextGlance&&(j.glance=Math.random()<.4?0:(Math.random()-.5)*.9,j.nextGlance=we+2500+Math.random()*5e3),j.notice=Math.max(0,j.notice-Ae/1100),j.wide+=((j.notice>.35?1:0)-j.wide)*(1-Math.exp(-Ae/90));let Re=El(j.notice*2.4)*(1-Math.abs($e)),Si=Ot(dt*.3+j.glance*(1-Re)+$e*.42+Re*.46,-.62,.62),ii=Ot(at*.12+Math.sin(we*6e-4)*.02-.1+Re*.2-Math.abs($e)*.06,-.3,.2),Mt=$e*.13+Math.sin(we*43e-5)*.03-Re*.07+j.glance*(1-Re)*.08;j.vy+=((Si-j.yaw)*62-j.vy*10.5)*ke,j.yaw+=j.vy*ke,j.vp+=((ii-j.pitch)*62-j.vp*10.5)*ke,j.pitch+=j.vp*ke,j.vr+=((Mt-j.roll)*46-j.vr*8)*ke,j.roll+=j.vr*ke,j.bite=Math.max(0,j.bite-Ae/480);let Ti=D*(.1+.13*Math.abs(Math.sin(we*.03))),zt=j.bite*(.24+.24*Math.sin(j.bite*12)),Ei=Math.abs($e)*(.16+.2*Math.abs(Math.sin(we*.0095)));j.open+=(Math.max(0,Ti,zt,Ei,.012+Math.sin(we*9e-4)*.012)-j.open)*(1-Math.exp(-Ae/55)),we>j.nextBlink&&(j.blink=1,j.nextBlink=we+1800+Math.random()*4600),j.blink=Math.max(0,j.blink-Ae/130),j.gaze+=(Ot(dt*.9+j.glance*1.1*(1-Re)+$e+Re,-1,1)-j.gaze)*(1-Math.exp(-Ae/70)),j.gazeY+=(Ot(at*.8-Re*.9,-1,1)-j.gazeY)*(1-Math.exp(-Ae/70));let ft=Pl;if(q.setFromAxisAngle(_e,j.yaw).multiply(ye.setFromAxisAngle(Qc,j.pitch)).multiply(J.setFromAxisAngle(Da,j.roll)),se.set(Math.sin(we*37e-5)*.04,Be+Math.sin(we*83e-5)*.05,hu+.4),Q.setScalar(ft),ie.compose(se,q,Q),j.upper.setMatrixAt(0,ie),z.copy(ie).multiply(O.makeTranslation(j.hinge.x,j.hinge.y,j.hinge.z)).multiply(Z.makeRotationX(j.open*.62)).multiply(O.makeTranslation(-j.hinge.x,-j.hinge.y,-j.hinge.z)),j.jaw.setMatrixAt(0,z),[-1,1].forEach((Ft,Di)=>{re.set(Ft*.45+j.gaze*.08,-.08+j.gazeY*.05,.5).applyMatrix4(ie),ye.identity();let Ut=(.085+j.wide*.024)*ft;Q.set(Ut,Ut*(1-.92*Math.min(1,j.blink*2)),Ut),j.eyes.setMatrixAt(Di,z.compose(re,ye,Q))}),ne){ne.beard.matrix.copy(z.copy(ie).multiply(O.makeTranslation(j.hinge.x,j.hinge.y,j.hinge.z)).multiply(Z.makeRotationX(j.open*.62)).multiply(O.makeTranslation(-j.hinge.x,-j.hinge.y,-j.hinge.z)));for(let Ft of[ne.moustache,ne.brim,ne.crown])Ft.matrix.copy(ie);Me+=(-Ve*34-Me*3.1-(j.vy*9+j.vr*16))*ke,Ve=Ot(Ve+Me*ke,-.5,.5),Mi.copy(ie).multiply(O.makeTranslation(...ne.pivot)).multiply(Z.makeRotationZ(Ve-j.roll*.8+Math.sin(we*.0011)*.03)),ne.tail.matrix.copy(Mi),ne.pom.matrix.copy(Mi).multiply(O.makeTranslation(...ne.tip)),ne.cloth.color.copy(Te?A:ne.charcoal),Te&&ne.cloth.color.multiplyScalar(.62),ne.all.forEach(Ft=>{Ft.visible=!0})}j.upper.instanceMatrix.needsUpdate=!0,j.jaw.instanceMatrix.needsUpdate=!0,j.eyes.instanceMatrix.needsUpdate=!0}be?.glove?v.commit(be.glove):v.hide(),Object.entries(U).forEach(([$e,ke])=>{let Re=M[$e]||0;ke.count=Re,ke.visible=Re>0,Re&&(ke.instanceMatrix.needsUpdate=!0,ke.instanceColor.needsUpdate=!0)}),[l,h,c,u,d].forEach($e=>{$e.instanceMatrix.needsUpdate=!0})}};return di}function C_({host:e,stage:t,items:i,onHover:r,onOpen:a,onPlay:n}){let s=document.createElement("canvas");s.className="tv-canvas",s.setAttribute("aria-hidden","true"),e.append(s);let o;try{o=new mc({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s.remove(),null}let l=Math.min(devicePixelRatio||1,1.25);o.setPixelRatio(l),o.outputColorSpace=Rt,o.setClearColor(0,0),o.shadowMap.enabled=!0,o.shadowMap.type=kl;let h=bl(o),c=Rl(h),u=new Yn;u.background=new Ge(131587),u.fog=new C0(131587,40,96);let d=new Fc(16777215,1.9);d.position.set(-15,12,20),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-17,right:17,top:13,bottom:-13,near:6,far:58}),d.shadow.bias=-.0012,d.shadow.normalBias=.05,d.shadow.radius=5,d.shadow.intensity=.82,u.add(d);let p=new ui(30,1,1,200);p.position.set(0,0,40);let g=new gi({vertexShader:d_,fragmentShader:p_,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{a:{value:Ar},b:{value:Ar},fade:{value:1},time:{value:0},focus:{value:new Ee(.47,.55)},light:{value:0}}}),v=new bt(new vi(2,2),g);v.frustumCulled=!1,v.renderOrder=-10,u.add(v);let m=new Bc(16777215,.32);u.add(m);let f=new Ge(16777215),x=new Ge(16777215),_=new Ge(16777215),T=new bt(new vi(1,1),new gi({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:f_,transparent:!0,fog:!1,uniforms:{a:{value:Ar},b:{value:Ar},roll:{value:1},dir:{value:1},speed:{value:0},time:{value:0},sheen:{value:-2},show:{value:0}}}));T.renderOrder=1;let L=new Vr;u.add(L),L.add(T);let b=new bt(new vi(1,1),new xr({color:328965,fog:!1}));b.position.z=-.04,L.add(b);let w=new bt(new yr(1,1,1),new Qt({color:723723,roughness:.42,envMap:h,envMapIntensity:.9}));w.castShadow=!0,L.add(w);let U=R_(h);L.add(U.group);let E=0,M=0,R=i.map((D,V)=>{let $=de=>{let Ue=Math.sin((V+1)*12.9898*de)*43758.5453;return Ue-Math.floor(Ue)};return{rx:$(1)-.5,ry:$(2)-.5,rz:$(3)-.5,wob:$(4)*6.28,tilt:($(5)-.5)*.022,pile:$(6)-.5}}),z=i.map((D,V)=>{let $=Cl(c,R[V].tilt),de=new bt(c.hit,new xr({visible:!1}));return de.userData.index=V,$.group.add(de),$.hit=de,$.group.children[0].castShadow=!0,$.group.children.slice(0,4).forEach(Ue=>{Ue.receiveShadow=!0}),$.label.receiveShadow=!0,u.add($.group),$}),O=110,Z=new Float32Array(O*3),ie=new Float32Array(O*3);for(let D=0;D<O;D++)Z.set([(Math.random()-.5)*34,(Math.random()-.5)*23,Math.random()*36],D*3),ie.set([Math.random(),Math.random(),Math.random()],D*3);let q=new Wt;q.setAttribute("position",new St(Z,3)),q.setAttribute("seed",new St(ie,3));let se=new I0(q,new gi({vertexShader:m_,fragmentShader:g_,transparent:!0,depthWrite:!1,blending:Ss,fog:!1,uniforms:{time:{value:0},flow:{value:0},px:{value:1},tint:{value:new Ge(.3,.3,.3)}}}));se.frustumCulled=!1,se.renderOrder=3,u.add(se);let Q=new Map,pe=new Map,_e=(D,V)=>{if(Q.has(D)){let de=Q.get(D);de.complete&&de.naturalWidth?V(de):de.addEventListener("load",()=>V(de),{once:!0});return}let $=new Image;$.decoding="async",$.src=i[D].src,Q.set(D,$),$.addEventListener("load",()=>V($),{once:!0})},ze=document.fonts?.load?Promise.all([document.fonts.load('40px "DT Punk"'),document.fonts.load('900 40px "Inter Tight"')]).catch(()=>{}):Promise.resolve(),je=D=>{z[D].wanted||(z[D].wanted=!0,_e(D,V=>ze.then(()=>{let $=iu(V),de=(Ue,He)=>{Ue.material.map=He,Ue.material.emissiveMap=He,Ue.material.emissiveIntensity=.55,Ue.material.color.set(16777215),Ue.material.needsUpdate=!0};de(z[D].label,l_(V,i[D],$)),de(z[D].spine,h_(i[D],$)),Zc(i[D].project,D,Jc(V)).forEach((Ue,He)=>{let Je=z[D].stickers[He];if(!Je)return;let Oe=new Tr(us(Ue,256));Oe.colorSpace=Rt,Oe.anisotropy=4,Je.material.map=Oe,Je.material.emissiveMap=Oe,Je.material.needsUpdate=!0})})))},te=D=>{pe.has(D)||(pe.set(D,null),_e(D,V=>{let $=new Tr(V);$.colorSpace=Rt,$.anisotropy=8,$.generateMipmaps=!0,$.minFilter=Ji;let de=document.createElement("canvas");de.width=de.height=6;let Ue=de.getContext("2d",{willReadFrequently:!0});Ue.drawImage(V,0,0,6,6);let He=Ue.getImageData(0,0,6,6).data,Je=0,Oe=0,ht=0;for(let yt=0;yt<He.length;yt+=4)Je+=He[yt],Oe+=He[yt+1],ht+=He[yt+2];let Tt=new Ge(Je/9180,Oe/9180,ht/9180).convertSRGBToLinear(),ct=Math.max(Je,Oe,ht,1),st=255/ct,$t=`rgba(${[Je,Oe,ht].map(yt=>Math.round(yt*st)).join(",")},.3)`;pe.set(D,{texture:$,ratio:V.naturalWidth/V.naturalHeight,avg:Tt,glow:$t,light:b_(V)}),D===ye&&ge(D)}))},ae=new Yn,k=new Xo(-1,1,1,-1,0,1),H=new gi({vertexShader:c_,fragmentShader:u_,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},time:{value:0},glitch:{value:1},power:{value:0},bend:{value:1},light:{value:0}}}),W=new bt(new vi(2,2),H);W.frustumCulled=!1,ae.add(W);let ce=null,re=0,me=0;function K(){let D=Math.round(re*l),V=Math.round(me*l);(!ce||ce.width!==D||ce.height!==V)&&(ce?.dispose(),ce=new dr(D,V,{samples:2,type:$r,colorSpace:"",generateMipmaps:!0,minFilter:Ji,magFilter:wi})),H.uniforms.map.value=ce.texture,p.aspect=re/me,p.updateProjectionMatrix(),oe()}let ue=()=>{let D=80*Math.tan(p.fov*Math.PI/360);return{vh:D,vw:D*p.aspect}},C=4/3,Se=0,he=1,fe={w:0,h:0,goalW:1,goalH:1};function oe(D=!0){let{vh:V,vw:$}=ue(),de=$*.62,Ue=V*.62,He=de,Je=He/C;Je>Ue&&(Je=Ue,He=Je*C),Se=V*.06,fe.goalW=He,fe.goalH=Je,(D||!fe.w)&&(fe.w=He,fe.h=Je),w.position.z=-.05-ou/2,U.place((He+.16)/2,Je/2,40*Math.tan(p.fov*Math.PI/360)*p.aspect),g.uniforms.focus.value.set(.5,.5+Se/V),se.material.uniforms.px.value=me*l/(2*Math.tan(p.fov*Math.PI/360))}let ye=-1,J=1;function ge(D){let V=pe.get(D);if(!V)return;g.uniforms.a.value!==V.texture&&(g.uniforms.b.value=g.uniforms.a.value===Ar?V.texture:g.uniforms.a.value,g.uniforms.a.value=V.texture,g.uniforms.fade.value=0),x.copy(V.avg).lerp(_,.3),document.documentElement.style.setProperty("--tube-glow",V.glow),window.trbnRingTint?.(V.light),U.dress(i[D]?.project,V.light);let $=T.material.uniforms;if($.a.value!==V.texture){let Ue=$.a.value===Ar;$.b.value=Ue?V.texture:$.a.value,$.a.value=V.texture,$.dir.value=J<0?-1:1,he=Ue?1:0}let de=!$.show.value;$.show.value=1,V.light?se.material.uniforms.tint.value.setRGB(...V.light,Rt).lerp(_,.45).multiplyScalar(.5):se.material.uniforms.tint.value.setRGB(.42,.42,.42),C=V.ratio,oe(de)}function A(){let D=s.clientWidth,V=s.clientHeight;!D||!V||(re=D,me=V,o.setSize(re,me,!1),K())}new ResizeObserver(A).observe(s),A();let y=()=>{let D=document.documentElement.classList.contains("theme-light")?1:0;g.uniforms.light.value=D,H.uniforms.light.value=D,u.fog.color.set(D?13224389:131587),u.background.set(D?13224389:131587),U.theme(D),se.visible=!D};y(),addEventListener("trbn:theme",y);let I=(D,V,$)=>cn(Ot(($-D)/(V-D),0,1));function G(D,V,$,de,Ue){let{vh:He,vw:Je}=ue(),Oe=cn(Ot(1-Math.abs(de)*1.15,0,1)),ht=D.group,Tt=Math.sin(Ue*5e-4+V.wob),ct={x:Je*.275,y:-He*.265,z:8,s:.52,rx:-.16+Tt*.012,ry:-.3+Math.cos(Ue*4e-4)*.018,rz:.05},st;if(de>=0){let $t=$%2?1:-1,yt=1-de*4.2;st={x:$t*Je*.49,y:He*.1+V.pile*1.2-de*.12,z:yt,s:.46,rx:V.rx*.1,ry:-$t*.92+V.ry*.08,rz:$t*.03+V.rz*.04},st={x:At(st.x,ct.x,Oe),y:At(st.y,ct.y,Oe),z:At(st.z,ct.z,Oe),s:At(st.s,ct.s,Oe),rx:At(st.rx,ct.rx,Oe),ry:At(st.ry,ct.ry,Oe),rz:At(st.rz,ct.rz,Oe)}}else{let $t=hs*.5,yt=I(0,.9,-de),ei={x:-Je*.265+V.pile*.45,y:-He*.19+(de+1)*$t,z:7,s:.5,rx:-Math.PI/2+.34,ry:.1+V.ry*.05,rz:V.rz*.022};st={x:At(ct.x,ei.x,yt),y:At(ct.y,ei.y,yt)+Math.sin(yt*Math.PI)*3,z:At(ct.z,ei.z,yt),s:At(ct.s,ei.s,yt),rx:At(ct.rx,ei.rx,yt),ry:At(ct.ry,ei.ry,yt),rz:At(ct.rz,ei.rz,yt)}}ht.position.set(st.x,st.y,st.z),ht.scale.setScalar(st.s),ht.rotation.set(st.rx,st.ry,st.rz),ht.visible=de>-8&&de<12&&st.y>-He*.85}let ee=new Fv,le=new Ee,j=null,ne=-2,Te=!1,Ve=()=>{ne!==-2&&(ne=-2,r(-1),t.classList.remove("is-pointing"))},Me=()=>{if(Te=!1,!j){Ve();return}let[D,V]=window.trbnBend?window.trbnBend(j.x,j.y,re,me):[j.x,j.y],$=D/re,de=V/me;if($<0||$>1||de<0||de>1){Ve();return}le.set($*2-1,-(de*2-1)),ee.setFromCamera(le,p);let Ue=ee.intersectObjects([...z.filter(Je=>Je.group.visible).map(Je=>Je.hit),T],!1)[0],He=Ue?Ue.object===T?-1:Ue.object.userData.index:-2;He!==ne&&(ne=He,r(He>=0?He:-1),t.classList.toggle("is-pointing",He!==-2))};t.addEventListener("pointermove",D=>{let V=s.getBoundingClientRect();j={x:D.clientX-V.left,y:D.clientY-V.top},Te=!0}),t.addEventListener("pointerleave",()=>{j=null,Te=!0}),t.addEventListener("click",D=>{D.target.closest("a, button")||(Me(),ne!==-2&&a(ne===-1?ye:ne))});let Pe=!1;Promise.all([o.compileAsync(u,p),o.compileAsync(ae,k)]).then(()=>{Pe=!0},()=>{Pe=!0});let Ze=1,be=0,Le=0,qe=0,Ye=0,ut=0,B=!1,xe=!0;return{frame:(D,V,$,de=1)=>{if(!xe||!Pe)return;let Ue=D-qe,He=Math.abs(Ue);qe=D,He>4e-4&&(J=Ue),Le+=Ue*11+$*9e-4;let Je=Ot(D/Math.max(1,i.length-1),0,1);z.forEach((ti,Mi)=>{let di=Mi-D;if(di>-7&&di<7&&je(Mi),G(ti,R[Mi],Mi,di,V),Math.abs(di)<3){ti.reels[0].hub.rotation.z=-Le,ti.reels[1].hub.rotation.z=-Le*.82;let we=At(3.15,1.75,Je),Ae=At(1.75,3.15,Je);ti.reels[0].pack.scale.set(we,we,1),ti.reels[1].pack.scale.set(Ae,Ae,1)}});let Oe=Ot(Math.round(D),0,i.length-1);if(te(Oe),te(Math.min(i.length-1,Oe+1)),te(Math.max(0,Oe-1)),Oe!==ye){let ti=ye<0;ye=Oe,ti||(Ze=1,E=(Math.random()<.5?-1:1)*.9,n?.(Oe)),ge(Oe)}Ze=Math.max(Ze*Math.exp(-$/170),Ot(He*26,0,.7)),be||(be=V);let ht=Math.min(1,(V-be)/700);f.lerp(x,1-Math.exp(-$/500)),m.color.copy(f),g.uniforms.time.value=V/1e3,g.uniforms.fade.value=Math.min(1,g.uniforms.fade.value+$/900),H.uniforms.time.value=V/1e3,H.uniforms.glitch.value=Ze,M+=(-E*70-M*7)*($/1e3),E+=M*($/1e3),U.update(V,$,He,Ye,ut);let Tt=1-Math.exp(-$/180);fe.w+=(fe.goalW-fe.w)*Tt,fe.h+=(fe.goalH-fe.h)*Tt,T.scale.set(fe.w,fe.h,1),b.scale.set(fe.w+.16,fe.h+.16,1),w.scale.set(fe.w+.16,fe.h+.16,ou);let ct=T.material.uniforms,st=ct.roll.value;he=Math.min(1,he+$/620);let $t=he-1;ct.roll.value=he>=1?1:1+2.25*$t**3+1.25*$t**2,ct.speed.value=he>=1?0:Ot(Math.abs(ct.roll.value-st)/Math.max(1,$)*240,0,1),ct.time.value=V/1e3,ct.sheen.value=.55+L.rotation.y*13,se.material.uniforms.time.value=V/1e3,se.material.uniforms.flow.value=D*4.2,H.uniforms.power.value=1-(1-ht)**3,H.uniforms.bend.value=document.documentElement.classList.contains("crt")?0:1;let yt=j?j.x/re-.5:0,ei=j?j.y/me-.5:0;Ye+=(yt-Ye)*(1-Math.exp(-$/260)),ut+=(ei-ut)*(1-Math.exp(-$/260)),p.position.x=Ye*1.6,p.position.y=-ut*1,p.lookAt(0,0,0),L.position.y=Se+Math.sin(V*83e-5)*.05,L.rotation.set(Math.sin(V*61e-5)*.009+ut*.05+E*.012,Math.sin(V*47e-5)*.013+Ye*.1+E*.03,Math.sin(V*39e-5)*.0045+E*.008+U.tilt*.022),Te&&Me(),o.toneMapping=zi,o.setRenderTarget(ce),o.clear(),o.render(u,p),o.setRenderTarget(null),o.clear(),o.render(ae,k),s.style.opacity=String(Math.min(ht*3,1)*de),B||(B=!0,t.classList.add("tv-on"))},wave(D){U.wave(D)},drum(D){U.drum(D)},show(D){xe=D,s.style.display=D?"":"none",D&&A()},lighter(){l<=.8||(l=Math.max(.8,l-.2),o.setPixelRatio(l),A())}}}var cu={rest:{x:.222,y:-.252,z:6,s:.48,rx:-.22,ry:-.36,rz:.07},lift:{x:.2,y:-.21,z:9,s:.45,rx:-.07,ry:-.12,rz:.025}};function P_(){let e=document.createElement("canvas");e.width=256,e.height=160;let t=e.getContext("2d");return t.filter="blur(16px)",t.fillStyle="rgba(0,0,0,.9)",t.beginPath(),t.roundRect(44,38,168,84,16),t.fill(),un(e,1)}function L_({grid:e,scroller:t,items:i}){let r=document.createElement("canvas");r.className="tape-library",r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",left:"0",top:"0",zIndex:"3",pointerEvents:"none"}),e.append(r);let a;try{a=new mc({canvas:r,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{return r.remove(),null}let n=Math.min(devicePixelRatio||1,1.25);a.setPixelRatio(n),a.outputColorSpace=Rt,a.toneMapping=zi,a.setClearColor(0,0),a.autoClear=!1;let s=bl(a),o=Rl(s),l=new Yn,h=new Fc(16777215,1.5);h.position.set(-8,18,22),l.add(h);let c=new Bc(16777215,.32);l.add(c);let u=new ui(30,4/3,1,200);u.position.set(0,0,40),u.lookAt(0,0,0);let d=80*Math.tan(u.fov*Math.PI/360),p=d*u.aspect,g=new bt(new vi(1,1),new xr({map:P_(),transparent:!0,depthWrite:!1,fog:!1}));g.renderOrder=-1,l.add(g);let v=new Ge(16777215),m=i.map((k,H)=>{let W=me=>{let K=Math.sin((H+1)*12.9898*me)*43758.5453;return K-Math.floor(K)},ce=Cl(o,(W(5)-.5)*.022);ce.group.visible=!1,l.add(ce.group);let re=At(1.75,3.15,W(7));return ce.reels[0].pack.scale.set(re,re,1),ce.reels[1].pack.scale.set(4.9-re,4.9-re,1),{item:k,tape:ce,seed:{rx:W(1)-.5,ry:W(2)-.5,rz:W(3)-.5},spin:W(4)*6.28,tint:new Ge(1,1,1),wanted:!1,ready:!1,shown:!1,p:0,hover:0,h:0,tx:0,ty:0,px:0,py:0,box:null,dirty:!1}}),f=document.fonts?.load?Promise.all([document.fonts.load('40px "DT Punk"'),document.fonts.load('900 40px "Inter Tight"')]).catch(()=>{}):Promise.resolve(),x=(k,H)=>{let W=un(H,4);k.material.map=W,k.material.emissiveMap=W,k.material.emissiveIntensity=.55,k.material.color.set(16777215),k.material.needsUpdate=!0};function _(k){if(k.wanted)return;k.wanted=!0;let H=k.item.card.querySelector("img");if(!H)return;let W=()=>f.then(()=>{if(H.naturalWidth){try{T(k,H)}catch{}k.ready=!0,te()}});H.complete&&H.naturalWidth?W():H.addEventListener("load",W,{once:!0})}function T(k,H){let W=iu(H);x(k.tape.label,us(nu(H,k.item,W),396)),x(k.tape.spine,us(su(k.item,W),830));let ce=null;try{ce=Jc(H)}catch{}Zc(k.item.project,k.item.index,ce).forEach((he,fe)=>{let oe=k.tape.stickers[fe];if(!oe)return;let ye=un(us(he,256),4);oe.material.map=ye,oe.material.emissiveMap=ye,oe.material.needsUpdate=!0});let re=document.createElement("canvas");re.width=re.height=6;let me=re.getContext("2d",{willReadFrequently:!0});me.drawImage(H,0,0,6,6);let K=me.getImageData(0,0,6,6).data,ue=0,C=0,Se=0;for(let he=0;he<K.length;he+=4)ue+=K[he],C+=K[he+1],Se+=K[he+2];k.tint.setRGB(ue/9180,C/9180,Se/9180).convertSRGBToLinear().lerp(v,.3)}function L(k,H){let W=cu.rest,ce=cu.lift,re=cn(Ot(k.h,0,1)),me=At(W.x,ce.x,re)*p,K=At(W.y,ce.y,re)*d,ue=At(W.rz,ce.rz,re)+k.seed.rz*.03,C=At(W.rx,ce.rx,re)+k.seed.rx*.05-k.py*.2*re,Se=At(W.ry,ce.ry,re)+k.seed.ry*.07+k.px*.28*re,he=1-(1-Ot(k.p,0,1))**3;me+=(1-he)*4.5,K-=(1-he)*9.5,ue+=(1-he)*.22;let fe=k.tape.group;fe.position.set(me,K,At(W.z,ce.z,re)),fe.scale.setScalar(At(W.s,ce.s,re)),fe.rotation.set(C,Se,ue),k.tape.reels[0].hub.rotation.z=-k.spin,k.tape.reels[1].hub.rotation.z=-k.spin*.82,g.position.set(me+1.1+re*.9,K-1.5-re*1.1,0),g.scale.set(ki*fe.scale.x*(1.2+re*.12),Gi*fe.scale.x*(1.5+re*.2),1),g.rotation.set(0,0,ue),g.material.opacity=(.78-re*.2)*he}let b=220,w=0,U=0,E=-1e9,M=0,R=0,z=!0,O=!0,Z=!1,ie=!1,q=null,se=0,Q=0,pe=0,_e=0,ze=(k,H)=>{let{box:W}=k,ce=W.left,re=U-(W.top-H+W.height);a.setViewport(ce,re,W.width,W.height),a.setScissor(ce,re,W.width,W.height),a.clear(),!(!k.shown||!k.ready)&&(q&&q!==k.tape.group&&(q.visible=!1),q=k.tape.group,q.visible=!0,c.color.copy(k.tint),a.render(l,u))};function je(k){if(M=0,!O||!Z||!ie||document.hidden)return;let H=Math.min(250,k-(R||k));R=k;let W=t.getBoundingClientRect(),ce=e.getBoundingClientRect(),re=e.clientWidth,me=e.clientHeight,K=m.map(J=>J.item.card.hidden?null:J.item.media.getBoundingClientRect()),ue=W.top-ce.top,C=W.bottom-ce.top,Se=Math.max(1,Math.min(Math.round(W.height+b*2),Math.ceil(me)));(re!==w||Se!==U)&&(w=re,U=Se,a.setSize(w,U,!1),r.style.width=`${w}px`,r.style.height=`${U}px`,z=!0);let he=Math.max(0,Math.floor(me-U));if(ue<E+b*.35||C>E+U-b*.35||E>he){let J=Ot(Math.round(ue-b),0,he);J!==E&&(E=J,r.style.transform=`translate3d(0,${E}px,0)`,z=!0)}let fe=!1,oe=!1,ye=E;if(m.forEach((J,ge)=>{let A=K[ge];if(J.box=null,!A||!A.width)return;let y=A.top-ce.top,I=A.bottom-ce.top;if(I>ue-900&&y<C+900&&_(J),I<ye||y>ye+U)return;J.box={left:A.left-ce.left,top:y,width:A.width,height:A.height},J.ready&&!J.shown&&I>ue+A.height*.2&&y<C-A.height*.2&&(J.shown=!0,J.born=k,J.p=0,J.dirty=!0),J.shown&&J.p<1&&(J.p=Math.min(1,(k-J.born)/620),J.dirty=!0),(Math.abs(J.hover-J.h)>.001||Math.abs(J.tx-J.px)>.001||Math.abs(J.ty-J.py)>.001||J.shown&&J.p<1)&&(J.dirty=!0,oe=!0);let G=J.h+(J.hover-J.h)*(1-Math.exp(-H/150));J.h=Math.abs(G-J.hover)<.001?J.hover:G,J.px+=(J.tx-J.px)*(1-Math.exp(-H/170)),J.py+=(J.ty-J.py)*(1-Math.exp(-H/170)),J.h>.02&&(J.spin+=H*.0034*J.h,J.dirty=!0),(J.dirty||z)&&(fe||(fe=J.dirty))}),fe&&!oe&&!z&&k-se<30){te();return}se=k,a.setScissorTest(!1),z&&a.clear(),a.setScissorTest(!0),m.forEach(J=>{!J.box||!(z||J.dirty)||(J.ready&&J.shown&&L(J,k),ze(J,ye),J.dirty=!1)}),a.setScissorTest(!1),z=!1,fe?(Q++,pe+=Math.min(H,50),Q>=40&&(_e=pe/Q>26?_e+1:0,Q=0,pe=0,_e>=2&&!navigator.webdriver&&(_e=0,ae())),te()):(Q=0,pe=0,R=0)}function te(){!M&&O&&Z&&ie&&!document.hidden&&(M=requestAnimationFrame(je))}function ae(){n<=.8||(n=Math.max(.8,n-.2),a.setPixelRatio(n),w=0,z=!0)}return m.forEach(k=>{let{link:H,media:W}=k.item,ce=re=>{let me=W.getBoundingClientRect();me.width&&(k.tx=Ot((re.clientX-me.left)/me.width-.5,-.6,.6),k.ty=Ot((re.clientY-me.top)/me.height-.5,-.6,.6),te())};H.addEventListener("pointerenter",re=>{k.hover=1,ce(re)}),H.addEventListener("pointermove",ce),H.addEventListener("pointerleave",()=>{k.hover=0,k.tx=0,k.ty=0,te()}),H.addEventListener("focus",()=>{H.matches(":focus-visible")&&(k.hover=1,te())}),H.addEventListener("blur",()=>{k.hover=0,te()})}),t.addEventListener("scroll",te,{passive:!0}),new ResizeObserver(()=>{z=!0,te()}).observe(e),new ResizeObserver(()=>{z=!0,te()}).observe(t),new IntersectionObserver(([k])=>{Z=k.isIntersecting,Z&&(z=!0,te())},{root:t,rootMargin:`${b}px 0px`}).observe(e),document.addEventListener("visibilitychange",()=>{z=!0,te()}),addEventListener("pageshow",()=>{z=!0,te()}),m.forEach(k=>{k.tape.group.visible=!0}),a.compileAsync(l,u).catch(()=>{}).then(()=>{m.forEach(k=>{k.tape.group.visible=!1}),ie=!0,z=!0,te()}),{wake(){z=!0,te()},show(k){O=k,r.style.display=k?"":"none",k&&(z=!0,te())}}}export{C_ as default,$c as grainTexture,Cl as makeTape,L_ as startShelf,bl as studioEnv,Rl as tapeParts};
