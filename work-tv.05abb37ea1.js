var Wu=0,Zl=1,Xu=2,Jl=1,Rs=2,ar=3,vr=0,pi=1,Xi=2,_r=0,$r=1,_n=2,Kl=3,$l=4,ju=5,Dr=100,Yu=101,qu=102,Zu=103,Ju=104,Ku=200,$u=201,Qu=202,ed=203,Cs=204,Ps=205,td=206,id=207,rd=208,ad=209,nd=210,sd=211,od=212,ld=213,hd=214,Ls=0,Is=1,Ns=2,Qr=3,Us=4,Ds=5,Os=6,Fs=7,Ql=0,cd=1,ud=2,Ii=0,dd=1,pd=2,fd=3,md=4,gd=5,vd=6,_d=7,eh=300,ea=301,ta=302,zs=303,Bs=304,xn=306,yn=1e3,Or=1001,Vs=1002,vi=1003,xd=1004,Mn=1005,bi=1006,ks=1007,Ni=1008,nr=1009,th=1010,ih=1011,Ha=1012,Hs=1013,Fr=1014,ji=1015,zr=1016,Gs=1017,Ws=1018,ia=1020,rh=35902,ah=1021,nh=1022,Ui=1023,sh=1024,oh=1025,ra=1026,aa=1027,Xs=1028,js=1029,lh=1030,Ys=1031,qs=1033,Sn=33776,bn=33777,Tn=33778,En=33779,Zs=35840,Js=35841,Ks=35842,$s=35843,Qs=36196,eo=37492,to=37496,io=37808,ro=37809,ao=37810,no=37811,so=37812,oo=37813,lo=37814,ho=37815,co=37816,uo=37817,po=37818,fo=37819,mo=37820,go=37821,wn=36492,vo=36494,_o=36495,hh=36283,xo=36284,yo=36285,Mo=36286,An=2300,So=2301,bo=2302,ch=2400,uh=2401,dh=2402,yd=3200,Md=3201,ph=0,Sd=1,xr="",Et="srgb",na="srgb-linear",Rn="linear",wt="srgb",sa=7680,fh=519,bd=512,Td=513,Ed=514,mh=515,wd=516,Ad=517,Rd=518,Cd=519,gh=35044,To=35048,vh="300 es",sr=2e3,Cn=2001,oa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,wo=180/Math.PI;function la(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(si[e&255]+si[e>>8&255]+si[e>>16&255]+si[e>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[i&63|128]+si[i>>8&255]+"-"+si[i>>16&255]+si[i>>24&255]+si[r&255]+si[r>>8&255]+si[r>>16&255]+si[r>>24&255]).toLowerCase()}function Kt(e,t,i){return Math.max(t,Math.min(i,e))}function Pd(e,t){return(e%t+t)%t}function Ao(e,t,i){return(1-i)*e+i*t}function Ga(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function fi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Re=class wu{constructor(t=0,i=0){wu.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Kt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class Au{constructor(t,i,r,a,n,s,o,l,h){Au.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],f=r[5],g=r[8],v=a[0],m=a[3],p=a[6],x=a[1],_=a[4],b=a[7],I=a[2],E=a[5],w=a[8];return n[0]=s*v+o*x+l*I,n[3]=s*m+o*_+l*E,n[6]=s*p+o*b+l*w,n[1]=h*v+c*x+u*I,n[4]=h*m+c*_+u*E,n[7]=h*p+c*b+u*w,n[2]=d*v+f*x+g*I,n[5]=d*m+f*_+g*E,n[8]=d*p+f*b+g*w,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,f=h*n-s*l,g=i*u+r*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=f*v,t[7]=(r*l-h*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Ro.makeScale(t,i)),this}rotate(t){return this.premultiply(Ro.makeRotation(-t)),this}translate(t,i){return this.premultiply(Ro.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new dt;function _h(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Pn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ld(){let e=Pn("canvas");return e.style.display="block",e}var xh={};function Wa(e){e in xh||(xh[e]=!0,console.warn(e))}function Id(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function Nd(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ud(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xt={enabled:!0,workingColorSpace:na,spaces:{},convert:function(e,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===wt&&(e.r=or(e.r),e.g=or(e.g),e.b=or(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===wt&&(e.r=ha(e.r),e.g=ha(e.g),e.b=ha(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===xr?Rn:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function or(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ha(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var yh=[.64,.33,.3,.6,.15,.06],Mh=[.2126,.7152,.0722],Sh=[.3127,.329],bh=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[na]:{primaries:yh,whitePoint:Sh,transfer:Rn,toXYZ:bh,fromXYZ:Th,luminanceCoefficients:Mh,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:yh,whitePoint:Sh,transfer:wt,toXYZ:bh,fromXYZ:Th,luminanceCoefficients:Mh,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});var ca,Dd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ca===void 0&&(ca=Pn("canvas")),ca.width=e.width,ca.height=e.height;let i=ca.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ca}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=or(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Od=0,Eh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=la(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Co(r[n].image)):a.push(Co(r[n]))}else a=Co(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Co(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Dd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,Ti=class Ms extends oa{constructor(t=Ms.DEFAULT_IMAGE,i=Ms.DEFAULT_MAPPING,r=Or,a=Or,n=bi,s=Ni,o=Ui,l=nr,h=Ms.DEFAULT_ANISOTROPY,c=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=la(),this.name="",this.source=new Eh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case Or:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case Or:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null,Ti.DEFAULT_MAPPING=eh,Ti.DEFAULT_ANISOTROPY=1;var It=class Ru{constructor(t=0,i=0,r=0,a=1){Ru.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],f=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,x=(u+1)/2,_=(v+1)/2,b=(l+c)/4,I=(h+f)/4,E=(d+g)/4;return p>x&&p>_?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=b/r,n=I/r):x>_?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=b/a,n=E/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=I/n,a=E/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-d)*(g-d)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(h-f)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zd=class extends oa{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Ti(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Eh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class extends zd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wh=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vi,this.minFilter=vi,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Bd=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vi,this.minFilter=vi,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Di=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],f=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=f,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==f){let v=1-s,m=o*u+l*d+h*f+c*g,p=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let b=Math.sqrt(x),I=Math.atan2(b,m*p);v=Math.sin(v*I)/b,s=Math.sin(s*I)/b}let _=s*p;if(o=o*v+u*_,l=l*v+d*_,h=h*v+f*_,c=c*v+g*_,v===1-s){let b=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=b,l*=b,h*=b,c*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*d-l*u,e[t+1]=o*f+h*u+l*c-s*d,e[t+2]=l*f+h*d+s*u-o*c,e[t+3]=h*f-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"YXZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"ZXY":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"ZYX":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"YZX":this._x=u*h*c+l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c-u*d*f;break;case"XZY":this._x=u*h*c-l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class Cu{constructor(t=0,i=0,r=0){Cu.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Ah.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Kt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new L,Ah=new Di,Br=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Oi):Oi.fromBufferAttribute(a,n),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ln.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ln.copy(i.boundingBox)),Ln.applyMatrix4(e.matrixWorld),this.union(Ln)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),In.subVectors(this.max,Xa),ua.subVectors(e.a,Xa),da.subVectors(e.b,Xa),pa.subVectors(e.c,Xa),yr.subVectors(da,ua),Mr.subVectors(pa,da),Vr.subVectors(ua,pa);let t=[0,-yr.z,yr.y,0,-Mr.z,Mr.y,0,-Vr.z,Vr.y,yr.z,0,-yr.x,Mr.z,0,-Mr.x,Vr.z,0,-Vr.x,-yr.y,yr.x,0,-Mr.y,Mr.x,0,-Vr.y,Vr.x,0];return!Lo(t,ua,da,pa,In)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,ua,da,pa,In))?!1:(Nn.crossVectors(yr,Mr),t=[Nn.x,Nn.y,Nn.z],Lo(t,ua,da,pa,In))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hr=[new L,new L,new L,new L,new L,new L,new L,new L],Oi=new L,Ln=new Br,ua=new L,da=new L,pa=new L,yr=new L,Mr=new L,Vr=new L,Xa=new L,In=new L,Nn=new L,kr=new L;function Lo(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){kr.fromArray(e,n);let o=a.x*Math.abs(kr.x)+a.y*Math.abs(kr.y)+a.z*Math.abs(kr.z),l=t.dot(kr),h=i.dot(kr),c=r.dot(kr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Vd=new Br,ja=new L,Io=new L,fa=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ja,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Io)),this.expandByPoint(ja.copy(e.center).sub(Io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},cr=new L,No=new L,Un=new L,Sr=new L,Uo=new L,Dn=new L,Do=new L,Oo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){No.copy(e).add(t).multiplyScalar(.5),Un.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(No);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Un),s=Sr.dot(this.direction),o=-Sr.dot(Un),l=Sr.lengthSq(),h=Math.abs(1-n*n),c,u,d,f;if(h>0)if(c=n*o-s,u=n*s-o,f=a*h,c>=0)if(u>=-f)if(u<=f){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-f?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=f?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(No).addScaledVector(Un,u),d}intersectSphere(e,t){cr.subVectors(e.center,this.origin);let i=cr.dot(this.direction),r=cr.dot(cr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,r,a){Uo.subVectors(t,e),Dn.subVectors(i,e),Do.crossVectors(Uo,Dn);let n=this.direction.dot(Do),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Sr.subVectors(this.origin,e);let o=s*this.direction.dot(Dn.crossVectors(Sr,Dn));if(o<0)return null;let l=s*this.direction.dot(Uo.cross(Sr));if(l<0||o+l>n)return null;let h=-s*Sr.dot(Do);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class Bl{constructor(t,i,r,a,n,s,o,l,h,c,u,d,f,g,v,m){Bl.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,f,g,v,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/ma.setFromMatrixColumn(t,0).length(),n=1/ma.setFromMatrixColumn(t,1).length(),s=1/ma.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,f=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=f+g*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=g+f*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,v=h*u;i[0]=d+v*o,i[4]=g*o-f,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=f*o-g,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,v=h*u;i[0]=d-v*o,i[4]=-s*u,i[8]=g+f*o,i[1]=f+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,f=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=g*h-f,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=f*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+f,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=f*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,f=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=s*c,i[9]=f*u-g,i[2]=g*u-f,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Hd)}lookAt(t,i,r){let a=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),br.crossVectors(r,_i),br.lengthSq()===0&&(Math.abs(r.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),br.crossVectors(r,_i)),br.normalize(),On.crossVectors(_i,br),a[0]=br.x,a[4]=On.x,a[8]=_i.x,a[1]=br.y,a[5]=On.y,a[9]=_i.y,a[2]=br.z,a[6]=On.z,a[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],f=r[13],g=r[2],v=r[6],m=r[10],p=r[14],x=r[3],_=r[7],b=r[11],I=r[15],E=a[0],w=a[4],U=a[8],S=a[12],T=a[1],R=a[5],D=a[9],V=a[13],K=a[2],oe=a[6],J=a[10],ae=a[14],$=a[3],me=a[7],Se=a[11],ze=a[15];return n[0]=s*E+o*T+l*K+h*$,n[4]=s*w+o*R+l*oe+h*me,n[8]=s*U+o*D+l*J+h*Se,n[12]=s*S+o*V+l*ae+h*ze,n[1]=c*E+u*T+d*K+f*$,n[5]=c*w+u*R+d*oe+f*me,n[9]=c*U+u*D+d*J+f*Se,n[13]=c*S+u*V+d*ae+f*ze,n[2]=g*E+v*T+m*K+p*$,n[6]=g*w+v*R+m*oe+p*me,n[10]=g*U+v*D+m*J+p*Se,n[14]=g*S+v*V+m*ae+p*ze,n[3]=x*E+_*T+b*K+I*$,n[7]=x*w+_*R+b*oe+I*me,n[11]=x*U+_*D+b*J+I*Se,n[15]=x*S+_*V+b*ae+I*ze,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*f-r*l*f)+v*(+i*l*f-i*h*d+n*s*d-a*s*f+a*h*c-n*l*c)+m*(+i*h*u-i*o*f-n*s*u+r*s*f+n*o*c-r*h*c)+p*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*h-v*d*h+v*l*f-o*m*f-u*l*p+o*d*p,_=g*d*h-c*m*h-g*l*f+s*m*f+c*l*p-s*d*p,b=c*v*h-g*u*h+g*o*f-s*v*f-c*o*p+s*u*p,I=g*u*l-c*v*l-g*o*d+s*v*d+c*o*m-s*u*m,E=i*x+r*_+a*b+n*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=x*w,t[1]=(v*d*n-u*m*n-v*a*f+r*m*f+u*a*p-r*d*p)*w,t[2]=(o*m*n-v*l*n+v*a*h-r*m*h-o*a*p+r*l*p)*w,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*f-r*l*f)*w,t[4]=_*w,t[5]=(c*m*n-g*d*n+g*a*f-i*m*f-c*a*p+i*d*p)*w,t[6]=(g*l*n-s*m*n-g*a*h+i*m*h+s*a*p-i*l*p)*w,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*f+i*l*f)*w,t[8]=b*w,t[9]=(g*u*n-c*v*n-g*r*f+i*v*f+c*r*p-i*u*p)*w,t[10]=(s*v*n-g*o*n+g*r*h-i*v*h-s*r*p+i*o*p)*w,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*f-i*o*f)*w,t[12]=I*w,t[13]=(c*v*a-g*u*a+g*r*d-i*v*d-c*r*m+i*u*m)*w,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*m-i*o*m)*w,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*w,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,f=n*c,g=n*u,v=s*c,m=s*u,p=o*u,x=l*h,_=l*c,b=l*u,I=r.x,E=r.y,w=r.z;return a[0]=(1-(v+p))*I,a[1]=(f+b)*I,a[2]=(g-_)*I,a[3]=0,a[4]=(f-b)*E,a[5]=(1-(d+p))*E,a[6]=(m+x)*E,a[7]=0,a[8]=(g+_)*w,a[9]=(m-x)*w,a[10]=(1-(d+v))*w,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=ma.set(a[0],a[1],a[2]).length(),s=ma.set(a[4],a[5],a[6]).length(),o=ma.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Fi.copy(this);let l=1/n,h=1/s,c=1/o;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=c,Fi.elements[9]*=c,Fi.elements[10]*=c,i.setFromRotationMatrix(Fi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=sr){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),f,g;if(o===sr)f=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===Cn)f=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=sr){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,f=(r+a)*c,g,v;if(o===sr)g=(s+n)*u,v=-2*u;else if(o===Cn)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},ma=new L,Fi=new ft,kd=new L(0,0,0),Hd=new L(1,1,1),br=new L,On=new L,_i=new L,Rh=new ft,Ch=new Di,Tr=class Pu{constructor(t=0,i=0,r=0,a=Pu.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,Ph=new L,ga=new Di,ur=new ft,Fn=new L,Ya=new L,Wd=new L,Xd=new Di,Lh=new L(1,0,0),Ih=new L(0,1,0),Nh=new L(0,0,1),Uh={type:"added"},jd={type:"removed"},va={type:"childadded",child:null},zo={type:"childremoved",child:null},xi=class Ss extends oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ss.DEFAULT_UP.clone();let t=new L,i=new Tr,r=new Di,a=new L(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ft},normalMatrix:{value:new dt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Ss.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ss.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ga.setFromAxisAngle(t,i),this.quaternion.multiply(ga),this}rotateOnWorldAxis(t,i){return ga.setFromAxisAngle(t,i),this.quaternion.premultiply(ga),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,i){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Fn.copy(t):Fn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(Ya,Fn,this.up):ur.lookAt(Fn,Ya,this.up),this.quaternion.setFromRotationMatrix(ur),a&&(ur.extractRotation(a.matrixWorld),ga.setFromRotationMatrix(ur),this.quaternion.premultiply(ga.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),va.child=t,this.dispatchEvent(va),va.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(jd),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ur.multiply(t.parent.matrixWorld)),t.applyMatrix4(ur),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),va.child=t,this.dispatchEvent(va),va.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),f=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};xi.DEFAULT_UP=new L(0,1,0),xi.DEFAULT_MATRIX_AUTO_UPDATE=!0,xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new L,dr=new L,Bo=new L,pr=new L,_a=new L,xa=new L,Dh=new L,Vo=new L,ko=new L,Ho=new L,Go=new It,Wo=new It,Xo=new It,qa=class Va{constructor(t=new L,i=new L,r=new L){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),zi.subVectors(t,i),a.cross(zi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){zi.subVectors(a,i),dr.subVectors(r,i),Bo.subVectors(t,i);let s=zi.dot(zi),o=zi.dot(dr),l=zi.dot(Bo),h=dr.dot(dr),c=dr.dot(Bo),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-f-g,g,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,pr.x),l.addScaledVector(s,pr.y),l.addScaledVector(o,pr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Go.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Go.fromBufferAttribute(t,i),Wo.fromBufferAttribute(t,r),Xo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Go,n.x),s.addScaledVector(Wo,n.y),s.addScaledVector(Xo,n.z),s}static isFrontFacing(t,i,r,a){return zi.subVectors(r,i),dr.subVectors(t,i),zi.cross(dr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),zi.cross(dr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Va.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Va.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Va.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Va.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Va.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;_a.subVectors(a,r),xa.subVectors(n,r),Vo.subVectors(t,r);let l=_a.dot(Vo),h=xa.dot(Vo);if(l<=0&&h<=0)return i.copy(r);ko.subVectors(t,a);let c=_a.dot(ko),u=xa.dot(ko);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(_a,s);Ho.subVectors(t,n);let f=_a.dot(Ho),g=xa.dot(Ho);if(g>=0&&f<=g)return i.copy(n);let v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(xa,o);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return Dh.subVectors(n,a),o=(u-c)/(u-c+(f-g)),i.copy(a).addScaledVector(Dh,o);let p=1/(m+v+d);return s=v*p,o=d*p,i.copy(r).addScaledVector(_a,s).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},zn={h:0,s:0,l:0};function jo(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=Pd(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=jo(n,a,e+1/3),this.g=jo(n,a,e),this.b=jo(n,a,e-1/3)}return xt.toWorkingColorSpace(this,r),this}setStyle(e,t=Et){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let i=Oh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return xt.fromWorkingColorSpace(oi.copy(this),e),Math.round(Kt(oi.r*255,0,255))*65536+Math.round(Kt(oi.g*255,0,255))*256+Math.round(Kt(oi.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(oi.copy(this),t);let i=oi.r,r=oi.g,a=oi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=Et){xt.fromWorkingColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,r=oi.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+t,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Er),e.getHSL(zn);let i=Ao(Er.h,zn.h,t),r=Ao(Er.s,zn.s,t),a=Ao(Er.l,zn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new We;We.NAMES=Oh;var Yd=0,ya=class extends oa{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=la(),this.name="",this.blending=$r,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cs,this.blendDst=Ps,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==vr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cs&&(i.blendSrc=this.blendSrc),this.blendDst!==Ps&&(i.blendDst=this.blendDst),this.blendEquation!==Dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wr=class extends ya{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jt=new L,Bn=new Re,At=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXY(t,Bn.x,Bn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ga(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fi(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ga(t,this.array)),t}setX(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ga(t,this.array)),t}setY(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ga(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ga(t,this.array)),t}setW(e,t){return this.normalized&&(t=fi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fi(t,this.array),i=fi(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fi(t,this.array),i=fi(i,this.array),r=fi(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=fi(t,this.array),i=fi(i,this.array),r=fi(r,this.array),a=fi(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}},Fh=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}},zh=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Pt=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},qd=0,Ei=new ft,Yo=new xi,Ma=new L,yi=new Br,Za=new Br,$t=new L,qt=class Lu extends oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?zh:Fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new dt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,i,r){return Ei.makeTranslation(t,i,r),this.applyMatrix4(Ei),this}scale(t,i,r){return Ei.makeScale(t,i,r),this.applyMatrix4(Ei),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Pt(r,3))}else{for(let r=0,a=i.count;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];yi.setFromBufferAttribute(n),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let r=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Za.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(yi.min,Za.min),yi.expandByPoint($t),$t.addVectors(yi.max,Za.max),yi.expandByPoint($t)):(yi.expandByPoint(Za.min),yi.expandByPoint(Za.max))}yi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)$t.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared($t));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)$t.fromBufferAttribute(o,h),l&&(Ma.fromBufferAttribute(t,h),$t.add(Ma)),a=Math.max(a,r.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<r.count;U++)o[U]=new L,l[U]=new L;let h=new L,c=new L,u=new L,d=new Re,f=new Re,g=new Re,v=new L,m=new L;function p(U,S,T){h.fromBufferAttribute(r,U),c.fromBufferAttribute(r,S),u.fromBufferAttribute(r,T),d.fromBufferAttribute(n,U),f.fromBufferAttribute(n,S),g.fromBufferAttribute(n,T),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(R),o[U].add(v),o[S].add(v),o[T].add(v),l[U].add(m),l[S].add(m),l[T].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let U=0,S=x.length;U<S;++U){let T=x[U],R=T.start,D=T.count;for(let V=R,K=R+D;V<K;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new L,b=new L,I=new L,E=new L;function w(U){I.fromBufferAttribute(a,U),E.copy(I);let S=o[U];_.copy(S),_.sub(I.multiplyScalar(I.dot(S))).normalize(),b.crossVectors(E,S);let T=b.dot(l[U])<0?-1:1;s.setXYZW(U,_.x,_.y,_.z,T)}for(let U=0,S=x.length;U<S;++U){let T=x[U],R=T.start,D=T.count;for(let V=R,K=R+D;V<K;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new At(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);let a=new L,n=new L,s=new L,o=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)$t.fromBufferAttribute(t,i),$t.normalize(),t.setXYZ(i,$t.x,$t.y,$t.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new At(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Lu,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,r);l.push(f)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new ft,Hr=new Oo,Vn=new fa,Vh=new L,kn=new L,Hn=new L,Gn=new L,qo=new L,Wn=new L,kh=new L,Xn=new L,Lt=class extends xi{constructor(e=new qt,t=new wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Wn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(qo.fromBufferAttribute(c,e),n?Wn.addScaledVector(qo,h):Wn.addScaledVector(qo.sub(t),h))}t.add(Wn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vn.copy(i.boundingSphere),Vn.applyMatrix4(a),Hr.copy(e.ray).recast(e.near),!(Vn.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Vn,Vh)===null||Hr.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Bh.copy(a).invert(),Hr.copy(e.ray).applyMatrix4(Bh),!(i.boundingBox!==null&&Hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,g=u.length;f<g;f++){let v=u[f],m=n[v.materialIndex],p=Math.max(v.start,d.start),x=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let _=p,b=x;_<b;_+=3){let I=s.getX(_),E=s.getX(_+1),w=s.getX(_+2);r=jn(this,m,e,i,l,h,c,I,E,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){let p=s.getX(v),x=s.getX(v+1),_=s.getX(v+2);r=jn(this,n,e,i,l,h,c,p,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,g=u.length;f<g;f++){let v=u[f],m=n[v.materialIndex],p=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let _=p,b=x;_<b;_+=3){let I=_,E=_+1,w=_+2;r=jn(this,m,e,i,l,h,c,I,E,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){let p=v,x=v+1,_=v+2;r=jn(this,n,e,i,l,h,c,p,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Zd(e,t,i,r,a,n,s,o){let l;if(t.side===pi?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===vr,o),l===null)return null;Xn.copy(o),Xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Xn);return h<i.near||h>i.far?null:{distance:h,point:Xn.clone(),object:e}}function jn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,kn),e.getVertexPosition(l,Hn),e.getVertexPosition(h,Gn);let c=Zd(e,t,i,r,kn,Hn,Gn,kh);if(c){let u=new L;qa.getBarycoord(kh,kn,Hn,Gn,u),a&&(c.uv=qa.getInterpolatedAttribute(a,o,l,h,u,new Re)),n&&(c.uv1=qa.getInterpolatedAttribute(n,o,l,h,u,new Re)),s&&(c.normal=qa.getInterpolatedAttribute(s,o,l,h,u,new L),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new L,materialIndex:0};qa.getNormal(kn,Hn,Gn,d.normal),c.face=d,c.barycoord=u}return c}var Ar=class Iu extends qt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2));function g(v,m,p,x,_,b,I,E,w,U,S){let T=b/w,R=I/U,D=b/2,V=I/2,K=E/2,oe=w+1,J=U+1,ae=0,$=0,me=new L;for(let Se=0;Se<J;Se++){let ze=Se*R-V;for(let Ye=0;Ye<oe;Ye++){let Q=Ye*T-D;me[v]=Q*x,me[m]=ze*_,me[p]=K,h.push(me.x,me.y,me.z),me[v]=0,me[m]=0,me[p]=E>0?1:-1,c.push(me.x,me.y,me.z),u.push(Ye/w),u.push(1-Se/U),ae+=1}}for(let Se=0;Se<U;Se++)for(let ze=0;ze<w;ze++){let Ye=d+ze+oe*Se,Q=d+ze+oe*(Se+1),te=d+(ze+1)+oe*(Se+1),W=d+(ze+1)+oe*Se;l.push(Ye,Q,W),l.push(Q,te,W),$+=6}o.addGroup(f,$,S),f+=$,d+=ae}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function hi(e){let t={};for(let i=0;i<e.length;i++){let r=Sa(e[i]);for(let a in r)t[a]=r[a]}return t}function Jd(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Hh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xt.workingColorSpace}var Kd={clone:Sa,merge:hi},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends ya{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sa(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Gh=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rr=new L,Wh=new Re,Xh=new Re,mi=class extends Gh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,Xh),t.subVectors(Xh,Wh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ba=-90,Ta=1,ep=class extends xi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mi(ba,Ta,e,t);r.layers=this.layers,this.add(r);let a=new mi(ba,Ta,e,t);a.layers=this.layers,this.add(a);let n=new mi(ba,Ta,e,t);n.layers=this.layers,this.add(n);let s=new mi(ba,Ta,e,t);s.layers=this.layers,this.add(s);let o=new mi(ba,Ta,e,t);o.layers=this.layers,this.add(o);let l=new mi(ba,Ta,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Cn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},jh=class extends Ti{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ea,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tp=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ar(5,5,5),a=new ci({name:"CubemapFromEquirect",uniforms:Sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:_r});a.uniforms.tEquirect.value=t;let n=new Lt(r,a),s=t.minFilter;return t.minFilter===Ni&&(t.minFilter=bi),new ep(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Zo=new L,ip=new L,rp=new dt,Gr=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Zo.subVectors(i,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rp.getNormalMatrix(e),r=this.coplanarPoint(Zo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new fa,Yn=new L,Jo=class{constructor(e=new Gr,t=new Gr,i=new Gr,r=new Gr,a=new Gr,n=new Gr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],f=r[9],g=r[10],v=r[11],m=r[12],p=r[13],x=r[14],_=r[15];if(i[0].setComponents(o-a,u-l,v-d,_-m).normalize(),i[1].setComponents(o+a,u+l,v+d,_+m).normalize(),i[2].setComponents(o+n,u+h,v+f,_+p).normalize(),i[3].setComponents(o-n,u-h,v-f,_-p).normalize(),i[4].setComponents(o-s,u-c,v-g,_-x).normalize(),t===sr)i[5].setComponents(o+s,u+c,v+g,_+x).normalize();else if(t===Cn)i[5].setComponents(s,c,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Yn.x=r.normal.x>0?e.max.x:e.min.x,Yn.y=r.normal.y>0?e.max.y:e.min.y,Yn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function ap(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var ui=class Nu extends qt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){let x=p*d-s;for(let _=0;_<h;_++){let b=_*u-n;g.push(b,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+h*p,b=x+h*(p+1),I=x+1+h*(p+1),E=x+1+h*p;f.push(_,b,E),f.push(b,I,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nu(t.width,t.height,t.widthSegments,t.heightSegments)}},np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,af=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:np,alphahash_pars_fragment:sp,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:hp,alphatest_pars_fragment:cp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:pp,batching_vertex:fp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:vp,iridescence_fragment:_p,bumpmap_pars_fragment:xp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:Tp,color_pars_fragment:Ep,color_pars_vertex:wp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Ip,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Dp,colorspace_pars_fragment:Op,envmap_fragment:Fp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Bp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:Kp,envmap_vertex:kp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Yp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:$p,lights_toon_pars_fragment:Qp,lights_phong_fragment:ef,lights_phong_pars_fragment:tf,lights_physical_fragment:rf,lights_physical_pars_fragment:af,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:of,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:cf,logdepthbuf_vertex:uf,map_fragment:df,map_pars_fragment:pf,map_particle_fragment:ff,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:vf,morphinstance_vertex:_f,morphcolor_vertex:xf,morphnormal_vertex:yf,morphtarget_pars_vertex:Mf,morphtarget_vertex:Sf,normal_fragment_begin:bf,normal_fragment_maps:Tf,normal_pars_fragment:Ef,normal_pars_vertex:wf,normal_vertex:Af,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:If,opaque_fragment:Nf,packing:Uf,premultiplied_alpha_fragment:Df,project_vertex:Of,dithering_fragment:Ff,dithering_pars_fragment:zf,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Hf,shadowmap_vertex:Gf,shadowmask_pars_fragment:Wf,skinbase_vertex:Xf,skinning_pars_vertex:jf,skinning_vertex:Yf,skinnormal_vertex:qf,specularmap_fragment:Zf,specularmap_pars_fragment:Jf,tonemapping_fragment:Kf,tonemapping_pars_fragment:$f,transmission_fragment:Qf,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:im,uv_vertex:rm,worldpos_vertex:am,background_vert:nm,background_frag:sm,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:hm,cube_frag:cm,depth_vert:um,depth_frag:dm,distanceRGBA_vert:pm,distanceRGBA_frag:fm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:vm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:ym,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:bm,meshmatcap_frag:Tm,meshnormal_vert:Em,meshnormal_frag:wm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Im,points_vert:Nm,points_frag:Um,shadow_vert:Dm,shadow_frag:Om,sprite_vert:Fm,sprite_frag:zm},Fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Yi={basic:{uniforms:hi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:hi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:hi([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:hi([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:hi([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:hi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:hi([Fe.points,Fe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:hi([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:hi([Fe.common,Fe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:hi([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:hi([Fe.sprite,Fe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:hi([Fe.common,Fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:hi([Fe.lights,Fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Yi.physical={uniforms:hi([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var qn={r:0,b:0,g:0},Xr=new Tr,Bm=new ft;function Vm(e,t,i,r,a,n,s){let o=new We(0),l=n===!0?0:1,h,c,u=null,d=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?i:t).get(_)),_}function v(x){let _=!1,b=g(x);b===null?p(o,l):b&&b.isColor&&(p(b,1),_=!0);let I=e.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===xn)?(c===void 0&&(c=new Lt(new Ar(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Sa(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Xr.copy(_.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Xr)),c.material.toneMapped=xt.getTransfer(b.colorSpace)!==wt,(u!==b||d!==b.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Lt(new ui(2,2),new ci({name:"BackgroundMaterial",uniforms:Sa(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=xt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,_){x.getRGB(qn,Hh(e)),r.buffers.color.setClear(qn.r,qn.g,qn.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function km(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(T,R,D,V,K){let oe=!1,J=u(V,D,R);n!==J&&(n=J,h(n.object)),oe=f(T,V,D,K),oe&&g(T,V,D,K),K!==null&&t.update(K,e.ELEMENT_ARRAY_BUFFER),(oe||s)&&(s=!1,b(T,R,D,V),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return e.createVertexArray()}function h(T){return e.bindVertexArray(T)}function c(T){return e.deleteVertexArray(T)}function u(T,R,D){let V=D.wireframe===!0,K=r[T.id];K===void 0&&(K={},r[T.id]=K);let oe=K[R.id];oe===void 0&&(oe={},K[R.id]=oe);let J=oe[V];return J===void 0&&(J=d(l()),oe[V]=J),J}function d(T){let R=[],D=[],V=[];for(let K=0;K<i;K++)R[K]=0,D[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:V,object:T,attributes:{},index:null}}function f(T,R,D,V){let K=n.attributes,oe=R.attributes,J=0,ae=D.getAttributes();for(let $ in ae)if(ae[$].location>=0){let me=K[$],Se=oe[$];if(Se===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(Se=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(Se=T.instanceColor)),me===void 0||me.attribute!==Se||Se&&me.data!==Se.data)return!0;J++}return n.attributesNum!==J||n.index!==V}function g(T,R,D,V){let K={},oe=R.attributes,J=0,ae=D.getAttributes();for(let $ in ae)if(ae[$].location>=0){let me=oe[$];me===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(me=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(me=T.instanceColor));let Se={};Se.attribute=me,me&&me.data&&(Se.data=me.data),K[$]=Se,J++}n.attributes=K,n.attributesNum=J,n.index=V}function v(){let T=n.newAttributes;for(let R=0,D=T.length;R<D;R++)T[R]=0}function m(T){p(T,0)}function p(T,R){let D=n.newAttributes,V=n.enabledAttributes,K=n.attributeDivisors;D[T]=1,V[T]===0&&(e.enableVertexAttribArray(T),V[T]=1),K[T]!==R&&(e.vertexAttribDivisor(T,R),K[T]=R)}function x(){let T=n.newAttributes,R=n.enabledAttributes;for(let D=0,V=R.length;D<V;D++)R[D]!==T[D]&&(e.disableVertexAttribArray(D),R[D]=0)}function _(T,R,D,V,K,oe,J){J===!0?e.vertexAttribIPointer(T,R,D,K,oe):e.vertexAttribPointer(T,R,D,V,K,oe)}function b(T,R,D,V){v();let K=V.attributes,oe=D.getAttributes(),J=R.defaultAttributeValues;for(let ae in oe){let $=oe[ae];if($.location>=0){let me=K[ae];if(me===void 0&&(ae==="instanceMatrix"&&T.instanceMatrix&&(me=T.instanceMatrix),ae==="instanceColor"&&T.instanceColor&&(me=T.instanceColor)),me!==void 0){let Se=me.normalized,ze=me.itemSize,Ye=t.get(me);if(Ye===void 0)continue;let Q=Ye.buffer,te=Ye.type,W=Ye.bytesPerElement,z=te===e.INT||te===e.UNSIGNED_INT||me.gpuType===Hs;if(me.isInterleavedBufferAttribute){let F=me.data,se=F.stride,ve=me.offset;if(F.isInstancedInterleavedBuffer){for(let he=0;he<$.locationSize;he++)p($.location+he,F.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let he=0;he<$.locationSize;he++)m($.location+he);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let he=0;he<$.locationSize;he++)_($.location+he,ze/$.locationSize,te,Se,se*W,(ve+ze/$.locationSize*he)*W,z)}else{if(me.isInstancedBufferAttribute){for(let F=0;F<$.locationSize;F++)p($.location+F,me.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let F=0;F<$.locationSize;F++)m($.location+F);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let F=0;F<$.locationSize;F++)_($.location+F,ze/$.locationSize,te,Se,ze*W,ze/$.locationSize*F*W,z)}}else if(J!==void 0){let Se=J[ae];if(Se!==void 0)switch(Se.length){case 2:e.vertexAttrib2fv($.location,Se);break;case 3:e.vertexAttrib3fv($.location,Se);break;case 4:e.vertexAttrib4fv($.location,Se);break;default:e.vertexAttrib1fv($.location,Se)}}}}x()}function I(){U();for(let T in r){let R=r[T];for(let D in R){let V=R[D];for(let K in V)c(V[K].object),delete V[K];delete R[D]}delete r[T]}}function E(T){if(r[T.id]===void 0)return;let R=r[T.id];for(let D in R){let V=R[D];for(let K in V)c(V[K].object),delete V[K];delete R[D]}delete r[T.id]}function w(T){for(let R in r){let D=r[R];if(D[T.id]===void 0)continue;let V=D[T.id];for(let K in V)c(V[K].object),delete V[K];delete D[T.id]}}function U(){S(),s=!0,n!==a&&(n=a,h(n.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Hm(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)s(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gm(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==Ui&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let U=w===zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==nr&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ji&&!U)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:I,maxSamples:E}}function Wm(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Gr,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||r!==0||a;return a=d,r=u.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!a||g===null||g.length===0||n&&!m)n?c(null):h();else{let x=n?0:r,_=x*4,b=p.clippingState||null;l.value=b,b=c(g,d,_,f);for(let I=0;I!==_;++I)b[I]=i[I];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==v;++_,b+=4)s.copy(u[_]).applyMatrix4(x,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Xm(e){let t=new WeakMap;function i(s,o){return o===zs?s.mapping=ea:o===Bs&&(s.mapping=ta),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===zs||o===Bs)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new tp(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var Zn=class extends Gh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ea=4,qh=[.125,.215,.35,.446,.526,.582],jr=20,Ko=new Zn,Zh=new We,$o=null,Qo=0,el=0,tl=!1,Yr=(1+Math.sqrt(5))/2,wa=1/Yr,Jh=[new L(-Yr,wa,0),new L(Yr,wa,0),new L(-wa,0,Yr),new L(wa,0,Yr),new L(0,Yr,-wa),new L(0,Yr,wa),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){$o=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($o,Qo,el),this._renderer.xr.enabled=tl,e.scissorTest=!1,Jn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ea||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$o=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:zr,format:Ui,colorSpace:na,depthBuffer:!1},r=Kh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(a)),this._blurMaterial=Ym(a,e,t)}return r}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Ko)}_sceneToCubeUV(e,t,i,r){let a=new mi(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(Zh),o.toneMapping=Ii,o.autoClear=!1;let c=new wr({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),u=new Lt(new Ar,c),d=!1,f=e.background;f?f.isColor&&(c.color.copy(f),e.background=null,d=!0):(c.color.copy(Zh),d=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,n[g],0),a.lookAt(s[g],0,0)):v===1?(a.up.set(0,0,n[g]),a.lookAt(0,s[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,s[g]));let m=this._cubeSize;Jn(r,v*m,g>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ea||e.mapping===ta;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Lt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;Jn(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Ko)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Jh[(r-a-1)%Jh.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Lt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*jr-1),g=a/f,v=isFinite(a)?1+Math.floor(h*g):jr;v>jr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${jr}`);let m=[],p=0;for(let E=0;E<jr;++E){let w=E/g,U=Math.exp(-w*w/2);m.push(U),E===0?p+=U:E<v&&(p+=2*U)}for(let E=0;E<m.length;E++)m[E]=m[E]/p;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:x}=this;u.dTheta.value=f,u.mipInt.value=x-i;let _=this._sizeLods[r],b=3*_*(r>x-Ea?r-x+Ea:0),I=4*(this._cubeSize-_);Jn(t,b,I,3*_,2*_),o.setRenderTarget(t),o.render(c,Ko)}};function jm(e){let t=[],i=[],r=[],a=e,n=e-Ea+1+qh.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-Ea?l=qh[s-e+Ea-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),_=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,U=E>2?0:-1,S=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];x.set(S,v*g*E),_.set(d,m*g*E);let T=[E,E,E,E,E,E];b.set(T,p*g*E)}let I=new qt;I.setAttribute("position",new At(x,v)),I.setAttribute("uv",new At(_,m)),I.setAttribute("faceIndex",new At(b,p)),t.push(I),a>Ea&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Kh(e,t,i){let r=new lr(e,t,i);return r.texture.mapping=xn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Jn(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Ym(e,t,i){let r=new Float32Array(jr),a=new L(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:rl(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function $h(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function Qh(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function qm(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===zs||l===Bs,c=l===ea||l===ta;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new il(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&a(f)?(i===null&&(i=new il(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Zm(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Wa("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Jm(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",s),delete a[d.id];let f=n.get(d);f&&(t.remove(f),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],e.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let _=0,b=x.length;_<b;_+=3){let I=x[_+0],E=x[_+1],w=x[_+2];d.push(I,E,E,w,w,I)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,b=x.length/3-1;_<b;_+=3){let I=_+0,E=_+1,w=_+2;d.push(I,E,E,w,w,I)}}else return;let m=new(_h(d)?zh:Fh)(d,1);m.version=v;let p=n.get(u);p&&t.remove(p),n.set(u,m)}function c(u){let d=n.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Km(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(r,f,n,d*s),i.update(f,r,1)}function h(d,f,g){g!==0&&(e.drawElementsInstanced(r,f,n,d*s,g),i.update(f,r,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,n,d,0,g);let v=0;for(let m=0;m<g;m++)v+=f[m];i.update(v,r,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/s,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(r,f,0,n,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];i.update(p,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function $m(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Qm(e,t,i){let r=new WeakMap,a=new It;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let f=function(){U.dispose(),r.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;g===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let I=o.attributes.position.count*b,E=1;I>t.maxTextureSize&&(E=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let w=new Float32Array(I*E*4*u),U=new wh(w,I,E,u);U.type=ji,U.needsUpdate=!0;let S=b*4;for(let T=0;T<u;T++){let R=p[T],D=x[T],V=_[T],K=I*E*4*T;for(let oe=0;oe<R.count;oe++){let J=oe*S;g===!0&&(a.fromBufferAttribute(R,oe),w[K+J+0]=a.x,w[K+J+1]=a.y,w[K+J+2]=a.z,w[K+J+3]=0),v===!0&&(a.fromBufferAttribute(D,oe),w[K+J+4]=a.x,w[K+J+5]=a.y,w[K+J+6]=a.z,w[K+J+7]=0),m===!0&&(a.fromBufferAttribute(V,oe),w[K+J+8]=a.x,w[K+J+9]=a.y,w[K+J+10]=a.z,w[K+J+11]=V.itemSize===4?a.w:1)}}d={count:u,texture:U,size:new Re(I,E)},r.set(o,d),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function eg(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var ec=class extends Ti{constructor(e,t,i,r,a,n,s,o,l,h=ra){if(h!==ra&&h!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ra&&(i=Fr),i===void 0&&h===aa&&(i=ia),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:vi,this.minFilter=o!==void 0?o:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tc=new Ti,ic=new ec(1,1),rc=new wh,ac=new Bd,nc=new jh,sc=[],oc=[],lc=new Float32Array(16),hc=new Float32Array(9),cc=new Float32Array(4);function Aa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=sc[a];if(n===void 0&&(n=new Float32Array(a),sc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Zt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Jt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Kn(e,t){let i=oc[t];i===void 0&&(i=new Int32Array(t),oc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function tg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function ig(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Zt(i,t))return;e.uniform2fv(this.addr,t),Jt(i,t)}}function rg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Zt(i,t))return;e.uniform3fv(this.addr,t),Jt(i,t)}}function ag(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Zt(i,t))return;e.uniform4fv(this.addr,t),Jt(i,t)}}function ng(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Zt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Jt(i,t)}else{if(Zt(i,r))return;cc.set(r),e.uniformMatrix2fv(this.addr,!1,cc),Jt(i,r)}}function sg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Zt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Jt(i,t)}else{if(Zt(i,r))return;hc.set(r),e.uniformMatrix3fv(this.addr,!1,hc),Jt(i,r)}}function og(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Zt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Jt(i,t)}else{if(Zt(i,r))return;lc.set(r),e.uniformMatrix4fv(this.addr,!1,lc),Jt(i,r)}}function lg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function hg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Zt(i,t))return;e.uniform2iv(this.addr,t),Jt(i,t)}}function cg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Zt(i,t))return;e.uniform3iv(this.addr,t),Jt(i,t)}}function ug(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Zt(i,t))return;e.uniform4iv(this.addr,t),Jt(i,t)}}function dg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function pg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Zt(i,t))return;e.uniform2uiv(this.addr,t),Jt(i,t)}}function fg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Zt(i,t))return;e.uniform3uiv(this.addr,t),Jt(i,t)}}function mg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Zt(i,t))return;e.uniform4uiv(this.addr,t),Jt(i,t)}}function gg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(ic.compareFunction=mh,n=ic):n=tc,i.setTexture2D(t||n,a)}function vg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||ac,a)}function _g(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||nc,a)}function xg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||rc,a)}function yg(e){switch(e){case 5126:return tg;case 35664:return ig;case 35665:return rg;case 35666:return ag;case 35674:return ng;case 35675:return sg;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return cg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return pg;case 36295:return fg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}function Mg(e,t){e.uniform1fv(this.addr,t)}function Sg(e,t){let i=Aa(t,this.size,2);e.uniform2fv(this.addr,i)}function bg(e,t){let i=Aa(t,this.size,3);e.uniform3fv(this.addr,i)}function Tg(e,t){let i=Aa(t,this.size,4);e.uniform4fv(this.addr,i)}function Eg(e,t){let i=Aa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function wg(e,t){let i=Aa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ag(e,t){let i=Aa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Rg(e,t){e.uniform1iv(this.addr,t)}function Cg(e,t){e.uniform2iv(this.addr,t)}function Pg(e,t){e.uniform3iv(this.addr,t)}function Lg(e,t){e.uniform4iv(this.addr,t)}function Ig(e,t){e.uniform1uiv(this.addr,t)}function Ng(e,t){e.uniform2uiv(this.addr,t)}function Ug(e,t){e.uniform3uiv(this.addr,t)}function Dg(e,t){e.uniform4uiv(this.addr,t)}function Og(e,t,i){let r=this.cache,a=t.length,n=Kn(i,a);Zt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||tc,n[s])}function Fg(e,t,i){let r=this.cache,a=t.length,n=Kn(i,a);Zt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||ac,n[s])}function zg(e,t,i){let r=this.cache,a=t.length,n=Kn(i,a);Zt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||nc,n[s])}function Bg(e,t,i){let r=this.cache,a=t.length,n=Kn(i,a);Zt(r,n)||(e.uniform1iv(this.addr,n),Jt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||rc,n[s])}function Vg(e){switch(e){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Tg;case 35674:return Eg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Ng;case 36295:return Ug;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Bg}}var kg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},Hg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}},Gg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},al=/(\w+)(\])?(\[|\.)?/g;function uc(e,t){e.seq.push(t),e.map[t.id]=t}function Wg(e,t,i){let r=e.name,a=r.length;for(al.lastIndex=0;;){let n=al.exec(r),s=al.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){uc(i,h===void 0?new kg(o,e,t):new Hg(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Gg(o),uc(i,c)),i=c}}}var $n=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Wg(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function dc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Xg=37297,jg=0;function Yg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var pc=new dt;function qg(e){xt._getMatrix(pc,xt.workingColorSpace,e);let t=`mat3( ${pc.elements.map(i=>i.toFixed(4))} )`;switch(xt.getTransfer(e)){case Rn:return[t,"LinearTransferOETF"];case wt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function fc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Yg(e.getShaderSource(t),s)}else return a}function Zg(e,t){let i=qg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Jg(e,t){let i;switch(t){case dd:i="Linear";break;case pd:i="Reinhard";break;case fd:i="Cineon";break;case md:i="ACESFilmic";break;case vd:i="AgX";break;case _d:i="Neutral";break;case gd:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Qn=new L;function Kg(){xt.getLuminanceCoefficients(Qn);let e=Qn.x.toFixed(4),t=Qn.y.toFixed(4),i=Qn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function Qg(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function e0(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ja(e){return e!==""}function mc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(e){return e.replace(t0,r0)}var i0=new Map;function r0(e,t){let i=ht[t];if(i===void 0){let r=i0.get(t);if(r!==void 0)i=ht[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return nl(i)}var a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vc(e){return e.replace(a0,n0)}function n0(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function _c(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function s0(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Rs?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ar&&(t="SHADOWMAP_TYPE_VSM"),t}function o0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ea:case ta:t="ENVMAP_TYPE_CUBE";break;case xn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l0(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ta&&(t="ENVMAP_MODE_REFRACTION"),t}function h0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case cd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function c0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function u0(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=s0(i),h=o0(i),c=l0(i),u=h0(i),d=c0(i),f=$g(i),g=Qg(n),v=a.createProgram(),m,p,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Ja).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Ja).join(`
`),p.length>0&&(p+=`
`)):(m=[_c(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),p=[_c(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ii?"#define TONE_MAPPING":"",i.toneMapping!==Ii?ht.tonemapping_pars_fragment:"",i.toneMapping!==Ii?Jg("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Zg("linearToOutputTexel",i.outputColorSpace),Kg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ja).join(`
`)),s=nl(s),s=mc(s,i),s=gc(s,i),o=nl(o),o=mc(o,i),o=gc(o,i),s=vc(s),o=vc(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",i.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+s,b=x+p+o,I=dc(a,a.VERTEX_SHADER,_),E=dc(a,a.FRAGMENT_SHADER,b);a.attachShader(v,I),a.attachShader(v,E),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function w(R){if(e.debug.checkShaderErrors){let D=a.getProgramInfoLog(v).trim(),V=a.getShaderInfoLog(I).trim(),K=a.getShaderInfoLog(E).trim(),oe=!0,J=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(oe=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,I,E);else{let ae=fc(a,I,"vertex"),$=fc(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+ae+`
`+$)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(V===""||K==="")&&(J=!1);J&&(R.diagnostics={runnable:oe,programLog:D,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:p}})}a.deleteShader(I),a.deleteShader(E),U=new $n(a,v),S=e0(a,v)}let U;this.getUniforms=function(){return U===void 0&&w(this),U};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(v,Xg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}var d0=0,p0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new f0(e),t.set(e,i)),i}},f0=class{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}};function m0(e,t,i,r,a,n,s){let o=new Fo,l=new p0,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,T,R,D,V){let K=D.fog,oe=V.geometry,J=S.isMeshStandardMaterial?D.environment:null,ae=(S.isMeshStandardMaterial?i:t).get(S.envMap||J),$=ae&&ae.mapping===xn?ae.image.height:null,me=g[S.type];S.precision!==null&&(f=a.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Se=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ze=Se!==void 0?Se.length:0,Ye=0;oe.morphAttributes.position!==void 0&&(Ye=1),oe.morphAttributes.normal!==void 0&&(Ye=2),oe.morphAttributes.color!==void 0&&(Ye=3);let Q,te,W,z;if(me){let He=Yi[me];Q=He.vertexShader,te=He.fragmentShader}else Q=S.vertexShader,te=S.fragmentShader,l.update(S),W=l.getVertexShaderID(S),z=l.getFragmentShaderID(S);let F=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),ve=V.isInstancedMesh===!0,he=V.isBatchedMesh===!0,Z=!!S.map,le=!!S.matcap,A=!!ae,Ee=!!S.aoMap,pe=!!S.lightMap,ge=!!S.bumpMap,ce=!!S.normalMap,Ae=!!S.displacementMap,q=!!S.emissiveMap,ue=!!S.metalnessMap,C=!!S.roughnessMap,y=S.anisotropy>0,N=S.clearcoat>0,ne=S.dispersion>0,Y=S.iridescence>0,ee=S.sheen>0,Ie=S.transmission>0,k=y&&!!S.anisotropyMap,_e=N&&!!S.clearcoatMap,qe=N&&!!S.clearcoatNormalMap,we=N&&!!S.clearcoatRoughnessMap,Ue=Y&&!!S.iridescenceMap,rt=Y&&!!S.iridescenceThicknessMap,Ze=ee&&!!S.sheenColorMap,De=ee&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,et=!!S.specularColorMap,ct=!!S.specularIntensityMap,G=Ie&&!!S.transmissionMap,be=Ie&&!!S.thicknessMap,B=!!S.gradientMap,X=!!S.alphaMap,ie=S.alphaTest>0,fe=!!S.alphaHash,Le=!!S.extensions,Ve=Ii;S.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ve=e.toneMapping);let tt={shaderID:me,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:te,defines:S.defines,customVertexShaderID:W,customFragmentShaderID:z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:he,batchingColor:he&&V._colorsTexture!==null,instancing:ve,instancingColor:ve&&V.instanceColor!==null,instancingMorph:ve&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?e.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:na,alphaToCoverage:!!S.alphaToCoverage,map:Z,matcap:le,envMap:A,envMapMode:A&&ae.mapping,envMapCubeUVHeight:$,aoMap:Ee,lightMap:pe,bumpMap:ge,normalMap:ce,displacementMap:d&&Ae,emissiveMap:q,normalMapObjectSpace:ce&&S.normalMapType===Sd,normalMapTangentSpace:ce&&S.normalMapType===ph,metalnessMap:ue,roughnessMap:C,anisotropy:y,anisotropyMap:k,clearcoat:N,clearcoatMap:_e,clearcoatNormalMap:qe,clearcoatRoughnessMap:we,dispersion:ne,iridescence:Y,iridescenceMap:Ue,iridescenceThicknessMap:rt,sheen:ee,sheenColorMap:Ze,sheenRoughnessMap:De,specularMap:Pe,specularColorMap:et,specularIntensityMap:ct,transmission:Ie,transmissionMap:G,thicknessMap:be,gradientMap:B,opaque:S.transparent===!1&&S.blending===$r&&S.alphaToCoverage===!1,alphaMap:X,alphaTest:ie,alphaHash:fe,combine:S.combine,mapUv:Z&&v(S.map.channel),aoMapUv:Ee&&v(S.aoMap.channel),lightMapUv:pe&&v(S.lightMap.channel),bumpMapUv:ge&&v(S.bumpMap.channel),normalMapUv:ce&&v(S.normalMap.channel),displacementMapUv:Ae&&v(S.displacementMap.channel),emissiveMapUv:q&&v(S.emissiveMap.channel),metalnessMapUv:ue&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:k&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(S.sheenRoughnessMap.channel),specularMapUv:Pe&&v(S.specularMap.channel),specularColorMapUv:et&&v(S.specularColorMap.channel),specularIntensityMapUv:ct&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:be&&v(S.thicknessMap.channel),alphaMapUv:X&&v(S.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(ce||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!oe.attributes.uv&&(Z||X),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:se,skinning:V.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Ye,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&xt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:q&&S.emissiveMap.isVideoTexture===!0&&xt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xi,flipSided:S.side===pi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||he)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)T.push(R),T.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(T,S),_(T,S),T.push(e.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function x(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function _(S,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let T=g[S.type],R;if(T){let D=Yi[T];R=Kd.clone(D.uniforms)}else R=S.uniforms;return R}function I(S,T){let R;for(let D=0,V=c.length;D<V;D++){let K=c[D];if(K.cacheKey===T){R=K,++R.usedTimes;break}}return R===void 0&&(R=new u0(e,T,S,n),c.push(R)),R}function E(S){if(--S.usedTimes===0){let T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),S.destroy()}}function w(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:I,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:U}}function g0(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function v0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function xc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function yc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,f,g,v,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){let p=s(u,d,f,g,v,m);f.transmission>0?r.push(p):f.transparent===!0?a.push(p):i.push(p)}function l(u,d,f,g,v,m){let p=s(u,d,f,g,v,m);f.transmission>0?r.unshift(p):f.transparent===!0?a.unshift(p):i.unshift(p)}function h(u,d){i.length>1&&i.sort(u||v0),r.length>1&&r.sort(d||xc),a.length>1&&a.sort(d||xc)}function c(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function _0(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new yc,e.set(r,[s])):a>=n.length?(s=new yc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function x0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new L,color:new We};break;case"SpotLight":i={position:new L,direction:new L,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new L,color:new We,distance:0,decay:0};break;case"HemisphereLight":i={direction:new L,skyColor:new We,groundColor:new We};break;case"RectAreaLight":i={color:new We,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=i,i}}}function y0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var M0=0;function S0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function b0(e){let t=new x0,i=y0(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new L);let a=new L,n=new ft,s=new ft;function o(h){let c=0,u=0,d=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,_=0,b=0,I=0,E=0,w=0;h.sort(S0);for(let S=0,T=h.length;S<T;S++){let R=h[S],D=R.color,V=R.intensity,K=R.distance,oe=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=D.r*V,u+=D.g*V,d+=D.b*V;else if(R.isLightProbe){for(let J=0;J<9;J++)r.probe[J].addScaledVector(R.sh.coefficients[J],V);w++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ae=R.shadow,$=i.get(R);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,r.directionalShadow[f]=$,r.directionalShadowMap[f]=oe,r.directionalShadowMatrix[f]=R.shadow.matrix,x++}r.directional[f]=J,f++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(D).multiplyScalar(V),J.distance=K,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,r.spot[v]=J;let ae=R.shadow;if(R.map&&(r.spotLightMap[I]=R.map,I++,ae.updateMatrices(R),R.castShadow&&E++),r.spotLightMatrix[v]=ae.matrix,R.castShadow){let $=i.get(R);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,r.spotShadow[v]=$,r.spotShadowMap[v]=oe,b++}v++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(D).multiplyScalar(V),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),r.rectArea[m]=J,m++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let ae=R.shadow,$=i.get(R);$.shadowIntensity=ae.intensity,$.shadowBias=ae.bias,$.shadowNormalBias=ae.normalBias,$.shadowRadius=ae.radius,$.shadowMapSize=ae.mapSize,$.shadowCameraNear=ae.camera.near,$.shadowCameraFar=ae.camera.far,r.pointShadow[g]=$,r.pointShadowMap[g]=oe,r.pointShadowMatrix[g]=R.shadow.matrix,_++}r.point[g]=J,g++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(V),J.groundColor.copy(R.groundColor).multiplyScalar(V),r.hemi[p]=J,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let U=r.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==x||U.numPointShadows!==_||U.numSpotShadows!==b||U.numSpotMaps!==I||U.numLightProbes!==w)&&(r.directional.length=f,r.spot.length=v,r.rectArea.length=m,r.point.length=g,r.hemi.length=p,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=b+I-E,r.spotLightMap.length=I,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=w,U.directionalLength=f,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=x,U.numPointShadows=_,U.numSpotShadows=b,U.numSpotMaps=I,U.numLightProbes=w,r.version=M0++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0,m=c.matrixWorldInverse;for(let p=0,x=h.length;p<x;p++){let _=h[p];if(_.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=r.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=r.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let b=r.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let b=r.hemi[v];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function Mc(e){let t=new b0(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function T0(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Mc(e),t.set(a,[o])):n>=s.length?(o=new Mc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var E0=class extends ya{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},w0=class extends ya{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function C0(e,t,i){let r=new Jo,a=new Re,n=new Re,s=new It,o=new E0({depthPacking:Md}),l=new w0,h={},c=i.maxTextureSize,u={[vr]:pi,[pi]:vr,[Xi]:Xi},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:A0,fragmentShader:R0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(E,w,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=e.getRenderTarget(),T=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),D=e.state;D.setBlending(_r),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=p!==ar&&this.type===ar,K=p===ar&&this.type!==ar;for(let oe=0,J=E.length;oe<J;oe++){let ae=E[oe],$=ae.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let me=$.getFrameExtents();if(a.multiply(me),n.copy($.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/me.x),a.x=n.x*me.x,$.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/me.y),a.y=n.y*me.y,$.mapSize.y=n.y)),$.map===null||V===!0||K===!0){let ze=this.type!==ar?{minFilter:vi,magFilter:vi}:{};$.map!==null&&$.map.dispose(),$.map=new lr(a.x,a.y,ze),$.map.texture.name=ae.name+".shadowMap",$.camera.updateProjectionMatrix()}e.setRenderTarget($.map),e.clear();let Se=$.getViewportCount();for(let ze=0;ze<Se;ze++){let Ye=$.getViewport(ze);s.set(n.x*Ye.x,n.y*Ye.y,n.x*Ye.z,n.y*Ye.w),D.viewport(s),$.updateMatrices(ae,ze),r=$.getFrustum(),b(w,U,$.camera,ae,this.type)}$.isPointLightShadow!==!0&&this.type===ar&&x($,U),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(S,T,R)};function x(E,w){let U=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new lr(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(w,null,U,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(w,null,U,f,v,null)}function _(E,w,U,S){let T=null,R=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)T=R;else if(T=U.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=T.uuid,V=w.uuid,K=h[D];K===void 0&&(K={},h[D]=K);let oe=K[V];oe===void 0&&(oe=T.clone(),K[V]=oe,w.addEventListener("dispose",I)),T=oe}if(T.visible=w.visible,T.wireframe=w.wireframe,S===ar?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:u[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=e.properties.get(T);D.light=U}return T}function b(E,w,U,S,T){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===ar)&&(!E.frustumCulled||r.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let D=t.update(E),V=E.material;if(Array.isArray(V)){let K=D.groups;for(let oe=0,J=K.length;oe<J;oe++){let ae=K[oe],$=V[ae.materialIndex];if($&&$.visible){let me=_(E,$,S,T);E.onBeforeShadow(e,E,w,U,D,me,ae),e.renderBufferDirect(U,null,D,me,E,ae),E.onAfterShadow(e,E,w,U,D,me,ae)}}}else if(V.visible){let K=_(E,V,S,T);E.onBeforeShadow(e,E,w,U,D,K,null),e.renderBufferDirect(U,null,D,K,E,null),E.onAfterShadow(e,E,w,U,D,K,null)}}let R=E.children;for(let D=0,V=R.length;D<V;D++)b(R[D],w,U,S,T)}function I(E){E.target.removeEventListener("dispose",I);for(let w in h){let U=h[w],S=E.target.uuid;S in U&&(U[S].dispose(),delete U[S])}}}var P0={[Ls]:Is,[Ns]:Os,[Us]:Fs,[Qr]:Ds,[Is]:Ls,[Os]:Ns,[Fs]:Us,[Ds]:Qr};function L0(e,t){function i(){let G=!1,be=new It,B=null,X=new It(0,0,0,0);return{setMask:function(ie){B!==ie&&!G&&(e.colorMask(ie,ie,ie,ie),B=ie)},setLocked:function(ie){G=ie},setClear:function(ie,fe,Le,Ve,tt){tt===!0&&(ie*=Ve,fe*=Ve,Le*=Ve),be.set(ie,fe,Le,Ve),X.equals(be)===!1&&(e.clearColor(ie,fe,Le,Ve),X.copy(be))},reset:function(){G=!1,B=null,X.set(-1,0,0,0)}}}function r(){let G=!1,be=!1,B=null,X=null,ie=null;return{setReversed:function(fe){if(be!==fe){let Le=t.get("EXT_clip_control");be?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let Ve=ie;ie=null,this.setClear(Ve)}be=fe},getReversed:function(){return be},setTest:function(fe){fe?F(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(fe){B!==fe&&!G&&(e.depthMask(fe),B=fe)},setFunc:function(fe){if(be&&(fe=P0[fe]),X!==fe){switch(fe){case Ls:e.depthFunc(e.NEVER);break;case Is:e.depthFunc(e.ALWAYS);break;case Ns:e.depthFunc(e.LESS);break;case Qr:e.depthFunc(e.LEQUAL);break;case Us:e.depthFunc(e.EQUAL);break;case Ds:e.depthFunc(e.GEQUAL);break;case Os:e.depthFunc(e.GREATER);break;case Fs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}X=fe}},setLocked:function(fe){G=fe},setClear:function(fe){ie!==fe&&(be&&(fe=1-fe),e.clearDepth(fe),ie=fe)},reset:function(){G=!1,B=null,X=null,ie=null,be=!1}}}function a(){let G=!1,be=null,B=null,X=null,ie=null,fe=null,Le=null,Ve=null,tt=null;return{setTest:function(He){G||(He?F(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(He){be!==He&&!G&&(e.stencilMask(He),be=He)},setFunc:function(He,Rt,Nt){(B!==He||X!==Rt||ie!==Nt)&&(e.stencilFunc(He,Rt,Nt),B=He,X=Rt,ie=Nt)},setOp:function(He,Rt,Nt){(fe!==He||Le!==Rt||Ve!==Nt)&&(e.stencilOp(He,Rt,Nt),fe=He,Le=Rt,Ve=Nt)},setLocked:function(He){G=He},setClear:function(He){tt!==He&&(e.clearStencil(He),tt=He)},reset:function(){G=!1,be=null,B=null,X=null,ie=null,fe=null,Le=null,Ve=null,tt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,b=null,I=null,E=null,w=new We(0,0,0),U=0,S=!1,T=null,R=null,D=null,V=null,K=null,oe=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ae=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),J=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=ae>=2);let me=null,Se={},ze=e.getParameter(e.SCISSOR_BOX),Ye=e.getParameter(e.VIEWPORT),Q=new It().fromArray(ze),te=new It().fromArray(Ye);function W(G,be,B,X){let ie=new Uint8Array(4),fe=e.createTexture();e.bindTexture(G,fe),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<B;Le++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(be,0,e.RGBA,1,1,X,0,e.RGBA,e.UNSIGNED_BYTE,ie):e.texImage2D(be+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ie);return fe}let z={};z[e.TEXTURE_2D]=W(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=W(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=W(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=W(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),F(e.DEPTH_TEST),s.setFunc(Qr),ge(!1),ce(Zl),F(e.CULL_FACE),Ee(_r);function F(G){c[G]!==!0&&(e.enable(G),c[G]=!0)}function se(G){c[G]!==!1&&(e.disable(G),c[G]=!1)}function ve(G,be){return u[G]!==be?(e.bindFramebuffer(G,be),u[G]=be,G===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=be),G===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=be),!0):!1}function he(G,be){let B=f,X=!1;if(G){B=d.get(be),B===void 0&&(B=[],d.set(be,B));let ie=G.textures;if(B.length!==ie.length||B[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,Le=ie.length;fe<Le;fe++)B[fe]=e.COLOR_ATTACHMENT0+fe;B.length=ie.length,X=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,X=!0);X&&e.drawBuffers(B)}function Z(G){return g!==G?(e.useProgram(G),g=G,!0):!1}let le={[Dr]:e.FUNC_ADD,[Yu]:e.FUNC_SUBTRACT,[qu]:e.FUNC_REVERSE_SUBTRACT};le[Zu]=e.MIN,le[Ju]=e.MAX;let A={[Ku]:e.ZERO,[$u]:e.ONE,[Qu]:e.SRC_COLOR,[Cs]:e.SRC_ALPHA,[nd]:e.SRC_ALPHA_SATURATE,[rd]:e.DST_COLOR,[td]:e.DST_ALPHA,[ed]:e.ONE_MINUS_SRC_COLOR,[Ps]:e.ONE_MINUS_SRC_ALPHA,[ad]:e.ONE_MINUS_DST_COLOR,[id]:e.ONE_MINUS_DST_ALPHA,[sd]:e.CONSTANT_COLOR,[od]:e.ONE_MINUS_CONSTANT_COLOR,[ld]:e.CONSTANT_ALPHA,[hd]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(G,be,B,X,ie,fe,Le,Ve,tt,He){if(G===_r){v===!0&&(se(e.BLEND),v=!1);return}if(v===!1&&(F(e.BLEND),v=!0),G!==ju){if(G!==m||He!==S){if((p!==Dr||b!==Dr)&&(e.blendEquation(e.FUNC_ADD),p=Dr,b=Dr),He)switch(G){case $r:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _n:e.blendFunc(e.ONE,e.ONE);break;case Kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $l:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case $r:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _n:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $l:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,_=null,I=null,E=null,w.set(0,0,0),U=0,m=G,S=He}return}ie=ie||be,fe=fe||B,Le=Le||X,(be!==p||ie!==b)&&(e.blendEquationSeparate(le[be],le[ie]),p=be,b=ie),(B!==x||X!==_||fe!==I||Le!==E)&&(e.blendFuncSeparate(A[B],A[X],A[fe],A[Le]),x=B,_=X,I=fe,E=Le),(Ve.equals(w)===!1||tt!==U)&&(e.blendColor(Ve.r,Ve.g,Ve.b,tt),w.copy(Ve),U=tt),m=G,S=!1}function pe(G,be){G.side===Xi?se(e.CULL_FACE):F(e.CULL_FACE);let B=G.side===pi;be&&(B=!B),ge(B),G.blending===$r&&G.transparent===!1?Ee(_r):Ee(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),n.setMask(G.colorWrite);let X=G.stencilWrite;o.setTest(X),X&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),q(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(G){T!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),T=G)}function ce(G){G!==Wu?(F(e.CULL_FACE),G!==R&&(G===Zl?e.cullFace(e.BACK):G===Xu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):se(e.CULL_FACE),R=G}function Ae(G){G!==D&&(J&&e.lineWidth(G),D=G)}function q(G,be,B){G?(F(e.POLYGON_OFFSET_FILL),(V!==be||K!==B)&&(e.polygonOffset(be,B),V=be,K=B)):se(e.POLYGON_OFFSET_FILL)}function ue(G){G?F(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function C(G){G===void 0&&(G=e.TEXTURE0+oe-1),me!==G&&(e.activeTexture(G),me=G)}function y(G,be,B){B===void 0&&(me===null?B=e.TEXTURE0+oe-1:B=me);let X=Se[B];X===void 0&&(X={type:void 0,texture:void 0},Se[B]=X),(X.type!==G||X.texture!==be)&&(me!==B&&(e.activeTexture(B),me=B),e.bindTexture(G,be||z[G]),X.type=G,X.texture=be)}function N(){let G=Se[me];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ne(){try{e.compressedTexImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{e.compressedTexImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{e.texSubImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{e.texSubImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function k(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{e.texStorage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{e.texStorage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{e.texImage2D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{e.texImage3D.apply(e,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ze(G){Q.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),Q.copy(G))}function De(G){te.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function Pe(G,be){let B=h.get(be);B===void 0&&(B=new WeakMap,h.set(be,B));let X=B.get(G);X===void 0&&(X=e.getUniformBlockIndex(be,G.name),B.set(G,X))}function et(G,be){let B=h.get(be).get(G);l.get(be)!==B&&(e.uniformBlockBinding(be,B,G.__bindingPointIndex),l.set(be,B))}function ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},me=null,Se={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,b=null,I=null,E=null,w=new We(0,0,0),U=0,S=!1,T=null,R=null,D=null,V=null,K=null,Q.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:F,disable:se,bindFramebuffer:ve,drawBuffers:he,useProgram:Z,setBlending:Ee,setMaterial:pe,setFlipSided:ge,setCullFace:ce,setLineWidth:Ae,setPolygonOffset:q,setScissorTest:ue,activeTexture:C,bindTexture:y,unbindTexture:N,compressedTexImage2D:ne,compressedTexImage3D:Y,texImage2D:Ue,texImage3D:rt,updateUBOMapping:Pe,uniformBlockBinding:et,texStorage2D:qe,texStorage3D:we,texSubImage2D:ee,texSubImage3D:Ie,compressedTexSubImage2D:k,compressedTexSubImage3D:_e,scissor:Ze,viewport:De,reset:ct}}function Sc(e,t,i,r){let a=I0(r);switch(i){case ah:return e*t;case sh:return e*t;case oh:return e*t*2;case Xs:return e*t/a.components*a.byteLength;case js:return e*t/a.components*a.byteLength;case lh:return e*t*2/a.components*a.byteLength;case Ys:return e*t*2/a.components*a.byteLength;case nh:return e*t*3/a.components*a.byteLength;case Ui:return e*t*4/a.components*a.byteLength;case qs:return e*t*4/a.components*a.byteLength;case Sn:case bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tn:case En:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Js:case $s:return Math.max(e,16)*Math.max(t,8)/4;case Zs:case Ks:return Math.max(e,8)*Math.max(t,8)/2;case Qs:case eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case to:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case wn:case vo:case _o:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hh:case xo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yo:case Mo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function I0(e){switch(e){case nr:case th:return{byteLength:1,components:1};case Ha:case ih:case zr:return{byteLength:2,components:1};case Gs:case Ws:return{byteLength:2,components:4};case Fr:case Hs:case ji:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function N0(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Re,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):Pn("canvas")}function v(C,y,N){let ne=1,Y=ue(C);if((Y.width>N||Y.height>N)&&(ne=N/Math.max(Y.width,Y.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ee=Math.floor(ne*Y.width),Ie=Math.floor(ne*Y.height);u===void 0&&(u=g(ee,Ie));let k=y?g(ee,Ie):u;return k.width=ee,k.height=Ie,k.getContext("2d").drawImage(C,0,0,ee,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ee+"x"+Ie+")."),k}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){e.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(C,y,N,ne,Y=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ee=y;if(y===e.RED&&(N===e.FLOAT&&(ee=e.R32F),N===e.HALF_FLOAT&&(ee=e.R16F),N===e.UNSIGNED_BYTE&&(ee=e.R8)),y===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(ee=e.R8UI),N===e.UNSIGNED_SHORT&&(ee=e.R16UI),N===e.UNSIGNED_INT&&(ee=e.R32UI),N===e.BYTE&&(ee=e.R8I),N===e.SHORT&&(ee=e.R16I),N===e.INT&&(ee=e.R32I)),y===e.RG&&(N===e.FLOAT&&(ee=e.RG32F),N===e.HALF_FLOAT&&(ee=e.RG16F),N===e.UNSIGNED_BYTE&&(ee=e.RG8)),y===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(ee=e.RG8UI),N===e.UNSIGNED_SHORT&&(ee=e.RG16UI),N===e.UNSIGNED_INT&&(ee=e.RG32UI),N===e.BYTE&&(ee=e.RG8I),N===e.SHORT&&(ee=e.RG16I),N===e.INT&&(ee=e.RG32I)),y===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(ee=e.RGB8UI),N===e.UNSIGNED_SHORT&&(ee=e.RGB16UI),N===e.UNSIGNED_INT&&(ee=e.RGB32UI),N===e.BYTE&&(ee=e.RGB8I),N===e.SHORT&&(ee=e.RGB16I),N===e.INT&&(ee=e.RGB32I)),y===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(ee=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(ee=e.RGBA16UI),N===e.UNSIGNED_INT&&(ee=e.RGBA32UI),N===e.BYTE&&(ee=e.RGBA8I),N===e.SHORT&&(ee=e.RGBA16I),N===e.INT&&(ee=e.RGBA32I)),y===e.RGB&&N===e.UNSIGNED_INT_5_9_9_9_REV&&(ee=e.RGB9_E5),y===e.RGBA){let Ie=Y?Rn:xt.getTransfer(ne);N===e.FLOAT&&(ee=e.RGBA32F),N===e.HALF_FLOAT&&(ee=e.RGBA16F),N===e.UNSIGNED_BYTE&&(ee=Ie===wt?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(ee=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(ee=e.RGB5_A1)}return(ee===e.R16F||ee===e.R32F||ee===e.RG16F||ee===e.RG32F||ee===e.RGBA16F||ee===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ee}function b(C,y){let N;return C?y===null||y===Fr||y===ia?N=e.DEPTH24_STENCIL8:y===ji?N=e.DEPTH32F_STENCIL8:y===Ha&&(N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fr||y===ia?N=e.DEPTH_COMPONENT24:y===ji?N=e.DEPTH_COMPONENT32F:y===Ha&&(N=e.DEPTH_COMPONENT16),N}function I(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==vi&&C.minFilter!==bi?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){let y=C.target;y.removeEventListener("dispose",E),U(y),y.isVideoTexture&&c.delete(y)}function w(C){let y=C.target;y.removeEventListener("dispose",w),T(y)}function U(C){let y=r.get(C);if(y.__webglInit===void 0)return;let N=C.source,ne=d.get(N);if(ne){let Y=ne[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&S(C),Object.keys(ne).length===0&&d.delete(N)}r.remove(C)}function S(C){let y=r.get(C);e.deleteTexture(y.__webglTexture);let N=C.source,ne=d.get(N);delete ne[y.__cacheKey],s.memory.textures--}function T(C){let y=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let Y=0;Y<y.__webglFramebuffer[ne].length;Y++)e.deleteFramebuffer(y.__webglFramebuffer[ne][Y]);else e.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)e.deleteFramebuffer(y.__webglFramebuffer[ne]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=C.textures;for(let ne=0,Y=N.length;ne<Y;ne++){let ee=r.get(N[ne]);ee.__webglTexture&&(e.deleteTexture(ee.__webglTexture),s.memory.textures--),r.remove(N[ne])}r.remove(C)}let R=0;function D(){R=0}function V(){let C=R;return C>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),R+=1,C}function K(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function oe(C,y){let N=r.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){let ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(N,C,y);return}}i.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+y)}function J(C,y){let N=r.get(C);if(C.version>0&&N.__version!==C.version){te(N,C,y);return}i.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+y)}function ae(C,y){let N=r.get(C);if(C.version>0&&N.__version!==C.version){te(N,C,y);return}i.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+y)}function $(C,y){let N=r.get(C);if(C.version>0&&N.__version!==C.version){W(N,C,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+y)}let me={[yn]:e.REPEAT,[Or]:e.CLAMP_TO_EDGE,[Vs]:e.MIRRORED_REPEAT},Se={[vi]:e.NEAREST,[xd]:e.NEAREST_MIPMAP_NEAREST,[Mn]:e.NEAREST_MIPMAP_LINEAR,[bi]:e.LINEAR,[ks]:e.LINEAR_MIPMAP_NEAREST,[Ni]:e.LINEAR_MIPMAP_LINEAR},ze={[bd]:e.NEVER,[Cd]:e.ALWAYS,[Td]:e.LESS,[mh]:e.LEQUAL,[Ed]:e.EQUAL,[Rd]:e.GEQUAL,[wd]:e.GREATER,[Ad]:e.NOTEQUAL};function Ye(C,y){if(y.type===ji&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===bi||y.magFilter===ks||y.magFilter===Mn||y.magFilter===Ni||y.minFilter===bi||y.minFilter===ks||y.minFilter===Mn||y.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,me[y.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,me[y.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,me[y.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Se[y.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Se[y.minFilter]),y.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ze[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vi||y.minFilter!==Mn&&y.minFilter!==Ni||y.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function Q(C,y){let N=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));let ne=y.source,Y=d.get(ne);Y===void 0&&(Y={},d.set(ne,Y));let ee=K(y);if(ee!==C.__cacheKey){Y[ee]===void 0&&(Y[ee]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,N=!0),Y[ee].usedTimes++;let Ie=Y[C.__cacheKey];Ie!==void 0&&(Y[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(y)),C.__cacheKey=ee,C.__webglTexture=Y[ee].texture}return N}function te(C,y,N){let ne=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=e.TEXTURE_3D);let Y=Q(C,y),ee=y.source;i.bindTexture(ne,C.__webglTexture,e.TEXTURE0+N);let Ie=r.get(ee);if(ee.version!==Ie.__version||Y===!0){i.activeTexture(e.TEXTURE0+N);let k=xt.getPrimaries(xt.workingColorSpace),_e=y.colorSpace===xr?null:xt.getPrimaries(y.colorSpace),qe=y.colorSpace===xr||k===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let we=v(y.image,!1,a.maxTextureSize);we=q(y,we);let Ue=n.convert(y.format,y.colorSpace),rt=n.convert(y.type),Ze=_(y.internalFormat,Ue,rt,y.colorSpace,y.isVideoTexture);Ye(ne,y);let De,Pe=y.mipmaps,et=y.isVideoTexture!==!0,ct=Ie.__version===void 0||Y===!0,G=ee.dataReady,be=I(y,we);if(y.isDepthTexture)Ze=b(y.format===aa,y.type),ct&&(et?i.texStorage2D(e.TEXTURE_2D,1,Ze,we.width,we.height):i.texImage2D(e.TEXTURE_2D,0,Ze,we.width,we.height,0,Ue,rt,null));else if(y.isDataTexture)if(Pe.length>0){et&&ct&&i.texStorage2D(e.TEXTURE_2D,be,Ze,Pe[0].width,Pe[0].height);for(let B=0,X=Pe.length;B<X;B++)De=Pe[B],et?G&&i.texSubImage2D(e.TEXTURE_2D,B,0,0,De.width,De.height,Ue,rt,De.data):i.texImage2D(e.TEXTURE_2D,B,Ze,De.width,De.height,0,Ue,rt,De.data);y.generateMipmaps=!1}else et?(ct&&i.texStorage2D(e.TEXTURE_2D,be,Ze,we.width,we.height),G&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,we.width,we.height,Ue,rt,we.data)):i.texImage2D(e.TEXTURE_2D,0,Ze,we.width,we.height,0,Ue,rt,we.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){et&&ct&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ze,Pe[0].width,Pe[0].height,we.depth);for(let B=0,X=Pe.length;B<X;B++)if(De=Pe[B],y.format!==Ui)if(Ue!==null)if(et){if(G)if(y.layerUpdates.size>0){let ie=Sc(De.width,De.height,y.format,y.type);for(let fe of y.layerUpdates){let Le=De.data.subarray(fe*ie/De.data.BYTES_PER_ELEMENT,(fe+1)*ie/De.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,fe,De.width,De.height,1,Ue,Le)}y.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,De.width,De.height,we.depth,Ue,De.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,B,Ze,De.width,De.height,we.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?G&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,De.width,De.height,we.depth,Ue,rt,De.data):i.texImage3D(e.TEXTURE_2D_ARRAY,B,Ze,De.width,De.height,we.depth,0,Ue,rt,De.data)}else{et&&ct&&i.texStorage2D(e.TEXTURE_2D,be,Ze,Pe[0].width,Pe[0].height);for(let B=0,X=Pe.length;B<X;B++)De=Pe[B],y.format!==Ui?Ue!==null?et?G&&i.compressedTexSubImage2D(e.TEXTURE_2D,B,0,0,De.width,De.height,Ue,De.data):i.compressedTexImage2D(e.TEXTURE_2D,B,Ze,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?G&&i.texSubImage2D(e.TEXTURE_2D,B,0,0,De.width,De.height,Ue,rt,De.data):i.texImage2D(e.TEXTURE_2D,B,Ze,De.width,De.height,0,Ue,rt,De.data)}else if(y.isDataArrayTexture)if(et){if(ct&&i.texStorage3D(e.TEXTURE_2D_ARRAY,be,Ze,we.width,we.height,we.depth),G)if(y.layerUpdates.size>0){let B=Sc(we.width,we.height,y.format,y.type);for(let X of y.layerUpdates){let ie=we.data.subarray(X*B/we.data.BYTES_PER_ELEMENT,(X+1)*B/we.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,X,we.width,we.height,1,Ue,rt,ie)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ue,rt,we.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ze,we.width,we.height,we.depth,0,Ue,rt,we.data);else if(y.isData3DTexture)et?(ct&&i.texStorage3D(e.TEXTURE_3D,be,Ze,we.width,we.height,we.depth),G&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ue,rt,we.data)):i.texImage3D(e.TEXTURE_3D,0,Ze,we.width,we.height,we.depth,0,Ue,rt,we.data);else if(y.isFramebufferTexture){if(ct)if(et)i.texStorage2D(e.TEXTURE_2D,be,Ze,we.width,we.height);else{let B=we.width,X=we.height;for(let ie=0;ie<be;ie++)i.texImage2D(e.TEXTURE_2D,ie,Ze,B,X,0,Ue,rt,null),B>>=1,X>>=1}}else if(Pe.length>0){if(et&&ct){let B=ue(Pe[0]);i.texStorage2D(e.TEXTURE_2D,be,Ze,B.width,B.height)}for(let B=0,X=Pe.length;B<X;B++)De=Pe[B],et?G&&i.texSubImage2D(e.TEXTURE_2D,B,0,0,Ue,rt,De):i.texImage2D(e.TEXTURE_2D,B,Ze,Ue,rt,De);y.generateMipmaps=!1}else if(et){if(ct){let B=ue(we);i.texStorage2D(e.TEXTURE_2D,be,Ze,B.width,B.height)}G&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ue,rt,we)}else i.texImage2D(e.TEXTURE_2D,0,Ze,Ue,rt,we);m(y)&&p(ne),Ie.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function W(C,y,N){if(y.image.length!==6)return;let ne=Q(C,y),Y=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+N);let ee=r.get(Y);if(Y.version!==ee.__version||ne===!0){i.activeTexture(e.TEXTURE0+N);let Ie=xt.getPrimaries(xt.workingColorSpace),k=y.colorSpace===xr?null:xt.getPrimaries(y.colorSpace),_e=y.colorSpace===xr||Ie===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let qe=y.isCompressedTexture||y.image[0].isCompressedTexture,we=y.image[0]&&y.image[0].isDataTexture,Ue=[];for(let X=0;X<6;X++)!qe&&!we?Ue[X]=v(y.image[X],!0,a.maxCubemapSize):Ue[X]=we?y.image[X].image:y.image[X],Ue[X]=q(y,Ue[X]);let rt=Ue[0],Ze=n.convert(y.format,y.colorSpace),De=n.convert(y.type),Pe=_(y.internalFormat,Ze,De,y.colorSpace),et=y.isVideoTexture!==!0,ct=ee.__version===void 0||ne===!0,G=Y.dataReady,be=I(y,rt);Ye(e.TEXTURE_CUBE_MAP,y);let B;if(qe){et&&ct&&i.texStorage2D(e.TEXTURE_CUBE_MAP,be,Pe,rt.width,rt.height);for(let X=0;X<6;X++){B=Ue[X].mipmaps;for(let ie=0;ie<B.length;ie++){let fe=B[ie];y.format!==Ui?Ze!==null?et?G&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie,0,0,fe.width,fe.height,Ze,fe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie,Pe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie,0,0,fe.width,fe.height,Ze,De,fe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie,Pe,fe.width,fe.height,0,Ze,De,fe.data)}}}else{if(B=y.mipmaps,et&&ct){B.length>0&&be++;let X=ue(Ue[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,be,Pe,X.width,X.height)}for(let X=0;X<6;X++)if(we){et?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ue[X].width,Ue[X].height,Ze,De,Ue[X].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Pe,Ue[X].width,Ue[X].height,0,Ze,De,Ue[X].data);for(let ie=0;ie<B.length;ie++){let fe=B[ie].image[X].image;et?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie+1,0,0,fe.width,fe.height,Ze,De,fe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie+1,Pe,fe.width,fe.height,0,Ze,De,fe.data)}}else{et?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ze,De,Ue[X]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Pe,Ze,De,Ue[X]);for(let ie=0;ie<B.length;ie++){let fe=B[ie];et?G&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie+1,0,0,Ze,De,fe.image[X]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+X,ie+1,Pe,Ze,De,fe.image[X])}}}m(y)&&p(e.TEXTURE_CUBE_MAP),ee.__version=Y.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function z(C,y,N,ne,Y,ee){let Ie=n.convert(N.format,N.colorSpace),k=n.convert(N.type),_e=_(N.internalFormat,Ie,k,N.colorSpace),qe=r.get(y),we=r.get(N);if(we.__renderTarget=y,!qe.__hasExternalTextures){let Ue=Math.max(1,y.width>>ee),rt=Math.max(1,y.height>>ee);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?i.texImage3D(Y,ee,_e,Ue,rt,y.depth,0,Ie,k,null):i.texImage2D(Y,ee,_e,Ue,rt,0,Ie,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),ce(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,Y,we.__webglTexture,0,ge(y)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,Y,we.__webglTexture,ee),i.bindFramebuffer(e.FRAMEBUFFER,null)}function F(C,y,N){if(e.bindRenderbuffer(e.RENDERBUFFER,C),y.depthBuffer){let ne=y.depthTexture,Y=ne&&ne.isDepthTexture?ne.type:null,ee=b(y.stencilBuffer,Y),Ie=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=ge(y);ce(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,k,ee,y.width,y.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,k,ee,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,ee,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ie,e.RENDERBUFFER,C)}else{let ne=y.textures;for(let Y=0;Y<ne.length;Y++){let ee=ne[Y],Ie=n.convert(ee.format,ee.colorSpace),k=n.convert(ee.type),_e=_(ee.internalFormat,Ie,k,ee.colorSpace),qe=ge(y);N&&ce(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe,_e,y.width,y.height):ce(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe,_e,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,_e,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=r.get(y.depthTexture);N.__renderTarget=y,(!N.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),oe(y.depthTexture,0);let ne=N.__webglTexture,Y=ge(y);if(y.depthTexture.format===ra)ce(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0);else if(y.depthTexture.format===aa)ce(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ve(C){let y=r.get(C),N=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",Y)};ne.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=ne}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");se(y.__webglFramebuffer,C)}else if(N){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=e.createRenderbuffer(),F(y.__webglDepthbuffer[ne],C,!1);else{let Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,ee)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),F(y.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,Y)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function he(C,y,N){let ne=r.get(C);y!==void 0&&z(ne.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&ve(C)}function Z(C){let y=C.texture,N=r.get(C),ne=r.get(y);C.addEventListener("dispose",w);let Y=C.textures,ee=C.isWebGLCubeRenderTarget===!0,Ie=Y.length>1;if(Ie||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=y.version,s.memory.textures++),ee){N.__webglFramebuffer=[];for(let k=0;k<6;k++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[k]=[];for(let _e=0;_e<y.mipmaps.length;_e++)N.__webglFramebuffer[k][_e]=e.createFramebuffer()}else N.__webglFramebuffer[k]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let k=0;k<y.mipmaps.length;k++)N.__webglFramebuffer[k]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Ie)for(let k=0,_e=Y.length;k<_e;k++){let qe=r.get(Y[k]);qe.__webglTexture===void 0&&(qe.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&ce(C)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let k=0;k<Y.length;k++){let _e=Y[k];N.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[k]);let qe=n.convert(_e.format,_e.colorSpace),we=n.convert(_e.type),Ue=_(_e.internalFormat,qe,we,_e.colorSpace,C.isXRRenderTarget===!0),rt=ge(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,Ue,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,N.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),F(N.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ee){i.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,y);for(let k=0;k<6;k++)if(y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)z(N.__webglFramebuffer[k][_e],C,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e);else z(N.__webglFramebuffer[k],C,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);m(y)&&p(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ie){for(let k=0,_e=Y.length;k<_e;k++){let qe=Y[k],we=r.get(qe);i.bindTexture(e.TEXTURE_2D,we.__webglTexture),Ye(e.TEXTURE_2D,qe),z(N.__webglFramebuffer,C,qe,e.COLOR_ATTACHMENT0+k,e.TEXTURE_2D,0),m(qe)&&p(e.TEXTURE_2D)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ne.__webglTexture),Ye(k,y),y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)z(N.__webglFramebuffer[_e],C,y,e.COLOR_ATTACHMENT0,k,_e);else z(N.__webglFramebuffer,C,y,e.COLOR_ATTACHMENT0,k,0);m(y)&&p(k),i.unbindTexture()}C.depthBuffer&&ve(C)}function le(C){let y=C.textures;for(let N=0,ne=y.length;N<ne;N++){let Y=y[N];if(m(Y)){let ee=x(C),Ie=r.get(Y).__webglTexture;i.bindTexture(ee,Ie),p(ee),i.unbindTexture()}}}let A=[],Ee=[];function pe(C){if(C.samples>0){if(ce(C)===!1){let y=C.textures,N=C.width,ne=C.height,Y=e.COLOR_BUFFER_BIT,ee=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=r.get(C),k=y.length>1;if(k)for(let _e=0;_e<y.length;_e++)i.bindFramebuffer(e.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ie.__webglColorRenderbuffer[_e]);let qe=r.get(y[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,qe,0)}e.blitFramebuffer(0,0,N,ne,0,0,N,ne,Y,e.NEAREST),l===!0&&(A.length=0,Ee.length=0,A.push(e.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.resolveDepthBuffer===!1&&(A.push(ee),Ee.push(ee),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,A))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let _e=0;_e<y.length;_e++){i.bindFramebuffer(e.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,Ie.__webglColorRenderbuffer[_e]);let qe=r.get(y[_e]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,qe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ge(C){return Math.min(a.maxSamples,C.samples)}function ce(C){let y=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ae(C){let y=s.render.frame;c.get(C)!==y&&(c.set(C,y),C.update())}function q(C,y){let N=C.colorSpace,ne=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||N!==na&&N!==xr&&(xt.getTransfer(N)===wt?(ne!==Ui||Y!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=D,this.setTexture2D=oe,this.setTexture2DArray=J,this.setTexture3D=ae,this.setTextureCube=$,this.rebindTextures=he,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ce}function U0(e,t){function i(r,a=xr){let n,s=xt.getTransfer(a);if(r===nr)return e.UNSIGNED_BYTE;if(r===Gs)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Ws)return e.UNSIGNED_SHORT_5_5_5_1;if(r===rh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===th)return e.BYTE;if(r===ih)return e.SHORT;if(r===Ha)return e.UNSIGNED_SHORT;if(r===Hs)return e.INT;if(r===Fr)return e.UNSIGNED_INT;if(r===ji)return e.FLOAT;if(r===zr)return e.HALF_FLOAT;if(r===ah)return e.ALPHA;if(r===nh)return e.RGB;if(r===Ui)return e.RGBA;if(r===sh)return e.LUMINANCE;if(r===oh)return e.LUMINANCE_ALPHA;if(r===ra)return e.DEPTH_COMPONENT;if(r===aa)return e.DEPTH_STENCIL;if(r===Xs)return e.RED;if(r===js)return e.RED_INTEGER;if(r===lh)return e.RG;if(r===Ys)return e.RG_INTEGER;if(r===qs)return e.RGBA_INTEGER;if(r===Sn||r===bn||r===Tn||r===En)if(s===wt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Sn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===En)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Sn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===En)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zs||r===Js||r===Ks||r===$s)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Zs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Js)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ks)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$s)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qs||r===eo||r===to)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Qs||r===eo)return s===wt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===to)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===io||r===ro||r===ao||r===no||r===so||r===oo||r===lo||r===ho||r===co||r===uo||r===po||r===fo||r===mo||r===go)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===io)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ro)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ao)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===no)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===so)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===oo)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===lo)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ho)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===co)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uo)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===po)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fo)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mo)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===go)return s===wt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wn||r===vo||r===_o)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===wn)return s===wt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_o)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hh||r===xo||r===yo||r===Mo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===wn)return n.COMPRESSED_RED_RGTC1_EXT;if(r===xo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ia?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var D0=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},fr=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new fr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`,B0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Ti,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ci({vertexShader:F0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},V0=class extends oa{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,f=null,g=new B0,v=t.getContextAttributes(),m=null,p=null,x=[],_=[],b=new Re,I=null,E=new mi;E.viewport=new It;let w=new mi;w.viewport=new It;let U=[E,w],S=new D0,T=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=x[Q];return te===void 0&&(te=new sl,x[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=x[Q];return te===void 0&&(te=new sl,x[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=x[Q];return te===void 0&&(te=new sl,x[Q]=te),te.getHandSpace()};function D(Q){let te=_.indexOf(Q.inputSource);if(te===-1)return;let W=x[te];W!==void 0&&(W.update(Q.inputSource,Q.frame,l||n),W.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",K);for(let Q=0;Q<x.length;Q++){let te=_[Q];te!==null&&(_[Q]=null,x[Q].disconnect(te))}T=null,R=null,g.reset(),e.setRenderTarget(m),d=null,u=null,c=null,r=null,p=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",V),r.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new lr(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let te=null,W=null,z=null;v.depth&&(z=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?aa:ra,W=v.stencil?ia:Fr);let F={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(F),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new lr(u.textureWidth,u.textureHeight,{format:Ui,type:nr,depthTexture:new ec(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Q){for(let te=0;te<Q.removed.length;te++){let W=Q.removed[te],z=_.indexOf(W);z>=0&&(_[z]=null,x[z].disconnect(W))}for(let te=0;te<Q.added.length;te++){let W=Q.added[te],z=_.indexOf(W);if(z===-1){for(let se=0;se<x.length;se++)if(se>=_.length){_.push(W),z=se;break}else if(_[se]===null){_[se]=W,z=se;break}if(z===-1)break}let F=x[z];F&&F.connect(W)}}let oe=new L,J=new L;function ae(Q,te,W){oe.setFromMatrixPosition(te.matrixWorld),J.setFromMatrixPosition(W.matrixWorld);let z=oe.distanceTo(J),F=te.projectionMatrix.elements,se=W.projectionMatrix.elements,ve=F[14]/(F[10]-1),he=F[14]/(F[10]+1),Z=(F[9]+1)/F[5],le=(F[9]-1)/F[5],A=(F[8]-1)/F[0],Ee=(se[8]+1)/se[0],pe=ve*A,ge=ve*Ee,ce=z/(-A+Ee),Ae=ce*-A;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ae),Q.translateZ(ce),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),F[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let q=ve+ce,ue=he+ce,C=pe-Ae,y=ge+(z-Ae),N=Z*he/ue*q,ne=le*he/ue*q;Q.projectionMatrix.makePerspective(C,y,N,ne,q,ue),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function $(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let te=Q.near,W=Q.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(W=g.depthFar)),S.near=w.near=E.near=te,S.far=w.far=E.far=W,(T!==S.near||R!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,R=S.far),E.layers.mask=Q.layers.mask|2,w.layers.mask=Q.layers.mask|4,S.layers.mask=E.layers.mask|w.layers.mask;let z=Q.parent,F=S.cameras;$(S,z);for(let se=0;se<F.length;se++)$(F[se],z);F.length===2?ae(S,E,w):S.projectionMatrix.copy(E.projectionMatrix),me(Q,S,z)};function me(Q,te,W){W===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(W.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=wo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Q){o=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let Se=null;function ze(Q,te){if(h=te.getViewerPose(l||n),f=te,h!==null){let W=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let z=!1;W.length!==S.cameras.length&&(S.cameras.length=0,z=!0);for(let se=0;se<W.length;se++){let ve=W[se],he=null;if(d!==null)he=d.getViewport(ve);else{let le=c.getViewSubImage(u,ve);he=le.viewport,se===0&&(e.setRenderTargetTextures(p,le.colorTexture,u.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(p))}let Z=U[se];Z===void 0&&(Z=new mi,Z.layers.enable(se),Z.viewport=new It,U[se]=Z),Z.matrix.fromArray(ve.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ve.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(he.x,he.y,he.width,he.height),se===0&&(S.matrix.copy(Z.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),z===!0&&S.cameras.push(Z)}let F=r.enabledFeatures;if(F&&F.includes("depth-sensing")){let se=c.getDepthInformation(W[0]);se&&se.isValid&&se.texture&&g.init(e,se,r.renderState)}}for(let W=0;W<x.length;W++){let z=_[W],F=x[W];z!==null&&F!==void 0&&F.update(z,te,l||n)}Se&&Se(Q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),f=null}let Ye=new Yh;Ye.setAnimationLoop(ze),this.setAnimationLoop=function(Q){Se=Q},this.dispose=function(){}}},qr=new Tr,k0=new ft;function H0(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,Hh(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,x,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),u(m,p)):p.isMeshPhongMaterial?(n(m,p),c(m,p)):p.isMeshStandardMaterial?(n(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(n(m,p),g(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),v(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,b=x.envMapRotation;_&&(m.envMap.value=_,qr.copy(b),qr.x*=-1,qr.y*=-1,qr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),m.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(qr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function G0(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let b=_.program;r.uniformBlockBinding(x,b)}function h(x,_){let b=a[x.id];b===void 0&&(g(x),b=c(x),a[x.id]=b,x.addEventListener("dispose",m));let I=_.program;r.updateUBOMapping(x,I);let E=t.render.frame;n[x.id]!==E&&(d(x),n[x.id]=E)}function c(x){let _=u();x.__bindingPointIndex=_;let b=e.createBuffer(),I=x.__size,E=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,I,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,b),b}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=a[x.id],b=x.uniforms,I=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let E=0,w=b.length;E<w;E++){let U=Array.isArray(b[E])?b[E]:[b[E]];for(let S=0,T=U.length;S<T;S++){let R=U[S];if(f(R,E,S,I)===!0){let D=R.__offset,V=Array.isArray(R.value)?R.value:[R.value],K=0;for(let oe=0;oe<V.length;oe++){let J=V[oe],ae=v(J);typeof J=="number"||typeof J=="boolean"?(R.__data[0]=J,e.bufferSubData(e.UNIFORM_BUFFER,D+K,R.__data)):J.isMatrix3?(R.__data[0]=J.elements[0],R.__data[1]=J.elements[1],R.__data[2]=J.elements[2],R.__data[3]=0,R.__data[4]=J.elements[3],R.__data[5]=J.elements[4],R.__data[6]=J.elements[5],R.__data[7]=0,R.__data[8]=J.elements[6],R.__data[9]=J.elements[7],R.__data[10]=J.elements[8],R.__data[11]=0):(J.toArray(R.__data,K),K+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,D,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(x,_,b,I){let E=x.value,w=_+"_"+b;if(I[w]===void 0)return typeof E=="number"||typeof E=="boolean"?I[w]=E:I[w]=E.clone(),!0;{let U=I[w];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return I[w]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(x){let _=x.uniforms,b=0,I=16;for(let w=0,U=_.length;w<U;w++){let S=Array.isArray(_[w])?_[w]:[_[w]];for(let T=0,R=S.length;T<R;T++){let D=S[T],V=Array.isArray(D.value)?D.value:[D.value];for(let K=0,oe=V.length;K<oe;K++){let J=V[K],ae=v(J),$=b%I,me=$%ae.boundary,Se=$+me;b+=me,Se!==0&&I-Se<ae.storage&&(b+=I-Se),D.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=ae.storage}}}let E=b%I;return E>0&&(b+=I-E),x.__size=b,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let b=s.indexOf(_.__bindingPointIndex);s.splice(b,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function p(){for(let x in a)e.deleteBuffer(a[x]);s=[],a={},n={}}return{bind:l,update:h,dispose:p}}var ol=class{constructor(e={}){let{canvas:t=Ld(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let f=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=Ii,this.toneMappingExposure=1;let _=this,b=!1,I=0,E=0,w=null,U=-1,S=null,T=new It,R=new It,D=null,V=new We(0),K=0,oe=t.width,J=t.height,ae=1,$=null,me=null,Se=new It(0,0,oe,J),ze=new It(0,0,oe,J),Ye=!1,Q=new Jo,te=!1,W=!1,z=new ft,F=new ft,se=new L,ve=new It,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function le(){return w===null?ae:1}let A=i;function Ee(M,P){return t.getContext(M,P)}try{let M={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",B,!1),t.addEventListener("webglcontextrestored",X,!1),t.addEventListener("webglcontextcreationerror",ie,!1),A===null){let P="webgl2";if(A=Ee(P,M),A===null)throw Ee(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let pe,ge,ce,Ae,q,ue,C,y,N,ne,Y,ee,Ie,k,_e,qe,we,Ue,rt,Ze,De,Pe,et,ct;function G(){pe=new Zm(A),pe.init(),Pe=new U0(A,pe),ge=new Gm(A,pe,e,Pe),ce=new L0(A,pe),ge.reverseDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),Ae=new $m(A),q=new g0,ue=new N0(A,pe,ce,q,ge,Pe,Ae),C=new Xm(_),y=new qm(_),N=new ap(A),et=new km(A,N),ne=new Jm(A,N,Ae,et),Y=new eg(A,ne,N,Ae),rt=new Qm(A,ge,ue),qe=new Wm(q),ee=new m0(_,C,y,pe,ge,et,qe),Ie=new H0(_,q),k=new _0,_e=new T0(pe),Ue=new Vm(_,C,y,ce,Y,d,o),we=new C0(_,Y,ge),ct=new G0(A,Ae,ge,ce),Ze=new Hm(A,pe,Ae),De=new Km(A,pe,Ae),Ae.programs=ee.programs,_.capabilities=ge,_.extensions=pe,_.properties=q,_.renderLists=k,_.shadowMap=we,_.state=ce,_.info=Ae}G();let be=new V0(_,A);this.xr=be,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=pe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=pe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(M){M!==void 0&&(ae=M,this.setSize(oe,J,!1))},this.getSize=function(M){return M.set(oe,J)},this.setSize=function(M,P,H=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=M,J=P,t.width=Math.floor(M*ae),t.height=Math.floor(P*ae),H===!0&&(t.style.width=M+"px",t.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(oe*ae,J*ae).floor()},this.setDrawingBufferSize=function(M,P,H){oe=M,J=P,ae=H,t.width=Math.floor(M*H),t.height=Math.floor(P*H),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(Se)},this.setViewport=function(M,P,H,j){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,P,H,j),ce.viewport(T.copy(Se).multiplyScalar(ae).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,P,H,j){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,P,H,j),ce.scissor(R.copy(ze).multiplyScalar(ae).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(M){ce.setScissorTest(Ye=M)},this.setOpaqueSort=function(M){$=M},this.setTransparentSort=function(M){me=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(M=!0,P=!0,H=!0){let j=0;if(M){let O=!1;if(w!==null){let de=w.texture.format;O=de===qs||de===Ys||de===js}if(O){let de=w.texture.type,Ce=de===nr||de===Fr||de===Ha||de===ia||de===Gs||de===Ws,Be=Ue.getClearColor(),Oe=Ue.getClearAlpha(),Je=Be.r,ke=Be.g,Qe=Be.b;Ce?(f[0]=Je,f[1]=ke,f[2]=Qe,f[3]=Oe,A.clearBufferuiv(A.COLOR,0,f)):(g[0]=Je,g[1]=ke,g[2]=Qe,g[3]=Oe,A.clearBufferiv(A.COLOR,0,g))}else j|=A.COLOR_BUFFER_BIT}P&&(j|=A.DEPTH_BUFFER_BIT),H&&(j|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",B,!1),t.removeEventListener("webglcontextrestored",X,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),k.dispose(),_e.dispose(),q.dispose(),C.dispose(),y.dispose(),Y.dispose(),et.dispose(),ct.dispose(),ee.dispose(),be.dispose(),be.removeEventListener("sessionstart",Nt),be.removeEventListener("sessionend",re),ye.stop()};function B(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let M=Ae.autoReset,P=we.enabled,H=we.autoUpdate,j=we.needsUpdate,O=we.type;G(),Ae.autoReset=M,we.enabled=P,we.autoUpdate=H,we.needsUpdate=j,we.type=O}function ie(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function fe(M){let P=M.target;P.removeEventListener("dispose",fe),Le(P)}function Le(M){Ve(M),q.remove(M)}function Ve(M){let P=q.get(M).programs;P!==void 0&&(P.forEach(function(H){ee.releaseProgram(H)}),M.isShaderMaterial&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,H,j,O,de){P===null&&(P=he);let Ce=O.isMesh&&O.matrixWorld.determinant()<0,Be=xe(M,P,H,j,O);ce.setMaterial(j,Ce);let Oe=H.index,Je=1;if(j.wireframe===!0){if(Oe=ne.getWireframeAttribute(H),Oe===void 0)return;Je=2}let ke=H.drawRange,Qe=H.attributes.position,ut=ke.start*Je,yt=(ke.start+ke.count)*Je;de!==null&&(ut=Math.max(ut,de.start*Je),yt=Math.min(yt,(de.start+de.count)*Je)),Oe!==null?(ut=Math.max(ut,0),yt=Math.min(yt,Oe.count)):Qe!=null&&(ut=Math.max(ut,0),yt=Math.min(yt,Qe.count));let bt=yt-ut;if(bt<0||bt===1/0)return;et.setup(O,j,Be,H,Oe);let Ut,Ct=Ze;if(Oe!==null&&(Ut=N.get(Oe),Ct=De,Ct.setIndex(Ut)),O.isMesh)j.wireframe===!0?(ce.setLineWidth(j.wireframeLinewidth*le()),Ct.setMode(A.LINES)):Ct.setMode(A.TRIANGLES);else if(O.isLine){let je=j.linewidth;je===void 0&&(je=1),ce.setLineWidth(je*le()),O.isLineSegments?Ct.setMode(A.LINES):O.isLineLoop?Ct.setMode(A.LINE_LOOP):Ct.setMode(A.LINE_STRIP)}else O.isPoints?Ct.setMode(A.POINTS):O.isSprite&&Ct.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let je=O._multiDrawStarts,_t=O._multiDrawCounts,lt=O._multiDrawCount,Mt=Oe?N.get(Oe).bytesPerElement:1,Ci=q.get(j).currentProgram.getUniforms();for(let Ht=0;Ht<lt;Ht++)Ci.setValue(A,"_gl_DrawID",Ht),Ct.render(je[Ht]/Mt,_t[Ht])}else if(O.isInstancedMesh)Ct.renderInstances(ut,bt,O.count);else if(H.isInstancedBufferGeometry){let je=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,_t=Math.min(H.instanceCount,je);Ct.renderInstances(ut,bt,_t)}else Ct.render(ut,bt)};function tt(M,P,H){M.transparent===!0&&M.side===Xi&&M.forceSinglePass===!1?(M.side=pi,M.needsUpdate=!0,st(M,P,H),M.side=vr,M.needsUpdate=!0,st(M,P,H),M.side=Xi):st(M,P,H)}this.compile=function(M,P,H=null){H===null&&(H=M),m=_e.get(H),m.init(P),x.push(m),H.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),M!==H&&M.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let j=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let de=O.material;if(de)if(Array.isArray(de))for(let Ce=0;Ce<de.length;Ce++){let Be=de[Ce];tt(Be,H,O),j.add(Be)}else tt(de,H,O),j.add(de)}),x.pop(),m=null,j},this.compileAsync=function(M,P,H=null){let j=this.compile(M,P,H);return new Promise(O=>{function de(){if(j.forEach(function(Ce){q.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){O(M);return}setTimeout(de,10)}pe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let He=null;function Rt(M){He&&He(M)}function Nt(){ye.stop()}function re(){ye.start()}let ye=new Yh;ye.setAnimationLoop(Rt),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(M){He=M,be.setAnimationLoop(M),M===null?ye.stop():ye.start()},be.addEventListener("sessionstart",Nt),be.addEventListener("sessionend",re),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(P),P=be.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,P,w),m=_e.get(M,x.length),m.init(P),x.push(m),F.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Q.setFromProjectionMatrix(F),W=this.localClippingEnabled,te=qe.init(this.clippingPlanes,W),v=k.get(M,p.length),v.init(),p.push(v),be.enabled===!0&&be.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Me(de,P,-1/0,_.sortObjects)}Me(M,P,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort($,me),Z=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Z&&Ue.addToRenderList(v,M),this.info.render.frame++,te===!0&&qe.beginShadows();let H=m.state.shadowsArray;we.render(H,M,P),te===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=v.opaque,O=v.transmissive;if(m.setupLights(),P.isArrayCamera){let de=P.cameras;if(O.length>0)for(let Ce=0,Be=de.length;Ce<Be;Ce++){let Oe=de[Ce];at(j,O,M,Oe)}Z&&Ue.render(M);for(let Ce=0,Be=de.length;Ce<Be;Ce++){let Oe=de[Ce];Ne(v,M,Oe,Oe.viewport)}}else O.length>0&&at(j,O,M,P),Z&&Ue.render(M),Ne(v,M,P);w!==null&&(ue.updateMultisampleRenderTarget(w),ue.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(_,M,P),et.resetDefaultState(),U=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],te===!0&&qe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Me(M,P,H,j){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Q.intersectsSprite(M)){j&&ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(F);let de=Y.update(M),Ce=M.material;Ce.visible&&v.push(M,de,Ce,H,ve.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Q.intersectsObject(M))){let de=Y.update(M),Ce=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ve.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ve.copy(de.boundingSphere.center)),ve.applyMatrix4(M.matrixWorld).applyMatrix4(F)),Array.isArray(Ce)){let Be=de.groups;for(let Oe=0,Je=Be.length;Oe<Je;Oe++){let ke=Be[Oe],Qe=Ce[ke.materialIndex];Qe&&Qe.visible&&v.push(M,de,Qe,H,ve.z,ke)}}else Ce.visible&&v.push(M,de,Ce,H,ve.z,null)}}let O=M.children;for(let de=0,Ce=O.length;de<Ce;de++)Me(O[de],P,H,j)}function Ne(M,P,H,j){let O=M.opaque,de=M.transmissive,Ce=M.transparent;m.setupLightsView(H),te===!0&&qe.setGlobalState(_.clippingPlanes,H),j&&ce.viewport(T.copy(j)),O.length>0&&it(O,P,H),de.length>0&&it(de,P,H),Ce.length>0&&it(Ce,P,H),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function at(M,P,H,j){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new lr(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?zr:nr,minFilter:Ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let O=m.state.transmissionRenderTarget[j.id],de=j.viewport||T;O.setSize(de.z,de.w);let Ce=_.getRenderTarget();_.setRenderTarget(O),_.getClearColor(V),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Z&&Ue.render(H);let Be=_.toneMapping;_.toneMapping=Ii;let Oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),te===!0&&qe.setGlobalState(_.clippingPlanes,j),it(M,H,j),ue.updateMultisampleRenderTarget(O),ue.updateRenderTargetMipmap(O),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ke=0,Qe=P.length;ke<Qe;ke++){let ut=P[ke],yt=ut.object,bt=ut.geometry,Ut=ut.material,Ct=ut.group;if(Ut.side===Xi&&yt.layers.test(j.layers)){let je=Ut.side;Ut.side=pi,Ut.needsUpdate=!0,vt(yt,H,j,bt,Ut,Ct),Ut.side=je,Ut.needsUpdate=!0,Je=!0}}Je===!0&&(ue.updateMultisampleRenderTarget(O),ue.updateRenderTargetMipmap(O))}_.setRenderTarget(Ce),_.setClearColor(V,K),Oe!==void 0&&(j.viewport=Oe),_.toneMapping=Be}function it(M,P,H){let j=P.isScene===!0?P.overrideMaterial:null;for(let O=0,de=M.length;O<de;O++){let Ce=M[O],Be=Ce.object,Oe=Ce.geometry,Je=j===null?Ce.material:j,ke=Ce.group;Be.layers.test(H.layers)&&vt(Be,P,H,Oe,Je,ke)}}function vt(M,P,H,j,O,de){M.onBeforeRender(_,P,H,j,O,de),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(_,P,H,j,M,de),O.transparent===!0&&O.side===Xi&&O.forceSinglePass===!1?(O.side=pi,O.needsUpdate=!0,_.renderBufferDirect(H,P,j,O,M,de),O.side=vr,O.needsUpdate=!0,_.renderBufferDirect(H,P,j,O,M,de),O.side=Xi):_.renderBufferDirect(H,P,j,O,M,de),M.onAfterRender(_,P,H,j,O,de)}function st(M,P,H){P.isScene!==!0&&(P=he);let j=q.get(M),O=m.state.lights,de=m.state.shadowsArray,Ce=O.state.version,Be=ee.getParameters(M,O.state,de,P,H),Oe=ee.getProgramCacheKey(Be),Je=j.programs;j.environment=M.isMeshStandardMaterial?P.environment:null,j.fog=P.fog,j.envMap=(M.isMeshStandardMaterial?y:C).get(M.envMap||j.environment),j.envMapRotation=j.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Je===void 0&&(M.addEventListener("dispose",fe),Je=new Map,j.programs=Je);let ke=Je.get(Oe);if(ke!==void 0){if(j.currentProgram===ke&&j.lightsStateVersion===Ce)return ot(M,Be),ke}else Be.uniforms=ee.getUniforms(M),M.onBeforeCompile(Be,_),ke=ee.acquireProgram(Be,Oe),Je.set(Oe,ke),j.uniforms=Be.uniforms;let Qe=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Qe.clippingPlanes=qe.uniform),ot(M,Be),j.needsLights=$e(M),j.lightsStateVersion=Ce,j.needsLights&&(Qe.ambientLightColor.value=O.state.ambient,Qe.lightProbe.value=O.state.probe,Qe.directionalLights.value=O.state.directional,Qe.directionalLightShadows.value=O.state.directionalShadow,Qe.spotLights.value=O.state.spot,Qe.spotLightShadows.value=O.state.spotShadow,Qe.rectAreaLights.value=O.state.rectArea,Qe.ltc_1.value=O.state.rectAreaLTC1,Qe.ltc_2.value=O.state.rectAreaLTC2,Qe.pointLights.value=O.state.point,Qe.pointLightShadows.value=O.state.pointShadow,Qe.hemisphereLights.value=O.state.hemi,Qe.directionalShadowMap.value=O.state.directionalShadowMap,Qe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Qe.spotShadowMap.value=O.state.spotShadowMap,Qe.spotLightMatrix.value=O.state.spotLightMatrix,Qe.spotLightMap.value=O.state.spotLightMap,Qe.pointShadowMap.value=O.state.pointShadowMap,Qe.pointShadowMatrix.value=O.state.pointShadowMatrix),j.currentProgram=ke,j.uniformsList=null,ke}function mt(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=$n.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function ot(M,P){let H=q.get(M);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function xe(M,P,H,j,O){P.isScene!==!0&&(P=he),ue.resetTextureUnits();let de=P.fog,Ce=j.isMeshStandardMaterial?P.environment:null,Be=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:na,Oe=(j.isMeshStandardMaterial?y:C).get(j.envMap||Ce),Je=j.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Qe=!!H.morphAttributes.position,ut=!!H.morphAttributes.normal,yt=!!H.morphAttributes.color,bt=Ii;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(bt=_.toneMapping);let Ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ct=Ut!==void 0?Ut.length:0,je=q.get(j),_t=m.state.lights;if(te===!0&&(W===!0||M!==S)){let Xt=M===S&&j.id===U;qe.setState(j,M,Xt)}let lt=!1;j.version===je.__version?(je.needsLights&&je.lightsStateVersion!==_t.state.version||je.outputColorSpace!==Be||O.isBatchedMesh&&je.batching===!1||!O.isBatchedMesh&&je.batching===!0||O.isBatchedMesh&&je.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&je.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&je.instancing===!1||!O.isInstancedMesh&&je.instancing===!0||O.isSkinnedMesh&&je.skinning===!1||!O.isSkinnedMesh&&je.skinning===!0||O.isInstancedMesh&&je.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&je.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&je.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&je.instancingMorph===!1&&O.morphTexture!==null||je.envMap!==Oe||j.fog===!0&&je.fog!==de||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==qe.numPlanes||je.numIntersection!==qe.numIntersection)||je.vertexAlphas!==Je||je.vertexTangents!==ke||je.morphTargets!==Qe||je.morphNormals!==ut||je.morphColors!==yt||je.toneMapping!==bt||je.morphTargetsCount!==Ct)&&(lt=!0):(lt=!0,je.__version=j.version);let Mt=je.currentProgram;lt===!0&&(Mt=st(j,P,O));let Ci=!1,Ht=!1,Wt=!1,St=Mt.getUniforms(),ni=je.uniforms;if(ce.useProgram(Mt.program)&&(Ci=!0,Ht=!0,Wt=!0),j.id!==U&&(U=j.id,Ht=!0),Ci||S!==M){ce.buffers.depth.getReversed()?(z.copy(M.projectionMatrix),Nd(z),Ud(z),St.setValue(A,"projectionMatrix",z)):St.setValue(A,"projectionMatrix",M.projectionMatrix),St.setValue(A,"viewMatrix",M.matrixWorldInverse);let Xt=St.map.cameraPosition;Xt!==void 0&&Xt.setValue(A,se.setFromMatrixPosition(M.matrixWorld)),ge.logarithmicDepthBuffer&&St.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&St.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,Ht=!0,Wt=!0)}if(O.isSkinnedMesh){St.setOptional(A,O,"bindMatrix"),St.setOptional(A,O,"bindMatrixInverse");let Xt=O.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),St.setValue(A,"boneTexture",Xt.boneTexture,ue))}O.isBatchedMesh&&(St.setOptional(A,O,"batchingTexture"),St.setValue(A,"batchingTexture",O._matricesTexture,ue),St.setOptional(A,O,"batchingIdTexture"),St.setValue(A,"batchingIdTexture",O._indirectTexture,ue),St.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&St.setValue(A,"batchingColorTexture",O._colorsTexture,ue));let Pi=H.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&rt.update(O,H,Mt),(Ht||je.receiveShadow!==O.receiveShadow)&&(je.receiveShadow=O.receiveShadow,St.setValue(A,"receiveShadow",O.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ni.envMap.value=Oe,ni.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&P.environment!==null&&(ni.envMapIntensity.value=P.environmentIntensity),Ht&&(St.setValue(A,"toneMappingExposure",_.toneMappingExposure),je.needsLights&&Te(ni,Wt),de&&j.fog===!0&&Ie.refreshFogUniforms(ni,de),Ie.refreshMaterialUniforms(ni,j,ae,J,m.state.transmissionRenderTarget[M.id]),$n.upload(A,mt(je),ni,ue)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&($n.upload(A,mt(je),ni,ue),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&St.setValue(A,"center",O.center),St.setValue(A,"modelViewMatrix",O.modelViewMatrix),St.setValue(A,"normalMatrix",O.normalMatrix),St.setValue(A,"modelMatrix",O.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Xt=j.uniformsGroups;for(let di=0,gi=Xt.length;di<gi;di++){let er=Xt[di];ct.update(er,Mt),ct.bind(er,Mt)}}return Mt}function Te(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function $e(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,P,H){q.get(M.texture).__webglTexture=P,q.get(M.depthTexture).__webglTexture=H;let j=q.get(M);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=H===void 0,j.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,P){let H=q.get(M);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,H=0){w=M,I=P,E=H;let j=!0,O=null,de=!1,Ce=!1;if(M){let Be=q.get(M);if(Be.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(A.FRAMEBUFFER,null),j=!1;else if(Be.__webglFramebuffer===void 0)ue.setupRenderTarget(M);else if(Be.__hasExternalTextures)ue.rebindTextures(M,q.get(M.texture).__webglTexture,q.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ke=M.depthTexture;if(Be.__boundDepthTexture!==ke){if(ke!==null&&q.has(ke)&&(M.width!==ke.image.width||M.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(M)}}let Oe=M.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ce=!0);let Je=q.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Je[P])?O=Je[P][H]:O=Je[P],de=!0):M.samples>0&&ue.useMultisampledRTT(M)===!1?O=q.get(M).__webglMultisampledFramebuffer:Array.isArray(Je)?O=Je[H]:O=Je,T.copy(M.viewport),R.copy(M.scissor),D=M.scissorTest}else T.copy(Se).multiplyScalar(ae).floor(),R.copy(ze).multiplyScalar(ae).floor(),D=Ye;if(ce.bindFramebuffer(A.FRAMEBUFFER,O)&&j&&ce.drawBuffers(M,O),ce.viewport(T),ce.scissor(R),ce.setScissorTest(D),de){let Be=q.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+P,Be.__webglTexture,H)}else if(Ce){let Be=q.get(M.texture),Oe=P||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Be.__webglTexture,H||0,Oe)}U=-1},this.readRenderTargetPixels=function(M,P,H,j,O,de,Ce){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){ce.bindFramebuffer(A.FRAMEBUFFER,Be);try{let Oe=M.texture,Je=Oe.format,ke=Oe.type;if(!ge.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-j&&H>=0&&H<=M.height-O&&A.readPixels(P,H,j,O,Pe.convert(Je),Pe.convert(ke),de)}finally{let Oe=w!==null?q.get(w).__webglFramebuffer:null;ce.bindFramebuffer(A.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(M,P,H,j,O,de,Ce){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=q.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){let Oe=M.texture,Je=Oe.format,ke=Oe.type;if(!ge.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=M.width-j&&H>=0&&H<=M.height-O){ce.bindFramebuffer(A.FRAMEBUFFER,Be);let Qe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Qe),A.bufferData(A.PIXEL_PACK_BUFFER,de.byteLength,A.STREAM_READ),A.readPixels(P,H,j,O,Pe.convert(Je),Pe.convert(ke),0);let ut=w!==null?q.get(w).__webglFramebuffer:null;ce.bindFramebuffer(A.FRAMEBUFFER,ut);let yt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Id(A,yt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Qe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,de),A.deleteBuffer(Qe),A.deleteSync(yt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,P=null,H=0){M.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,M=arguments[1]);let j=Math.pow(2,-H),O=Math.floor(M.image.width*j),de=Math.floor(M.image.height*j),Ce=P!==null?P.x:0,Be=P!==null?P.y:0;ue.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,H,0,0,Ce,Be,O,de),ce.unbindTexture()},this.copyTextureToTexture=function(M,P,H=null,j=null,O=0){M.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,M=arguments[1],P=arguments[2],O=arguments[3]||0,H=null);let de,Ce,Be,Oe,Je,ke,Qe,ut,yt,bt=M.isCompressedTexture?M.mipmaps[O]:M.image;H!==null?(de=H.max.x-H.min.x,Ce=H.max.y-H.min.y,Be=H.isBox3?H.max.z-H.min.z:1,Oe=H.min.x,Je=H.min.y,ke=H.isBox3?H.min.z:0):(de=bt.width,Ce=bt.height,Be=bt.depth||1,Oe=0,Je=0,ke=0),j!==null?(Qe=j.x,ut=j.y,yt=j.z):(Qe=0,ut=0,yt=0);let Ut=Pe.convert(P.format),Ct=Pe.convert(P.type),je;P.isData3DTexture?(ue.setTexture3D(P,0),je=A.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ue.setTexture2DArray(P,0),je=A.TEXTURE_2D_ARRAY):(ue.setTexture2D(P,0),je=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,P.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,P.unpackAlignment);let _t=A.getParameter(A.UNPACK_ROW_LENGTH),lt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Mt=A.getParameter(A.UNPACK_SKIP_PIXELS),Ci=A.getParameter(A.UNPACK_SKIP_ROWS),Ht=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,bt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,bt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Oe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Je),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ke);let Wt=M.isDataArrayTexture||M.isData3DTexture,St=P.isDataArrayTexture||P.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ni=q.get(M),Pi=q.get(P),Xt=q.get(ni.__renderTarget),di=q.get(Pi.__renderTarget);ce.bindFramebuffer(A.READ_FRAMEBUFFER,Xt.__webglFramebuffer),ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let gi=0;gi<Be;gi++)Wt&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,q.get(M).__webglTexture,O,ke+gi),M.isDepthTexture?(St&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,q.get(P).__webglTexture,O,yt+gi),A.blitFramebuffer(Oe,Je,de,Ce,Qe,ut,de,Ce,A.DEPTH_BUFFER_BIT,A.NEAREST)):St?A.copyTexSubImage3D(je,O,Qe,ut,yt+gi,Oe,Je,de,Ce):A.copyTexSubImage2D(je,O,Qe,ut,yt+gi,Oe,Je,de,Ce);ce.bindFramebuffer(A.READ_FRAMEBUFFER,null),ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else St?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(je,O,Qe,ut,yt,de,Ce,Be,Ut,Ct,bt.data):P.isCompressedArrayTexture?A.compressedTexSubImage3D(je,O,Qe,ut,yt,de,Ce,Be,Ut,bt.data):A.texSubImage3D(je,O,Qe,ut,yt,de,Ce,Be,Ut,Ct,bt):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,O,Qe,ut,de,Ce,Ut,Ct,bt.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,O,Qe,ut,bt.width,bt.height,Ut,bt.data):A.texSubImage2D(A.TEXTURE_2D,O,Qe,ut,de,Ce,Ut,Ct,bt);A.pixelStorei(A.UNPACK_ROW_LENGTH,_t),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,lt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Mt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ci),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ht),O===0&&P.generateMipmaps&&A.generateMipmap(je),ce.unbindTexture()},this.copyTextureToTexture3D=function(M,P,H=null,j=null,O=0){return M.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,j=arguments[1]||null,M=arguments[2],P=arguments[3],O=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,P,H,j,O)},this.initRenderTarget=function(M){q.get(M).__webglFramebuffer===void 0&&ue.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ue.setTextureCube(M,0):M.isData3DTexture?ue.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ue.setTexture2DArray(M,0):ue.setTexture2D(M,0),ce.unbindTexture()},this.resetState=function(){I=0,E=0,w=null,ce.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},bc=class Uu{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new We(t),this.near=i,this.far=r}clone(){return new Uu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ra=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},W0=class extends Ti{constructor(e=null,t=1,i=1,r,a,n,s,o,l=vi,h=vi,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tc=class extends At{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new ft,Ec=new ft,es=[],wc=new Br,X0=new ft,Ka=new Lt,$a=new fa,Cr=class extends Lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,X0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),wc.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),$a.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union($a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),e.ray.intersectsSphere($a)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ca),Ec.multiplyMatrices(i,Ca),Ka.matrixWorld=Ec,Ka.raycast(e,es);for(let n=0,s=es.length;n<s;n++){let o=es[n];o.instanceId=a,o.object=this,t.push(o)}es.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new W0(new Float32Array(r*this.count),r,this.count,Xs,ji));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},j0=class extends ya{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ac=new ft,ll=new Oo,ts=new fa,is=new L,Rc=class extends xi{constructor(e=new qt,t=new j0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ts.copy(i.boundingSphere),ts.applyMatrix4(r),ts.radius+=a,e.ray.intersectsSphere(ts)===!1)return;Ac.copy(r).invert(),ll.copy(e.ray).applyMatrix4(Ac);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,f=u;d<f;d++){let g=l.getX(d);is.fromBufferAttribute(h,g),Cc(is,g,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,f=u;d<f;d++)is.fromBufferAttribute(h,d),Cc(is,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Cc(e,t,i,r,a,n,s){let o=ll.distanceSqToPoint(e);if(o<i){let l=new L;ll.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Bi=class extends Ti{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Re:new L);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,r=[],a=[],n=[],s=new L,o=new ft;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new L)}a[0]=new L,n[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(Kt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Kt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hl=class extends qi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Re){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Y0=class extends hl{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function cl(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,f*=c,a(s,o,d,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var rs=new L,ul=new cl,dl=new cl,pl=new cl,q0=class extends qi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(rs.subVectors(r[0],r[1]).add(r[0]),l=rs);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(rs.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=rs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),f<1e-4&&(f=g),v<1e-4&&(v=g),ul.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,f,g,v),dl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,f,g,v),pl.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,f,g,v)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),dl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),pl.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(ul.calc(o),dl.calc(o),pl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Z0(e,t){let i=1-e;return i*i*t}function J0(e,t){return 2*(1-e)*e*t}function K0(e,t){return e*e*t}function Qa(e,t,i,r){return Z0(e,t)+J0(e,i)+K0(e,r)}function $0(e,t){let i=1-e;return i*i*i*t}function Q0(e,t){let i=1-e;return 3*i*i*e*t}function ev(e,t){return 3*(1-e)*e*e*t}function tv(e,t){return e*e*e*t}function en(e,t,i,r,a){return $0(e,t)+Q0(e,i)+ev(e,r)+tv(e,a)}var Lc=class extends qi{constructor(e=new Re,t=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Re){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(en(e,r.x,a.x,n.x,s.x),en(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},iv=class extends qi{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(en(e,r.x,a.x,n.x,s.x),en(e,r.y,a.y,n.y,s.y),en(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ic=class extends qi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rv=class extends qi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nc=class extends qi{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Qa(e,r.x,a.x,n.x),Qa(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},av=class extends qi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Qa(e,r.x,a.x,n.x),Qa(e,r.y,a.y,n.y),Qa(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Pc(s,o.x,l.x,h.x,c.x),Pc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:Y0,CatmullRomCurve3:q0,CubicBezierCurve:Lc,CubicBezierCurve3:iv,EllipseCurve:hl,LineCurve:Ic,LineCurve3:rv,QuadraticBezierCurve:Nc,QuadraticBezierCurve3:av,SplineCurve:Uc}),nv=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new fl[r.type]().fromJSON(r))}return this}},Pr=class extends nv{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ic(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Nc(this.currentPoint.clone(),new Re(e,t),new Re(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Lc(this.currentPoint.clone(),new Re(e,t),new Re(i,r),new Re(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Uc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new hl(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dc=class Du extends qt{constructor(t=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Kt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new L,d=new Re,f=new L,g=new L,v=new L,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=i;x++){let _=r+x*c*a,b=Math.sin(_),I=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*I,s.push(u.x,u.y,u.z),d.x=x/i,d.y=E/(t.length-1),o.push(d.x,d.y);let w=l[3*E+0]*b,U=l[3*E+1],S=l[3*E+0]*I;h.push(w,U,S)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let b=_+x*t.length,I=b,E=b+t.length,w=b+t.length+1,U=b+1;n.push(I,E,U),n.push(w,U,E)}this.setIndex(n),this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.points,t.segments,t.phiStart,t.phiLength)}},sv=class Ou extends qt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new L,c=new Re;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let f=r+u/i*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.radius,t.segments,t.thetaStart,t.thetaLength)}},as=class Fu extends qt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],f=[],g=0,v=[],m=r/2,p=0;x(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(f,2));function x(){let b=new L,I=new L,E=0,w=(i-t)/r;for(let U=0;U<=n;U++){let S=[],T=U/n,R=T*(i-t)+t;for(let D=0;D<=a;D++){let V=D/a,K=V*l+o,oe=Math.sin(K),J=Math.cos(K);I.x=R*oe,I.y=-T*r+m,I.z=R*J,u.push(I.x,I.y,I.z),b.set(oe,w,J).normalize(),d.push(b.x,b.y,b.z),f.push(V,1-T),S.push(g++)}v.push(S)}for(let U=0;U<a;U++)for(let S=0;S<n;S++){let T=v[S][U],R=v[S+1][U],D=v[S+1][U+1],V=v[S][U+1];(t>0||S!==0)&&(c.push(T,R,V),E+=3),(i>0||S!==n-1)&&(c.push(R,D,V),E+=3)}h.addGroup(p,E,0),p+=E}function _(b){let I=g,E=new Re,w=new L,U=0,S=b===!0?t:i,T=b===!0?1:-1;for(let D=1;D<=a;D++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let R=g;for(let D=0;D<=a;D++){let V=D/a*l+o,K=Math.cos(V),oe=Math.sin(V);w.x=S*oe,w.y=m*T,w.z=S*K,u.push(w.x,w.y,w.z),d.push(0,T,0),E.x=K*.5+.5,E.y=oe*.5*T+.5,f.push(E.x,E.y),g++}for(let D=0;D<a;D++){let V=I+D,K=R+D;b===!0?c.push(K,K+1,V):c.push(K+1,K,V),U+=3}h.addGroup(p,U,b===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ov=class zu extends as{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new zu(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class extends Pr{constructor(e){super(e),this.uuid=la(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Pr().fromJSON(r))}return this}},lv={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Oc(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,f;if(r&&(n=pv(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let g=i;g<a;g+=i)u=e[g],d=e[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return tn(n,s,i,o,l,f,0),s}};function Oc(e,t,i,r,a){let n,s;if(a===Tv(e,t,i,r)>0)for(n=t;n<i;n+=r)s=Bc(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=Bc(n,e[n],e[n+1],s);return s&&ns(s,s.next)&&(an(s),s=s.next),s}function Zr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(ns(i,i.next)||Ft(i.prev,i,i.next)===0)){if(an(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function tn(e,t,i,r,a,n,s){if(!e)return;!s&&n&&_v(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?cv(e,r,a,n):hv(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),an(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=uv(Zr(e),t,i),tn(e,t,i,r,a,n,2)):s===2&&dv(e,t,i,r,a,n):tn(Zr(e),t,i,r,a,n,1);break}}}function hv(e){let t=e.prev,i=e,r=e.next;if(Ft(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,f=o>l?o>h?o:h:l>h?l:h,g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&Pa(a,o,n,l,s,h,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cv(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Ft(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,f=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,p=ml(f,g,t,i,r),x=ml(v,m,t,i,r),_=e.prevZ,b=e.nextZ;for(;_&&_.z>=p&&b&&b.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Pa(o,c,l,u,h,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==a&&b!==s&&Pa(o,c,l,u,h,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Pa(o,c,l,u,h,d,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==a&&b!==s&&Pa(o,c,l,u,h,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function uv(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!ns(a,n)&&Fc(a,r,r.next,n)&&rn(a,n)&&rn(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),an(r),an(r.next),r=e=n),r=r.next}while(r!==e);return Zr(r)}function dv(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Mv(s,o)){let l=zc(s,o);s=Zr(s,s.next),l=Zr(l,l.next),tn(s,t,i,r,a,n,0),tn(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function pv(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=Oc(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(yv(h));for(a.sort(fv),n=0;n<a.length;n++)i=mv(a[n],i);return i}function fv(e,t){return e.x-t.x}function mv(e,t){let i=gv(e,t);if(!i)return t;let r=zc(i,e);return Zr(r,r.next),Zr(i,i.next)}function gv(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&Pa(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),rn(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&vv(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function vv(e,t){return Ft(e.prev,e,t.prev)<0&&Ft(t.next,e,e.next)<0}function _v(e,t,i,r){let a=e;do a.z===0&&(a.z=ml(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,xv(a)}function xv(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function ml(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function yv(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Pa(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Mv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Sv(e,t)&&(rn(e,t)&&rn(t,e)&&bv(e,t)&&(Ft(e.prev,e,t.prev)||Ft(e,t.prev,t))||ns(e,t)&&Ft(e.prev,e,e.next)>0&&Ft(t.prev,t,t.next)>0)}function Ft(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function ns(e,t){return e.x===t.x&&e.y===t.y}function Fc(e,t,i,r){let a=os(Ft(e,t,i)),n=os(Ft(e,t,r)),s=os(Ft(i,r,e)),o=os(Ft(i,r,t));return!!(a!==n&&s!==o||a===0&&ss(e,i,t)||n===0&&ss(e,r,t)||s===0&&ss(i,e,r)||o===0&&ss(i,t,r))}function ss(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function os(e){return e>0?1:e<0?-1:0}function Sv(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Fc(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function rn(e,t){return Ft(e.prev,e,e.next)<0?Ft(e,t,e.next)>=0&&Ft(e,e.prev,t)>=0:Ft(e,t,e.prev)<0||Ft(e,e.next,t)<0}function bv(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function zc(e,t){let i=new gl(e.i,e.x,e.y),r=new gl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Bc(e,t,i,r){let a=new gl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function an(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gl(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tv(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var La=class Bu{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Bu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Vc(t),kc(r,t);let s=t.length;i.forEach(Vc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,kc(r,i[l]);let o=lv.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Vc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function kc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var nn=class Vu extends qt{constructor(t=new Zi([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:f-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:Ev,_,b=!1,I,E,w,U;p&&(_=p.getSpacedPoints(c),b=!0,d=!1,I=p.computeFrenetFrames(c,!1),E=new L,w=new L,U=new L),d||(m=0,f=0,g=0,v=0);let S=o.extractPoints(h),T=S.shape,R=S.holes;if(!La.isClockWise(T)){T=T.reverse();for(let Z=0,le=R.length;Z<le;Z++){let A=R[Z];La.isClockWise(A)&&(R[Z]=A.reverse())}}let D=La.triangulateShape(T,R),V=T;for(let Z=0,le=R.length;Z<le;Z++){let A=R[Z];T=T.concat(A)}function K(Z,le,A){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(le,A)}let oe=T.length,J=D.length;function ae(Z,le,A){let Ee,pe,ge,ce=Z.x-le.x,Ae=Z.y-le.y,q=A.x-Z.x,ue=A.y-Z.y,C=ce*ce+Ae*Ae,y=ce*ue-Ae*q;if(Math.abs(y)>Number.EPSILON){let N=Math.sqrt(C),ne=Math.sqrt(q*q+ue*ue),Y=le.x-Ae/N,ee=le.y+ce/N,Ie=A.x-ue/ne,k=A.y+q/ne,_e=((Ie-Y)*ue-(k-ee)*q)/(ce*ue-Ae*q);Ee=Y+ce*_e-Z.x,pe=ee+Ae*_e-Z.y;let qe=Ee*Ee+pe*pe;if(qe<=2)return new Re(Ee,pe);ge=Math.sqrt(qe/2)}else{let N=!1;ce>Number.EPSILON?q>Number.EPSILON&&(N=!0):ce<-Number.EPSILON?q<-Number.EPSILON&&(N=!0):Math.sign(Ae)===Math.sign(ue)&&(N=!0),N?(Ee=-Ae,pe=ce,ge=Math.sqrt(C)):(Ee=ce,pe=Ae,ge=Math.sqrt(C/2))}return new Re(Ee/ge,pe/ge)}let $=[];for(let Z=0,le=V.length,A=le-1,Ee=Z+1;Z<le;Z++,A++,Ee++)A===le&&(A=0),Ee===le&&(Ee=0),$[Z]=ae(V[Z],V[A],V[Ee]);let me=[],Se,ze=$.concat();for(let Z=0,le=R.length;Z<le;Z++){let A=R[Z];Se=[];for(let Ee=0,pe=A.length,ge=pe-1,ce=Ee+1;Ee<pe;Ee++,ge++,ce++)ge===pe&&(ge=0),ce===pe&&(ce=0),Se[Ee]=ae(A[Ee],A[ge],A[ce]);me.push(Se),ze=ze.concat(Se)}for(let Z=0;Z<m;Z++){let le=Z/m,A=f*Math.cos(le*Math.PI/2),Ee=g*Math.sin(le*Math.PI/2)+v;for(let pe=0,ge=V.length;pe<ge;pe++){let ce=K(V[pe],$[pe],Ee);z(ce.x,ce.y,-A)}for(let pe=0,ge=R.length;pe<ge;pe++){let ce=R[pe];Se=me[pe];for(let Ae=0,q=ce.length;Ae<q;Ae++){let ue=K(ce[Ae],Se[Ae],Ee);z(ue.x,ue.y,-A)}}}let Ye=g+v;for(let Z=0;Z<oe;Z++){let le=d?K(T[Z],ze[Z],Ye):T[Z];b?(w.copy(I.normals[0]).multiplyScalar(le.x),E.copy(I.binormals[0]).multiplyScalar(le.y),U.copy(_[0]).add(w).add(E),z(U.x,U.y,U.z)):z(le.x,le.y,0)}for(let Z=1;Z<=c;Z++)for(let le=0;le<oe;le++){let A=d?K(T[le],ze[le],Ye):T[le];b?(w.copy(I.normals[Z]).multiplyScalar(A.x),E.copy(I.binormals[Z]).multiplyScalar(A.y),U.copy(_[Z]).add(w).add(E),z(U.x,U.y,U.z)):z(A.x,A.y,u/c*Z)}for(let Z=m-1;Z>=0;Z--){let le=Z/m,A=f*Math.cos(le*Math.PI/2),Ee=g*Math.sin(le*Math.PI/2)+v;for(let pe=0,ge=V.length;pe<ge;pe++){let ce=K(V[pe],$[pe],Ee);z(ce.x,ce.y,u+A)}for(let pe=0,ge=R.length;pe<ge;pe++){let ce=R[pe];Se=me[pe];for(let Ae=0,q=ce.length;Ae<q;Ae++){let ue=K(ce[Ae],Se[Ae],Ee);b?z(ue.x,ue.y+_[c-1].y,_[c-1].x+A):z(ue.x,ue.y,u+A)}}}Q(),te();function Q(){let Z=a.length/3;if(d){let le=0,A=oe*le;for(let Ee=0;Ee<J;Ee++){let pe=D[Ee];F(pe[2]+A,pe[1]+A,pe[0]+A)}le=c+m*2,A=oe*le;for(let Ee=0;Ee<J;Ee++){let pe=D[Ee];F(pe[0]+A,pe[1]+A,pe[2]+A)}}else{for(let le=0;le<J;le++){let A=D[le];F(A[2],A[1],A[0])}for(let le=0;le<J;le++){let A=D[le];F(A[0]+oe*c,A[1]+oe*c,A[2]+oe*c)}}r.addGroup(Z,a.length/3-Z,0)}function te(){let Z=a.length/3,le=0;W(V,le),le+=V.length;for(let A=0,Ee=R.length;A<Ee;A++){let pe=R[A];W(pe,le),le+=pe.length}r.addGroup(Z,a.length/3-Z,1)}function W(Z,le){let A=Z.length;for(;--A>=0;){let Ee=A,pe=A-1;pe<0&&(pe=Z.length-1);for(let ge=0,ce=c+m*2;ge<ce;ge++){let Ae=oe*ge,q=oe*(ge+1),ue=le+Ee+Ae,C=le+pe+Ae,y=le+pe+q,N=le+Ee+q;se(ue,C,y,N)}}}function z(Z,le,A){l.push(Z),l.push(le),l.push(A)}function F(Z,le,A){ve(Z),ve(le),ve(A);let Ee=a.length/3,pe=x.generateTopUV(r,a,Ee-3,Ee-2,Ee-1);he(pe[0]),he(pe[1]),he(pe[2])}function se(Z,le,A,Ee){ve(Z),ve(le),ve(Ee),ve(le),ve(A),ve(Ee);let pe=a.length/3,ge=x.generateSideWallUV(r,a,pe-6,pe-3,pe-2,pe-1);he(ge[0]),he(ge[1]),he(ge[3]),he(ge[1]),he(ge[2]),he(ge[3])}function ve(Z){a.push(l[Z*3+0]),a.push(l[Z*3+1]),a.push(l[Z*3+2])}function he(Z){n.push(Z.x),n.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return wv(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new fl[a.type]().fromJSON(a)),new Vu(r,t.options)}},Ev={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Re(n,s),new Re(o,l),new Re(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],f=t[a*3+1],g=t[a*3+2],v=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Re(s,1-l),new Re(h,1-u),new Re(d,1-g),new Re(v,1-p)]:[new Re(o,1-l),new Re(c,1-u),new Re(f,1-g),new Re(m,1-p)]}};function wv(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var vl=class ku extends qt{constructor(t=new Zi([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(n,3)),this.setAttribute("uv",new Pt(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),f=d.shape,g=d.holes;La.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];La.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=La.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){let x=f[m];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let m=0,p=v.length;m<p;m++){let x=v[m],_=x[0]+u,b=x[1]+u,I=x[2]+u;r.push(_,b,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Av(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new ku(r,t.curveSegments)}};function Av(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var sn=class Hu extends qt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=r;p++){let x=[],_=p/r,b=0;p===0&&s===0?b=.5/i:p===r&&l===Math.PI&&(b=-.5/i);for(let I=0;I<=i;I++){let E=I/i;u.x=-t*Math.cos(a+E*n)*Math.sin(s+_*o),u.y=t*Math.cos(s+_*o),u.z=t*Math.sin(a+E*n)*Math.sin(s+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+b,1-_),x.push(h++)}c.push(x)}for(let p=0;p<r;p++)for(let x=0;x<i;x++){let _=c[p][x+1],b=c[p][x],I=c[p+1][x],E=c[p+1][x+1];(p!==0||s>0)&&f.push(_,b,E),(p!==r-1||l<Math.PI)&&f.push(b,I,E)}this.setIndex(f),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Hc=class Gu extends qt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new L,u=new L,d=new L;for(let f=0;f<=r;f++)for(let g=0;g<=a;g++){let v=g/a*n,m=f/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(v),u.y=(t+i*Math.cos(m))*Math.sin(v),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(f/r)}for(let f=1;f<=r;f++)for(let g=1;g<=a;g++){let v=(a+1)*f+g-1,m=(a+1)*(f-1)+g-1,p=(a+1)*(f-1)+g,x=(a+1)*f+g;s.push(v,m,x),s.push(m,p,x)}this.setIndex(s),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ri=class extends ya{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rv=class extends ri{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ls(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Cv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var hs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pv=class extends hs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case uh:a=e,s=2*t-i;break;case dh:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case uh:n=e,o=2*i-t;break;case dh:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),g=f*f,v=g*f,m=-u*v+2*u*g-u*f,p=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*f+1,x=(-1-d)*v+(1.5+d)*g+.5*f,_=d*v-d*g;for(let b=0;b!==s;++b)a[b]=m*n[h+b]+p*n[l+b]+x*n[o+b]+_*n[c+b];return a}},Lv=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},Iv=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ls(t,this.TimeBufferType),this.values=ls(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ls(e.times,Array),values:ls(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Iv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case An:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return An;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Cv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bo,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let f=0;f!==i;++f){let g=t[c+f];if(g!==t[u+f]||g!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};mr.prototype.TimeBufferType=Float32Array,mr.prototype.ValueBufferType=Float32Array,mr.prototype.DefaultInterpolation=So;var on=class extends mr{constructor(e,t,i){super(e,t,i)}};on.prototype.ValueTypeName="bool",on.prototype.ValueBufferType=Array,on.prototype.DefaultInterpolation=An,on.prototype.InterpolantFactoryMethodLinear=void 0,on.prototype.InterpolantFactoryMethodSmooth=void 0;var Nv=class extends mr{};Nv.prototype.ValueTypeName="color";var Uv=class extends mr{};Uv.prototype.ValueTypeName="number";var Dv=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Di.slerpFlat(a,0,n,l-s,n,l,o);return a}},Gc=class extends mr{InterpolantFactoryMethodLinear(e){return new Dv(this.times,this.values,this.getValueSize(),e)}};Gc.prototype.ValueTypeName="quaternion",Gc.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends mr{constructor(e,t,i){super(e,t,i)}};ln.prototype.ValueTypeName="string",ln.prototype.ValueBufferType=Array,ln.prototype.DefaultInterpolation=An,ln.prototype.InterpolantFactoryMethodLinear=void 0,ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Ov=class extends mr{};Ov.prototype.ValueTypeName="vector";var Fv=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],f=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},zv=new Fv,Bv=class{constructor(e){this.manager=e!==void 0?e:zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bv.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wc=class extends xi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_l=new ft,Xc=new L,jc=new L,Vv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kv=class extends Vv{constructor(){super(new Zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends Wc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new kv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},yl=class extends Wc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ml="\\[\\]\\.:\\/",Hv=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Gv="[^"+Ml.replace("\\.","")+"]",Wv=/((?:WC+[\/:])*)/.source.replace("WC",Sl),Xv=/(WCOD+)?/.source.replace("WCOD",Gv),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),qv=new RegExp("^"+Wv+Xv+jv+Yv+"$"),Zv=["material","materials","bones","map"],Jv=class{constructor(e,t,i){let r=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class ka{constructor(t,i,r){this.path=i,this.parsedPath=r||ka.parseTrackName(i),this.node=ka.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ka.Composite(t,i,r):new ka(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hv,"")}static parseTrackName(t){let i=qv.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Zv.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ka.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Jv,Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray],Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1),Yc=new ft,Kv=class{constructor(e,t,i=0,r=1/0){this.ray=new Oo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(e,t=!0,i=[]){return bl(e,this,i,t),i.sort(qc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)bl(e[r],this,i,t);return i.sort(qc),i}};function qc(e,t){return e.distance-t.distance}function bl(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)bl(n[s],t,i,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hn=new L;function wi(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;hn.copy(t),hn[r]=0,hn.normalize();let h=.5*s/(s+o),c=1-hn.angleTo(e)/l;return Math.sign(hn[i])===1?c*h:o/(s+o)+h+h*(1-c)}var Zc=class extends Ar{constructor(e=1,t=1,i=1,r=2,a=.1){if(r=r*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,r,r,r),r===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let s=new L,o=new L,l=new L(e,t,i).divideScalar(2).subScalar(a),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,f=new L,g=.5/r;for(let v=0,m=0;v<h.length;v+=3,m+=2)switch(s.fromArray(h,v),o.copy(s),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[v+0]=l.x*Math.sign(s.x)+o.x*a,h[v+1]=l.y*Math.sign(s.y)+o.y*a,h[v+2]=l.z*Math.sign(s.z)+o.z*a,c[v+0]=o.x,c[v+1]=o.y,c[v+2]=o.z,Math.floor(v/d)){case 0:f.set(1,0,0),u[m+0]=wi(f,o,"z","y",a,i),u[m+1]=1-wi(f,o,"y","z",a,t);break;case 1:f.set(-1,0,0),u[m+0]=1-wi(f,o,"z","y",a,i),u[m+1]=1-wi(f,o,"y","z",a,t);break;case 2:f.set(0,1,0),u[m+0]=1-wi(f,o,"x","z",a,e),u[m+1]=wi(f,o,"z","x",a,i);break;case 3:f.set(0,-1,0),u[m+0]=1-wi(f,o,"x","z",a,e),u[m+1]=1-wi(f,o,"z","x",a,i);break;case 4:f.set(0,0,1),u[m+0]=1-wi(f,o,"x","y",a,e),u[m+1]=1-wi(f,o,"y","x",a,t);break;case 5:f.set(0,0,-1),u[m+0]=wi(f,o,"x","y",a,e),u[m+1]=1-wi(f,o,"y","x",a,t);break}}};function Tl(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new qt,h=0;for(let c=0;c<e.length;++c){let u=e[c],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(u.attributes[f]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.morphAttributes[f])}if(t){let f;if(i)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(i){let c=0,u=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=e[d].attributes.position.count}l.setIndex(u)}for(let c in n){let u=Jc(n[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<s[c].length;++v)f.push(s[c][v][d]);let g=Jc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Jc(e){let t,i,r,a=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*i}let s=new t(n),o=new At(s,i,r),l=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let u=l/i;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<i;g++){let v=c.getComponent(d,g);o.setComponent(d+u,g,v)}}else s.set(c.array,l);l+=c.count*i}return a!==void 0&&(o.gpuType=a),o}function El(e,t=1e-4){t=Math.max(t,Number.EPSILON);let i={},r=e.getIndex(),a=e.getAttribute("position"),n=r?r.count:a.count,s=0,o=Object.keys(e.attributes),l={},h={},c=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,_=o.length;x<_;x++){let b=o[x],I=e.attributes[b];l[b]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let E=e.morphAttributes[b];E&&(h[b]||(h[b]=[]),E.forEach((w,U)=>{let S=new w.array.constructor(w.count*w.itemSize);h[b][U]=new w.constructor(S,w.itemSize,w.normalized)}))}let f=t*.5,g=Math.log10(1/t),v=Math.pow(10,g),m=f*v;for(let x=0;x<n;x++){let _=r?r.getX(x):x,b="";for(let I=0,E=o.length;I<E;I++){let w=o[I],U=e.getAttribute(w),S=U.itemSize;for(let T=0;T<S;T++)b+=`${~~(U[u[T]](_)*v+m)},`}if(b in i)c.push(i[b]);else{for(let I=0,E=o.length;I<E;I++){let w=o[I],U=e.getAttribute(w),S=e.morphAttributes[w],T=U.itemSize,R=l[w],D=h[w];for(let V=0;V<T;V++){let K=u[V],oe=d[V];if(R[oe](s,U[K](_)),S)for(let J=0,ae=S.length;J<ae;J++)D[J][oe](s,S[J][K](_))}}i[b]=s,c.push(s),s++}}let p=e.clone();for(let x in e.attributes){let _=l[x];if(p.setAttribute(x,new _.constructor(_.array.slice(0,s*_.itemSize),_.itemSize,_.normalized)),x in h)for(let b=0;b<h[x].length;b++){let I=h[x][b];p.morphAttributes[x][b]=new I.constructor(I.array.slice(0,s*I.itemSize),I.itemSize,I.normalized)}}return p.setIndex(c),p}var Ge="#101010",Xe="#f4f3ee",cn='"DT Punk", Impact, sans-serif',wl='"Inter Tight", "Arial Black", Arial, sans-serif',$v=(e,t,i)=>Math.max(t,Math.min(i,e)),Kc=()=>{let e=document.createElement("canvas");return e.width=e.height=512,e},Qv=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Gt(e,t,i){e.beginPath(),t.forEach(([r,a],n)=>n?e.lineTo(r,a):e.moveTo(r,a)),e.closePath(),i&&(e.fillStyle=i,e.fill())}function Qt(e,t,i,r,a,n,s){e.beginPath(),e.roundRect(t,i,r,a,n),s&&(e.fillStyle=s,e.fill())}function Dt(e,t,i,r,a){e.beginPath(),e.arc(t,i,r,0,Math.PI*2),e.fillStyle=a,e.fill()}function Ia(e,t,i,r,a,n=128,s=128){let o=[];for(let l=0;l<t*2;l++){let h=l/(t*2)*Math.PI*2-Math.PI/2,c=l%2?r:i;o.push([n+Math.cos(h)*c,s+Math.sin(h)*c])}Gt(e,o,a)}function ei(e,t,{x:i=128,y:r=128,width:a=190,size:n=60,color:s=Ge,font:o=wl,weight:l=900,gap:h=1,stroke:c=null,strokeWidth:u=0}={}){let d=n,f=()=>{e.font=`${l} ${d}px ${o}`};for(f();d>10&&Math.max(...t.map(v=>e.measureText(v).width))>a;)d-=1,f();e.textAlign="center",e.textBaseline="middle";let g=d*h;return t.forEach((v,m)=>{let p=r+(m-(t.length-1)/2)*g;c&&(e.lineJoin="round",e.lineWidth=u,e.strokeStyle=c,e.strokeText(v,i,p)),e.fillStyle=s,e.fillText(v,i,p)}),d}function $c(e,t,i,r,a,n,{font:s=wl,weight:o=900,spacing:l=1.16,bottom:h=!1,cx:c=128,cy:u=128}={}){e.save(),e.font=`${o} ${a}px ${s}`,e.fillStyle=n,e.textAlign="center",e.textBaseline="middle";let d=[...t],f=d.map(m=>e.measureText(m).width*l),g=f.reduce((m,p)=>m+p,0),v=r+(h?g/2/i:-g/2/i);d.forEach((m,p)=>{let x=f[p]/2/i;v+=h?-x:x,e.save(),e.translate(c+Math.cos(v)*i,u+Math.sin(v)*i),e.rotate(h?v-Math.PI/2:v+Math.PI/2),e.fillText(m,0,0),e.restore(),v+=h?-x:x}),e.restore()}function Al(e,t,i,{angle:r=.55,step:a=7,weight:n=.62,from:s=-.15}={}){e.save(),t(),e.clip(),e.translate(128,128),e.rotate(r),e.fillStyle=i;for(let o=-200;o<200;o+=a){let l=Math.round(o/a)%2?a/2:0;for(let h=-200;h<200;h+=a){let c=$v((h+l)/230+o/420+.5+s,0,1),u=c*a*n;u<.45||(e.beginPath(),e.arc(h+l,o,u,0,7),e.fill())}}e.restore()}function cs(e,t,i,r,a){let n=[];for(let s=0;s<10;s++){let o=s*Math.PI/5-Math.PI/2,l=s%2?r*.42:r;n.push([t+Math.cos(o)*l,i+Math.sin(o)*l])}Gt(e,n,a)}function e_(e,t,i,r,a,n){e.save(),e.translate(t,i),e.scale(r,r),e.beginPath(),e.roundRect(-30,-36,60,50,22),e.fillStyle=a,e.fill(),e.fillRect(-17,8,34,22),Dt(e,-13,-8,10,n),Dt(e,13,-8,10,n),Gt(e,[[0,2],[-5,12],[5,12]],n),e.fillStyle=n;for(let s=-1;s<2;s++)e.fillRect(s*9-1.2,18,2.4,12);e.restore()}function t_(e,t,i,r,a,n,s){e.fillStyle=n;for(let o=0;o<r;){let l=1+s()*3;e.fillRect(t+o,i,l,a),o+=l+1+s()*3}}var Qc=(e,t,i,r,a,n,s,o=14)=>{e.save(),e.beginPath(),e.rect(t,i,r,a),e.clip(),e.fillStyle=n,e.fillRect(t,i,r,a),e.fillStyle=s;for(let l=-a;l<r+a;l+=o*2)Gt(e,[[t+l,i+a],[t+l+o,i+a],[t+l+o+a,i],[t+l+a,i]],s);e.restore()};function Lr(e){let t=/rgb\((\d+),(\d+),(\d+)\)/.exec(e);return t?+t[1]*.3+ +t[2]*.59+ +t[3]*.11>140?Ge:Xe:e===Ge?Xe:Ge}var i_={ask(e,t){Qt(e,26,40,204,140,34,t),Gt(e,[[70,170],[58,226],[124,172]],t),ei(e,["ASK","DEN"],{y:110,size:62,color:Lr(t),font:cn,weight:400})},bandaid(e,t){e.save(),e.translate(128,112),e.rotate(-.5),e.translate(-128,-128),Qt(e,18,84,220,88,44,t),Qt(e,88,84,80,88,4,Xe);for(let[i,r]of[[104,106],[128,106],[152,106],[104,150],[128,150],[152,150],[116,128],[140,128]])Dt(e,i,r,5,Ge);e.restore(),ei(e,["OUCH"],{y:222,size:44,font:cn,weight:400,color:Xe})},camera(e,t){Qt(e,28,76,200,130,16,Ge),Qt(e,86,52,70,34,8,Ge),Dt(e,128,142,48,Xe),Dt(e,128,142,34,Ge),Dt(e,116,130,9,Xe),Dt(e,200,98,9,t)},file(e,t){Gt(e,[[60,26],[160,26],[200,66],[200,230],[60,230]],Xe),Gt(e,[[160,26],[200,66],[160,66]],"#9c9c98"),ei(e,["FINAL","FINAL","v7"],{y:148,width:124,size:40,color:t===Xe?Ge:t,gap:1.1})},cursor(e,t){Ia(e,12,112,88,t),e.save(),e.translate(92,58),e.scale(2.1,2.1),Gt(e,[[0,0],[0,54],[14,42],[24,62],[34,57],[24,38],[42,38]],Ge),e.lineWidth=2.4,e.strokeStyle=Xe,e.stroke(),e.restore()},receipt(e,t){let i=[[52,22],[204,22]];for(let r=0;r<=8;r++)i.push([204-r*19,232-(r%2?14:0)]);Gt(e,i,Xe),e.fillStyle="#7d7d79";for(let r=0;r<4;r++)e.fillRect(70,48+r*22,r%2?76:116,8);ei(e,["$$$"],{y:176,size:62,color:t===Xe?Ge:t})},bonjour(e,t){e.beginPath(),e.ellipse(128,118,112,86,0,0,7),e.fillStyle=Xe,e.fill(),Gt(e,[[176,186],[214,236],[136,200]],Xe),ei(e,["BONJOUR!"],{y:118,width:186,size:56,color:t===Xe?Ge:t,font:cn,weight:400})},root(e){Qt(e,24,44,208,168,8,Ge),e.lineWidth=12,e.lineCap="round",e.lineJoin="round",e.strokeStyle=Xe,e.beginPath(),e.moveTo(52,132),e.lineTo(76,118),e.lineTo(104,182),e.lineTo(130,76),e.lineTo(204,76),e.stroke(),ei(e,["x"],{y:130,width:60,size:60,color:Xe,font:cn,weight:400})},sun(e,t){Ia(e,14,118,84,t),Dt(e,128,128,70,Xe),Qt(e,66,100,54,36,12,Ge),Qt(e,136,100,54,36,12,Ge),e.fillRect(114,108,28,6),e.lineWidth=7,e.strokeStyle=Ge,e.lineCap="round",e.beginPath(),e.arc(128,150,24,.25,Math.PI-.25),e.stroke()},wrench(e,t){Ia(e,10,114,92,t),e.save(),e.translate(128,128),e.rotate(.78),Qt(e,-16,-40,32,130,12,Ge),Dt(e,0,-56,38,Ge),e.fillStyle=t,e.fillRect(-13,-100,26,46),e.restore()},eraser(e,t){e.save(),e.translate(128,128),e.rotate(-.42),Qt(e,-92,-48,184,96,12,Xe),e.fillStyle=t===Xe?Ge:t,e.fillRect(-24,-48,116,96),e.restore(),ei(e,["CTRL+Z"],{width:150,size:36,color:Ge})},pencil(e,t){e.save(),e.translate(128,128),e.rotate(-.78),e.fillStyle=t,e.fillRect(-84,-22,136,44),e.fillStyle=Ge,e.fillRect(-112,-22,28,44),Gt(e,[[52,-22],[100,0],[52,22]],Xe),Gt(e,[[84,-7],[100,0],[84,7]],Ge),e.restore()},car(e,t){Qt(e,22,118,212,64,22,t),Gt(e,[[66,122],[96,72],[168,72],[198,122]],t),Gt(e,[[86,118],[104,86],[128,86],[128,118]],Ge),Gt(e,[[138,118],[138,86],[162,86],[180,118]],Ge),Dt(e,78,184,24,Ge),Dt(e,180,184,24,Ge),Dt(e,78,184,9,Xe),Dt(e,180,184,9,Xe)},house(e,t){Gt(e,[[128,30],[234,124],[22,124]],t),e.fillStyle=Xe,e.fillRect(52,122,152,100),e.fillStyle=Ge,e.fillRect(112,156,38,66),e.fillRect(66,142,32,32),e.fillRect(164,142,28,32)},nodes(e,t){Qt(e,26,26,204,204,26,Ge),e.lineWidth=7,e.strokeStyle=Xe,e.beginPath(),e.moveTo(74,80),e.bezierCurveTo(140,70,110,180,182,176),e.moveTo(74,80),e.bezierCurveTo(130,100,150,70,184,86),e.moveTo(72,180),e.bezierCurveTo(120,180,130,90,184,86),e.stroke();for(let[i,r]of[[74,80],[72,180],[184,86],[182,176]])Dt(e,i,r,18,t)},fork(e,t){Dt(e,128,128,112,Xe),e.beginPath(),e.arc(128,128,76,0,7),e.lineWidth=8,e.strokeStyle=t===Xe?"#b5b5b1":t,e.stroke(),e.fillStyle=Ge,e.fillRect(84,66,8,44),e.fillRect(98,66,8,44),e.fillRect(112,66,8,44),Qt(e,84,106,36,22,10,Ge),e.fillRect(96,124,12,70),e.beginPath(),e.ellipse(166,96,15,34,0,0,7),e.fill(),e.fillRect(160,120,12,74)},scissors(e,t){Ia(e,18,118,98,t),e.save(),e.translate(128,128),e.rotate(.2),e.strokeStyle=Ge,e.lineWidth=15,e.lineCap="round",e.beginPath(),e.moveTo(-34,50),e.lineTo(58,-72),e.moveTo(34,50),e.lineTo(-58,-72),e.stroke(),e.lineWidth=12,e.beginPath(),e.arc(-44,68,25,0,7),e.moveTo(69,68),e.arc(44,68,25,0,7),e.stroke(),e.restore()},wave(e,t){Qt(e,22,62,212,132,66,Ge),[28,58,92,46,76,34,54,22].forEach((i,r)=>Qt(e,52+r*21.5,128-i/2,11,i,5.5,r%3===2?t:Xe))},mug(e,t){e.save(),e.translate(112,132),e.rotate(-.09),e.lineWidth=22,e.strokeStyle=Ge,e.beginPath(),e.ellipse(74,14,40,44,.16,0,7),e.stroke(),e.beginPath(),e.moveTo(-92,-76),e.quadraticCurveTo(-86,40,-66,88),e.quadraticCurveTo(-4,108,60,84),e.quadraticCurveTo(84,20,80,-92),e.closePath(),e.fillStyle=Xe,e.fill(),e.save(),e.clip(),e.beginPath(),e.moveTo(-110,-110),e.lineTo(110,-110),e.lineTo(110,22),e.bezierCurveTo(70,18,66,30,60,52),e.bezierCurveTo(56,74,40,74,38,50),e.bezierCurveTo(36,26,20,22,2,26),e.bezierCurveTo(-12,30,-14,44,-24,44),e.bezierCurveTo(-36,44,-32,24,-50,22),e.lineTo(-110,18),e.closePath(),e.fillStyle=Ge,e.fill(),e.restore(),e.beginPath(),e.ellipse(-6,-84,88,22,-.09,0,7),e.fillStyle=Xe,e.fill(),e.beginPath(),e.ellipse(-6,-84,72,14,-.09,0,7),e.fillStyle=t===Xe?"#8a8a86":t,e.fill(),e.restore()},bot(e,t){Qt(e,40,62,176,152,28,Xe),e.fillStyle=Ge,e.fillRect(122,28,12,38),Dt(e,128,26,12,t===Xe?Ge:t),Dt(e,94,124,18,Ge),Dt(e,162,124,18,Ge),e.fillStyle=Ge,e.fillRect(88,172,80,12)}};function r_(e,t,i,r,a){let n=r===Xe?"#cfcfca":r;Dt(e,128,128,122,Ge),Dt(e,128,128,86,n),Al(e,()=>{e.beginPath(),e.arc(128,128,86,0,7)},Ge,{step:6.5,weight:.5,angle:.7,from:-.22}),e.lineWidth=2,e.strokeStyle=Xe,e.beginPath(),e.arc(128,128,117,0,7),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(128,128,89,0,7),e.stroke();let[s,o]=i;$c(e,s,103,-Math.PI/2,19,Xe),$c(e,o,103,Math.PI/2,15,Xe,{bottom:!0}),cs(e,22,128,8,Xe),cs(e,234,128,8,Xe),e.save(),e.translate(128,128),e.rotate((a()-.5)*.24),e.scale(.56,.56),e.translate(-128,-128),i_[t](e,r===Xe?"#8a8a86":r),e.restore()}var Na=(e,t)=>{let i=[];for(let r of e.split(" ")){let a=i[i.length-1];a&&`${a} ${r}`.length<=t?i[i.length-1]=`${a} ${r}`:i.push(r)}return i},eu=[(e,t,i,r)=>{let a=i===Xe?Xe:i,n=Lr(a);Ia(e,18,122,98,Ge,133,134),Ia(e,18,118,94,a),Al(e,()=>{let s=[];for(let o=0;o<36;o++){let l=o/36*Math.PI*2-Math.PI/2,h=o%2?94:118;s.push([128+Math.cos(l)*h,128+Math.sin(l)*h])}Gt(e,s)},n===Ge?"rgba(0,0,0,.72)":"rgba(255,255,255,.5)",{step:7,weight:.52}),e.save(),e.translate(128,128),e.rotate(-.1+r()*.1),e.translate(-128,-128),ei(e,Na(t,8),{width:164,size:66,y:126,color:n,gap:1.02,stroke:n===Ge?Xe:Ge,strokeWidth:6}),e.restore(),ei(e,["NOT RATED"],{y:200,width:90,size:13,color:n})},(e,t,i,r)=>{let a=i===Xe?Ge:i;e.save(),e.translate(128,128),e.rotate(-.12),e.translate(-128,-128),e.beginPath(),e.roundRect(8,58,240,140,10),e.fillStyle=Xe,e.fill();for(let[n,s]of[[8,128],[248,128]])e.save(),e.globalCompositeOperation="destination-out",Dt(e,n,s,15,"#000"),e.restore();e.fillStyle=a,e.fillRect(16,66,224,25),ei(e,["ADMIT ONE"],{y:79,width:200,size:18,color:Lr(a)===Ge?Ge:Xe,weight:800});for(let n=95;n<190;n+=8)e.fillStyle="#8c8c88",e.fillRect(190,n,2.4,4.4);ei(e,Na(t,11),{x:102,y:136,width:158,size:42,color:Ge,gap:1.05}),t_(e,198,100,40,62,Ge,r),ei(e,["N\xBA 00"+(10+Math.floor(r()*89))],{x:218,y:176,width:40,size:12,color:Ge}),e.restore()},(e,t,i)=>{let r=i===Xe?"#cfcfca":i;e.save(),e.translate(128,128),e.rotate(.08),e.translate(-128,-128),Qt(e,6,44,244,168,12,Ge),Qc(e,14,52,228,26,r,Ge),Qc(e,14,178,228,26,r,Ge),Gt(e,[[46,96],[62,124],[30,124]],r),ei(e,["!"],{x:46,y:113,size:22,color:Lr(r)}),ei(e,["WARNING"],{x:146,y:98,width:150,size:30,color:r,weight:900}),ei(e,Na(t,13),{x:128,y:146,width:214,size:38,color:Xe,gap:1.05}),e.restore()},(e,t,i,r)=>{let a=Na(t,9),n=i===Xe?"#cfcfca":i,s=[[wl,900],[cn,400],['Georgia, "Times New Roman", serif',700]],o=a.length,l=Math.min(64,190/o),h=0;a.forEach((c,u)=>{let d=c.split(" "),f=128+(u-(o-1)/2)*l,g=d.map((x,_)=>{let[b,I]=s[(h+_)%s.length];return e.font=`${I} ${l*.62}px ${b}`,e.measureText(x).width+18}),v=g.reduce((x,_)=>x+_,0),m=Math.min(1,226/v),p=128-v*m/2;d.forEach((x,_)=>{let[b,I]=s[h%s.length],E=[Ge,Xe,n,Xe][h%4];h++,e.save();let w=p+g[_]*m/2;e.translate(w,f+(r()-.5)*6),e.rotate((r()-.5)*.16);let U=g[_]*m/2,S=l*.47,T=[];for(let R=0;R<=10;R++)T.push([-U+R/10*U*2,-S+(r()-.5)*3.4]);for(let R=0;R<=10;R++)T.push([U-R/10*U*2,S+(r()-.5)*3.4]);Gt(e,T,E),ei(e,[x],{x:0,y:1,width:g[_]*m-10,size:l*.62,color:Lr(E),font:b,weight:I}),e.restore(),p+=g[_]*m})})},(e,t,i,r)=>{let a=i===Xe?"#cfcfca":i;Dt(e,128,118,104,Ge),Dt(e,128,118,96,a),Al(e,()=>{e.beginPath(),e.arc(128,118,96,0,7)},Lr(a)===Ge?"rgba(0,0,0,.6)":"rgba(255,255,255,.45)",{step:6,weight:.55,angle:-.5}),e_(e,128,70,1.05,Xe,Ge),cs(e,52,70,13,Xe),cs(e,204,70,13,Xe);let n=Na(t,12),s=n.length>1?74:54;Gt(e,[[6,150-s/2+12],[38,150-s/2+12],[38,150+s/2+12],[6,150+s/2+12],[20,162]],Ge),Gt(e,[[250,150-s/2+12],[218,150-s/2+12],[218,150+s/2+12],[250,150+s/2+12],[236,162]],Ge),Qt(e,26,150-s/2,204,s,3,Xe),e.strokeStyle=Ge,e.lineWidth=3,e.strokeRect(31,150-s/2+5,194,s-10),ei(e,n,{y:150,width:180,size:44,color:Ge,gap:1.04})}],tu=["$2.99","1 NIGHT","$0.99","NEW","REWIND","50\xA2","STAFF PICK","2 FOR 1"];function a_(e,t,i){let r=i===Xe?Xe:i;Dt(e,128,128,116,r),e.lineWidth=5,e.strokeStyle=Lr(r),e.setLineDash([3,9]),e.lineCap="round",e.beginPath(),e.arc(128,128,100,0,7),e.stroke(),e.setLineDash([]),ei(e,Na(t,6),{width:170,size:84,color:Lr(r),gap:.98})}var n_={portfolio:["ask","MAKE THE LOGO BIGGER",["APPROVED BY NOBODY","NO REVISIONS"]],human:["ask","ASK YOUR CLINICIAN",["NOT MEDICAL ADVICE","DRINK SOME WATER"]],lopsided:["mug","HANDLE WITH CARE",["PERFECTLY CROOKED","FIRED TWICE"]],basepoint:["bandaid","TAKE YOUR VITAMINS",["DOCTOR NOT INCLUDED","SHAKE WELL"]],"street-observations":["camera","SAY CHEESE",["NO FLASH NO MERCY","SHOT ON THE RUN"]],template:["file","BE KIND REWIND",["FINAL FINAL FINAL","DO NOT OVERWRITE"]],prime:["cursor","ONE MORE CLICK",["ADD TO CART OR ELSE","NO REFUNDS"]],sabsus:["receipt","CA-CHING!",["CASH ONLY FOREVER","KEEP THE CHANGE"]],janna:["bonjour","MERCI BEAUCOUP",["LE\xC7ON NUM\xC9RO UN","R\xC9P\xC9TEZ"]],"root-framer":["root","SHOW YOUR WORK",["MATH IS PUNK","NO CALCULATORS"]],sunfreaks:["sun","WEAR SUNSCREEN",["SPF 50 FOREVER","STAY WEIRD"]],airtexno:["wrench","IT WORKS ON MY MACHINE",["HAVE YOU TRIED RESTARTING","SERVICE DUE"]],"concept-undo-studio":["eraser","NEW RELEASE",["NOTHING IS PERMANENT","CTRL+Z"]],"concept-root-square-explorations":["pencil","STILL A SKETCH",["DO NOT ERASE","DRAFT 41"]],"concept-al-futtaim-themes":["car","CAN IT POP MORE?",["CHECK ENGINE LIGHT","NO PARKING"]],"sabsus-platform":["fork","ORDER UP!",["THE KITCHEN IS OPEN","TABLE 12"]],mortgage:["house","SWEET LOAN",["INTEREST NOT INCLUDED","SIGN HERE"]],node:["nodes","IF THIS THEN WHY",["ALL WIRED UP","DO NOT UNPLUG"]],restaurant:["fork","TABLE FOR TWO",["NO SUBSTITUTIONS","TIP YOUR WAITER"]],wallet:["scissors","BAD HAIR DAY",["JUST THE ENDS PLEASE","WALK-INS OK"]],wave:["wave","TURN IT UP",["LOUD IS A FEATURE","NO SKIPPING"]],"experiment-chat-portfolio":["bot","NOT A BOT",["ASK ME ANYTHING","BEEP BOOP"]]};function s_(e,t){let i=Kc(),r=i.getContext("2d"),a=14;for(let s=0;s<32;s++){let o=s/32*Math.PI*2;r.drawImage(e,Math.cos(o)*a,Math.sin(o)*a)}r.globalCompositeOperation="source-in",r.fillStyle=Xe,r.fillRect(0,0,512,512),r.globalCompositeOperation="source-over",r.drawImage(e,0,0),r.globalCompositeOperation="source-atop";for(let s=0;s<1500;s++){r.globalAlpha=.08+t()*.3,r.fillStyle=t()<.5?"#000":"#fff";let o=.6+t()*t()*3;r.fillRect(t()*512,t()*512,o,o)}r.strokeStyle="#fff";for(let s=0;s<16;s++){r.globalAlpha=.12+t()*.3,r.lineWidth=.6+t()*.9;let o=t()*512,l=t()*512,h=-.7+t()*.4,c=30+t()*140;r.beginPath(),r.moveTo(o,l),r.lineTo(o+Math.cos(h)*c,l+Math.sin(h)*c),r.stroke()}for(let s=0;s<90;s++){let o=t()*7,l=512*(.36+t()*.14);r.globalAlpha=.2+t()*.5,r.fillStyle=Xe,r.fillRect(512/2+Math.cos(o)*l,512/2+Math.sin(o)*l,1+t()*5,1+t()*3)}r.globalAlpha=.13;let n=r.createLinearGradient(512*.1,0,512*.72,512*.9);return n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.46,"rgba(255,255,255,1)"),n.addColorStop(.6,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,512,512),r.globalAlpha=1,r.globalCompositeOperation="source-over",i}function Rl(e,t){let i=Kc(),r=Qv(t),a=i.getContext("2d");return a.scale(2,2),e(a,r),s_(i,r)}function iu(e){let t=document.createElement("canvas");t.width=t.height=12;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0,12,12);let r=i.getImageData(0,0,12,12).data,a=0,n=null;for(let o=0;o<r.length;o+=4){let l=r[o],h=r[o+1],c=r[o+2],u=Math.max(l,h,c),d=u-Math.min(l,h,c);d>a&&u>50&&(a=d,n=[l,h,c])}if(a<60)return null;let s=238/Math.max(...n);return`rgb(${n.map(o=>Math.round(o*s)).join(",")})`}function ru(e,t=0,i=null){let r=n_[e];if(!r)return[];let[a,n,s]=r,o=i||Xe,l=t*131+7;return[Rl((h,c)=>eu[t%eu.length](h,n,o,c),l),Rl((h,c)=>r_(h,a,s,o,c),l+1),Rl(h=>a_(h,tu[t%tu.length],o),l+2)]}var Vi=16,Ua=48,us=[3,11,9,8,7],Cl=us.reduce((e,t)=>e+t,0),un=22,Pl=2,Da=5,Jr=Cl*Vi,o_=un*Ua,dn=Jr*Da+o_,ai=()=>new L,ki=e=>e*e*(3-2*e),l_=e=>Math.max(0,Math.min(1,e));function h_(e,t){let i=dn*Pl,r=new Float32Array(i*3),a=new Float32Array(i*3),n=new Float32Array(i*4),s=new qt,o=new At(r,3).setUsage(To),l=new At(a,3).setUsage(To),h=new At(n,4).setUsage(To);s.setAttribute("position",o),s.setAttribute("normal",l),s.setAttribute("aG",h);let c=[],u=(te,W,z)=>{for(let F=0;F<W-1;F++)for(let se=0;se<z;se++){let ve=te+F*z+se,he=te+F*z+(se+1)%z,Z=ve+z,le=he+z;c.push(ve,he,Z,he,le,Z)}};for(let te=0;te<Pl;te++){let W=te*dn;for(let z=0;z<Da;z++)u(W+z*Jr,Cl,Vi);u(W+Da*Jr,un,Ua)}s.setIndex(c);let d={value:0},f=new ri({color:1184278,roughness:.5,metalness:0,envMap:e,envMapIntensity:1.65}),g=t(.1);f.onBeforeCompile=(te,W)=>{g(te,W),te.uniforms.uRubber=d,te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aG;varying vec4 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vG = aG;`).replace("vBoneY = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;","vBoneY = (modelMatrix * vec4(transformed, 1.)).y;"),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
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
 }`)};let v=new Lt(s,f);v.frustumCulled=!1,v.visible=!1;let m=ai(),p=ai(),x=ai(),_=ai(),b=ai(),I=ai(),E=ai(),w=ai(),U=ai(),S=ai(),T=ai(),R=(te,W,z,F,se,ve)=>{r[te*3]=W.x,r[te*3+1]=W.y,r[te*3+2]=W.z,n[te*4]=z,n[te*4+1]=F,n[te*4+2]=se,n[te*4+3]=ve},D=(te,W,z,F,se,ve)=>{let he=ve*ve,Z=he*ve;return te.x=.5*(2*z.x+(F.x-W.x)*ve+(2*W.x-5*z.x+4*F.x-se.x)*he+(3*z.x-W.x-3*F.x+se.x)*Z),te.y=.5*(2*z.y+(F.y-W.y)*ve+(2*W.y-5*z.y+4*F.y-se.y)*he+(3*z.y-W.y-3*F.y+se.y)*Z),te.z=.5*(2*z.z+(F.z-W.z)*ve+(2*W.z-5*z.z+4*F.z-se.z)*he+(3*z.z-W.z-3*F.z+se.z)*Z),te},V=Array.from({length:8},ai),K=[1.3,1.17,1.05,.95];function oe(te,W,z,F,se,ve,he){let Z=te*dn+W*Jr;V[1].copy(z[0]),V[2].copy(z[1]),V[3].copy(z[2]),V[4].copy(z[3]),V[5].copy(z[4]),V[0].copy(V[1]).multiplyScalar(2).sub(V[2]),E.copy(V[5]).sub(V[4]).normalize(),V[6].copy(V[5]).addScaledVector(E,F*1.05),V[7].copy(V[6]).addScaledVector(E,F);let le=0,A=0,Ee=[0,0,0,0];b.copy(V[1]);let pe=0;for(let ue=1;ue<=4;ue++)pe+=V[ue].distanceTo(V[ue+1]||V[ue]),ue<=4&&(Ee[ue-1]=pe);let ge=0,ce=us.length-1,Ae=!1,q=0;for(let ue=0;ue<us.length;ue++){let C=us[ue];for(let y=0;y<C;y++,A++){let N=y/C;D(_,V[ue],V[ue+1],V[ue+2],V[Math.min(7,ue+3)],N),D(E,V[ue],V[ue+1],V[ue+2],V[Math.min(7,ue+3)],N+.02),m.copy(E).sub(_).normalize(),le+=A?_.distanceTo(b):0,b.copy(_),p.copy(he).addScaledVector(m,-he.dot(m)).normalize(),x.copy(m).cross(p).normalize();let ne;ue===0?ne=K[0]*(1.02+.1*N):ue<ce?ne=(K[ue-1]+(K[ue]-K[ue-1])*ki(N))*(1-.075*Math.sin(Math.PI*N)):ne=K[3]*Math.sqrt(Math.max(0,1-N*N)),ge=F*ne*ve;let Y=ue===1?N:ue>1?1:0,ee=se&&ue===1&&Y>se-.16&&Y<=se;if(se&&(ue>1||ue===1&&Y>se)){Ae||(Ae=!0,q=ge),D(_,V[1],V[2],V[3],V[4],se),E.copy(_),D(_,V[0],V[1],V[2],V[3],0),_.copy(E),ge=F*.94*ve;for(let k=0;k<Vi;k++){let _e=k/Vi*Math.PI*2;T.copy(_).addScaledVector(p,Math.cos(_e)*ge*.92).addScaledVector(x,Math.sin(_e)*ge),R(Z+A*Vi+k,T,(k/Vi+.5)%1-.5,le,0,1)}continue}ee&&(ge*=1+.1*ki(l_(1-Math.abs((Y-(se-.08))/.08))));let Ie=0;for(let k=0;k<3;k++)Ie=Math.max(Ie,Math.exp(-(((le-Ee[k+1-1])/(.22*(k?.85:1)))**2)));for(let k=0;k<Vi;k++){let _e=k/Vi*Math.PI*2;T.copy(_).addScaledVector(p,Math.cos(_e)*ge*.93).addScaledVector(x,Math.sin(_e)*ge),R(Z+A*Vi+k,T,(k/Vi+.5)%1-.5,le,Ie,1)}}}}let J=ai(),ae=ai(),$=ai(),me=ai(),Se=ai(),ze=[0,0,0,0];function Ye(te,W,z,F,se,ve,he,Z){let le=te*dn+Da*Jr;J.set(0,0,0),ae.set(0,0,0);for(let ce=0;ce<4;ce++)J.add(W[ce]),ae.add(z[ce]);J.multiplyScalar(.25),ae.multiplyScalar(.25),me.copy(W[0]).sub(W[3]);let A=me.length()/2+ve*1.28;me.normalize(),Se.copy(z[0]).sub(z[3]);let Ee=Se.length()/2+.46;Se.normalize(),$.copy(F);let pe=$.distanceTo(ae)+ae.distanceTo(J)+.32,ge=0;for(let ce=0;ce<un;ce++){let Ae=ce/(un-1),q,ue,C;if(Ae<.3){let N=Ae/.3;_.copy($).addScaledVector(se,.7*(1-N)).lerp(ae,ki(N)*.55),q=.98+(Ee-.98)*ki(N)*.6,ue=.72+(.56-.72)*ki(N)}else if(Ae<.5){let N=(Ae-.3)/.2;b.copy($).lerp(ae,.55),_.copy(b).lerp(ae,ki(N)),q=.98+(Ee-.98)*.6+(Ee-(.98+(Ee-.98)*.6))*ki(N),ue=.56+(.5-.56)*ki(N)}else{let N=(Ae-.5)/.5;if(_.copy(ae).lerp(J,N),N>.9&&_.addScaledVector(E.copy(J).sub(ae).normalize(),(N-.9)*2.4),q=Ee+(A-Ee)*ki(N),ue=.5+(.42-.5)*ki(N),N>.92){let ne=(N-.92)/.08,Y=Math.sqrt(Math.max(0,1-ne*ne*.86));q*=.9+.1*Y,ue*=Y}}ce&&(ge+=_.distanceTo(b.copy(S))),S.copy(_),Ae<.5?m.copy(ae).sub($).normalize():m.copy(J).sub(ae).normalize(),U.copy(Z).addScaledVector(m,-Z.dot(m)).normalize(),x.copy(m).cross(U).normalize();let y=he;for(let N=0;N<4;N++)ze[N]=E.copy(W[N]).sub(J).dot(x);for(let N=0;N<Ua;N++){let ne=N/Ua*Math.PI*2,Y=Math.cos(ne),ee=Math.sin(ne),Ie=Math.sign(ee)*Math.abs(ee)**.62*q*y,k=Math.sign(Y)*Math.abs(Y)**.82*ue*y;if(Y>0&&Ae>.62){let _e=0;for(let qe=0;qe<4;qe++)_e=Math.max(_e,Math.exp(-(((Ie-ze[qe])/.24)**2)));k+=_e*.16*ki((Ae-.62)/.3)*y}T.copy(_).addScaledVector(x,Ie).addScaledVector(U,k),R(le+ce*Ua+N,T,q?Math.max(-1,Math.min(1,Ie/(q*y||1))):0,ge,pe,0)}}}function Q(){let te=(W,z,F)=>{for(let se=0;se<z;se++)for(let ve=0;ve<F;ve++){let he=W+se*F+ve,Z=W+se*F+(ve+1)%F,le=W+se*F+(ve+F-1)%F,A=W+Math.min(z-1,se+1)*F+ve,Ee=W+Math.max(0,se-1)*F+ve,pe=r[Z*3]-r[le*3],ge=r[Z*3+1]-r[le*3+1],ce=r[Z*3+2]-r[le*3+2],Ae=r[A*3]-r[Ee*3],q=r[A*3+1]-r[Ee*3+1],ue=r[A*3+2]-r[Ee*3+2],C=ge*ue-ce*q,y=ce*Ae-pe*ue,N=pe*q-ge*Ae,ne=Math.hypot(C,y,N);if(ne<1e-7){C=Ae,y=q,N=ue;let Y=Math.hypot(C,y,N)||1;C/=Y,y/=Y,N/=Y}else C/=ne,y/=ne,N/=ne;a[he*3]=C,a[he*3+1]=y,a[he*3+2]=N}};for(let W=0;W<Pl;W++){let z=W*dn;for(let F=0;F<Da;F++)te(z+F*Jr,Cl,Vi);te(z+Da*Jr,un,Ua)}}return{mesh:v,finger:oe,palm:Ye,commit(te){d.value=te==="full"?1:0,Q(),o.needsUpdate=!0,l.needsUpdate=!0,h.needsUpdate=!0,v.visible=!0},hide(){v.visible=!1}}}var au=(e,t,i)=>Math.max(t,Math.min(i,e)),gt=(e,t,i)=>e+(t-e)*i,ti=(e,t,i)=>{let r=au((i-e)/(t-e),0,1);return r*r*(3-2*r)};function Oa(e,t,i,r=30,a=9,n=new L(0,1,0)){let s=[],o=[],l=[],h=[],c=new L,u=new L,d=new L,f=new L,g=new L,v=new L,m=new L;for(let x=0;x<=r;x++){let _=x/r;c.copy(e(_)),u.copy(e(Math.max(0,_-.01))),d.copy(e(Math.min(1,_+.01))),f.copy(d).sub(u).normalize(),g.copy(n).addScaledVector(f,-n.dot(f)).normalize(),v.copy(f).cross(g).normalize();let[b,I]=t(_),E=i(_,c);for(let w=0;w<a;w++){let U=w/a*Math.PI*2,S=Math.cos(U),T=Math.sin(U);m.copy(g).multiplyScalar(S/b).addScaledVector(v,T/I).normalize(),s.push(c.x+g.x*S*b+v.x*T*I,c.y+g.y*S*b+v.y*T*I,c.z+g.z*S*b+v.z*T*I),o.push(m.x,m.y,m.z);let R=typeof E=="function"?E(m):E;l.push(R,R,R)}}for(let x=0;x<r;x++)for(let _=0;_<a;_++){let b=x*a+_,I=x*a+(_+1)%a;h.push(b,I,b+a,I,I+a,b+a)}let p=new qt;return p.setAttribute("position",new At(new Float32Array(s),3)),p.setAttribute("normal",new At(new Float32Array(o),3)),p.setAttribute("color",new At(new Float32Array(l),3)),p.setIndex(h),p}var ds=(e,t)=>{let i=e.index?e:El(e);Object.keys(i.attributes).forEach(n=>{n!=="position"&&n!=="normal"&&i.deleteAttribute(n)});let r=i.attributes.position,a=new Float32Array(r.count*3);for(let n=0;n<r.count;n++){let s=typeof t=="function"?t(r.getX(n),r.getY(n),r.getZ(n)):t;a[n*3]=a[n*3+1]=a[n*3+2]=s}return i.setAttribute("color",new At(a,3)),i},Fa=(e,t,i,r,a,n,s,o=0,l=0)=>{let h=new sn(1,16,12);return h.scale(r,a,n),l&&h.rotateX(l),o&&h.rotateZ(o),h.translate(e,t,i),h.computeVertexNormals(),ds(h,s)},Ll=[5.05,-.12,-.1];function c_(){let e=[];for(let n=0;n<7;n++){let s=n/6,o=gt(2.05,4,Math.sin(Math.min(1,s*1.25+.06)*Math.PI/2)),l=gt(1.35,2.55,Math.sin(Math.min(1,s*1.3+.05)*Math.PI/2)),h=.1-n*.92,c=1.05+n*.13;for(let u of[-1,1]){let d=v=>{let m=v*Math.PI*.955,p=ti(0,.8,v)*c-ti(.76,1,v)*(.22+n*.13);return new L(u*o*Math.sin(m)**.8+u*.1,h-p,-l*Math.cos(m)-.1)},f=v=>{let m=ti(0,.05,v),p=ti(.77,.83,v),x=Math.exp(-(((v-.79)/.025)**2))*.05;return[(.13+.11*ti(.05,.4,v))*gt(.55,1,m)*gt(1,.76,p)+x,.085*gt(1,1.25,p)+x]},g=(v,m)=>{let p=ti(-2.2,1.9,m.z);return x=>{let _=(x.x*m.x+x.z*(m.z+.1))/(Math.hypot(m.x,m.z+.1)||1);return gt(.1,1,p)*gt(.32,1,ti(-.5,.45,_))*gt(1,.74,ti(.77,.83,v))}};e.push(Oa(d,f,g,44,9))}}let t=(n,s,o,l)=>{let h=new Zi;return h.moveTo(-s,-o),h.quadraticCurveTo(0,-o-s*.7,s,-o),h.quadraticCurveTo(s*1.15,-o*.5,n,-.05),h.quadraticCurveTo(n*.8,.16,l,.1),h.quadraticCurveTo(0,-.12,-l,.1),h.quadraticCurveTo(-n*.8,.16,-n,-.05),h.quadraticCurveTo(-s*1.15,-o*.5,-s,-o),new nn(h,{depth:.12,bevelEnabled:!0,bevelSize:.1,bevelThickness:.1,bevelSegments:3,curveSegments:8})},i=t(.82,.4,.95,.42);i.rotateX(-.32),i.translate(0,-.5,1.28);let r=t(.38,.46,2.5,.2);r.rotateX(-.16),r.translate(0,-1.66,1.72),e.push(ds(i,.96),ds(r,.92),Fa(0,-4.4,2.18,.17,.4,.12,.8));for(let n of[-1,1]){e.push(Oa(l=>new L(n*gt(.55,4.75,l),-.52+.62*ti(0,.75,l)-.1*ti(.8,1,l),1.62+.36*Math.sin(l*Math.PI*1.15)-1.62*l*l),l=>{let h=Math.exp(-((l/.07)**2))*.12+Math.exp(-(((l-1)/.1)**2))*.1;return[.17+h+.03*Math.sin(l*9),.15+h*.8]},()=>1,28,10));let s=new Zi;s.moveTo(0,0),s.quadraticCurveTo(1.15,.5,2.3,.25),s.quadraticCurveTo(2.35,-.35,1.75,-1.1),s.quadraticCurveTo(1.2,-2.6,.5,-3.6),s.quadraticCurveTo(.05,-2.2,0,0);let o=new nn(s,{depth:.06,bevelEnabled:!0,bevelSize:.09,bevelThickness:.07,bevelSegments:2,curveSegments:8});if(n<0){o.scale(-1,1,1);let l=(o.toNonIndexed,o).attributes.position;for(let h=0;h<l.count;h+=3){let c=l.getX(h),u=l.getY(h),d=l.getZ(h);l.setXYZ(h,l.getX(h+1),l.getY(h+1),l.getZ(h+1)),l.setXYZ(h+1,c,u,d)}o.computeVertexNormals()}o.rotateY(n*.42),o.translate(n*2.35,-.35,-1.9),e.push(ds(o,(l,h,c)=>gt(.22,.6,ti(2.2,4.6,Math.abs(l))))),e.push(Oa(l=>new L(n*gt(3.3,5.05,l),gt(-.35,.26,ti(0,1,l)),gt(-1.95,-.1,l)),l=>[gt(.12,.3,l)*(1-.5*ti(.9,1,l)),gt(.1,.19,l)*(1-.5*ti(.9,1,l))],l=>gt(.35,.95,l),14,9))}for(let n=0;n<11;n++){let s=2.5-n*.74,o=n<5,l=o?-.75-.12*n+.1*Math.sin(n):-1.35,h=o?gt(.9,.5,n/5):.24,c=o?.5+n*.03:.66;e.push(Fa(0,s,l,c,.27,c*.78,h),Fa(0,s-.32,l,c*.74,.14,c*.6,h*.38)),e.push(Fa(-c*1.02,s-.06,l-.18,c*.5,.14,.2,h*.82,.24),Fa(c*1.02,s-.06,l-.18,c*.5,.14,.2,h*.82,-.24))}let a=Tl(e.map(n=>n.index?n:El(n)));return e.forEach(n=>n.dispose()),a}var u_=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},d_=(e,t,i,r,a,n,s=.3)=>Oa(o=>new L(e.x+t.x*r*o+i.x*a*(1.7*Math.sin(o*2.3)-.3)+(n*o*o+Math.sin(o*5.2+n*9)*.055)*r,e.y+t.y*r*o+i.y*a*(1.7*Math.sin(o*2.3)-.3),e.z+t.z*r*o+i.z*a*(1.7*Math.sin(o*2.3)-.3)),o=>{let l=Math.max(.003,a*Math.min(1,.5+o*2.2)*(1-o**1.9)**.85);return[l,l*.85]},(o,l)=>h=>gt(s,1,ti(.02,.55,o))*gt(.45,1,ti(-.35,.5,h.x*i.x+h.y*i.y+h.z*i.z)),14,8,new L(1,0,0)),p_=e=>{let t=Tl(e);return e.forEach(i=>i.dispose()),t};function f_(e){let t=()=>new ri({color:16184558,roughness:.82,metalness:0,envMap:e,envMapIntensity:.5,vertexColors:!0}),i=(m,p)=>{let x=Math.abs(m),_=m*1.36,b=gt(-1.1,-.36,x**2),I=gt(-1.92,-.92,x**1.4),E=Math.sin(Math.PI*Math.min(1,p*1.05))**.8,w=1-.34*p*p*(1-x*.5);return new L(Math.sin(_)*(.9+.08*E)*w,gt(b,I,p),.1+Math.cos(_)*(.74+.2*E-.16*p*p))},r=[];for(let m=6;m>=0;m--){let p=m/6,x=25-m*2;for(let _=0;_<x;_++){let b=u_(m*31+_*7+1),I=au(((_+.5+(m%2?.25:-.25))/x-.5)*2,-.98,.98),E=i(I,p),w=i(I,Math.min(1,p+.05)),U=i(Math.min(1,I+.05),p),S=w.sub(E.clone()).lengthSq()>1e-7?w.normalize():new L(0,-1,0);p>.97&&S.set(-I*.55,-1,.05).normalize();let T=U.sub(E).cross(S).normalize();T.z<0&&Math.abs(I)<.8&&T.negate();let R=gt(.8,1.1,b)*gt(.82,1.12,Math.sin(p*Math.PI))*(1-.3*Math.abs(I)**3);r.push(d_(E,S,T,.74*R,.098*R,(b-.5)*.55-I*.16,gt(.2,.4,b)))}}let a=[];for(let m=0;m<=12;m++){let p=(m/12-.5)*1.9,x=i(p,.35);a.push(Fa(x.x*.93,x.y,x.z*.93,.2,.36,.13,.26))}let n=[];for(let m of[-1,1])for(let p=0;p<4;p++){let x=p/3,_=new L(m*(.03+x*.07),-.74-x*.1,1.06-x*.03);n.push(Oa(b=>new L(_.x+m*(.62-x*.16)*b,_.y-(.12+x*.05)*Math.sin(b*2.6)+(.2-x*.13)*b*b,_.z-.34*b*b+.05*Math.sin(b*3.1)),b=>{let I=Math.max(.004,.115*Math.sin(Math.min(1,.2+b*.84)*Math.PI)**.7*(1-.3*b));return[I,I]},b=>gt(.55,1,ti(0,.45,b))*(1-x*.12),16,9))}let s=(m,p,x)=>{let _=Math.sin(m*127.1+p*311.7+x*74.7)*43758.5453;return _-Math.floor(_)},o=(m,p,x)=>{let _=Math.floor(m),b=Math.floor(p),I=Math.floor(x),E=R=>R*R*(3-2*R),w=E(m-_),U=E(p-b),S=E(x-I),T=(R,D,V)=>s(_+R,b+D,I+V);return gt(gt(gt(T(0,0,0),T(1,0,0),w),gt(T(0,1,0),T(1,1,0),w),U),gt(gt(T(0,0,1),T(1,0,1),w),gt(T(0,1,1),T(1,1,1),w),U),S)},l=(m,p,x)=>{let _=El(m.deleteAttribute("uv")&&m),b=_.attributes.position,I=_.attributes.normal,E=new Float32Array(b.count*3);for(let w=0;w<b.count;w++){let U=b.getX(w),S=b.getY(w),T=b.getZ(w),R=o(U*x+9,S*x+9,T*x+9)*.68+o(U*x*2.3+30,S*x*2.3,T*x*2.3+7)*.32;b.setXYZ(w,U+I.getX(w)*(R-.4)*p,S+I.getY(w)*(R-.4)*p,T+I.getZ(w)*(R-.4)*p),E[w*3]=E[w*3+1]=E[w*3+2]=gt(.42,1.04,ti(.22,.62,R))}return _.setAttribute("color",new At(E,3)),_.computeVertexNormals(),_},h=new Hc(1.1,.19,26,150);h.rotateX(Math.PI/2),h.scale(1.02,1.05,1.03),h.rotateX(-.09),h.translate(0,.62,-.06);let c=[l(h,.13,7)],u=[l(new sn(.27,40,30),.15,8)],d=m=>{let p=new Lt(p_(m),t());return p.frustumCulled=!1,p.castShadow=!0,p},f=new ri({color:10165019,roughness:.86,metalness:0,envMap:e,envMapIntensity:.55}),g=new Dc([[1.12,.6],[1.13,.78],[1.06,1.02],[.9,1.26],[.66,1.46],[.36,1.58],[.001,1.62]].map(([m,p])=>new Re(m,p)),40),v=Oa(m=>new L(-1.02*Math.sin(m*1.62)-.1*m,.2*Math.sin(m*3.1)-1.36*m**1.8,.22*m),m=>{let p=gt(.62,.1,m**.72)*(1+.05*Math.sin(m*24));return[p,p*.82]},()=>1,30,14,new L(0,0,1));return{beard:d([...r,...a]),moustache:d(n),brim:d(c),pom:d(u),cloth:f,crown:g,tail:v,pivot:[-.62,1.34,.1],tip:[-1.12,-1.34,.22],charcoal:new We(3158070)}}var za=new L(0,0,1),nu=new L(1,0,0),Yt=(e,t,i)=>Math.max(t,Math.min(i,e)),Ot=(e,t,i)=>e+(t-e)*i,pn=e=>e*e*(3-2*e),Il=e=>pn(Yt(e,0,1));function Nl(e,t=0){let i=new Ra;i.background=new We(526346);let r=(s,o,l,h,c,u)=>{let d=new Lt(new ui(s,o),new wr({color:new We(u,u,u),side:Xi}));d.position.set(l,h,c),d.lookAt(0,0,0),i.add(d)};r(10,2.4,0,7,4,9),r(1.6,8,-8,1,3,6),r(1,7,8,-1,4,3.4),r(8,1,0,-6,5,1.2),t&&r(14,10,0,1,10,t);let a=new il(e),n=a.fromScene(i,.025).texture;return a.dispose(),n}function su(e=256,t=3){let i=document.createElement("canvas");i.width=i.height=e;let r=i.getContext("2d"),a=r.createImageData(e,e);for(let s=0;s<a.data.length;s+=4){let o=120+Math.random()*90;a.data[s]=a.data[s+1]=a.data[s+2]=o,a.data[s+3]=255}r.putImageData(a,0,0);let n=new Bi(i);return n.wrapS=n.wrapT=yn,n.repeat.set(t,t),n}var gr=(e,t,i,r,a=0,n=0,s=0)=>(a&&e.rotateX(a),n&&e.rotateY(n),s&&e.rotateZ(s),e.translate(t,i,r),e),m_=e=>e.index?e.toNonIndexed():e,Ul=e=>{let t=e.map(m_);return t.forEach(i=>{Object.keys(i.attributes).forEach(r=>{r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r)})}),Tl(t)};function ps(e,t,i,r,a,n,s,o,l){return e.moveTo(t+n,i),e.lineTo(r-s,i),e.quadraticCurveTo(r,i,r,i+s),e.lineTo(r,a-o),e.quadraticCurveTo(r,a,r-o,a),e.lineTo(t+l,a),e.quadraticCurveTo(t,a,t,a-l),e.lineTo(t,i+n),e.quadraticCurveTo(t,i,t+n,i),e}function Dl(e,t,i,r=0,a=0){return ps(new Zi,r-e/2,a-t/2,r+e/2,a+t/2,i,i,i,i)}function g_(e,t,i,r=0,a=0){return ps(new Pr,r-e/2,a-t/2,r+e/2,a+t/2,i,i,i,i)}var Ji=18.7,Ki=10.3,fs=2.5,v_={x0:4.62,x1:8.95,y0:-2.55,y1:2.25,outer:1.85,inner:.28},Hi={w:7.9,h:4.9,y:-.15},ms={x:5.25,y:-.15},Ir=(e,t,i=0)=>{let{x0:r,x1:a,y0:n,y1:s,outer:o,inner:l}=v_,h=r-i,c=a+i,u=n-i,d=s+i,f=o+i*.6,g=l+i*.6,v=new e;return t<0?ps(v,-c,u,-h,d,f,g,g,f):ps(v,h,u,c,d,g,f,f,g)};function __(){let e=1024/Ji,t=564/Ki,i=1024/2048,r=x=>(x+Ji/2)*e,a=x=>(Ki/2-x)*t,n=()=>{let x=document.createElement("canvas");return x.width=1024,x.height=564,x},s=n(),o=n(),l=n(),h=s.getContext("2d"),c=o.getContext("2d"),u=l.getContext("2d"),d=x=>{let _=document.createElement("canvas");return _.width=_.height=6,x(_.getContext("2d")),_};h.fillStyle=h.createPattern(d(x=>{x.fillStyle="#050505",x.fillRect(0,0,6,6),x.fillStyle="#121212",x.fillRect(.5,.5,5,5),x.fillStyle="#1f1f1f",x.fillRect(.5,.5,5,1),x.fillRect(.5,.5,1,5)}),"repeat"),h.fillRect(0,0,1024,564),c.fillStyle=c.createPattern(d(x=>{x.fillStyle="#242424",x.fillRect(0,0,6,6),x.fillStyle="#c8c8c8",x.fillRect(1,1,4,4)}),"repeat"),c.fillRect(0,0,1024,564),u.fillStyle="#a8a8a8",u.fillRect(0,0,1024,564);let f=x=>{x.beginPath(),x.roundRect(r(-9.15),a(2.6),18.3*e,5.5*t,2.2*e),x.fill()};h.fillStyle="#0b0b0b",f(h),c.fillStyle="#808080",f(c),u.fillStyle="#5c5c5c",f(u);let g=3.5;h.fillStyle="#0e0e0e",h.fillRect(0,0,1024,a(g)),c.fillStyle="#909090",c.fillRect(0,0,1024,a(g)),u.fillStyle="#707070",u.fillRect(0,0,1024,a(g)),h.fillStyle="#050505",h.fillRect(0,a(g),1024,7*i),h.fillStyle="#242424",h.fillRect(0,a(g)-3*i,1024,3*i),c.fillStyle="#000",c.fillRect(0,a(g),1024,8*i);let v='"Inter Tight", Arial, sans-serif',m=(x,_)=>{x.fillStyle=_,x.font=`500 ${37*i}px ${v}`,x.textBaseline="middle","letterSpacing"in x&&(x.letterSpacing=`${4*i}px`),x.textAlign="right",x.fillText("INSERT THIS SIDE INTO RECORDER",r(-.75),a(4.35)),x.textAlign="left",x.fillText("DO NOT TOUCH THE TAPE INSIDE",r(.75),a(4.35)),x.beginPath(),x.moveTo(r(0),a(4.72)),x.lineTo(r(.34),a(4.05)),x.lineTo(r(-.34),a(4.05)),x.closePath(),x.fill()};m(h,"#3a3a3a"),m(c,"#f0f0f0");for(let x=0;x<240;x++){h.globalAlpha=.02+Math.random()*.05,h.strokeStyle="#fff",h.lineWidth=(.6+Math.random()*.9)*i*1.4;let _=Math.random()*1024,b=Math.random()*564,I=Math.random()*6.28,E=(10+Math.random()*120)*i;h.beginPath(),h.moveTo(_,b),h.lineTo(_+Math.cos(I)*E,b+Math.sin(I)*E),h.stroke()}for(let x=0;x<420;x++)h.globalAlpha=.05+Math.random()*.12,h.fillStyle="#b8b8b8",h.fillRect(Math.random()*1024,Math.random()*564,.6+Math.random(),.6+Math.random());h.globalAlpha=1;let p=(x,_)=>{let b=new Bi(x);return _&&(b.colorSpace=Et),b.anisotropy=8,b};return{map:p(s,!0),bump:p(o),rough:p(l)}}function x_(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#17120e",t.fillRect(0,0,256,256);for(let r=4;r<128;r+=1.5)t.strokeStyle=`rgba(255,255,255,${.012+Math.random()*.05})`,t.lineWidth=1,t.beginPath(),t.arc(128,128,r,0,6.2832),t.stroke();let i=new Bi(e);return i.colorSpace=Et,i}function ou(e){let t=fs/2,i=__(),r=new ri({map:i.map,bumpMap:i.bump,bumpScale:1.2,roughnessMap:i.rough,roughness:1,metalness:0,envMap:e,envMapIntensity:.95}),a=new ri({color:921102,roughness:.38,envMap:e,envMapIntensity:1,roughnessMap:su(256,5)}),n=new ri({color:789516,roughness:.24,envMap:e,envMapIntensity:1.25}),s=new ri({color:131586,roughness:.8,envMap:e,envMapIntensity:.12}),o=new ri({color:14868697,roughness:.46,envMap:e,envMapIntensity:.8}),l=new ri({map:x_(),roughness:.3,metalness:.62,envMap:e,envMapIntensity:1}),h=new Rv({color:9079434,roughness:.05,metalness:0,transparent:!0,opacity:.045,envMap:e,envMapIntensity:2.2,depthWrite:!1}),c=.3,u=gr(new Zc(Ji,Ki,fs-c,3,.14),0,0,-c/2),d=Dl(Ji-.06,Ki-.06,.2);d.holes.push(Ir(Pr,-1),Ir(Pr,1));let f=new nn(d,{depth:c-.03,bevelEnabled:!0,bevelSize:.025,bevelThickness:.03,bevelSegments:2,curveSegments:12}),g=f.attributes.position,v=f.attributes.uv;for(let R=0;R<g.count;R++)v.setXY(R,(g.getX(R)+Ji/2)/Ji,(g.getY(R)+Ki/2)/Ki);f.translate(0,0,t-c);let m=(R,D)=>{let V=R;return V.holes.push(D),new nn(V,{depth:.03,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:12})},p=[gr(m(Ir(Zi,-1,.16),Ir(Pr,-1)),0,0,t),gr(m(Ir(Zi,1,.16),Ir(Pr,1)),0,0,t),gr(m(Dl(Hi.w+.36,Hi.h+.36,.16,0,Hi.y),g_(Hi.w+.06,Hi.h+.06,.08,0,Hi.y)),0,0,t),gr(new Ar(Ji-.5,.09,.06),0,3.5,t+.02)],x=new Zi;x.absarc(0,0,.98,0,Math.PI*2,!1);let _=new Pr;_.absarc(0,0,.6,0,Math.PI*2,!0),x.holes.push(_);let b=[new nn(x,{depth:.1,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:28})];for(let R=0;R<6;R++){let D=R/6*Math.PI*2;b.push(gr(new Ar(.2,.44,.1),Math.cos(D)*.46,Math.sin(D)*.46,.05,0,0,D+Math.PI/2))}b.push(gr(new as(.06,.06,.08,12),0,0,.04,Math.PI/2));let I=new sv(1,56),E=Ul([new vl(Ir(Zi,-1),12),new vl(Ir(Zi,1),12)]);E.translate(0,0,t+.012);let w=Dl(Hi.w,Hi.h,.06,0,0),U=new vl(w,6),S=U.attributes.position,T=U.attributes.uv;for(let R=0;R<S.count;R++)T.setXY(R,S.getX(R)/Hi.w+.5,S.getY(R)/Hi.h+.5);return{FRONT:t,WALL:c,env:e,body:u,plastic:a,slab:f,front:r,lips:Ul(p),gloss:n,floor:gr(new ui(Ji-.4,Ki-.4),0,0,t-c+.004),cavity:s,hub:Ul(b),white:o,pack:I,packMat:l,glassGeo:E,glass:h,labelGeo:U,spineGeo:gr(new ui(16.6,1.72),0,-Ki/2-.006,-.08,Math.PI/2),stickerGeo:new ui(1,1),hit:new Ar(Ji,Ki,fs)}}var y_=[{x:-7.1,y:3.46,size:3.7,turn:-.13,over:!0},{x:7.1,y:3.46,size:3.7,turn:.11,over:!0},{x:3.3,y:-3.84,size:2.42,turn:-.2}],lu=e=>{let t=document.createElement("canvas");t.width=t.height=1;let i=t.getContext("2d");i.fillStyle=e,i.fillRect(0,0,1,1);let r=new Bi(t);return r.colorSpace=Et,r},Nr=lu("#ffffff"),hu=lu("rgba(0,0,0,0)");function cu(e,t=0){let i=new fr,r=(h,c)=>{let u=new Lt(h,c);return i.add(u),u};r(e.body,e.plastic),r(e.floor,e.cavity),r(e.slab,e.front),r(e.lips,e.gloss);let a=[-ms.x,ms.x].map(h=>{let c=r(e.pack,e.packMat);c.position.set(h,ms.y,e.FRONT-e.WALL+.012);let u=r(e.hub,e.white);return u.position.set(h,ms.y,e.FRONT-e.WALL+.02),{pack:c,hub:u}});r(e.glassGeo,e.glass);let n=()=>new ri({map:Nr,emissiveMap:Nr,color:14079180,emissive:16777215,emissiveIntensity:.1,roughness:.84,envMap:e.env,envMapIntensity:.3,alphaTest:.5}),s=r(e.labelGeo,n());s.position.set(0,Hi.y,e.FRONT+.008),s.rotation.z=t;let o=r(e.spineGeo,n()),l=y_.map((h,c)=>{let u=r(e.stickerGeo,new ri({map:hu,emissiveMap:hu,color:16777215,emissive:16777215,emissiveIntensity:.42,roughness:.36,envMap:e.env,envMapIntensity:.75,alphaTest:.5}));return u.position.set(h.x+t*3,h.y-t*2,e.FRONT+(h.over?.085:.03)+c*.004),u.scale.setScalar(h.size),u.rotation.z=h.turn+t*9,u});return{group:i,reels:a,label:s,spine:o,stickers:l}}function uu(e){let t=document.createElement("canvas");t.width=t.height=12;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0,12,12);let r=i.getImageData(0,0,12,12).data,a=0,n=[16,16,16];for(let l=0;l<r.length;l+=4){let h=r[l],c=r[l+1],u=r[l+2],d=Math.max(h,c,u),f=Math.min(h,c,u),g=d-f;g>a&&d>50&&(a=g,n=[h,c,u])}if(a<60)return"#141414";let s=Math.max(...n),o=135/s;return`rgb(${n.map(l=>Math.round(l*o)).join(",")})`}function du(e,t,i){for(let r=0;r<700;r++)e.globalAlpha=.03+Math.random()*.07,e.fillStyle=Math.random()<.5?"#6d6a62":"#ffffff",e.fillRect(Math.random()*t,Math.random()*i,1+Math.random()*3,1+Math.random()*2);e.globalAlpha=1}function pu(e,t,i,r,a){let n=i;for(e.font=`400 ${n}px ${a}`;e.measureText(t).width>r&&n>14;)n-=2,e.font=`400 ${n}px ${a}`;return n}var fn=(e,t=8)=>{let i=new Bi(e);return i.colorSpace=Et,i.anisotropy=t,i};function gs(e,t){if(e.width<=t)return e;let i=document.createElement("canvas");i.width=t,i.height=Math.max(1,Math.round(e.height*t/e.width));let r=i.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,i.width,i.height),i}function M_(e,t,i){return fn(fu(e,t,i))}function fu(e,t,i){let r=document.createElement("canvas");r.width=790,r.height=490;let a=r.getContext("2d");a.fillStyle="#e8e6df",a.fillRect(0,0,790,490);let n=getComputedStyle(document.body).fontFamily;if(e){let l=e.naturalWidth/e.naturalHeight,h=746/268,c=l>h?e.naturalHeight*h:e.naturalWidth,u=l>h?e.naturalHeight:e.naturalWidth/h;a.save(),a.translate(790/2,22+268/2),a.rotate(-.006),a.drawImage(e,(e.naturalWidth-c)/2,(e.naturalHeight-u)/2,c,u,-746/2,-268/2,746,268),a.restore()}a.strokeStyle="#a8a59c",a.lineWidth=2,[352,414].forEach(l=>{a.beginPath(),a.moveTo(24,l),a.lineTo(766,l),a.stroke()});let s='"DT Punk", cursive';a.fillStyle=i;let o=pu(a,t.name.toUpperCase(),66,640,s);return a.save(),a.translate(30,402),a.rotate(-.012),a.font=`400 ${o}px ${s}`,a.textBaseline="alphabetic",a.fillText(t.name.toUpperCase(),0,0),a.restore(),a.font=`400 ${Math.min(o,56)}px ${s}`,a.textAlign="right",a.fillText(t.code,762,402),a.textAlign="left",a.fillStyle="#3c3a35",a.font=`500 21px ${n}`,a.textBaseline="middle",["SP","LP","EP"].forEach((l,h)=>{let c=30+h*104;a.strokeStyle="#3c3a35",a.lineWidth=2,a.strokeRect(c,440,22,22),a.fillText(l,c+32,452)}),a.strokeStyle=i,a.lineWidth=5,a.lineCap="round",a.beginPath(),a.moveTo(26,436),a.lineTo(56,466),a.moveTo(56,436),a.lineTo(26,466),a.stroke(),a.fillStyle="#3c3a35",a.textAlign="right",a.fillText(t.kind,762,452),a.textAlign="left",du(a,790,490),a.globalCompositeOperation="destination-out",a.beginPath(),a.moveTo(790,490),a.lineTo(764,490),a.lineTo(776,481),a.lineTo(790,460),a.closePath(),a.fill(),a.globalCompositeOperation="source-over",r}function S_(e,t){return fn(mu(e,t))}function mu(e,t){let i=document.createElement("canvas");i.width=1660,i.height=172;let r=i.getContext("2d");r.fillStyle="#e8e6df",r.fillRect(0,0,1660,172),r.fillStyle="#121212",r.fillRect(0,0,150,172);let a=getComputedStyle(document.body).fontFamily,n='"DT Punk", cursive';r.fillStyle="#efefe9",r.textBaseline="middle",r.font='400 92px "DT Punk", cursive',r.textAlign="center",r.fillText(e.code,75,172/2+6),r.textAlign="left",r.strokeStyle="#b6b3aa",r.lineWidth=2,r.beginPath(),r.moveTo(176,138),r.lineTo(1420,138),r.stroke(),r.fillStyle=t;let s=pu(r,e.name.toUpperCase(),112,1210,n);return r.font=`400 ${s}px ${n}`,r.fillText(e.name.toUpperCase(),186,172/2+2),r.fillStyle="#3c3a35",r.font=`500 30px ${a}`,r.textAlign="right",r.fillText(e.kind,1630,172/2-22),r.font=`500 24px ${a}`,r.fillText("TRBN \xB7 SP 120",1630,172/2+24),du(r,1660,172),i}var gu="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",vu=`precision highp float;varying vec2 vUv;uniform sampler2D map;uniform float time;uniform float glitch;uniform float power;uniform float bend;uniform float light;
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
}`,_u="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.9999,1.);}",b_=`precision highp float;varying vec2 vUv;uniform sampler2D a;uniform sampler2D b;uniform float fade;uniform float time;uniform vec2 focus;uniform float light;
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
}`,T_=`precision highp float;varying vec2 vUv;uniform sampler2D a;uniform sampler2D b;uniform float roll;uniform float dir;uniform float speed;uniform float time;uniform float sheen;uniform float show;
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
}`,xu=`attribute vec3 seed;uniform float time;uniform float flow;uniform float px;varying float v;
void main(){
 vec3 p=position;
 p.z=mod(p.z+flow+time*(.18+seed.x*.2),36.)-17.;
 p.x+=sin(time*(.1+seed.y*.13)+seed.x*6.28)*.9;
 p.y+=sin(time*(.08+seed.z*.11)+seed.y*6.28)*.7;
 vec4 q=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*q;
 v=(.3+.7*pow(.5+.5*sin(time*(.35+seed.z*.6)+seed.x*40.),2.))*smoothstep(-17.,-11.,p.z)*smoothstep(19.,12.,p.z);
 gl_PointSize=clamp((.035+.06*seed.y*seed.y)*px/-q.z,1.,7.);
}`,yu="precision mediump float;varying float v;uniform vec3 tint;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.08,length(q));gl_FragColor=vec4(tint*a*v,1.);}",E_=[[0,0],[.55,0],[.92,.03],[1,.09],[.82,.2],[.6,.33],[.52,.5],[.56,.68],[.74,.84],[.84,.93],[.62,.995],[0,1]],w_=[[0,0],[.55,0],[.92,.04],[1,.11],[.8,.27],[.62,.5],[.6,.68],[.72,.82],[.7,.93],[.42,.995],[0,1]],vs=e=>new Dc(e.map(([t,i])=>new Re(Math.max(.001,t),i)),14);function A_(){let e=document.createElement("canvas");e.width=128,e.height=64;let t=e.getContext("2d");t.fillStyle="rgba(0,0,0,.075)";for(let i=0;i<16;i++){let r=16-i;t.beginPath(),t.roundRect(26-r,26-r,76+r*2,12+r*2,6+r),t.fill()}return new Bi(e)}var kt=1,Mu=.5,Su=[{k:[1.32,.42],phi:.4,L:[1.62,1.06,.78],r:.29,base:[3.07,-2.34,-.75]},{k:[1.24,-.16],phi:.33,L:[1.78,1.16,.8],r:.3,base:[2.83,-2.52,-.75]},{k:[1.08,-.72],phi:.26,L:[1.62,1.08,.78],r:.28,base:[2.59,-2.7,-.75]},{k:[.86,-1.22],phi:.17,L:[1.24,.82,.66],r:.25,base:[2.35,-2.88,-.75]}],R_=[[2.2,-2.4,-.8],[.75,-1.55,-1.05],[-.7,-1.15,-.95],[-1.7,-.9,-.8]],C_=[[3.34,-2.65,-.85],[3.08,-2.84,-.85],[2.82,-3.02,-.85],[2.56,-3.21,-.85],[3.52,-3.08,-1],[3.31,-3.23,-1],[3.11,-3.37,-1],[2.9,-3.52,-1]],Ai=[3.45,-3.62,-1.2],P_=[[.36,.26,.6],[-.36,-.26,.52]],Ur=7.2,Ba=[Ai[0]+Ur*.24,Ai[1]-Ur*.8,Ai[2]-Ur*.55],L_=-6.8,Ol=2.6,I_=1,Fl=[-8.2,-1.6],Ri=[-.2404,.9707],N_=[[0,0],[.5,0],[.72,.012],[.78,.03],[.7,.06],[.58,.1],[.5,.17],[.46,.3],[.44,.55],[.48,.76],[.6,.87],[.88,.94],[1,.975],[.7,1],[0,1]],ii={wrist:[3.5,-2.1,.75],knuckle:[[-.94,2.56],[-.31,2.74],[.31,2.64],[.9,2.36]],spread:[-.2,-.06,.07,.22],base:[[-.52,.78],[-.17,.84],[.17,.82],[.52,.74]],carpal:[[-.62,.5],[-.21,.56],[.21,.55],[.62,.48],[-.56,.08],[-.19,.12],[.19,.11],[.56,.06]],thumb:[[-.72,.5],[-1.62,1.16],[-2.4,1.78],[-2.86,2.42]]};function bu(e){let t=document.createElement("canvas");t.width=t.height=24;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0,24,24);let r=i.getImageData(0,0,24,24).data,a=Array.from({length:12},()=>[0,0,0,0]),n=0;for(let c=0;c<r.length;c+=4){let u=r[c],d=r[c+1],f=r[c+2],g=Math.max(u,d,f),v=Math.min(u,d,f),m=g-v;if(n+=1,m<40)continue;let p=g===u?(d-f)/m%6:g===d?(f-u)/m+2:(u-d)/m+4;p<0&&(p+=6);let x=a[Math.floor(p*2)%12],_=m*g;x[0]+=u*_,x[1]+=d*_,x[2]+=f*_,x[3]+=_}let s=a.reduce((c,u)=>u[3]>c[3]?u:c);if(s[3]<n*2600)return null;let o=s.slice(0,3).map(c=>c/s[3]),l=Math.max(...o),h=Math.min(...o);return o.map(c=>Math.max(0,Math.min(1,(c-h*.55)/(l-h*.55))))}var U_={portfolio:{glove:"cut",studs:!0,cuff:"spikes",rings:[0,2]},airtexno:{glove:"cut",cuff:"studs"},wave:{cuff:"spikes",rings:[1]},"concept-undo-studio":{glove:"full"},sabsus:{rings:[0,1,2,3]},basepoint:{band:!0},sunfreaks:{beads:2},"root-framer":{beads:1},janna:{beads:1},wallet:{tie:!0},mortgage:{charm:"key"},"concept-al-futtaim-themes":{charm:"fob"},template:{charm:"cassette"},"street-observations":{charm:"film"},"sabsus-platform":{charm:"tag"}},D_=[[0,0],[.62,.01],[.93,.05],[1,.14],[1,.82],[.94,.93],[.66,.99],[0,1]],_s=new We(1052692),$i=new We(15263982),Qi=new We(7171446),xs=new We(15328988);function Tu(e,t=null){let i={value:0},r={value:0},a={value:new We(0,0,0)},n=new We(0,0,0),s=new ri({color:15328470,roughness:.52,metalness:0,envMap:e,envMapIntensity:.42}),o=xe=>Te=>{Te.uniforms.uTime=i,Te.uniforms.uRim={value:xe},Te.uniforms.uPaper=r,Te.uniforms.uGlow=a,Te.vertexShader=Te.vertexShader.replace("#include <common>",`#include <common>
varying float vBoneY;`).replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_INSTANCING
 vBoneY = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;
#else
 vBoneY = (modelMatrix * vec4(transformed, 1.)).y;
#endif`),Te.fragmentShader=Te.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)};s.onBeforeCompile=o(.4);let l=new fr,h=new Cr(vs(E_),s,28),c=new Cr(vs(w_),s,10),u=new Cr(new sn(1,16,12),s,20),d=new Cr(new ui(1,1),new wr({map:A_(),transparent:!0,depthWrite:!1,fog:!1,opacity:.8}),48);d.renderOrder=2,d.visible=!t;let f=new Cr(vs(N_),s,6);[h,c,u,d,f].forEach(xe=>{xe.frustumCulled=!1,l.add(xe)});let g=s.clone();g.vertexColors=!0,g.onBeforeCompile=o(.34);let v=new Lt(c_(),g);v.frustumCulled=!1,v.matrixAutoUpdate=!1,l.add(v);let m=h_(e,o);l.add(m.mesh);let p=Array.from({length:4},()=>new L),x=Array.from({length:4},()=>new L),_=Array.from({length:5},()=>new L),b=new ri({color:16777215,roughness:.56,metalness:0,envMap:e,envMapIntensity:.8}),I=new ri({color:16777215,roughness:.22,metalness:1,envMap:e,envMapIntensity:1.6});b.onBeforeCompile=o(.07),I.onBeforeCompile=o(.16);let E=new Hc(1,.18,8,26),w=new sn(1,12,10),U=new Zc(1,1,1,2,.12),S={},T={stall:[vs(D_),b,60],band:[new as(1,1,1,30),b,4],bead:[w,b,60],tie:[E,b,4],block:[U,b,8],spike:[new ov(1,1,10).translate(0,.5,0),I,44],loop:[E,I,30],pin:[w,I,16],plate:[U,I,10],sleeve:[new as(1,1,1,22),I,8]};Object.entries(T).forEach(([xe,[Te,$e,M]])=>{let P=new Cr(Te,$e,M);P.setColorAt(0,$i),P.count=0,P.visible=!1,P.frustumCulled=!1,P.userData.most=M,S[xe]=P,l.add(P)});let R={},D=(xe,Te,$e,M,P,H,j)=>{let O=S[xe],de=R[xe]||0;de>=O.userData.most||(me.set(M,P,H),O.setMatrixAt(de,J.compose(Te,$e,me)),O.setColorAt(de,j),R[xe]=de+1)},V=new ft,K=new ft,oe=new ft,J=new ft,ae=new Di,$=new L,me=new L,Se=new L,ze=new L(0,1,0),Ye=(xe,Te,$e,M,P)=>{Se.copy(M).sub($e);let H=Se.length();Se.divideScalar(H),ae.setFromUnitVectors(ze,Se),$.copy($e).addScaledVector(Se,H*.025),me.set(P,H*.95,P*.9),xe.setMatrixAt(Te,J.compose($,ae,me))},Q=(xe,Te,$e,M)=>{Se.copy($e).sub(Te);let P=Se.length();ae.setFromUnitVectors(ze,Se.divideScalar(P)),me.set(M,P,M*.9),f.setMatrixAt(xe,J.compose(Te,ae,me))},te=()=>{Le=Math.random()<.5?0:1,Ve=0},W=(xe,Te,$e)=>{ae.identity(),me.set($e,$e*1.2,$e*.82),u.setMatrixAt(xe,J.compose(Te,ae,me))},z=(xe,Te,$e,M)=>{if(t)return;let P=Te.x+Te.z*.3,H=Te.y-Te.z*.72,j=$e.x+$e.z*.3,O=$e.y-$e.z*.72,de=j-P,Ce=O-H,Be=Math.hypot(de,Ce);ae.setFromAxisAngle(za,Math.atan2(Ce,de)),$.set((P+j)/2,(H+O)/2,.022),me.set(Be*1.68,M,1),d.setMatrixAt(xe,J.compose($,ae,me))},F=[new L,new L,new L,new L],se=new L,ve=new L,he=new L,Z=new L,le=new L,A=new L,Ee=new L,pe=new L,ge=new L,ce=new L,Ae=new L,q=new Di,ue=new Di,C=new Di().setFromAxisAngle(ze,Math.PI/2),y=new We(15328988),N=new We(15328988),ne=(xe,Te,$e,M,P)=>{Se.copy($e).sub(Te);let H=Se.length();H<1e-4||(q.setFromUnitVectors(ze,Se.divideScalar(H)),D(xe,Te,q,M,H,M,P))},Y=0,ee=(xe,Te,$e,M,P,H,j,O)=>{let de=1.65*Y;A.set(Te*de,$e*de,M*de).applyQuaternion(ue).add(le),D(xe,A,ue,P*de,H*de,j*de,O)},Ie={key(){return ee("loop",0,-.42,0,.36,.36,.46,Qi),ee("plate",0,-1.36,0,.17,1.3,.09,Qi),ee("plate",.15,-1.84,0,.2,.13,.08,Qi),ee("plate",.13,-1.58,0,.15,.12,.08,Qi),2},fob(){return ee("plate",0,-.86,0,.86,1.28,.2,$i),ee("block",0,-.86,.04,.72,1.14,.24,_s),ee("pin",0,-.62,.17,.15,.15,.05,$i),ee("pin",0,-1.02,.17,.15,.15,.05,$i),1.5},cassette(){return ee("block",0,-.62,0,1.3,.86,.17,_s),ee("block",0,-.44,.09,1.06,.28,.02,y),ee("loop",-.3,-.78,.1,.13,.13,.06,Qi),ee("loop",.3,-.78,.1,.13,.13,.06,Qi),1.1},film(){return ee("block",0,-.62,0,.7,.92,.7,y),ee("plate",0,-.13,0,.78,.1,.78,$i),ee("plate",0,-1.11,0,.78,.1,.78,$i),ee("block",.46,-.68,0,.34,.5,.03,y),1.2},tag(){return ee("plate",0,-.8,0,.84,1.16,.07,Qi),ee("block",0,-.9,.05,.62,.4,.02,_s),1.4}},k={upper:null,jaw:null,eyes:null,hinge:new L,yaw:0,pitch:0,roll:0,vy:0,vp:0,vr:0,notice:0,wide:0,duck:0,open:0,bite:0,blink:0,nextBlink:2600,glance:0,nextGlance:5e3,gaze:0,gazeY:0},_e=null,qe=!1,we=0,Ue=0,rt=!0,Ze=s.clone();Ze.vertexColors=!0,Ze.onBeforeCompile=o(.36);try{let xe=new Worker("/skull-model.js?v=2");xe.onmessage=({data:Te})=>{xe.terminate();let $e=M=>{let P=new qt,H=new Float32Array(M.occ.length*3);M.occ.forEach((O,de)=>{H[de*3]=H[de*3+1]=H[de*3+2]=.1+.9*O*O}),P.setAttribute("position",new At(M.position,3)),P.setAttribute("normal",new At(M.normal,3)),P.setAttribute("color",new At(H,3)),P.setIndex(new At(M.index,1));let j=new Cr(P,Ze,1);return j.frustumCulled=!1,j.castShadow=j.receiveShadow=!0,l.add(j),j};if(k.hinge.fromArray(Te.hinge),k.upper=$e(Te.upper),k.jaw=$e(Te.jaw),k.eyes=new Cr(new sn(1,12,10),new wr({color:16777215,fog:!1}),2),k.eyes.frustumCulled=!1,l.add(k.eyes),window.trbnCharacter?.name==="santa"){let M=f_(e);M.cloth.onBeforeCompile=o(.22);let P=H=>{let j=new Lt(H,M.cloth);return j.castShadow=j.receiveShadow=!0,j.frustumCulled=!1,j};_e={...M,crown:P(M.crown),tail:P(M.tail),all:[]},_e.all=[_e.beard,_e.moustache,_e.brim,_e.pom,_e.crown,_e.tail],_e.wool=[_e.beard,_e.moustache,_e.brim,_e.pom].map(H=>H.material),_e.wool.forEach(H=>{H.onBeforeCompile=o(.2)}),_e.all.forEach(H=>{H.matrixAutoUpdate=!1,H.receiveShadow=!0,H.visible=!1,l.add(H)}),ot.theme(r.value)}},xe.postMessage({}),xe.onerror=()=>{rt=!1}}catch{rt=!1}let De=null,Pe=null,et=1,ct=0,G=0,be=0,B=7,X=5,ie=0,fe=!1,Le=-1,Ve=0,tt=0,He=0,Rt=13,Nt={half:7,tall:5},re=new L,ye=-1,Me=0,Ne=0,at=new ft,it=new L,vt=new Di,st=new L,mt=new ft;[h,c,u,f,v,m.mesh,...Object.values(S)].forEach(xe=>{xe.castShadow=xe.receiveShadow=!0});let ot={group:l,get tilt(){return Le<0?0:(Le?-1:1)*tt},wave(xe=Math.random()<.5?0:1){Le<0&&(Le=xe,Ve=0)},place(xe,Te,$e){Nt.half=xe,Nt.tall=Te,$e&&(Rt=$e),fe||(fe=!0,B=xe,X=Te)},theme(xe){r.value=xe;for(let Te of[s,Ze,g])Te.color.set(xe?3816e3:15328470),Te.envMapIntensity=xe?.5:.42;t&&(g.color.multiplyScalar(xe?1.5:.2),xe&&s.color.set(11119022)),_e?.wool.forEach(Te=>{Te.color.set(xe?12171709:16184558)})},drum(xe=Math.random()<.5?0:1){ye<0&&(ye=xe,Me=0)},get complete(){return!!k.upper||!rt},tint(xe){qe=!!xe,xe?(y.setRGB(xe[0],xe[1],xe[2],Et),n.setRGB(xe[0],xe[1],xe[2],Et)):n.setRGB(.42,.42,.44)},dress(xe,Te){let $e=U_[xe]||null;Te?N.setRGB(Te[0],Te[1],Te[2],Et):N.copy(xs),$e!==De&&(De=$e,G+=.9),qe=!!Te,Te?n.setRGB(Te[0],Te[1],Te[2],Et):n.setRGB(.42,.42,.44),k.bite=k.notice=k.wide=1,Ue+=(Math.random()<.5?-1:1)*3.2},update(xe,Te,$e,M=0,P=0){let H=1-Math.exp(-Te/180);B+=(Nt.half-B)*H,X+=(Nt.tall-X)*H,ie+=(Math.min(1,$e*20)-ie)*(1-Math.exp(-Te/140)),i.value=xe/1e3;let j=0,O=0,de=0,Ce=0;Pe!==De?(et=Math.max(0,et-Te/110),et||(Pe=De,y.copy(N))):et=Math.min(1,et+Te/260);let Be=et-1;Y=Pe?Math.max(0,1+2.7*Be*Be*Be+1.7*Be*Be):0,Object.keys(R).forEach(_t=>{R[_t]=0});let Oe=Pe&&(Pe.cuff||Pe.beads||Pe.tie||Pe.band);if(be+=((Oe?1.25:Pe?.charm?.9:0)-be)*(1-Math.exp(-Te/320)),G+=(-ct*26-G*2.4+ie*2.2*Math.sin(xe*.012))*(Te/1e3),ct+=G*(Te/1e3),He||(He=xe+12e3+Math.random()*16e3),!t&&Le<0&&xe>He&&$e<.01&&te(),Le>=0){Ve+=Te;let _t=Yt(Ve/640,0,1),lt=Yt((3500-Ve)/640,0,1);tt=pn(Math.min(_t,lt)),Ve>3500&&(Le=-1,tt=0,He=xe+24e3+Math.random()*42e3)}a.value.lerp(n,1-Math.exp(-Te/420)),Ne||(Ne=xe+6500+Math.random()*6e3),ye<0&&Le<0&&xe>Ne&&$e<.01&&(ye=Math.random()<.5?0:1,Me=0),ye>=0&&(Me+=Te,(Me>1500||$e>.02)&&(ye=-1,Ne=xe+11e3+Math.random()*15e3));let Je=Math.sin(xe*.00125);k.duck+=(ie*.42-k.duck)*(1-Math.exp(-Te/160));let ke=(t?t.head:Math.max(-10.9,-X*1.16-.1*Ol-.2-I_))-k.duck,Qe=ke-1.38*Ol,ut=t?t.body:L_,yt=Le<0?0:(Le?1:-1)*tt;it.set(Math.sin(xe*37e-5)*.05,Qe-.28+Je*.05+k.duck*.35,ut-.35),vt.setFromAxisAngle(ze,k.yaw*.2-yt*.08).multiply(q.setFromAxisAngle(za,yt*.055+k.roll*.3)).multiply(ue.setFromAxisAngle(nu,.05+Je*.006)),st.set(1+Je*.006,1,1+Je*.022),v.matrix.compose(it,vt,st);let bt=.06+Math.sin(xe*.0105)*.14,Ut=bt+Math.sin(xe*.0105-.8)*.18,Ct=Math.cos(Ut),je=Math.sin(Ut);if([-1,1].forEach((_t,lt)=>{let Mt=_t*B,Ci=t?t.grip[lt].y:-X*(lt?.2:.1)+Math.sin(xe*7e-4+lt*2)*.05,Ht=t?(Ke,nt,pt,Tt)=>{let zt=t.grip[lt],li=nt-1.1,Li=pt+.3,Mi=1.1+li*t.cos+Li*t.sin+t.shift,Wi=-.3-li*t.sin+Li*t.cos,Si=_t*(Mi*zt.cos-Tt*zt.sin)*kt,tr=Wi*kt,ir=Math.cos(zt.roll),rr=Math.sin(zt.roll);return Ke.set(zt.x+Si*ir-tr*rr,Ci+Si*rr+tr*ir,zt.z+(Mi*zt.sin+Tt*zt.cos)*kt)}:(Ke,nt,pt,Tt)=>Ke.set(Mt+_t*nt*kt,Ci+be+pt*kt,Tt),Wt=lt===Le?tt:0,St=Yt(Rt-B-4,-1.6,ii.wrist[0])-.41,ni=St+Ur*.944*Math.sin(bt),Pi=Fl[0]+Ur*.944*Math.cos(bt),Xt=(Ke,nt)=>ni+Ke*Ct+nt*je,di=(Ke,nt)=>Pi-Ke*je+nt*Ct,gi=Ai[0]+(ni-Ai[0])*Wt,er=Ai[1]+(Pi-Ai[1])*Wt,Vl=Ai[2]+(ii.wrist[2]-Ai[2])*Wt,kl=Math.PI*Wt,gn=Math.cos(kl),bs=Math.sin(kl),vn=(Ke,nt,pt,Tt)=>{let zt=(Ri[0]*nt+Ri[1]*pt)*(1-gn);return Ke.set(_t*(nt*gn+Ri[1]*Tt*bs+Ri[0]*zt),pt*gn-Ri[0]*Tt*bs+Ri[1]*zt,Tt*gn+(Ri[0]*pt-Ri[1]*nt)*bs)};vn(Ae,0,0,1);let Ts=(Ke,nt,pt,Tt,zt,li,Li)=>{if(!Wt)return Ht(Ke,nt,pt,Tt);let Mi=zt-ni,Wi=li-Pi,Si=Li-ii.wrist[2],tr=2*(Ri[0]*Mi+Ri[1]*Wi),ir=nt-Ai[0],rr=pt-Ai[1],Kr=Tt-Ai[2];return vn(ce,ir+(Ri[0]*tr-Mi-ir)*Wt,rr+(Ri[1]*tr-Wi-rr)*Wt,Kr+(-Si-Kr)*Wt),Ht(Ke,gi,er,Vl).add(ce)},Es=(Ke,nt,pt,Tt,zt)=>Ts(Ke,nt[0],nt[1],nt[2],Xt(pt,Tt),di(pt,Tt),zt);Su.forEach((Ke,nt)=>{let pt=Math.sin(xe*.0013+nt*1.3+lt*2.4)*.012-ie*(t?-.16-nt*.03:.07),Tt=Math.cos(Ke.phi),zt=Math.sin(Ke.phi),li=!t&&lt===1&&nt>=2,Li=lt===ye&&!li?Math.max(0,Math.sin((Me-(3-nt)*85)*.0137))**1.5*Il(Me/160)*Il((1400-Me)/220):0,Mi=li?[.12,-.98,-1.1,-.86]:[.52+pt*.4,1.2+pt+Li*.16,.92+pt*1.3+Li*.46,.3+pt*.4+Li*.66],Wi=Ke.k[0],Si=Ke.k[1],tr=Ut+ii.spread[nt],ir=Xt(ii.knuckle[nt][0],ii.knuckle[nt][1]),rr=di(ii.knuckle[nt][0],ii.knuckle[nt][1]),Kr=ii.wrist[2]+.06;Ts(F[0],Wi,Si,Mi[0],ir,rr,Kr);let Hl=Wi,Gl=Si,Wl=Mi[0];for(let Bt=0;Bt<3;Bt++){let As=Mi[Bt+1]-Mi[Bt],Xl=Math.sqrt(Math.max(.03,Ke.L[Bt]*Ke.L[Bt]-As*As)),jl=Wi-Xl*Tt,Yl=Si+Xl*zt;if(Bt===0){let ql=Hl/(Hl-jl);Gl=Si+(Yl-Si)*ql,Wl=Mi[0]+As*ql}Wi=jl,Si=Yl,ir+=Math.sin(tr)*Ke.L[Bt],rr+=Math.cos(tr)*Ke.L[Bt],Kr+=.14*(Bt+1)*(.5+Bt*.25),tr+=.05,Ts(F[Bt+1],Wi,Si,Mi[Bt+1],ir,rr,Kr)}if(Ht(ve,0,Gl,Wl),Ye(h,j++,F[0],F[1],Ke.r*kt),Ye(h,j++,F[1],F[2],Ke.r*.86*kt),Ye(c,O++,F[2],F[3],Ke.r*.8*kt),Es(se,Ke.base,ii.base[nt][0],ii.base[nt][1],ii.wrist[2]),Ye(h,j++,se,F[0],.34*kt),Pe){if(Pe.glove){p[nt].copy(F[0]),x[nt].copy(se),_[0].copy(se).lerp(F[0],.72);for(let Bt=0;Bt<4;Bt++)_[Bt+1].copy(F[Bt]);m.finger(lt,nt,_,Ke.r*kt,Pe.glove==="full"?0:.5,Y,Ae)}if(Pe.studs&&(he.copy(F[0]).addScaledVector(Ae,Ke.r*1.2),vn(Z,.5,.35,.8).normalize(),q.setFromUnitVectors(ze,Z),D("spike",he,q,.2*Y,.66*Y,.2*Y,$i)),Pe.rings?.includes(nt)){he.copy(F[0]).lerp(F[1],.6),Z.copy(F[1]).sub(F[0]).normalize(),q.setFromUnitVectors(ze,Z);let Bt=Ke.r*.84*Y;D("sleeve",he,q,Bt,.32*Y,Bt,$i),he.addScaledVector(Ae,Bt*.92),q.identity(),D("pin",he,q,.17*Y,.17*Y,.09*Y,$i)}lt===1&&nt===1&&(Ee.copy(F[1]).lerp(F[2],.3),pe.copy(F[2]).sub(F[1]).normalize())}!li&&Wt<.3&&(z(Ce++,ve,F[1],1.1+F[1].z*.55),z(Ce++,F[1],F[2],.95+F[2].z*.5),z(Ce++,F[2],F[3],.8),le.copy(F[3]),le.z=.05,A.copy(F[3]).lerp(F[2],.3),A.z=.12,z(Ce++,A,le,.46))});for(let Ke=0;Ke<4;Ke++)Es(F[Ke],R_[Ke],ii.thumb[Ke][0],ii.thumb[Ke][1],ii.wrist[2]+.05+Ke*.05);Ye(h,j++,F[0],F[1],.37*kt),Ye(h,j++,F[1],F[2],.33*kt),Ye(c,O++,F[2],F[3],.29*kt),C_.forEach((Ke,nt)=>W(de++,Es(se,Ke,ii.carpal[nt][0],ii.carpal[nt][1],ii.wrist[2]-.02),(.27+nt%3*.04)*kt));let ws=Ke=>Ht(Ke,gi,er,Vl);if(ws(Z),t?he.set(Z.x+_t*Ur*t.elbow[0],Z.y+Ur*t.elbow[1],Z.z+Ur*t.elbow[2]):Ht(he,Ba[0]+(St-Ba[0])*Wt,Ba[1]+(Fl[0]-Ba[1])*Wt,Ba[2]+(Fl[1]-Ba[2])*Wt),re.copy(he).sub(Z).normalize(),P_.forEach(([Ke,nt,pt],Tt)=>{se.copy(Z).add(vn(ce,Ke,nt,0)),ve.set(he.x+_t*Ke*.4,he.y+nt*.4,he.z),Q(Tt+lt*3,se,ve,pt*kt)}),le.set(_t*Ll[0],Ll[1],Ll[2]).applyMatrix4(v.matrix),Q(2+lt*3,le,he,.74*kt),W(de++,he,.56*kt),W(de++,le,.66*kt),Pe){if(Pe.glove){_[0].copy(F[0]).lerp(F[1],-.45);for(let pt=0;pt<4;pt++)_[pt+1].copy(F[pt]);m.finger(lt,4,_,.4*kt,Pe.glove==="full"?0:.55,Y,Ae),m.palm(lt,p,x,ws(he),re,Su[0].r*kt,Y,Ae)}let Ke=.98*kt;ws(he).addScaledVector(re,Pe.glove?.3:.45),Z.copy(re).cross(za).normalize(),le.copy(Z).cross(re);let nt=(pt,Tt)=>A.copy(he).addScaledVector(Z,Math.cos(pt)*Tt).addScaledVector(le,Math.sin(pt)*Tt);if(q.setFromUnitVectors(ze,re),Pe.cuff){D("band",he,q,Ke*Y,.9*Y,Ke*Y,_s);let pt=Pe.cuff==="spikes"?11:16;for(let Tt=0;Tt<pt;Tt++){let zt=Tt/pt*Math.PI*2;nt(zt,Ke*.97),le.copy(A).sub(he).normalize(),ue.setFromUnitVectors(ze,le);let li=Pe.cuff==="spikes"?.62:.2,Li=Pe.cuff==="spikes"?.17:.13;D("spike",A,ue,Li*Y,li*Y,Li*Y,$i),le.copy(Z).cross(re)}}if(Pe.beads)for(let pt=0;pt<Pe.beads;pt++){let Tt=pt*.46,zt=13+pt;for(let li=0;li<zt;li++)he.addScaledVector(re,Tt),nt(li/zt*Math.PI*2+pt,Ke),he.addScaledVector(re,-Tt),ue.identity(),D("bead",A,ue,.23*Y,.23*Y,.23*Y,(li+pt)%3?y:xs)}q.setFromUnitVectors(za,re),Pe.tie&&D("tie",he,q,Ke*Y,Ke*Y,Ke*.9*Y,y),Pe.band&&(ue.setFromUnitVectors(ze,re),D("band",he,ue,Ke*.99*Y,.5*Y,Ke*.99*Y,xs),nt(Math.PI/2,Ke),D("block",A,ue,.9*Y,.34*Y,.12*Y,xs))}}),Pe?.charm){let _t=ct+Math.sin(xe*9e-4)*.05;ge.set(Math.sin(_t),-Math.cos(_t),.07).normalize(),q.setFromUnitVectors(za,pe),D("loop",Ee,q,.38*Y,.38*Y,.42*Y,Qi),he.copy(Ee).addScaledVector(ge,.34*Y),Z.copy(ge).negate(),q.setFromUnitVectors(ze,Z);for(let Mt=0;Mt<4;Mt++)he.addScaledVector(ge,.33*Y),ue.copy(q),Mt%2&&ue.multiply(C),D("loop",he,ue,.17*Y,.27*Y,.17*Y,Qi);le.copy(he).addScaledVector(ge,.3*Y),ue.copy(q),Z.set(0,1,0),ue.multiply(ae.setFromAxisAngle(Z,Math.sin(xe*.0011)*.36+ct*1.5)),ee("loop",0,0,0,.12,.12,.1,Qi);let lt=Ie[Pe.charm]();Z.copy(Ee).addScaledVector(ge,(1.8+lt*1.65)*Y),z(Ce++,Ee,Z,1.1*kt)}if(d.count=Ce,k.upper){let _t=yt,lt=Math.min(.05,Te/1e3);xe>k.nextGlance&&(k.glance=Math.random()<.4?0:(Math.random()-.5)*.9,k.nextGlance=xe+2500+Math.random()*5e3),k.notice=Math.max(0,k.notice-Te/1100),k.wide+=((k.notice>.35?1:0)-k.wide)*(1-Math.exp(-Te/90));let Mt=Il(k.notice*2.4)*(1-Math.abs(_t)),Ci=Yt(M*.3+k.glance*(1-Mt)+_t*.42+Mt*.46,-.62,.62),Ht=Yt(P*.12+Math.sin(xe*6e-4)*.02-.1+Mt*.2-Math.abs(_t)*.06,-.3,.2),Wt=_t*.13+Math.sin(xe*43e-5)*.03-Mt*.07+k.glance*(1-Mt)*.08;k.vy+=((Ci-k.yaw)*62-k.vy*10.5)*lt,k.yaw+=k.vy*lt,k.vp+=((Ht-k.pitch)*62-k.vp*10.5)*lt,k.pitch+=k.vp*lt,k.vr+=((Wt-k.roll)*46-k.vr*8)*lt,k.roll+=k.vr*lt,k.bite=Math.max(0,k.bite-Te/480);let St=ie*(.1+.13*Math.abs(Math.sin(xe*.03))),ni=k.bite*(.24+.24*Math.sin(k.bite*12)),Pi=Math.abs(_t)*(.16+.2*Math.abs(Math.sin(xe*.0095)));k.open+=(Math.max(0,St,ni,Pi,.012+Math.sin(xe*9e-4)*.012)-k.open)*(1-Math.exp(-Te/55)),xe>k.nextBlink&&(k.blink=1,k.nextBlink=xe+1800+Math.random()*4600),k.blink=Math.max(0,k.blink-Te/130),k.gaze+=(Yt(M*.9+k.glance*1.1*(1-Mt)+_t+Mt,-1,1)-k.gaze)*(1-Math.exp(-Te/70)),k.gazeY+=(Yt(P*.8-Mt*.9,-1,1)-k.gazeY)*(1-Math.exp(-Te/70));let Xt=Ol;if(ae.setFromAxisAngle(ze,k.yaw).multiply(q.setFromAxisAngle(nu,k.pitch)).multiply(ue.setFromAxisAngle(za,k.roll)),$.set(Math.sin(xe*37e-5)*.04,ke+Math.sin(xe*83e-5)*.05,ut+.4),me.setScalar(Xt),J.compose($,ae,me),k.upper.setMatrixAt(0,J),V.copy(J).multiply(K.makeTranslation(k.hinge.x,k.hinge.y,k.hinge.z)).multiply(oe.makeRotationX(k.open*.62)).multiply(K.makeTranslation(-k.hinge.x,-k.hinge.y,-k.hinge.z)),k.jaw.setMatrixAt(0,V),[-1,1].forEach((di,gi)=>{he.set(di*.45+k.gaze*.08,-.08+k.gazeY*.05,.5).applyMatrix4(J),q.identity();let er=(.085+k.wide*.024)*Xt;me.set(er,er*(1-.92*Math.min(1,k.blink*2)),er),k.eyes.setMatrixAt(gi,V.compose(he,q,me))}),_e){_e.beard.matrix.copy(V.copy(J).multiply(K.makeTranslation(k.hinge.x,k.hinge.y,k.hinge.z)).multiply(oe.makeRotationX(k.open*.62)).multiply(K.makeTranslation(-k.hinge.x,-k.hinge.y,-k.hinge.z)));for(let di of[_e.moustache,_e.brim,_e.crown])di.matrix.copy(J);Ue+=(-we*34-Ue*3.1-(k.vy*9+k.vr*16))*lt,we=Yt(we+Ue*lt,-.5,.5),mt.copy(J).multiply(K.makeTranslation(..._e.pivot)).multiply(oe.makeRotationZ(we-k.roll*.8+Math.sin(xe*.0011)*.03)),_e.tail.matrix.copy(mt),_e.pom.matrix.copy(mt).multiply(K.makeTranslation(..._e.tip)),_e.cloth.color.copy(qe?y:_e.charcoal),qe&&_e.cloth.color.multiplyScalar(.62),_e.all.forEach(di=>{di.visible=!0})}k.upper.instanceMatrix.needsUpdate=!0,k.jaw.instanceMatrix.needsUpdate=!0,k.eyes.instanceMatrix.needsUpdate=!0}Pe?.glove?m.commit(Pe.glove):m.hide(),Object.entries(S).forEach(([_t,lt])=>{let Mt=R[_t]||0;lt.count=Mt,lt.visible=Mt>0,Mt&&(lt.instanceMatrix.needsUpdate=!0,lt.instanceColor.needsUpdate=!0)}),[h,c,u,d,f].forEach(_t=>{_t.instanceMatrix.needsUpdate=!0})}};return ot}function O_({host:e,stage:t,items:i,onHover:r,onOpen:a,onPlay:n}){let s=document.createElement("canvas");s.className="tv-canvas",s.setAttribute("aria-hidden","true"),e.append(s);let o;try{o=new ol({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s.remove(),null}let l=Math.min(devicePixelRatio||1,1.25);o.setPixelRatio(l),o.outputColorSpace=Et,o.setClearColor(0,0),o.shadowMap.enabled=!0,o.shadowMap.type=Rs;let h=Nl(o),c=ou(h),u=new Ra;u.background=new We(131587),u.fog=new bc(131587,40,96);let d=new xl(16777215,1.9);d.position.set(-15,12,20),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-17,right:17,top:13,bottom:-13,near:6,far:58}),d.shadow.bias=-.0012,d.shadow.normalBias=.05,d.shadow.radius=5,d.shadow.intensity=.82,u.add(d);let f=new mi(30,1,1,200);f.position.set(0,0,40);let g=new ci({vertexShader:_u,fragmentShader:b_,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{a:{value:Nr},b:{value:Nr},fade:{value:1},time:{value:0},focus:{value:new Re(.47,.55)},light:{value:0}}}),v=new Lt(new ui(2,2),g);v.frustumCulled=!1,v.renderOrder=-10,u.add(v);let m=new yl(16777215,.32);u.add(m);let p=new We(16777215),x=new We(16777215),_=new We(16777215),b=new Lt(new ui(1,1),new ci({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:T_,transparent:!0,fog:!1,uniforms:{a:{value:Nr},b:{value:Nr},roll:{value:1},dir:{value:1},speed:{value:0},time:{value:0},sheen:{value:-2},show:{value:0}}}));b.renderOrder=1;let I=new fr;u.add(I),I.add(b);let E=new Lt(new ui(1,1),new wr({color:328965,fog:!1}));E.position.z=-.04,I.add(E);let w=new Lt(new Ar(1,1,1),new ri({color:723723,roughness:.42,envMap:h,envMapIntensity:.9}));w.castShadow=!0,I.add(w);let U=Tu(h);I.add(U.group);let S=0,T=0,R=i.map((B,X)=>{let ie=fe=>{let Le=Math.sin((X+1)*12.9898*fe)*43758.5453;return Le-Math.floor(Le)};return{rx:ie(1)-.5,ry:ie(2)-.5,rz:ie(3)-.5,wob:ie(4)*6.28,tilt:(ie(5)-.5)*.022,pile:ie(6)-.5}}),D=i.map((B,X)=>{let ie=cu(c,R[X].tilt),fe=new Lt(c.hit,new wr({visible:!1}));return fe.userData.index=X,ie.group.add(fe),ie.hit=fe,ie.group.children[0].castShadow=!0,ie.group.children.slice(0,4).forEach(Le=>{Le.receiveShadow=!0}),ie.label.receiveShadow=!0,u.add(ie.group),ie}),V=110,K=new Float32Array(V*3),oe=new Float32Array(V*3);for(let B=0;B<V;B++)K.set([(Math.random()-.5)*34,(Math.random()-.5)*23,Math.random()*36],B*3),oe.set([Math.random(),Math.random(),Math.random()],B*3);let J=new qt;J.setAttribute("position",new At(K,3)),J.setAttribute("seed",new At(oe,3));let ae=new Rc(J,new ci({vertexShader:xu,fragmentShader:yu,transparent:!0,depthWrite:!1,blending:_n,fog:!1,uniforms:{time:{value:0},flow:{value:0},px:{value:1},tint:{value:new We(.3,.3,.3)}}}));ae.frustumCulled=!1,ae.renderOrder=3,u.add(ae);let $=new Map,me=new Map,Se=(B,X)=>{if($.has(B)){let fe=$.get(B);fe.complete&&fe.naturalWidth?X(fe):fe.addEventListener("load",()=>X(fe),{once:!0});return}let ie=new Image;ie.decoding="async",ie.src=i[B].src,$.set(B,ie),ie.addEventListener("load",()=>X(ie),{once:!0})},ze=document.fonts?.load?Promise.all([document.fonts.load('40px "DT Punk"'),document.fonts.load('900 40px "Inter Tight"')]).catch(()=>{}):Promise.resolve(),Ye=B=>{D[B].wanted||(D[B].wanted=!0,Se(B,X=>ze.then(()=>{let ie=uu(X),fe=(Le,Ve)=>{Le.material.map=Ve,Le.material.emissiveMap=Ve,Le.material.emissiveIntensity=.55,Le.material.color.set(16777215),Le.material.needsUpdate=!0};fe(D[B].label,M_(X,i[B],ie)),fe(D[B].spine,S_(i[B],ie)),ru(i[B].project,B,iu(X)).forEach((Le,Ve)=>{let tt=D[B].stickers[Ve];if(!tt)return;let He=new Bi(gs(Le,256));He.colorSpace=Et,He.anisotropy=4,tt.material.map=He,tt.material.emissiveMap=He,tt.material.needsUpdate=!0})})))},Q=B=>{me.has(B)||(me.set(B,null),Se(B,X=>{let ie=new Bi(X);ie.colorSpace=Et,ie.anisotropy=8,ie.generateMipmaps=!0,ie.minFilter=Ni;let fe=document.createElement("canvas");fe.width=fe.height=6;let Le=fe.getContext("2d",{willReadFrequently:!0});Le.drawImage(X,0,0,6,6);let Ve=Le.getImageData(0,0,6,6).data,tt=0,He=0,Rt=0;for(let Ne=0;Ne<Ve.length;Ne+=4)tt+=Ve[Ne],He+=Ve[Ne+1],Rt+=Ve[Ne+2];let Nt=new We(tt/9180,He/9180,Rt/9180).convertSRGBToLinear(),re=Math.max(tt,He,Rt,1),ye=255/re,Me=`rgba(${[tt,He,Rt].map(Ne=>Math.round(Ne*ye)).join(",")},.3)`;me.set(B,{texture:ie,ratio:X.naturalWidth/X.naturalHeight,avg:Nt,glow:Me,light:bu(X)}),B===Ae&&ue(B)}))},te=new Ra,W=new Zn(-1,1,1,-1,0,1),z=new ci({vertexShader:gu,fragmentShader:vu,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},time:{value:0},glitch:{value:1},power:{value:0},bend:{value:1},light:{value:0}}}),F=new Lt(new ui(2,2),z);F.frustumCulled=!1,te.add(F);let se=null,ve=0,he=0;function Z(){let B=Math.round(ve*l),X=Math.round(he*l);(!se||se.width!==B||se.height!==X)&&(se?.dispose(),se=new lr(B,X,{samples:2,type:zr,colorSpace:"",generateMipmaps:!0,minFilter:Ni,magFilter:bi})),z.uniforms.map.value=se.texture,f.aspect=ve/he,f.updateProjectionMatrix(),ce()}let le=()=>{let B=80*Math.tan(f.fov*Math.PI/360);return{vh:B,vw:B*f.aspect}},A=4/3,Ee=0,pe=1,ge={w:0,h:0,goalW:1,goalH:1};function ce(B=!0){let{vh:X,vw:ie}=le(),fe=ie*.62,Le=X*.62,Ve=fe,tt=Ve/A;tt>Le&&(tt=Le,Ve=tt*A),Ee=X*.06,ge.goalW=Ve,ge.goalH=tt,(B||!ge.w)&&(ge.w=Ve,ge.h=tt),w.position.z=-.05-Mu/2,U.place((Ve+.16)/2,tt/2,40*Math.tan(f.fov*Math.PI/360)*f.aspect),g.uniforms.focus.value.set(.5,.5+Ee/X),ae.material.uniforms.px.value=he*l/(2*Math.tan(f.fov*Math.PI/360))}let Ae=-1,q=1;function ue(B){let X=me.get(B);if(!X)return;g.uniforms.a.value!==X.texture&&(g.uniforms.b.value=g.uniforms.a.value===Nr?X.texture:g.uniforms.a.value,g.uniforms.a.value=X.texture,g.uniforms.fade.value=0),x.copy(X.avg).lerp(_,.3),document.documentElement.style.setProperty("--tube-glow",X.glow),window.trbnRingTint?.(X.light),U.dress(i[B]?.project,X.light);let ie=b.material.uniforms;if(ie.a.value!==X.texture){let Le=ie.a.value===Nr;ie.b.value=Le?X.texture:ie.a.value,ie.a.value=X.texture,ie.dir.value=q<0?-1:1,pe=Le?1:0}let fe=!ie.show.value;ie.show.value=1,X.light?ae.material.uniforms.tint.value.setRGB(...X.light,Et).lerp(_,.45).multiplyScalar(.5):ae.material.uniforms.tint.value.setRGB(.42,.42,.42),A=X.ratio,ce(fe)}function C(){let B=s.clientWidth,X=s.clientHeight;!B||!X||(ve=B,he=X,o.setSize(ve,he,!1),Z())}new ResizeObserver(C).observe(s),C();let y=()=>{let B=document.documentElement.classList.contains("theme-light")?1:0;g.uniforms.light.value=B,z.uniforms.light.value=B,u.fog.color.set(B?13224389:131587),u.background.set(B?13224389:131587),U.theme(B),ae.visible=!B};y(),addEventListener("trbn:theme",y);let N=(B,X,ie)=>pn(Yt((ie-B)/(X-B),0,1));function ne(B,X,ie,fe,Le){let{vh:Ve,vw:tt}=le(),He=pn(Yt(1-Math.abs(fe)*1.15,0,1)),Rt=B.group,Nt=Math.sin(Le*5e-4+X.wob),re={x:tt*.275,y:-Ve*.265,z:8,s:.52,rx:-.16+Nt*.012,ry:-.3+Math.cos(Le*4e-4)*.018,rz:.05},ye;if(fe>=0){let Me=ie%2?1:-1,Ne=1-fe*4.2;ye={x:Me*tt*.49,y:Ve*.1+X.pile*1.2-fe*.12,z:Ne,s:.46,rx:X.rx*.1,ry:-Me*.92+X.ry*.08,rz:Me*.03+X.rz*.04},ye={x:Ot(ye.x,re.x,He),y:Ot(ye.y,re.y,He),z:Ot(ye.z,re.z,He),s:Ot(ye.s,re.s,He),rx:Ot(ye.rx,re.rx,He),ry:Ot(ye.ry,re.ry,He),rz:Ot(ye.rz,re.rz,He)}}else{let Me=fs*.5,Ne=N(0,.9,-fe),at={x:-tt*.265+X.pile*.45,y:-Ve*.19+(fe+1)*Me,z:7,s:.5,rx:-Math.PI/2+.34,ry:.1+X.ry*.05,rz:X.rz*.022};ye={x:Ot(re.x,at.x,Ne),y:Ot(re.y,at.y,Ne)+Math.sin(Ne*Math.PI)*3,z:Ot(re.z,at.z,Ne),s:Ot(re.s,at.s,Ne),rx:Ot(re.rx,at.rx,Ne),ry:Ot(re.ry,at.ry,Ne),rz:Ot(re.rz,at.rz,Ne)}}Rt.position.set(ye.x,ye.y,ye.z),Rt.scale.setScalar(ye.s),Rt.rotation.set(ye.rx,ye.ry,ye.rz),Rt.visible=fe>-8&&fe<12&&ye.y>-Ve*.85}let Y=new Kv,ee=new Re,Ie=null,k=-2,_e=!1,qe=()=>{k!==-2&&(k=-2,r(-1),t.classList.remove("is-pointing"))},we=()=>{if(_e=!1,!Ie){qe();return}let[B,X]=window.trbnBend?window.trbnBend(Ie.x,Ie.y,ve,he):[Ie.x,Ie.y],ie=B/ve,fe=X/he;if(ie<0||ie>1||fe<0||fe>1){qe();return}ee.set(ie*2-1,-(fe*2-1)),Y.setFromCamera(ee,f);let Le=Y.intersectObjects([...D.filter(tt=>tt.group.visible).map(tt=>tt.hit),b],!1)[0],Ve=Le?Le.object===b?-1:Le.object.userData.index:-2;Ve!==k&&(k=Ve,r(Ve>=0?Ve:-1),t.classList.toggle("is-pointing",Ve!==-2))};t.addEventListener("pointermove",B=>{let X=s.getBoundingClientRect();Ie={x:B.clientX-X.left,y:B.clientY-X.top},_e=!0}),t.addEventListener("pointerleave",()=>{Ie=null,_e=!0}),t.addEventListener("click",B=>{B.target.closest("a, button")||(we(),k!==-2&&a(k===-1?Ae:k))});let Ue=!1;Promise.all([o.compileAsync(u,f),o.compileAsync(te,W)]).then(()=>{Ue=!0},()=>{Ue=!0});let rt=1,Ze=0,De=0,Pe=0,et=0,ct=0,G=!1,be=!0;return{frame:(B,X,ie,fe=1)=>{if(!be||!Ue)return;let Le=B-Pe,Ve=Math.abs(Le);Pe=B,Ve>4e-4&&(q=Le),De+=Le*11+ie*9e-4;let tt=Yt(B/Math.max(1,i.length-1),0,1);D.forEach((it,vt)=>{let st=vt-B;if(st>-7&&st<7&&Ye(vt),ne(it,R[vt],vt,st,X),Math.abs(st)<3){it.reels[0].hub.rotation.z=-De,it.reels[1].hub.rotation.z=-De*.82;let mt=Ot(3.15,1.75,tt),ot=Ot(1.75,3.15,tt);it.reels[0].pack.scale.set(mt,mt,1),it.reels[1].pack.scale.set(ot,ot,1)}});let He=Yt(Math.round(B),0,i.length-1);if(Q(He),Q(Math.min(i.length-1,He+1)),Q(Math.max(0,He-1)),He!==Ae){let it=Ae<0;Ae=He,it||(rt=1,S=(Math.random()<.5?-1:1)*.9,n?.(He)),ue(He)}rt=Math.max(rt*Math.exp(-ie/170),Yt(Ve*26,0,.7)),Ze||(Ze=X);let Rt=Math.min(1,(X-Ze)/700);p.lerp(x,1-Math.exp(-ie/500)),m.color.copy(p),g.uniforms.time.value=X/1e3,g.uniforms.fade.value=Math.min(1,g.uniforms.fade.value+ie/900),z.uniforms.time.value=X/1e3,z.uniforms.glitch.value=rt,T+=(-S*70-T*7)*(ie/1e3),S+=T*(ie/1e3),U.update(X,ie,Ve,et,ct);let Nt=1-Math.exp(-ie/180);ge.w+=(ge.goalW-ge.w)*Nt,ge.h+=(ge.goalH-ge.h)*Nt,b.scale.set(ge.w,ge.h,1),E.scale.set(ge.w+.16,ge.h+.16,1),w.scale.set(ge.w+.16,ge.h+.16,Mu);let re=b.material.uniforms,ye=re.roll.value;pe=Math.min(1,pe+ie/620);let Me=pe-1;re.roll.value=pe>=1?1:1+2.25*Me**3+1.25*Me**2,re.speed.value=pe>=1?0:Yt(Math.abs(re.roll.value-ye)/Math.max(1,ie)*240,0,1),re.time.value=X/1e3,re.sheen.value=.55+I.rotation.y*13,ae.material.uniforms.time.value=X/1e3,ae.material.uniforms.flow.value=B*4.2,z.uniforms.power.value=1-(1-Rt)**3,z.uniforms.bend.value=document.documentElement.classList.contains("crt")?0:1;let Ne=Ie?Ie.x/ve-.5:0,at=Ie?Ie.y/he-.5:0;et+=(Ne-et)*(1-Math.exp(-ie/260)),ct+=(at-ct)*(1-Math.exp(-ie/260)),f.position.x=et*1.6,f.position.y=-ct*1,f.lookAt(0,0,0),I.position.y=Ee+Math.sin(X*83e-5)*.05,I.rotation.set(Math.sin(X*61e-5)*.009+ct*.05+S*.012,Math.sin(X*47e-5)*.013+et*.1+S*.03,Math.sin(X*39e-5)*.0045+S*.008+U.tilt*.022),_e&&we(),o.toneMapping=Ii,o.setRenderTarget(se),o.clear(),o.render(u,f),o.setRenderTarget(null),o.clear(),o.render(te,W),s.style.opacity=String(Math.min(Rt*3,1)*fe),G||(G=!0,t.classList.add("tv-on"))},wave(B){U.wave(B)},drum(B){U.drum(B)},show(B){be=B,s.style.display=B?"":"none",B&&C()},lighter(){l<=.8||(l=Math.max(.8,l-.2),o.setPixelRatio(l),C())}}}var Eu={rest:{x:.222,y:-.252,z:6,s:.48,rx:-.22,ry:-.36,rz:.07},lift:{x:.2,y:-.21,z:9,s:.45,rx:-.07,ry:-.12,rz:.025}};function F_(){let e=document.createElement("canvas");e.width=256,e.height=160;let t=e.getContext("2d");return t.filter="blur(16px)",t.fillStyle="rgba(0,0,0,.9)",t.beginPath(),t.roundRect(44,38,168,84,16),t.fill(),fn(e,1)}function z_({grid:e,scroller:t,items:i}){let r=document.createElement("canvas");r.className="tape-library",r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",left:"0",top:"0",zIndex:"3",pointerEvents:"none"}),e.append(r);let a;try{a=new ol({canvas:r,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{return r.remove(),null}let n=Math.min(devicePixelRatio||1,1.25);a.setPixelRatio(n),a.outputColorSpace=Et,a.toneMapping=Ii,a.setClearColor(0,0),a.autoClear=!1;let s=Nl(a),o=ou(s),l=new Ra,h=new xl(16777215,1.5);h.position.set(-8,18,22),l.add(h);let c=new yl(16777215,.32);l.add(c);let u=new mi(30,4/3,1,200);u.position.set(0,0,40),u.lookAt(0,0,0);let d=80*Math.tan(u.fov*Math.PI/360),f=d*u.aspect,g=new Lt(new ui(1,1),new wr({map:F_(),transparent:!0,depthWrite:!1,fog:!1}));g.renderOrder=-1,l.add(g);let v=new We(16777215),m=i.map((W,z)=>{let F=he=>{let Z=Math.sin((z+1)*12.9898*he)*43758.5453;return Z-Math.floor(Z)},se=cu(o,(F(5)-.5)*.022);se.group.visible=!1,l.add(se.group);let ve=Ot(1.75,3.15,F(7));return se.reels[0].pack.scale.set(ve,ve,1),se.reels[1].pack.scale.set(4.9-ve,4.9-ve,1),{item:W,tape:se,seed:{rx:F(1)-.5,ry:F(2)-.5,rz:F(3)-.5},spin:F(4)*6.28,tint:new We(1,1,1),wanted:!1,ready:!1,shown:!1,p:0,hover:0,h:0,tx:0,ty:0,px:0,py:0,box:null,dirty:!1}}),p=document.fonts?.load?Promise.all([document.fonts.load('40px "DT Punk"'),document.fonts.load('900 40px "Inter Tight"')]).catch(()=>{}):Promise.resolve(),x=(W,z)=>{let F=fn(z,4);W.material.map=F,W.material.emissiveMap=F,W.material.emissiveIntensity=.55,W.material.color.set(16777215),W.material.needsUpdate=!0};function _(W){if(W.wanted)return;W.wanted=!0;let z=W.item.card.querySelector("img");if(!z)return;let F=()=>p.then(()=>{if(z.naturalWidth){try{b(W,z)}catch{}W.ready=!0,Q()}});z.complete&&z.naturalWidth?F():z.addEventListener("load",F,{once:!0})}function b(W,z){let F=uu(z);x(W.tape.label,gs(fu(z,W.item,F),396)),x(W.tape.spine,gs(mu(W.item,F),830));let se=null;try{se=iu(z)}catch{}ru(W.item.project,W.item.index,se).forEach((pe,ge)=>{let ce=W.tape.stickers[ge];if(!ce)return;let Ae=fn(gs(pe,256),4);ce.material.map=Ae,ce.material.emissiveMap=Ae,ce.material.needsUpdate=!0});let ve=document.createElement("canvas");ve.width=ve.height=6;let he=ve.getContext("2d",{willReadFrequently:!0});he.drawImage(z,0,0,6,6);let Z=he.getImageData(0,0,6,6).data,le=0,A=0,Ee=0;for(let pe=0;pe<Z.length;pe+=4)le+=Z[pe],A+=Z[pe+1],Ee+=Z[pe+2];W.tint.setRGB(le/9180,A/9180,Ee/9180).convertSRGBToLinear().lerp(v,.3)}function I(W,z){let F=Eu.rest,se=Eu.lift,ve=pn(Yt(W.h,0,1)),he=Ot(F.x,se.x,ve)*f,Z=Ot(F.y,se.y,ve)*d,le=Ot(F.rz,se.rz,ve)+W.seed.rz*.03,A=Ot(F.rx,se.rx,ve)+W.seed.rx*.05-W.py*.2*ve,Ee=Ot(F.ry,se.ry,ve)+W.seed.ry*.07+W.px*.28*ve,pe=1-(1-Yt(W.p,0,1))**3;he+=(1-pe)*4.5,Z-=(1-pe)*9.5,le+=(1-pe)*.22;let ge=W.tape.group;ge.position.set(he,Z,Ot(F.z,se.z,ve)),ge.scale.setScalar(Ot(F.s,se.s,ve)),ge.rotation.set(A,Ee,le),W.tape.reels[0].hub.rotation.z=-W.spin,W.tape.reels[1].hub.rotation.z=-W.spin*.82,g.position.set(he+1.1+ve*.9,Z-1.5-ve*1.1,0),g.scale.set(Ji*ge.scale.x*(1.2+ve*.12),Ki*ge.scale.x*(1.5+ve*.2),1),g.rotation.set(0,0,le),g.material.opacity=(.78-ve*.2)*pe}let E=220,w=0,U=0,S=-1e9,T=0,R=0,D=!0,V=!0,K=!1,oe=!1,J=null,ae=0,$=0,me=0,Se=0,ze=(W,z)=>{let{box:F}=W,se=F.left,ve=U-(F.top-z+F.height);a.setViewport(se,ve,F.width,F.height),a.setScissor(se,ve,F.width,F.height),a.clear(),!(!W.shown||!W.ready)&&(J&&J!==W.tape.group&&(J.visible=!1),J=W.tape.group,J.visible=!0,c.color.copy(W.tint),a.render(l,u))};function Ye(W){if(T=0,!V||!K||!oe||document.hidden)return;let z=Math.min(250,W-(R||W));R=W;let F=t.getBoundingClientRect(),se=e.getBoundingClientRect(),ve=e.clientWidth,he=e.clientHeight,Z=m.map(q=>q.item.card.hidden?null:q.item.media.getBoundingClientRect()),le=F.top-se.top,A=F.bottom-se.top,Ee=Math.max(1,Math.min(Math.round(F.height+E*2),Math.ceil(he)));(ve!==w||Ee!==U)&&(w=ve,U=Ee,a.setSize(w,U,!1),r.style.width=`${w}px`,r.style.height=`${U}px`,D=!0);let pe=Math.max(0,Math.floor(he-U));if(le<S+E*.35||A>S+U-E*.35||S>pe){let q=Yt(Math.round(le-E),0,pe);q!==S&&(S=q,r.style.transform=`translate3d(0,${S}px,0)`,D=!0)}let ge=!1,ce=!1,Ae=S;if(m.forEach((q,ue)=>{let C=Z[ue];if(q.box=null,!C||!C.width)return;let y=C.top-se.top,N=C.bottom-se.top;if(N>le-900&&y<A+900&&_(q),N<Ae||y>Ae+U)return;q.box={left:C.left-se.left,top:y,width:C.width,height:C.height},q.ready&&!q.shown&&N>le+C.height*.2&&y<A-C.height*.2&&(q.shown=!0,q.born=W,q.p=0,q.dirty=!0),q.shown&&q.p<1&&(q.p=Math.min(1,(W-q.born)/620),q.dirty=!0),(Math.abs(q.hover-q.h)>.001||Math.abs(q.tx-q.px)>.001||Math.abs(q.ty-q.py)>.001||q.shown&&q.p<1)&&(q.dirty=!0,ce=!0);let ne=q.h+(q.hover-q.h)*(1-Math.exp(-z/150));q.h=Math.abs(ne-q.hover)<.001?q.hover:ne,q.px+=(q.tx-q.px)*(1-Math.exp(-z/170)),q.py+=(q.ty-q.py)*(1-Math.exp(-z/170)),q.h>.02&&(q.spin+=z*.0034*q.h,q.dirty=!0),(q.dirty||D)&&(ge||(ge=q.dirty))}),ge&&!ce&&!D&&W-ae<30){Q();return}ae=W,a.setScissorTest(!1),D&&a.clear(),a.setScissorTest(!0),m.forEach(q=>{!q.box||!(D||q.dirty)||(q.ready&&q.shown&&I(q,W),ze(q,Ae),q.dirty=!1)}),a.setScissorTest(!1),D=!1,ge?($++,me+=Math.min(z,50),$>=40&&(Se=me/$>26?Se+1:0,$=0,me=0,Se>=2&&!navigator.webdriver&&(Se=0,te())),Q()):($=0,me=0,R=0)}function Q(){!T&&V&&K&&oe&&!document.hidden&&(T=requestAnimationFrame(Ye))}function te(){n<=.8||(n=Math.max(.8,n-.2),a.setPixelRatio(n),w=0,D=!0)}return m.forEach(W=>{let{link:z,media:F}=W.item,se=ve=>{let he=F.getBoundingClientRect();he.width&&(W.tx=Yt((ve.clientX-he.left)/he.width-.5,-.6,.6),W.ty=Yt((ve.clientY-he.top)/he.height-.5,-.6,.6),Q())};z.addEventListener("pointerenter",ve=>{W.hover=1,se(ve)}),z.addEventListener("pointermove",se),z.addEventListener("pointerleave",()=>{W.hover=0,W.tx=0,W.ty=0,Q()}),z.addEventListener("focus",()=>{z.matches(":focus-visible")&&(W.hover=1,Q())}),z.addEventListener("blur",()=>{W.hover=0,Q()})}),t.addEventListener("scroll",Q,{passive:!0}),new ResizeObserver(()=>{D=!0,Q()}).observe(e),new ResizeObserver(()=>{D=!0,Q()}).observe(t),new IntersectionObserver(([W])=>{K=W.isIntersecting,K&&(D=!0,Q())},{root:t,rootMargin:`${E}px 0px`}).observe(e),document.addEventListener("visibilitychange",()=>{D=!0,Q()}),addEventListener("pageshow",()=>{D=!0,Q()}),m.forEach(W=>{W.tape.group.visible=!0}),a.compileAsync(l,u).catch(()=>{}).then(()=>{m.forEach(W=>{W.tape.group.visible=!1}),oe=!0,D=!0,Q()}),{wake(){D=!0,Q()},show(W){V=W,r.style.display=W?"":"none",W&&(D=!0,Q())}}}var mn=(e,t,i)=>Math.max(t,Math.min(i,e)),ys={far:40,wide:8.3,gap:2.15,turn:.2,lean:[.022,-.03],front:3.7,crest:6.5,radius:1.8,curve:.012,head:3.1,body:-8.6,grip:[-1.7,-3.2],lower:1.9,angle:.72,shift:-.85,elbow:[.3,-.86,-.4]},B_={far:62,wide:5.9,gap:.32,turn:.1,lean:[.01,-.014],front:3.2,crest:7,radius:1.5,curve:.004,head:11.7,body:-3.4,grip:[-2,-3.7],lower:2.6,angle:.72,shift:-.85,elbow:[.34,-.84,-.4]},Gi={words:.07,wordsWide:.27,hole:.4,holeWide:.46,holeTall:.34,pitch:.78,picture:.96},zl=.4,V_=`
uniform vec4 uBend;
uniform vec3 uPlace;
uniform vec3 uWave;
varying vec2 vSpot;
varying vec3 vAcross;
// How far towards you the film is, a given length below the place where it turns over. It is still where the fingers hold it.
float filmZ(float v){
 float far=v-uWave.z;
 return uBend.z+uBend.w*v*v+uWave.y*sin(v*.52-uWave.x)*smoothstep(0.,4.,v)*(1.-exp(-far*far*.1));
}
void filmAt(float v,out vec3 p,out vec3 n){
 if(v>0.){
  float z=filmZ(v),s=(filmZ(v+.05)-z)/.05;
  p=vec3(0.,uBend.x-v,z);n=normalize(vec3(0.,s,1.));
 }else{
  float a=-v/uBend.y;
  if(a<3.14159){p=vec3(0.,uBend.x+uBend.y*sin(a),uBend.z-uBend.y+uBend.y*cos(a));n=vec3(0.,sin(a),cos(a));}
  else{p=vec3(0.,uBend.x+v+3.14159*uBend.y,uBend.z-2.*uBend.y);n=vec3(0.,0.,-1.);}
 }
}`,k_=`
uniform vec3 uPlace;
uniform sampler2D uPhotoA;uniform sampler2D uPhotoB;uniform sampler2D uWords;uniform sampler2D uGrain;
uniform vec4 uBoxA;uniform vec4 uBoxB;
uniform vec4 uTone;
uniform vec4 uMarks;
uniform float uAlong;uniform float uRun;uniform float uPaper;
varying vec2 vSpot;varying vec3 vAcross;
float filmInside(vec2 p,vec4 b){vec2 a=(p-b.xy)/max(fwidth(p),vec2(1e-4)),c=(b.zw-p)/max(fwidth(p),vec2(1e-4));return clamp(min(min(a.x,a.y),min(c.x,c.y))+.5,0.,1.);}
// A photograph as it is on this film: black and white with a full scale of greys, or in colour while it is being looked at.
vec3 filmPhoto(sampler2D m,vec2 p,vec4 b,float tone){
 vec2 q=(p-b.xy)/(b.zw-b.xy);q.y=1.-q.y;
 vec3 c=texture2D(m,q).rgb;
 if(uRun>.02){for(int i=1;i<4;i++){float k=float(i)*uRun*.02;c+=texture2D(m,q+vec2(0.,k)).rgb+texture2D(m,q-vec2(0.,k)).rgb;}c/=7.;}
 float l=pow(dot(c,vec3(.2126,.7152,.0722)),.4545);
 l=mix(l,l*l*(3.-2.*l),.62);
 return mix(vec3(pow(l,2.2)),c,tone);
}`,H_=`
 vec3 filmLit=vec3(0.);
 float filmX=min(vSpot.x,uPlace.z-vSpot.x),filmF=uAlong+vSpot.y;
 // The holes that carry it: a real row of them down each side, and you see through.
 vec2 holeAt=abs(vec2(filmX-${(Gi.hole+Gi.holeWide/2).toFixed(3)},(fract(filmF/${Gi.pitch.toFixed(3)})-.5)*${Gi.pitch.toFixed(3)}))-vec2(${(Gi.holeWide/2-.09).toFixed(3)},${(Gi.holeTall/2-.09).toFixed(3)});
 float hole=length(max(holeAt,0.))+min(max(holeAt.x,holeAt.y),0.)-.09;
 float holeSoft=max(fwidth(filmX)+fwidth(vSpot.y),.002)*.7;
 float filmSolid=smoothstep(-holeSoft,holeSoft,hole);
 if(filmSolid<.02)discard;
 float photoA=filmInside(vSpot,uBoxA),photoB=filmInside(vSpot,uBoxB);
 vec3 photo=vec3(0.);
 if(photoA>0.)photo+=filmPhoto(uPhotoA,vSpot,uBoxA,uTone.x)*photoA*uTone.y*(1.+uTone.x*.14);
 if(photoB>0.)photo+=filmPhoto(uPhotoB,vSpot,uBoxB,uTone.z)*photoB*uTone.w*(1.+uTone.z*.14);
 float photoHere=max(photoA,photoB);
 // Grain belongs to the film, so it moves with it. It shows in the greys, not in the black or the white.
 float grain=texture2D(uGrain,vec2(vSpot.x,filmF)*.34).r-.647;
 float grey=dot(photo,vec3(.3333));
 photo*=1.+grain*1.5*(1.-smoothstep(.25,.9,grey))*(1.-.5*max(uTone.x,uTone.z));
 filmLit+=photo*1.05;
 // What the maker prints along the edge: light comes through it.
 float band=(filmX-${Gi.words.toFixed(3)})/${Gi.wordsWide.toFixed(3)};
 if(band>0.&&band<1.){
  float right=step(uPlace.z*.5,vSpot.x),up=mix(band,1.-band,right);
  filmLit+=texture2D(uWords,vec2(vSpot.y/uPlace.y,(up+1.-right)*.5)).r*vec3(.5);
 }
 // The cut edge of every hole catches the lamp.
 filmLit+=vec3(.05)*smoothstep(.06,.0,hole)*(1.-photoHere);
 // In focus from the keyboard: a line of light round the picture.
 if(uMarks.x+uMarks.y>.001){
  vec4 grow=vec4(-.1,-.1,.1,.1);
  filmLit=mix(filmLit,vec3(1.),uMarks.x*max(0.,filmInside(vSpot,uBoxA+grow)-photoA)+uMarks.y*max(0.,filmInside(vSpot,uBoxB+grow)-photoB));
 }
 diffuseColor=vec4(mix(vec3(.011),vec3(.006),photoHere),filmSolid);
 float filmGloss=mix(.3,.2,photoHere);`,G_=`precision highp float;varying vec2 vUv;uniform vec2 focus;uniform float light;uniform float wide;uniform vec3 tint;
void main(){
 vec2 g=(vUv-focus)*vec2(wide,1.);
 float d=dot(g,g);
 vec3 dark=tint*(exp(-d*7.)*.055+exp(-d*26.)*.05)+vec3(.0012);
 gl_FragColor=vec4(mix(dark,vec3(.78,.78,.76),light),1.);
}`,W_=()=>{let e=document.createElement("canvas");return e.width=e.height=2,new Bi(e)};function X_({host:e,stage:t,strips:i,onHover:r,onOpen:a}){let n=document.createElement("canvas");n.className="tv-canvas",n.setAttribute("aria-hidden","true"),e.append(n);let s;try{s=new ol({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return n.remove(),null}let o=Math.min(devicePixelRatio||1,1.25);s.setPixelRatio(o),s.outputColorSpace=Et,s.setClearColor(0,0),s.shadowMap.enabled=!0,s.shadowMap.type=Rs;let l=Nl(s),h=new Ra;h.background=new We(131587),h.fog=new bc(131587,60,130);let c=new xl(16777215,1.9);c.position.set(-15,12,20),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-17,right:17,top:15,bottom:-13,near:4,far:62}),c.shadow.bias=-.0012,c.shadow.normalBias=.05,c.shadow.radius=5,c.shadow.intensity=.82,h.add(c),h.add(new yl(16777215,.32));let u=new mi(30,1,1,220),d=new ci({vertexShader:_u,fragmentShader:G_,depthTest:!1,depthWrite:!1,fog:!1,uniforms:{focus:{value:new Re(.5,.6)},light:{value:0},wide:{value:1},tint:{value:new We(1,1,1)}}}),f=new Lt(new ui(2,2),d);f.frustumCulled=!1,f.renderOrder=-10,h.add(f);let g=new fr;h.add(g);let v=[{x:0,y:0,z:0,cos:1,sin:0},{x:0,y:0,z:0,cos:1,sin:0}],m={grip:v,cos:1,sin:0,shift:0,elbow:[0,0,0],head:0,body:-5},p=Tu(l,m);p.dress(null,null),g.add(p.group);let x=W_(),_=su(256,1),b={value:new It},I={value:0},E={value:0},w=[{value:new L},{value:new L}],U=(re,ye)=>{let Me=new ri({color:16777215,roughness:.3,metalness:0,envMap:l,envMapIntensity:.62,transparent:!0});return Me.onBeforeCompile=Ne=>{Object.assign(Ne.uniforms,re,{uBend:b,uWave:ye,uPaper:I,uRun:E,uGrain:{value:_}}),Ne.vertexShader=Ne.vertexShader.replace("#include <common>",`#include <common>
${V_}`).replace("#include <beginnormal_vertex>","vec3 filmP,objectNormal;filmAt(uPlace.x+(1.-uv.y)*uPlace.y,filmP,objectNormal);").replace("#include <begin_vertex>","vec3 transformed=vec3((uv.x-.5)*uPlace.z,filmP.y,filmP.z);vSpot=vec2(uv.x*uPlace.z,(1.-uv.y)*uPlace.y);vAcross=normalize(normalMatrix*vec3(1.,0.,0.));"),Ne.fragmentShader=Ne.fragmentShader.replace("#include <common>",`#include <common>
${k_}`).replace("#include <map_fragment>",H_).replace("#include <roughnessmap_fragment>","float roughnessFactor=filmGloss;").replace("#include <normal_fragment_maps>","normal=normalize(normal+vAcross*(vSpot.x/uPlace.z-.5)*.34);").replace("#include <aomap_fragment>",`
 float filmTurn=smoothstep(.8,-.7,uPlace.x+vSpot.y);
 reflectedLight.directSpecular*=mix(.07,1.,filmTurn);
 reflectedLight.indirectSpecular*=mix(.2,1.,filmTurn);`).replace("#include <emissivemap_fragment>",`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 filmLit*=mix(.22,1.,getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,1.,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]));
#endif
 totalEmissiveRadiance+=filmLit;`)},Me.customProgramCacheKey=()=>"film",Me},S='"DT LED", "Inter Tight", monospace',T=(re,ye)=>{let Me=document.createElement("canvas");Me.width=Math.max(8,Math.round(ye*72)),Me.height=40;let Ne=Me.getContext("2d");Ne.fillStyle="#000",Ne.fillRect(0,0,Me.width,Me.height),Ne.fillStyle="#fff",Ne.font=`400 20px ${S}`,Ne.textBaseline="middle";let at=(ot,xe,Te)=>Ne.fillText(ot,xe,Te*20+11);if(re)at(`\u25B8 ${re}`,14,0),at(`${re}A`,Me.width-60,0),Me.width>400&&at("TRBN SAFETY FILM 400",Me.width/2-110,0),at(re,Me.width/2-10,1);else for(let ot=20;ot<Me.width-200;ot+=340)at("TRBN SAFETY FILM 400",ot,0);let it=re?16:8,vt=(Number(re)||3)*7.13,st=re?Math.min(Me.width/2-40,150):Me.width;for(;it<st;){vt=Math.abs(Math.sin(vt*91.7)*437.5)%1;let ot=3+Math.round(vt*3)*3;Ne.fillRect(it,24,ot,12),it+=ot+4+Math.round(vt*10%1*2)*4,!re&&it%340>130&&(it+=200)}let mt=new Bi(Me);return mt.anisotropy=4,mt},R=[],D=i.map((re,ye)=>{let Me=new fr,Ne=ye?1:-1;Me.matrixAutoUpdate=!1,g.add(Me);let at=(vt,st,mt=40)=>{let ot={uPlace:{value:new L(0,1,1)},uPhotoA:{value:x},uPhotoB:{value:x},uWords:{value:x},uBoxA:{value:new It(-9,-9,-8,-8)},uBoxB:{value:new It(-9,-9,-8,-8)},uTone:{value:new It(0,0,0,0)},uMarks:{value:new It},uAlong:{value:0}},xe=new Lt(new ui(1,1,1,mt),U(ot,w[ye]));return xe.frustumCulled=!1,xe.receiveShadow=!0,xe.renderOrder=1,Me.add(xe),{mesh:xe,uniforms:ot,pics:vt,number:st,at:0,tall:1,v:0}},it=re.map(({pics:vt,number:st})=>{let mt=at([],st);return mt.pics=vt.map((ot,xe)=>{let Te={...ot,frame:mt,slot:xe,side:ye,box:mt.uniforms[xe?"uBoxB":"uBoxA"].value,tone:0,show:0,shown:0,mark:0,texture:null};return R[ot.id]=Te,Te}),mt});return{s:Ne,n:ye,group:Me,still:new ft,c:1,q:0,frames:it,before:at([],"",120),after:at([],"",90),total:0,travel:0,base:0}}),V=re=>{re.texture||(re.texture=x,re.load().then(ye=>{let Me=document.createElement("canvas");Me.height=Math.round(Math.min(900,660/re.ratio)),Me.width=Math.round(Me.height*re.ratio),Me.getContext("2d").drawImage(ye,0,0,Me.width,Me.height);let Ne=new Bi(Me);Ne.colorSpace=Et,Ne.anisotropy=8,Ne.generateMipmaps=!0,Ne.minFilter=Ni,re.texture=Ne,re.light=bu(Me),re.frame.uniforms[re.slot?"uPhotoB":"uPhotoA"].value=Ne,re.show=1,s.initTexture(Ne)},()=>{re.show=0,re.failed=!0}))},K=90,oe=new Float32Array(K*3),J=new Float32Array(K*3);for(let re=0;re<K;re++)oe.set([(Math.random()-.5)*34,(Math.random()-.5)*23,Math.random()*36],re*3),J.set([Math.random(),Math.random(),Math.random()],re*3);let ae=new qt;ae.setAttribute("position",new At(oe,3)),ae.setAttribute("seed",new At(J,3));let $=new Rc(ae,new ci({vertexShader:xu,fragmentShader:yu,transparent:!0,depthWrite:!1,blending:_n,fog:!1,uniforms:{time:{value:0},flow:{value:0},px:{value:1},tint:{value:new We(.3,.3,.3)}}}));$.frustumCulled=!1,$.renderOrder=3,h.add($);let me=new Ra,Se=new Zn(-1,1,1,-1,0,1),ze=new ci({vertexShader:gu,fragmentShader:vu,toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{map:{value:null},time:{value:0},glitch:{value:1},power:{value:0},bend:{value:1},light:{value:0}}}),Ye=new Lt(new ui(2,2),ze);Ye.frustumCulled=!1,me.add(Ye);let Q=null,te=0,W=0,z=ys,F=ys.gap,se=14,ve=40,he=0,Z=0,le=re=>re>0?z.front+z.curve*re*re:z.front-z.radius+z.radius*Math.cos(-re/z.radius),A=re=>re>0?z.crest-re:z.crest+z.radius*Math.sin(Math.min(Math.PI/2,-re/z.radius));function Ee(){let re=te/W;z=re<.78?B_:ys,F=z.gap+(z===ys?mn((re-1.2)*5.2,0,3.6):0),u.aspect=re;let ye=Math.tan(u.fov*Math.PI/360),Me=F+z.wide+.95;u.userData.far=Math.max(z.far,Me/(ye*re)+z.front+1.2),u.updateProjectionMatrix();let Ne=-(u.userData.far-z.front-1)*ye;se=z.crest-Ne,ve=W/(2*ye*(u.userData.far-z.front-.5)),b.value.set(z.crest,z.radius,z.front,z.curve),Object.assign(m,{cos:Math.cos(z.angle),sin:Math.sin(z.angle),shift:z.shift,elbow:z.elbow,head:z.head,body:z.body});let at=z.wide-Gi.picture*2;D.forEach(it=>{let{s:vt,n:st,group:mt}=it,ot=z.wide/2,xe=Math.cos(z.turn),Te=Math.sin(z.turn);it.still.makeRotationY(-vt*z.turn).setPosition(vt*(F+ot*xe),0,ot*Te),it.c=xe,it.q=Te;let $e=0;it.frames.forEach(M=>{let P=M.pics.length>1?.14:0,H=M.pics.reduce((de,Ce)=>de+Ce.ratio,0),j=(at-P)/H,O=Gi.picture;M.pics.forEach(de=>{de.box.set(O,zl/2,O+j*de.ratio,zl/2+j),O+=j*de.ratio+P}),M.tall=j+zl,M.at=$e,$e+=M.tall,M.uniforms.uWords.value.dispose?.(),M.uniforms.uWords.value=T(M.number,M.tall)}),it.total=$e,it.start=.35,it.end=se-z.lower,it.travel=Math.max(0,it.start+it.total-it.end);for(let[M,P]of[[it.before,24],[it.after,16]])M.tall=P,M.uniforms.uWords.value.dispose?.(),M.uniforms.uWords.value=T("",P);Object.assign(v[st],{cos:xe,sin:Te})}),Ae(0),p.place(F+z.wide,8,40*ye*re),d.uniforms.focus.value.set(.5,.5+(z.head-1)/(2*ye*(u.userData.far-z.body))),d.uniforms.wide.value=re,$.material.uniforms.px.value=W*o/(2*ye)}let pe=new ft,ge=new ft,ce=new ft;function Ae(re){D.forEach(({s:ye,n:Me,group:Ne,still:at,c:it,q:vt})=>{let st=v[Me],mt=z.wide/2,ot=z.grip[Me]+he*(Me?-1:1)*1.15+Math.sin(re*7e-4+Me*2)*.06,xe=z.crest-ot,Te=le(xe);w[Me].value.z=xe,st.x=ye*(F+mt*it)+ye*mt*it-ye*vt*Te,st.y=ot,st.z=mt*vt*2+Te*it,st.roll=z.lean[Me]+Math.sin(re*43e-5+Me*1.9)*.006+he*.012,ge.makeTranslation(st.x,st.y,0),ce.makeTranslation(-st.x,-st.y,0),Ne.matrix.copy(ge).multiply(pe.makeRotationZ(st.roll)).multiply(ce).multiply(at),Ne.matrixWorldNeedsUpdate=!0})}function q(){let re=n.clientWidth,ye=n.clientHeight;if(!re||!ye)return;let Me=re!==te||ye!==W;te=re,W=ye,s.setSize(te,W,!1);let Ne=Math.round(te*o),at=Math.round(W*o);(!Q||Q.width!==Ne||Q.height!==at)&&(Q?.dispose(),Q=new lr(Ne,at,{samples:2,type:zr,colorSpace:"",generateMipmaps:!0,minFilter:Ni,magFilter:bi}),ze.uniforms.map.value=Q.texture),Me&&Ee()}let ue=document.fonts?.load?document.fonts.load('20px "DT LED"').catch(()=>{}):Promise.resolve();new ResizeObserver(q).observe(n),q(),ue.then(()=>{te&&Ee()});let C=()=>{let re=document.documentElement.classList.contains("theme-light")?1:0;d.uniforms.light.value=re,ze.uniforms.light.value=re,I.value=re,h.fog.color.set(re?13224389:131587),h.background.set(re?13224389:131587),p.theme(re),$.visible=!re};C(),addEventListener("trbn:theme",C);let y=null,N=-1,ne=!1,Y=-1,ee=new ft,Ie=new L,k=new L,_e=(re,ye)=>{let[Me,Ne]=window.trbnBend?window.trbnBend(re,ye,te,W):[re,ye];if(Me<0||Ne<0||Me>te||Ne>W)return-1;for(let at of D){ee.copy(at.group.matrixWorld).invert(),Ie.copy(u.position).applyMatrix4(ee),k.set(Me/te*2-1,1-Ne/W*2,.5).unproject(u).applyMatrix4(ee).sub(Ie);let it=z.front,vt=0,st=0;for(let Te=0;Te<4;Te++){let $e=(it-Ie.z)/k.z;vt=Ie.x+k.x*$e,st=Ie.y+k.y*$e,it=le(Math.max(-z.radius,z.crest-st))}let mt=z.crest-st,ot=vt+z.wide/2;if(mt<-z.radius*.8||ot<0||ot>z.wide)continue;let xe=mt>0?mt:-z.radius*Math.asin(mn(-mt/z.radius,0,1));for(let Te of at.frames)for(let $e of Te.pics){let M=xe-Te.v;if(ot>$e.box.x&&ot<$e.box.z&&M>$e.box.y&&M<$e.box.w)return $e.id}}return-1},qe=()=>{ne=!1;let re=y?_e(y.x,y.y):-1;re!==N&&(N=re,t.classList.toggle("is-pointing",re>=0),r(re))};t.addEventListener("pointermove",re=>{if(re.pointerType==="touch")return;let ye=n.getBoundingClientRect();y={x:re.clientX-ye.left,y:re.clientY-ye.top},ne=!0}),t.addEventListener("pointerleave",()=>{y=null,ne=!0}),t.addEventListener("click",re=>{if(re.target.closest("a, button"))return;let ye=n.getBoundingClientRect(),Me=_e(re.clientX-ye.left,re.clientY-ye.top);Me>=0&&a(Me)});let we=new L,Ue=(re,ye,Me)=>{let Ne=re.frame.v+Me;return we.set(ye-z.wide/2,A(Ne),le(Ne)).applyMatrix4(D[re.side].group.matrixWorld).project(u),[(we.x+1)/2*te,(1-we.y)/2*W]},rt=re=>{let ye=R[re],{x:Me,y:Ne,z:at,w:it}=ye.box,vt=(Me+at)/2,st=(Ne+it)/2,[mt,ot,xe,Te,$e]=[[Me,st],[vt,Ne],[at,st],[vt,it],[vt,st]].map(H=>Ue(ye,...H)),M=Math.sqrt(Math.hypot(xe[0]-mt[0],xe[1]-mt[1])*Math.hypot(Te[0]-ot[0],Te[1]-ot[1])/ye.ratio),P=M*ye.ratio;return{left:$e[0]-P/2,top:$e[1]-M/2,width:P,height:M}},Ze=!1;Promise.all([s.compileAsync(h,u),s.compileAsync(me,Se),ue]).then(()=>{Ze=!0},()=>{Ze=!0});let De=1,Pe=0,et=0,ct=0,G=0,be=!1,B=!0,X=0,ie=0,fe=0,Le=0,Ve=0,tt=null,He=(re,ye,Me)=>{if(!B||!Ze||!te)return;let Ne=(re-et)*Math.max(...D.map(P=>P.travel));et=re,Ve+=((Me?Ne/Me*1e3:0)-Ve)*(1-Math.exp(-Me/70));let at=mn(Math.abs(Ve)/34,0,1);ie+=Ne,fe+=Me*.0011+Math.abs(Ne)*.32,E.value=at>.08?at:0;let it=Math.min(.05,Me/1e3);Z+=((mn(Ve/26,-1,1)-he)*46-Z*9)*it,he+=Z*it,Ae(ye),D.forEach((P,H)=>{let j=re*P.travel;w[H].value.x=fe*(H?1.07:1)+H*2,w[H].value.y=.1+at*.2;let O=!1,de=(Oe,Je)=>(Oe.v=Je,Oe.uniforms.uPlace.value.set(Je,Oe.tall,z.wide),Oe.uniforms.uAlong.value=Je+(H?-j:j)+400*Gi.pitch,Oe.mesh.visible=Je<se+2&&Je+Oe.tall>-(Math.PI+1.6)*z.radius,Oe.mesh.visible);P.frames.forEach(Oe=>{let Je=H?P.end-Oe.at-Oe.tall+j:P.start+Oe.at-j;O=de(Oe,Je)||Je<se+9&&Je+Oe.tall>-9,Oe.pics.forEach(ke=>{O&&V(ke);let Qe=ke.id===N||ke.id===Y?1:0;ke.tone+=(Qe-ke.tone)*(1-Math.exp(-Me/(Qe?130:260))),ke.shown+=((ke.gone?0:ke.show)-ke.shown)*(1-Math.exp(-Me/(ke.gone?30:260))),ke.mark+=((ke.id===Y?1:0)-ke.mark)*(1-Math.exp(-Me/90));let ut=Oe.uniforms.uTone.value,yt=Oe.uniforms.uMarks.value;ke.slot?(ut.z=ke.tone,ut.w=ke.shown,yt.y=ke.mark):(ut.x=ke.tone,ut.y=ke.shown,yt.x=ke.mark)})});let Ce=P.frames[0],Be=P.frames[P.frames.length-1];de(P.before,(H?Be.v:Ce.v)-P.before.tall),de(P.after,H?Ce.v+Ce.tall:Be.v+Be.tall)});let vt=R[Y>=0?Y:N]||null,st=vt?.light||null;st!==tt&&(tt=st,p.tint(st),window.trbnRingTint?.(st)),De=Math.max(De*Math.exp(-Me/170),at*.22);let mt=y?y.x/te-.5:0,ot=y?y.y/W-.5:0;ct+=(mt-ct)*(1-Math.exp(-Me/260)),G+=(ot-G)*(1-Math.exp(-Me/260));let xe=mt*1.5,Te=-ot*1.2;if(Y>=0){let P=rt(Y);xe=((P.left+P.width/2)/te-.5)*1.5,Te=-((P.top+P.height/2)/W-.5)*1.2}else!y&&at>.05&&(xe=Math.sin(fe*.7)*.7,Te=Ve>0?.5:-.5);let $e=u.userData.far||40;if(u.position.set(ct*1.7,-G*1.1,$e),u.lookAt(0,0,0),g.position.y=Math.sin(ye*83e-5)*.05,g.rotation.set(Math.sin(ye*61e-5)*.006+G*.03,Math.sin(ye*47e-5)*.01+ct*.07,Math.sin(ye*39e-5)*.003),p.update(ye,Me,at*.07,xe,Te),d.uniforms.tint.value.lerp(Nt.setRGB(...st||[1,1,1],Et).lerp(Rt,.35),1-Math.exp(-Me/320)),ze.uniforms.time.value=ye/1e3,ze.uniforms.glitch.value=De,ze.uniforms.bend.value=document.documentElement.classList.contains("crt")?0:1,$.material.uniforms.time.value=ye/1e3,$.material.uniforms.flow.value=ie*.12,!Pe){X||(X=ye);let P=D.every(H=>H.frames.every(j=>!j.mesh.visible||j.v>se-1||j.pics.every(O=>O.show||O.failed)));(p.complete&&P&&++Le>2||ye-X>4200)&&(Pe=ye,R.forEach(H=>{H.shown=H.show}))}let M=Pe?Math.min(1,(ye-Pe)/700):0;ze.uniforms.power.value=1-(1-M)**3,s.toneMapping=Ii,s.setRenderTarget(Q),s.clear(),s.render(h,u),s.setRenderTarget(null),s.clear(),s.render(me,Se),(ne||y&&at>.01)&&qe(),n.style.opacity=String(Math.min(M*3,1)),Pe&&!be&&(be=!0,t.classList.add("tv-on"))},Rt=new We(1,1,1),Nt=new We;return{frame:He,rect:rt,get length(){return Math.max(...D.map(re=>re.travel))*ve},get side(){return N>=0?R[N].side:y&&y.x>te/2?1:0},seek(re){let ye=R[re],Me=D[ye.side],Ne=se*.46-(ye.box.y+ye.box.w)/2,at=ye.side?Ne-Me.end+ye.frame.at+ye.frame.tall:Me.start+ye.frame.at-Ne;return Me.travel?mn(at/Me.travel,0,1):0},hold(re){Y=re},take(re,ye){let Me=R[re];Me&&(Me.gone=ye,ye||(Me.shown=Me.show,Me.tone=1))},wave(re){p.wave(re)},show(re){B=re,n.style.display=re?"":"none",re&&q()},lighter(){o<=.8||(o=Math.max(.8,o-.2),s.setPixelRatio(o),q())}}}export{O_ as default,X_ as startFilm,z_ as startShelf};
