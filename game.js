(()=>{var nn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};function Ug(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=Ar("canvas");return i.style.display="block",i}function Pa(...i){let t="THREE."+i.shift();Rr?Rr("log",t,...i):console.log(t,...i)}function Tp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Tp(i);let t="THREE."+i.shift();if(Rr)Rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=Tp(i);let t="THREE."+i.shift();if(Rr)Rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yn(...i){let t=i.join(" ");t in af||(af[t]=!0,zt(...i))}function Ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Hu(i,t){return(i%t+t)%t}function Bg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ta(i,t,e){return(1-e)*i+e*t}function kg(i,t,e,n){return Ta(i,t,1-Math.exp(-e*n))}function Hg(i,t=1){return t-Math.abs(Hu(i,t*2)-t)}function Gg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xg(i,t){return i+Math.random()*(t-i)}function qg(i){return i*(.5-Math.random())}function $g(i){i!==void 0&&(of=i);let t=of+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yg(i){return i*Ea}function Zg(i){return i*Cr}function Jg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Qg(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}function Fh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Wh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function vf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Yo(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*_r.x-s*_r.y,ya.y=s*_r.x+r*_r.y):ya.copy(_r),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(Ip)}function g0(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;rl.copy(o),rl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:i}}function al(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,jo),i.getVertexAttribute("position",l,Qo),i.getVertexAttribute("position",c,tl);let h=g0(i,t,e,n,jo,Qo,tl,Af);if(h){let f=new U;Lr.getBarycoord(Af,jo,Qo,tl,f),s&&(i.getVertexAttribute("uv",o,el),i.getVertexAttribute("uv",l,nl),i.getVertexAttribute("uv",c,il),h.uv=new st().addScaledVector(el,f.x).addScaledVector(nl,f.y).addScaledVector(il,f.z)),r&&(i.getVertexAttribute("uv1",o,el),i.getVertexAttribute("uv1",l,nl),i.getVertexAttribute("uv1",c,il),h.uv1=new st().addScaledVector(el,f.x).addScaledVector(nl,f.y).addScaledVector(il,f.z)),a&&(i.getVertexAttribute("normal",o,wf),i.getVertexAttribute("normal",l,Ef),i.getVertexAttribute("normal",c,Tf),h.normal=new U().addScaledVector(wf,f.x).addScaledVector(Ef,f.y).addScaledVector(Tf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Lr.getNormal(jo,Qo,tl,u.normal),h.face=u,h.barycoord=f}return h}function Lf(i,t,e,n,s,r,a){let o=ru.distanceSqToPoint(i);if(o<e){let l=new U;ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Wu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Uf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function v0(i,t){let e=1-i;return e*e*t}function y0(i,t){return 2*(1-i)*i*t}function M0(i,t){return i*i*t}function Aa(i,t,e,n){return v0(i,t)+y0(i,e)+M0(i,n)}function S0(i,t){let e=1-i;return e*e*e*t}function b0(i,t){let e=1-i;return 3*e*e*i*t}function w0(i,t){return 3*(1-i)*i*i*t}function E0(i,t){return i*i*i*t}function Ra(i,t,e,n,s){return S0(i,t)+b0(i,e)+w0(i,n)+E0(i,s)}function T0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=P0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return $a(r,a,e,o,l,c,0),a}function Pp(i,t,e,n,s){let r;if(s===G0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ff(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ff(a/n|0,i[a],i[a+1],r);return r&&zr(r,r.next)&&(Za(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(i,t,e,n,s,r,a){if(!i)return;!a&&r&&F0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?R0(i,n,s,r):A0(i)){t.push(l.i,i.i,c.i),Za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=C0(zs(i),t),$a(i,t,e,n,s,r,2)):a===2&&I0(i,t,e,n,s,r):$a(zs(i),t,e,n,s,r,1);break}}}function A0(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&wa(s,o,r,l,a,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function R0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),m=ou(d,p,t,e,n),y=ou(v,g,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=m&&S&&S.z<=y;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&wa(o,h,l,f,c,u,T.x,T.y)&&Ue(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&wa(o,h,l,f,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&wa(o,h,l,f,c,u,T.x,T.y)&&Ue(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&wa(o,h,l,f,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function C0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!zr(n,s)&&Dp(n,e,e.next,s)&&Ya(n,s)&&Ya(s,n)&&(t.push(n.i,e.i,s.i),Za(e),Za(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function I0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z0(a,o)){let l=Np(a,o);a=zs(a,a.next),l=zs(l,l.next),$a(a,t,e,n,s,r,0),$a(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function P0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(B0(c))}s.sort(L0);for(let r=0;r<s.length;r++)e=D0(s[r],e);return e}function L0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function D0(i,t){let e=N0(i,t);if(!e)return t;let n=Np(e,i);return zs(n,n.next),zs(e,e.next)}function N0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(zr(i,e))return e;do{if(zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ya(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&U0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function U0(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function F0(i,t,e,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O0(s)}function O0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function wa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Lp(i,t,e,n,s,r,a,o)}function z0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!k0(i,t)&&(Ya(i,t)&&Ya(t,i)&&H0(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||zr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function Dp(i,t,e,n){let s=dl(Ue(i,t,e)),r=dl(Ue(i,t,n)),a=dl(Ue(e,n,i)),o=dl(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&ul(i,e,t)||r===0&&ul(i,n,t)||a===0&&ul(e,i,n)||o===0&&ul(e,t,n))}function ul(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dl(i){return i>0?1:i<0?-1:0}function k0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ya(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function H0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Np(i,t){let e=lu(i.i,i.x,i.y),n=lu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=lu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Of(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function W0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zf(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function X0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Y0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Z0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Fp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Y0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Gf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function s_(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function r_(i){Math.abs(i)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),i=jt(i,-65504,65504),zi.floatView[0]=i;let t=zi.uint32View[0],e=t>>23&511;return zi.baseTable[e]+((t&8388607)>>zi.shiftTable[e])}function a_(i){let t=i>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[t]+(i&1023)]+zi.exponentTable[t],zi.floatView[0]}function Yu(i,t,e,n){let s=o_(n);switch(e){case Pu:return i*t;case Xr:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case Lu:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case pc:case gc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:case fo:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o_(i){switch(i){case Cn:case Au:return{byteLength:1,components:1};case Wr:case Ru:case cn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case di:case ic:case an:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var $f,pu,Yf,ro,Zf,Gr,hs,ln,De,Gs,Vr,us,mu,gu,Jf,Vs,Kf,jf,Qf,tp,ep,np,ip,sp,_u,xu,rp,ap,op,lp,cp,hp,up,dp,fp,vl,yl,Ml,Er,Sl,bl,wl,El,ec,pp,mp,Ei,vu,yu,Mu,Su,bu,ao,wu,Eu,Vi,ds,Ws,oo,Us,qn,Tl,Fe,nc,Tu,Le,gp,fs,Cn,Au,Ru,Wr,ic,di,an,cn,sc,rc,Xs,Cu,Iu,Pu,Lu,On,yi,Ti,Xr,ac,ps,oc,lc,lo,co,ho,uo,cc,hc,uc,dc,fc,pc,mc,gc,_c,fo,xc,vc,yc,Mc,Sc,bc,wc,Ec,Tc,Ac,Rc,Cc,Ic,Pc,Lc,Dc,Nc,Uc,Fc,Oc,po,Bc,Ca,Al,_l,eu,nu,iu,su,_p,mo,xp,Wi,He,Fs,Ia,Me,xl,Du,Nu,vp,yp,Mp,Sp,Uu,bp,wp,Fu,Ou,Bu,zu,ku,$n,Tr,Fg,af,Rr,Rp,Mi,dn,of,Ea,Cr,qr,Zu,st,Zn,Ju,U,Ch,lf,Ku,Wt,Ih,cf,hf,ue,sr,Rl,t0,Ir,e0,Lh,sn,ju,we,Cl,Nn,La,Il,tc,Yt,rr,ri,n0,i0,ts,Bo,Ln,uf,df,Si,Da,s0,ff,ar,Di,zo,ma,r0,a0,pf,mf,gf,_f,o0,or,Dh,Nh,Uh,Oe,Ge,l0,Pr,Cp,ai,Cs,ft,fn,Na,Os,oi,Ni,Oh,Ui,lr,cr,xf,Bh,zh,kh,Hh,Gh,Vh,Lr,bi,Fi,li,ko,hr,ur,dr,es,ns,Is,ga,Ho,Go,Ps,c0,Ze,Vo,h0,me,Dr,Nr,be,u0,_a,Xh,Jn,d0,Xn,qh,fr,Dn,xa,xi,Wo,Xo,ve,Ua,xn,Ur,$h,f0,p0,ci,m0,hi,ss,pr,va,mr,gr,_r,ya,Ip,qo,Ma,$o,yf,Yh,Mf,Bs,Oi,Zh,Zo,Jo,Fa,We,Sf,Ls,Ko,bf,jo,Qo,tl,wf,Ef,Tf,el,nl,il,Jh,sl,Af,rl,te,ui,Tn,xr,Rf,ol,Cf,_0,Sa,ba,Kn,Ds,x0,ll,wi,If,Pl,Fr,Pf,ru,cl,hl,Oa,Ba,An,Hi,za,ka,rs,Rn,Ha,Un,Or,Ll,Df,Nf,Kh,jh,Qh,Dl,Ga,Nl,Va,Ul,Wa,Fl,Xa,au,Ol,qa,Br,cu,Ns,Ja,V0,Ve,ks,Ka,Up,q0,$0,rn,Bl,yn,ja,Qa,zl,kl,as,Hl,Gl,Vl,Wl,Fn,os,Xl,ql,$l,to,ls,Yl,wr,Zl,Op,cs,Bi,hu,Jl,yr,kr,eo,Hs,Kl,tu,Vf,Wf,jl,pl,ml,vi,no,is,Xf,qf,vn,io,uu,so,Gi,Mr,Sr,Hr,Ql,qu,J0,$u,K0,j0,Q0,t_,e_,n_,i_,gl,du,Pe,rb,Qu,fu,zi,jn,td=nn(()=>{$f=0,pu=1,Yf=2,ro=1,Zf=2,Gr=3,hs=0,ln=1,De=2,Gs=0,Vr=1,us=2,mu=3,gu=4,Jf=5,Vs=100,Kf=101,jf=102,Qf=103,tp=104,ep=200,np=201,ip=202,sp=203,_u=204,xu=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,vl=0,yl=1,Ml=2,Er=3,Sl=4,bl=5,wl=6,El=7,ec=0,pp=1,mp=2,Ei=0,vu=1,yu=2,Mu=3,Su=4,bu=5,ao=6,wu=7,Eu=300,Vi=301,ds=302,Ws=303,oo=304,Us=1e3,qn=1001,Tl=1002,Fe=1003,nc=1004,Tu=1005,Le=1006,gp=1007,fs=1008,Cn=1009,Au=1010,Ru=1011,Wr=1012,ic=1013,di=1014,an=1015,cn=1016,sc=1017,rc=1018,Xs=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,On=1023,yi=1026,Ti=1027,Xr=1028,ac=1029,ps=1030,oc=1031,lc=1033,lo=33776,co=33777,ho=33778,uo=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37488,_c=37489,fo=37490,xc=37491,vc=37808,yc=37809,Mc=37810,Sc=37811,bc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Lc=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,po=36285,Bc=36286,Ca=2300,Al=2301,_l=2302,eu=2303,nu=2400,iu=2401,su=2402,_p=3200,mo=0,xp=1,Wi="",He="srgb",Fs="srgb-linear",Ia="linear",Me="srgb",xl=7680,Du=7681,Nu=517,vp=519,yp=512,Mp=513,Sp=514,Uu=515,bp=516,wp=517,Fu=518,Ou=519,Bu=35044,zu=35048,ku="300 es",$n=2e3,Tr=2001;Fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fg.Float16Array=Float16Array);af={},Rr=null;Rp={[vl]:vl,[Ml]:wl,[Sl]:Sl,[Er]:bl,[yl]:yl,[wl]:Ml,[El]:El,[bl]:Er},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,Ea=Math.PI/180,Cr=180/Math.PI;qr={DEG2RAD:Ea,RAD2DEG:Cr,generateUUID:Xi,clamp:jt,euclideanModulo:Hu,mapLinear:Bg,inverseLerp:zg,lerp:Ta,damp:kg,pingpong:Hg,smoothstep:Gg,smootherstep:Vg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:$g,degToRad:Yg,radToDeg:Zg,isPowerOfTwo:Jg,ceilPowerOfTwo:Kg,floorPowerOfTwo:go,setQuaternionFromProperEuler:jg,normalize:Vu,denormalize:Gu},Zu=class Zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;st=Zu,Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ju=class Ju{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ju.prototype.isVector3=!0;U=Ju,Ch=new U,lf=new Zn,Ku=class Ku{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],y=s[1],T=s[4],S=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*v+o*y+l*R,r[3]=a*g+o*T+l*E,r[6]=a*m+o*S+l*_,r[1]=c*v+h*y+f*R,r[4]=c*g+h*T+f*E,r[7]=c*m+h*S+f*_,r[2]=u*v+d*y+p*R,r[5]=u*g+d*T+p*E,r[8]=u*m+d*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ku.prototype.isMatrix3=!0;Wt=Ku,Ih=new Wt,cf=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue=Qg();Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=Ar("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ph(s[a].image)):r.push(Ph(s[a]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};e0=0,Lh=new U,sn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Le,a=fs,o=On,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Xi(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Eu;sn.DEFAULT_ANISOTROPY=1;ju=class ju{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(d+1)/2,R=(m+1)/2,E=(h+u)/4,_=(f+v)/4,x=(p+g)/4;return T>S&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=_/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=x/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ju.prototype.isVector4=!0;we=ju,Cl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Il=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},tc=class tc{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ts.crossVectors(n,Ln),ts.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ts.crossVectors(n,Ln)),ts.normalize(),Bo.crossVectors(Ln,ts),s[0]=ts.x,s[4]=Bo.x,s[8]=Ln.x,s[1]=ts.y,s[5]=Bo.y,s[9]=Ln.y,s[2]=ts.z,s[6]=Bo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],T=n[7],S=n[11],R=n[15],E=s[0],_=s[4],x=s[8],A=s[12],w=s[1],P=s[5],L=s[9],I=s[13],N=s[2],z=s[6],V=s[10],B=s[14],q=s[3],W=s[7],K=s[11],ht=s[15];return r[0]=a*E+o*w+l*N+c*q,r[4]=a*_+o*P+l*z+c*W,r[8]=a*x+o*L+l*V+c*K,r[12]=a*A+o*I+l*B+c*ht,r[1]=h*E+f*w+u*N+d*q,r[5]=h*_+f*P+u*z+d*W,r[9]=h*x+f*L+u*V+d*K,r[13]=h*A+f*I+u*B+d*ht,r[2]=p*E+v*w+g*N+m*q,r[6]=p*_+v*P+g*z+m*W,r[10]=p*x+v*L+g*V+m*K,r[14]=p*A+v*I+g*B+m*ht,r[3]=y*E+T*w+S*N+R*q,r[7]=y*_+T*P+S*z+R*W,r[11]=y*x+T*L+S*V+R*K,r[15]=y*A+T*I+S*B+R*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],y=l*d-c*u,T=o*d-c*f,S=o*u-l*f,R=a*d-c*h,E=a*u-l*h,_=a*f-o*h;return e*(v*y-g*T+m*S)-n*(p*y-g*R+m*E)+s*(p*T-v*R+m*_)-r*(p*S-v*E+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=e*o-n*a,T=e*l-s*a,S=e*c-r*a,R=n*l-s*o,E=n*c-r*o,_=s*c-r*l,x=h*v-f*p,A=h*g-u*p,w=h*m-d*p,P=f*g-u*v,L=f*m-d*v,I=u*m-d*g,N=y*I-T*L+S*P+R*w-E*A+_*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(o*I-l*L+c*P)*z,t[1]=(s*L-n*I-r*P)*z,t[2]=(v*_-g*E+m*R)*z,t[3]=(u*E-f*_-d*R)*z,t[4]=(l*w-a*I-c*A)*z,t[5]=(e*I-s*w+r*A)*z,t[6]=(g*S-p*_-m*T)*z,t[7]=(h*_-u*S+d*T)*z,t[8]=(a*L-o*w+c*x)*z,t[9]=(n*w-e*L-r*x)*z,t[10]=(p*E-v*S+m*y)*z,t[11]=(f*S-h*E-d*y)*z,t[12]=(o*A-a*P-l*x)*z,t[13]=(e*P-n*A+s*x)*z,t[14]=(v*T-p*R-g*y)*z,t[15]=(h*R-f*T+u*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,g=a*f,m=o*f,y=l*c,T=l*h,S=l*f,R=n.x,E=n.y,_=n.z;return s[0]=(1-(v+m))*R,s[1]=(d+S)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(u+m))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(p+T)*_,s[9]=(g-y)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let c=1/a,h=1/o,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,e.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===$n)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===$n)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Tr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tc.prototype.isMatrix4=!0;Yt=tc,rr=new U,ri=new Yt,n0=new U(0,0,0),i0=new U(1,1,1),ts=new U,Bo=new U,Ln=new U,uf=new Yt,df=new Zn,Si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,ff=new U,ar=new Zn,Di=new Yt,zo=new U,ma=new U,r0=new U,a0=new Zn,pf=new U(1,0,0),mf=new U(0,1,0),gf=new U(0,0,1),_f={type:"added"},o0={type:"removed"},or={type:"childadded",child:null},Dh={type:"childremoved",child:null},Nh=!0,Uh=!0,Oe=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Si,n=new Zn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Wt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Nh,this.matrixWorldAutoUpdate=Uh,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return ff.copy(t).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(ma,zo,this.up):Di.lookAt(zo,ma,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Di),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),or.child=t,this.dispatchEvent(or),or.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh=t}};Oe.DEFAULT_UP=new U(0,1,0);Ge=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},l0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Cs={h:0,s:0,l:0};ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Hu(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fh(a,r,t+1/3),this.g=Fh(a,r,t),this.b=Fh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ue.workingToColorSpace(fn.copy(this),t),Math.round(jt(fn.r*255,0,255))*65536+Math.round(jt(fn.g*255,0,255))*256+Math.round(jt(fn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=He){ue.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Cs),ai.s===0&&(ai.h=Cs.h),Cs.s===0&&(Cs.h=ai.h);let n=Ta(ai.h,Cs.h,e),s=Ta(ai.s,Cs.s,e),r=Ta(ai.l,Cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ft;ft.NAMES=Cp;Na=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new U,Ni=new U,Oh=new U,Ui=new U,lr=new U,cr=new U,xf=new U,Bh=new U,zh=new U,kh=new U,Hh=new we,Gh=new we,Vh=new we,Lr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ni.subVectors(n,e),Oh.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(Ni),l=oi.dot(Oh),c=Ni.dot(Ni),h=Ni.dot(Oh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Hh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,n),Vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Gh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ni.subVectors(t,e),oi.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),Bh.subVectors(t,n);let l=lr.dot(Bh),c=cr.dot(Bh);if(l<=0&&c<=0)return e.copy(n);zh.subVectors(t,s);let h=lr.dot(zh),f=cr.dot(zh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(lr,a);kh.subVectors(t,r);let d=lr.dot(kh),p=cr.dot(kh);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(cr,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return xf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(xf,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),Ho.subVectors(this.max,ga),hr.subVectors(t.a,ga),ur.subVectors(t.b,ga),dr.subVectors(t.c,ga),!Wh(c0,hr,ur,dr,Ho)))return!1;es.subVectors(ur,hr),ns.subVectors(dr,ur),Is.subVectors(hr,dr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Is.z,Is.y,es.z,0,-es.x,ns.z,0,-ns.x,Is.z,0,-Is.x,-es.y,es.x,0,-ns.y,ns.x,0,-Is.y,Is.x,0];return Wh(e,hr,ur,dr,Ho)?(Go.crossVectors(es,ns),e=[Go.x,Go.y,Go.z],Wh(e,hr,ur,dr,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new U,new U,new U,new U,new U,new U,new U,new U],li=new U,ko=new bi,hr=new U,ur=new U,dr=new U,es=new U,ns=new U,Is=new U,ga=new U,Ho=new U,Go=new U,Ps=new U,c0=[1,0,0,0,1,0,0,0,1];Ze=new U,Vo=new st,h0=0,me=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.array)}},Dr=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Nr=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}},be=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},u0=new bi,_a=new U,Xh=new U,Jn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):u0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(Xh)),this.expandByPoint(_a.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d0=0,Xn=new Yt,qh=new Oe,fr=new U,Dn=new bi,xa=new bi,xi=new U,Wo=new U,Xo=new U,ve=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ug(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,Dn.min),Xo.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(Dn.min,xa.min),Xo.addVectors(Dn.max,xa.max),Dn.expandByPoint(Wo),Dn.expandByPoint(Xo)):(Dn.expandByPoint(xa.min),Dn.expandByPoint(xa.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xi.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(t,c),xi.add(fr)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new U,l[A]=new U;let h=new U,f=new U,u=new U,d=new st,p=new st,v=new st,g=new U,m=new U;function y(A,w,P){c[A]=c[w]=c[P]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,P),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(L),o[A].add(g),o[w].add(g),o[P].add(g),l[A].add(m),l[w].add(m),l[P].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,w=T.length;A<w;++A){let P=T[A],L=P.start,I=P.count;for(let N=L,z=Math.min(t.count,L+I);N<z;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new U,R=new U,E=new U,_=new U;function x(A){E.fromBufferAttribute(s,A),_.copy(E);let w=o[A];S.copy(w),S.sub(E.multiplyScalar(E.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,w);let L=R.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,L)}for(let A=0,w=n.count;A<w;++A)c[A]&&x(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new me(u,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ua=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};xn=new U,Ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.data.array)}},$h=new U,f0=new U,p0=new Wt,ci=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$h.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p0.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},m0=0,hi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Vr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=xu,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ss=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},va=new U,mr=new U,gr=new U,_r=new st,ya=new st,Ip=new Yt,qo=new U,Ma=new U,$o=new U,yf=new st,Yh=new st,Mf=new st,Bs=class extends Oe{constructor(t=new ss){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ua(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new Ur(n,3,0,!1)),pr.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yo(qo.set(-.5,-.5,0),gr,a,mr,s,r),Yo(Ma.set(.5,-.5,0),gr,a,mr,s,r),Yo($o.set(.5,.5,0),gr,a,mr,s,r),yf.set(0,0),Yh.set(1,0),Mf.set(1,1);let o=t.ray.intersectTriangle(qo,Ma,$o,!1,va);if(o===null&&(Yo(Ma.set(-.5,.5,0),gr,a,mr,s,r),Yh.set(0,1),o=t.ray.intersectTriangle(qo,$o,Ma,!1,va),o===null))return;let l=t.ray.origin.distanceTo(va);l<t.near||l>t.far||e.push({distance:l,point:va.clone(),uv:Lr.getInterpolation(va,qo,Ma,$o,yf,Yh,Mf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};Oi=new U,Zh=new U,Zo=new U,Jo=new U,Fa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zh.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=Jo.dot(this.direction),l=-Jo.dot(Zo),c=Jo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zh).addScaledVector(Zo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,T=n.z-a.z,S=Math.abs(l),R=Math.abs(c),E=Math.abs(h),_,x,A,w,P,L,I,N,z,V,B,q;if(S>=R&&S>=E?(A=l,L=f,z=p,q=m,l>=0?(_=c,x=h,w=u,P=d,I=v,N=g,V=y,B=T):(_=h,x=c,w=d,P=u,I=g,N=v,V=T,B=y)):R>=E?(A=c,L=u,z=v,q=y,c>=0?(_=h,x=l,w=d,P=f,I=g,N=p,V=T,B=m):(_=l,x=h,w=f,P=d,I=p,N=g,V=m,B=T)):(A=h,L=d,z=g,q=T,h>=0?(_=l,x=c,w=f,P=u,I=p,N=v,V=m,B=y):(_=c,x=l,w=u,P=f,I=v,N=p,V=y,B=m)),A===0)return null;let W=_/A,K=x/A,ht=1/A,xt=w-W*L,Nt=P-K*L,Y=I-W*z,yt=N-K*z,At=V-W*q,Ft=B-K*q,Mt=At*yt-Ft*Y,Ot=xt*Ft-Nt*At,Ce=Y*Nt-yt*xt;if(s){if(Mt<0||Ot<0||Ce<0)return null}else if((Mt<0||Ot<0||Ce<0)&&(Mt>0||Ot>0||Ce>0))return null;let kt=Mt+Ot+Ce;if(kt===0)return null;let ee=ht*(Mt*L+Ot*z+Ce*q);return(kt>0?ee<0:ee>0)?null:this.at(ee/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sf=new Yt,Ls=new Fa,Ko=new Jn,bf=new U,jo=new U,Qo=new U,tl=new U,wf=new U,Ef=new U,Tf=new U,el=new st,nl=new st,il=new st,Jh=new we,sl=new we,Af=new U,rl=new U,te=class extends Oe{constructor(t=new ve,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){sl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Jh.fromBufferAttribute(a[c],e),o?sl.addScaledVector(Jh,f):sl.addScaledVector(Jh.sub(n),f))}n.add(sl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Ko.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ko,bf)===null||Ls.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,R=T;S<R;S+=3){let E=o.getX(S),_=o.getX(S+1),x=o.getX(S+2);s=al(this,m,t,n,c,h,f,E,_,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);s=al(this,a,t,n,c,h,f,y,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,R=T;S<R;S+=3){let E=S,_=S+1,x=S+2;s=al(this,m,t,n,c,h,f,E,_,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=g,T=g+1,S=g+2;s=al(this,a,t,n,c,h,f,y,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};ui=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tn=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Yt,Rf=new Yt,ol=[],Cf=new bi,_0=new Yt,Sa=new te,ba=new Jn,Kn=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Cf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Cf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),ba.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Rf.multiplyMatrices(n,xr),Sa.matrixWorld=Rf,Sa.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Xr,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ds=new Jn,x0=new st(.5,.5),ll=new U,wi=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,m-p,R-y).normalize(),s[1].setComponents(c+a,d+h,m+p,R+y).normalize(),s[2].setComponents(c+o,d+f,m+v,R+T).normalize(),s[3].setComponents(c-o,d-f,m-v,R-T).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,d-u,m-g,R-S).normalize();else if(s[4].setComponents(c-l,d-u,m-g,R-S).normalize(),e===$n)s[5].setComponents(c+l,d+u,m+g,R+S).normalize();else if(e===Tr)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=x0.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new Yt,Pl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Fr=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new Yt,ru=new Fa,cl=new Jn,hl=new U,Oa=class extends Oe{constructor(t=new ve,e=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Pf.copy(s).invert(),ru.copy(t.ray).applyMatrix4(Pf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);hl.fromBufferAttribute(f,g),Lf(hl,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)hl.fromBufferAttribute(f,p),Lf(hl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ba=class extends sn{constructor(t=[],e=Vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},An=class extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends sn{constructor(t,e,n=di,s,r,a,o=Fe,l=Fe,c,h=yi,f=1){if(h!==yi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends Hi{constructor(t,e=di,n=Vi,s,r,a=Fe,o=Fe,l,c=yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function p(v,g,m,y,T,S,R,E,_,x,A){let w=S/_,P=R/x,L=S/2,I=R/2,N=E/2,z=_+1,V=x+1,B=0,q=0,W=new U;for(let K=0;K<V;K++){let ht=K*P-I;for(let xt=0;xt<z;xt++){let Nt=xt*w-L;W[v]=Nt*y,W[g]=ht*T,W[m]=N,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=E>0?1:-1,h.push(W.x,W.y,W.z),f.push(xt/_),f.push(1-K/x),B+=1}}for(let K=0;K<x;K++)for(let ht=0;ht<_;ht++){let xt=u+ht+z*K,Nt=u+ht+z*(K+1),Y=u+(ht+1)+z*(K+1),yt=u+(ht+1)+z*K;l.push(xt,Nt,yt),l.push(Nt,Y,yt),q+=6}o.addGroup(d,q,A),d+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Rn=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=n/2,m=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function y(){let S=new U,R=new U,E=0,_=(e-t)/n;for(let x=0;x<=r;x++){let A=[],w=x/r,P=w*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,N=I*l+o,z=Math.sin(N),V=Math.cos(N);R.x=P*z,R.y=-w*n+g,R.z=P*V,f.push(R.x,R.y,R.z),S.set(z,_,V).normalize(),u.push(S.x,S.y,S.z),d.push(I,1-w),A.push(p++)}v.push(A)}for(let x=0;x<s;x++)for(let A=0;A<r;A++){let w=v[A][x],P=v[A+1][x],L=v[A+1][x+1],I=v[A][x+1];(t>0||A!==0)&&(h.push(w,P,I),E+=3),(e>0||A!==r-1)&&(h.push(P,L,I),E+=3)}c.addGroup(m,E,0),m+=E}function T(S){let R=p,E=new st,_=new U,x=0,A=S===!0?t:e,w=S===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),p++;let P=p;for(let L=0;L<=s;L++){let N=L/s*l+o,z=Math.cos(N),V=Math.sin(N);_.x=A*V,_.y=g*w,_.z=A*z,f.push(_.x,_.y,_.z),u.push(0,w,0),E.x=z*.5+.5,E.y=V*.5*w+.5,d.push(E.x,E.y),p++}for(let L=0;L<s;L++){let I=R+L,N=P+L;S===!0?h.push(N,N+1,I):h.push(N+1,N,I),x+=3}c.addGroup(m,x,S===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class i extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Yt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Df=new U,Nf=new U,Kh=new Wu,jh=new Wu,Qh=new Wu,Dl=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),c=Nf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Kh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),jh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),Qh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),jh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Qh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Kh.calc(l),jh.calc(l),Qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ga=class extends Un{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends Un{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,s.x,r.x,a.x,o.x),Ra(t,s.y,r.y,a.y,o.y),Ra(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends Un{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Un{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Un{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Un{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(t,s.x,r.x,a.x),Aa(t,s.y,r.y,a.y),Aa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Uf(o,l.x,c.x,h.x,f.x),Uf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},au=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Dl,CubicBezierCurve:Ga,CubicBezierCurve3:Nl,EllipseCurve:Or,LineCurve:Va,LineCurve3:Ul,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Fl,SplineCurve:Xa}),Ol=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new au[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new au[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qa=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Va(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wa(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ga(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Br=class extends qa{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qa().fromJSON(s))}return this}};cu=class{static triangulate(t,e,n=2){return T0(t,e,n)}},Ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Of(t),Bf(n,t);let a=t.length;e.forEach(Of);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bf(n,e[l]);let o=cu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Ja=class i extends ve{constructor(t=new Br([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:V0,T,S=!1,R,E,_,x;if(m){T=m.getSpacedPoints(h),S=!0,u=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,tt),E=new U,_=new U,x=new U}u||(g=0,d=0,p=0,v=0);let A=o.extractPoints(c),w=A.shape,P=A.holes;!Ns.isClockWise(w)&&(w=w.reverse());for(let tt=0,ut=P.length;tt<ut;tt++){let ot=P[tt];Ns.isClockWise(ot)&&(P[tt]=ot.reverse())}function I(tt){let ot=10000000000000001e-36,Tt=tt[0];for(let _t=1;_t<=tt.length;_t++){let $t=_t%tt.length,Dt=tt[$t],ne=Dt.x-Tt.x,ce=Dt.y-Tt.y,xe=ne*ne+ce*ce,O=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Tt.x),Math.abs(Tt.y)),$e=ot*O*O;if(xe<=$e){tt.splice($t,1),_t--;continue}Tt=Dt}}I(w),P.forEach(I);let N=P.length,z=w;for(let tt=0;tt<N;tt++){let ut=P[tt];w=w.concat(ut)}function V(tt,ut,ot){return ut||Bt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,ot)}let B=w.length;function q(tt,ut,ot){let Tt,_t,$t,Dt=tt.x-ut.x,ne=tt.y-ut.y,ce=ot.x-tt.x,xe=ot.y-tt.y,O=Dt*Dt+ne*ne,$e=Dt*xe-ne*ce;if(Math.abs($e)>Number.EPSILON){let ie=Math.sqrt(O),Te=Math.sqrt(ce*ce+xe*xe),lt=ut.x-ne/ie,ze=ut.y+Dt/ie,Ht=ot.x-xe/Te,Xt=ot.y+ce/Te,C=((Ht-lt)*xe-(Xt-ze)*ce)/(Dt*xe-ne*ce);Tt=lt+Dt*C-tt.x,_t=ze+ne*C-tt.y;let M=Tt*Tt+_t*_t;if(M<=2)return new st(Tt,_t);$t=Math.sqrt(M/2)}else{let ie=!1;Dt>Number.EPSILON?ce>Number.EPSILON&&(ie=!0):Dt<-Number.EPSILON?ce<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(xe)&&(ie=!0),ie?(Tt=-ne,_t=Dt,$t=Math.sqrt(O)):(Tt=Dt,_t=ne,$t=Math.sqrt(O/2))}return new st(Tt/$t,_t/$t)}let W=[];for(let tt=0,ut=z.length,ot=ut-1,Tt=tt+1;tt<ut;tt++,ot++,Tt++)ot===ut&&(ot=0),Tt===ut&&(Tt=0),W[tt]=q(z[tt],z[ot],z[Tt]);let K=[],ht,xt=W.concat();for(let tt=0,ut=N;tt<ut;tt++){let ot=P[tt];ht=[];for(let Tt=0,_t=ot.length,$t=_t-1,Dt=Tt+1;Tt<_t;Tt++,$t++,Dt++)$t===_t&&($t=0),Dt===_t&&(Dt=0),ht[Tt]=q(ot[Tt],ot[$t],ot[Dt]);K.push(ht),xt=xt.concat(ht)}let Nt;if(g===0)Nt=Ns.triangulateShape(z,P);else{let tt=[],ut=[];for(let ot=0;ot<g;ot++){let Tt=ot/g,_t=d*Math.cos(Tt*Math.PI/2),$t=p*Math.sin(Tt*Math.PI/2)+v;for(let Dt=0,ne=z.length;Dt<ne;Dt++){let ce=V(z[Dt],W[Dt],$t);Ot(ce.x,ce.y,-_t),Tt===0&&tt.push(ce)}for(let Dt=0,ne=N;Dt<ne;Dt++){let ce=P[Dt];ht=K[Dt];let xe=[];for(let O=0,$e=ce.length;O<$e;O++){let ie=V(ce[O],ht[O],$t);Ot(ie.x,ie.y,-_t),Tt===0&&xe.push(ie)}Tt===0&&ut.push(xe)}}Nt=Ns.triangulateShape(tt,ut)}let Y=Nt.length,yt=p+v;for(let tt=0;tt<B;tt++){let ut=u?V(w[tt],xt[tt],yt):w[tt];S?(_.copy(R.normals[0]).multiplyScalar(ut.x),E.copy(R.binormals[0]).multiplyScalar(ut.y),x.copy(T[0]).add(_).add(E),Ot(x.x,x.y,x.z)):Ot(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<B;ut++){let ot=u?V(w[ut],xt[ut],yt):w[ut];S?(_.copy(R.normals[tt]).multiplyScalar(ot.x),E.copy(R.binormals[tt]).multiplyScalar(ot.y),x.copy(T[tt]).add(_).add(E),Ot(x.x,x.y,x.z)):Ot(ot.x,ot.y,f/h*tt)}for(let tt=g-1;tt>=0;tt--){let ut=tt/g,ot=d*Math.cos(ut*Math.PI/2),Tt=p*Math.sin(ut*Math.PI/2)+v;for(let _t=0,$t=z.length;_t<$t;_t++){let Dt=V(z[_t],W[_t],Tt);Ot(Dt.x,Dt.y,f+ot)}for(let _t=0,$t=P.length;_t<$t;_t++){let Dt=P[_t];ht=K[_t];for(let ne=0,ce=Dt.length;ne<ce;ne++){let xe=V(Dt[ne],ht[ne],Tt);S?Ot(xe.x,xe.y+T[h-1].y,T[h-1].x+ot):Ot(xe.x,xe.y,f+ot)}}}At(),Ft();function At(){let tt=s.length/3;if(u){let ut=0,ot=B*ut;for(let Tt=0;Tt<Y;Tt++){let _t=Nt[Tt];Ce(_t[2]+ot,_t[1]+ot,_t[0]+ot)}ut=h+g*2,ot=B*ut;for(let Tt=0;Tt<Y;Tt++){let _t=Nt[Tt];Ce(_t[0]+ot,_t[1]+ot,_t[2]+ot)}}else{for(let ut=0;ut<Y;ut++){let ot=Nt[ut];Ce(ot[2],ot[1],ot[0])}for(let ut=0;ut<Y;ut++){let ot=Nt[ut];Ce(ot[0]+B*h,ot[1]+B*h,ot[2]+B*h)}}n.addGroup(tt,s.length/3-tt,0)}function Ft(){let tt=s.length/3,ut=0;Mt(z,ut),ut+=z.length;for(let ot=0,Tt=P.length;ot<Tt;ot++){let _t=P[ot];Mt(_t,ut),ut+=_t.length}n.addGroup(tt,s.length/3-tt,1)}function Mt(tt,ut){let ot=tt.length;for(;--ot>=0;){let Tt=ot,_t=ot-1;_t<0&&(_t=tt.length-1);for(let $t=0,Dt=h+g*2;$t<Dt;$t++){let ne=B*$t,ce=B*($t+1),xe=ut+Tt+ne,O=ut+_t+ne,$e=ut+_t+ce,ie=ut+Tt+ce;kt(xe,O,$e,ie)}}}function Ot(tt,ut,ot){l.push(tt),l.push(ut),l.push(ot)}function Ce(tt,ut,ot){ee(tt),ee(ut),ee(ot);let Tt=s.length/3,_t=y.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);pe(_t[0]),pe(_t[1]),pe(_t[2])}function kt(tt,ut,ot,Tt){ee(tt),ee(ut),ee(Tt),ee(ut),ee(ot),ee(Tt);let _t=s.length/3,$t=y.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);pe($t[0]),pe($t[1]),pe($t[3]),pe($t[1]),pe($t[2]),pe($t[3])}function ee(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function pe(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return W0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new au[s.type]().fromJSON(s)),new i(n,t.options)}},V0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-f),new st(u,1-p),new st(v,1-m)]:[new st(o,1-l),new st(h,1-f),new st(d,1-p),new st(g,1-m)]}};Ve=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let T=0;T<c;T++){let S=T*f-r;p.push(S,-y,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+c*m,S=y+c*(m+1),R=y+1+c*(m+1),E=y+1+c*m;d.push(T,S,E),d.push(S,R,E)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ks=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let y=[],T=m/n,S=a+T*o,R=t*Math.cos(S),E=Math.sqrt(t*t-R*R),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let x=0;x<=e;x++){let A=x/e,w=s+A*r;f.x=-E*Math.cos(w),f.y=R,f.z=E*Math.sin(w),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(A+_,1-T),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let T=h[m][y+1],S=h[m][y],R=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&d.push(T,S,E),(m!==n-1||l<Math.PI)&&d.push(S,R,E)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ka=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new U,d=new U,p=new U;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,T=(s+1)*(v-1)+g,S=(s+1)*v+g;l.push(m,y,S),l.push(y,T,S)}this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Up={clone:qs,merge:pn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends yn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Qa=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zl=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=t,o=2*e-n;break;case su:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=t,l=2*n-e;break;case su:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,T=(-1-d)*g+(1.5+d)*v+.5*p,S=d*g-d*v;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+T*a[l+R]+S*a[f+R];return r}},Gl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Vl=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*u+p*2,y=f[m],T=f[m+1],S=t*u+p*2,R=h[S],E=h[S+1],_=Z0(n,e,y,R,s);r[p]=Fp(_,v,T,E,g)}return r}};Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fl(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case eu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fl(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fl(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Og(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Al;os=class extends Fn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ca;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;Xl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="color";ql=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="number";$l=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;ls=class extends Fn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ca;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;Yl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="vector";wr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Zl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new Zl,cs=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";Bi={},hu=class extends Error{constructor(t,e){super(t),this.response=e}},Jl=class extends cs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=wr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Bi[t]!==void 0){Bi[t].push({onLoad:e,onProgress:n,onError:s});return}Bi[t]=[],Bi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Bi[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,g=new ReadableStream({start(m){y();function y(){f.read().then(({done:T,value:S})=>{if(T)m.close();else{v+=S.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let E=0,_=h.length;E<_;E++){let x=h[E];x.onProgress&&x.onProgress(R)}m.enqueue(S),y()}},T=>{m.error(T)})}}});return new Response(g)}else throw new hu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wr.add(`file:${t}`,c);let h=Bi[t];delete Bi[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Bi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Bi[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yr=new WeakMap,kr=class extends cs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=yr.get(a);f===void 0&&(f=[],yr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Ar("img");function l(){h(),e&&e(this);let f=yr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}yr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),wr.remove(`image:${t}`);let u=yr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}yr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},eo=class extends cs{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new ui,o=new Jl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Bt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,s),a}createDataTexture(t){let e=new ui;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:qn,t.wrapT=e.wrapT!==void 0?e.wrapT:qn,t.magFilter=e.magFilter!==void 0?e.magFilter:Le,t.minFilter=e.minFilter!==void 0?e.minFilter:Le,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=fs),e.mipmapCount===1&&(t.minFilter=Le),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Hs=class extends cs{constructor(t){super(t)}load(t,e,n,s){let r=new sn,a=new kr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Kl=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tu=new Yt,Vf=new U,Wf=new U,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pl=new U,ml=new Zn,vi=new U,no=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pl,ml,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(pl,ml,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new U,Xf=new st,qf=new st,vn=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Xf,qf),e.subVectors(qf,Xf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},io=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends jl{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Gi=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Mr=-90,Sr=1,Hr=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new vn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new vn(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new vn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new vn(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new vn(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ql=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},qu="\\[\\]\\.:\\/",J0=new RegExp("["+qu+"]","g"),$u="[^"+qu+"]",K0="[^"+qu.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",$u),Q0=/(WCOD+)?/.source.replace("WCOD",K0),t_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),e_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),n_=new RegExp("^"+j0+Q0+t_+e_+"$"),i_=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],du=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(t){let e=n_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(e.objectIndex)||gl.includes(s)||gl.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=du;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];rb=new Float32Array(1),Qu=class Qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qu.prototype.isMatrix2=!0;fu=Qu,zi=s_();jn=class{static toHalfFloat(t){return r_(t)}static fromHalfFloat(t){return a_(t)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function rm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d_(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Vc(i,t,e){return new vo(i,{minFilter:fs,generateMipmaps:t,type:cn,colorSpace:Fs,depthBuffer:e})}function Yr(i,t,e){return new rn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:ln,blending:Gs,depthTest:!1,depthWrite:!1})}function Bp(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Yv(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Jv(i,t,e,n,s,r){let a=new ft(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Vi||_===ds||_===Ws||_===oo)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(R):E=t.get(E)}return E}function g(R){let E=R.background,_=d.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(R,_));let x=R.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==x){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new id(i)),_.renderTarget=p.fromTexture(E,x,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=x}return _.renderTarget.texture}function m(R){let E=!1,_=v(R);_===null?T(a,o):_&&_.isColor&&(T(_,1),E=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,E){let _=v(E);_&&_.isCubeTexture?(c===void 0&&(c=new te(new rs(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:qs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(am),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==Me,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new te(new Ve(2,2),new rn({name:"BackgroundMaterial",uniforms:qs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,E){R.getRGB(kc,Xu(i)),e.buffers.color.setClear(kc.r,kc.g,kc.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:y,dispose:S}}function Kv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,L,I,N,z){let V=!1,B=f(P,N,I,L);r!==B&&(r=B,c(r.object)),V=d(P,N,I,z),V&&p(P,N,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(P,L,I,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,L,I,N){let z=N.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let B=P.isInstancedMesh===!0?P.id:0,q=V[B];q===void 0&&(q={},V[B]=q);let W=q[I.id];W===void 0&&(W={},q[I.id]=W);let K=W[z];return K===void 0&&(K=u(l()),W[z]=K),K}function u(P){let L=[],I=[],N=[];for(let z=0;z<e;z++)L[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,L,I,N){let z=r.attributes,V=L.attributes,B=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let ht=z[W],xt=V[W];if(xt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(xt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(xt=P.instanceColor)),ht===void 0||ht.attribute!==xt||xt&&ht.data!==xt.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function p(P,L,I,N){let z={},V=L.attributes,B=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let ht=V[W];ht===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ht=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ht=P.instanceColor));let xt={};xt.attribute=ht,ht&&ht.data&&(xt.data=ht.data),z[W]=xt,B++}r.attributes=z,r.attributesNum=B,r.index=N}function v(){let P=r.newAttributes;for(let L=0,I=P.length;L<I;L++)P[L]=0}function g(P){m(P,0)}function m(P,L){let I=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),z[P]!==L&&(i.vertexAttribDivisor(P,L),z[P]=L)}function y(){let P=r.newAttributes,L=r.enabledAttributes;for(let I=0,N=L.length;I<N;I++)L[I]!==P[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function T(P,L,I,N,z,V,B){B===!0?i.vertexAttribIPointer(P,L,I,z,V):i.vertexAttribPointer(P,L,I,N,z,V)}function S(P,L,I,N){v();let z=N.attributes,V=I.getAttributes(),B=L.defaultAttributeValues;for(let q in V){let W=V[q];if(W.location>=0){let K=z[q];if(K===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let ht=K.normalized,xt=K.itemSize,Nt=t.get(K);if(Nt===void 0)continue;let Y=Nt.buffer,yt=Nt.type,At=Nt.bytesPerElement,Ft=yt===i.INT||yt===i.UNSIGNED_INT||K.gpuType===ic;if(K.isInterleavedBufferAttribute){let Mt=K.data,Ot=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ce=K.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let kt=0;kt<W.locationSize;kt++)m(W.location+kt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let kt=0;kt<W.locationSize;kt++)g(W.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let kt=0;kt<W.locationSize;kt++)T(W.location+kt,xt/W.locationSize,yt,ht,Ot*At,(Ce+xt/W.locationSize*kt)*At,Ft)}else{if(K.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt,K.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Mt=0;Mt<W.locationSize;Mt++)T(W.location+Mt,xt/W.locationSize,yt,ht,xt*At,xt/W.locationSize*Mt*At,Ft)}}else if(B!==void 0){let ht=B[q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}y()}function R(){A();for(let P in n){let L=n[P];for(let I in L){let N=L[I];for(let z in N){let V=N[z];for(let B in V)h(V[B].object),delete V[B];delete N[z]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let I in L){let N=L[I];for(let z in N){let V=N[z];for(let B in V)h(V[B].object),delete V[B];delete N[z]}}delete n[P.id]}function _(P){for(let L in n){let I=n[L];for(let N in I){let z=I[N];if(z[P.id]===void 0)continue;let V=z[P.id];for(let B in V)h(V[B].object),delete V[B];delete z[P.id]}}}function x(P){for(let L in n){let I=n[L],N=P.isInstancedMesh===!0?P.id:0,z=I[N];if(z!==void 0){for(let V in z){let B=z[V];for(let q in B)h(B[q].object),delete B[q];delete z[V]}delete I[N],Object.keys(I).length===0&&delete n[L]}}}function A(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function jv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==On&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Cn&&_!==an&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:E}}function ty(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ci,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,T=y*4,S=m.clippingState||null;l.value=S,S=h(p,u,T,d);for(let R=0;R!==T;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,S=d;T!==v;++T,S+=4)a.copy(f[T]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function ay(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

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
	`)}function oy(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lm}},`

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
	`)}function ly(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function cy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ws||d===oo)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new vo(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ws||d===oo,v=d===Vi||d===ds;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ms(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new ms(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Ws?u.mapping=Vi:d===oo&&(u.mapping=ds),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function uy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,T=g.count>=65535?Nr:Dr,S=new T(Math.ceil(y/3)*6,1),R=S.array;if(v!==null){let _=v.array;m=v.version;for(let x=0,A=0;x<y;x+=3){let w=_[x+0],P=_[x+1],L=_[x+2];R[A++]=w,R[A++]=P,R[A++]=P,R[A++]=L,R[A++]=L,R[A++]=w}}else{m=g.version;for(let _=0,x=0;_<y;_+=3){let A=_+0,w=_+1,P=_+2;R[x++]=A,R[x++]=w,R[x++]=w,R[x++]=P,R[x++]=P,R[x++]=A}}S.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,S)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function dy(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function py(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*R*4*f),_=new La(E,S,R,f);_.type=an,_.needsUpdate=!0;let x=T*4;for(let w=0;w<f;w++){let P=g[w],L=m[w],I=y[w],N=S*R*4*w;for(let z=0;z<P.count;z++){let V=z*x;d===!0&&(s.fromBufferAttribute(P,z),E[N+V+0]=s.x,E[N+V+1]=s.y,E[N+V+2]=s.z,E[N+V+3]=0),p===!0&&(s.fromBufferAttribute(L,z),E[N+V+4]=s.x,E[N+V+5]=s.y,E[N+V+6]=s.z,E[N+V+7]=0),v===!0&&(s.fromBufferAttribute(I,z),E[N+V+8]=s.x,E[N+V+9]=s.y,E[N+V+10]=s.z,E[N+V+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new st(S,R)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function my(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function _y(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ve;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,f),d=new io(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,T=[],S=!1,R=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let x=0;x<T.length;x++){let A=T[x];A.setSize&&A.setSize(E,_)}},this.setEffects=function(E){T=E,S=T.length>0&&T[0].isRenderPass===!0;let _=a.width,x=a.height;T.length>0&&o===null&&(o=new Nn(_,x,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(_,x,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&T.some(w=>w.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Hi(_,x),r===!0&&(c.format=Ti,c.type=Xs)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let w=0;w<T.length;w++){let P=T[w];P.setSize&&P.setSize(_,x),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,_){if(g||E.toneMapping===Ei&&T.length===0)return!1;if(y=_,_!==null){let x=_.width,A=_.height;(a.width!==x||a.height!==A)&&this.setSize(x,A)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ei,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,g=!0;let _=performance.now(),x=(_-R)/1e3;R=_;let A=a,w=o;for(let P=0;P<T.length;P++){let L=T[P];L.enabled!==!1&&(L.render(E,w,A,x),L.needsSwap!==!1&&(A=w,w=w===o?l:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,f.defines={},ue.getTransfer(p)===Me&&(f.defines.SRGB_TRANSFER="");let P=gy[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(y),E.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gp[s];if(r===void 0&&(r=new Float32Array(s),Gp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xc(i,t){let e=Vp[t];e===void 0&&(e=new Int32Array(t),Vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),Qe(e,n)}}function by(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),Qe(e,n)}}function wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),Qe(e,n)}}function Ey(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function qc(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qc(hm):r=cm,e.setTexture2D(t||r,s)}function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fm,s)}function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qc(um):r=pm,e.setTextureCube(t||r,s)}function Fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dm,s)}function Oy(i){switch(i){case 5126:return xy;case 35664:return vy;case 35665:return yy;case 35666:return My;case 35674:return Sy;case 35675:return by;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Iy;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(i,t){i.uniform1fv(this.addr,t)}function zy(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function ky(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hy(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gy(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vy(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wy(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xy(i,t){i.uniform1iv(this.addr,t)}function qy(i,t){i.uniform2iv(this.addr,t)}function $y(i,t){i.uniform3iv(this.addr,t)}function Yy(i,t){i.uniform4iv(this.addr,t)}function Zy(i,t){i.uniform1uiv(this.addr,t)}function Jy(i,t){i.uniform2uiv(this.addr,t)}function Ky(i,t){i.uniform3uiv(this.addr,t)}function jy(i,t){i.uniform4uiv(this.addr,t)}function Qy(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qc(hm):a=cm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function tM(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fm,r[a])}function eM(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qc(um):a=pm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function nM(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dm,r[a])}function iM(i){switch(i){case 5126:return By;case 35664:return zy;case 35665:return ky;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return $y;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return Jy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}function $p(i,t){i.seq.push(t),i.map[t.id]=t}function sM(i,t,e){let n=i.name,s=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),a=ed.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$p(e,c===void 0?new sd(o,i,t):new rd(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ad(o),$p(e,f)),e=f}}}function Yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function oM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function lM(i){ue._getMatrix(Zp,ue.workingColorSpace,i);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+oM(i.getShaderSource(t),o)}else return r}function cM(i,t){let e=lM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function uM(i,t){let e=hM[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function dM(){ue.getLuminanceCoefficients(Hc);let i=Hc.x.toFixed(4),t=Hc.y.toFixed(4),e=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function pM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xo(i){return i!==""}function Kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function od(i){return i.replace(gM,_M)}function _M(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return od(e)}function Qp(i){return i.replace(xM,vM)}function vM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function MM(i){return yM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function bM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":SM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function EM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wM[i.combine]||"ENVMAP_BLENDING_NONE"}function TM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=MM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bM(e),f=EM(e),u=fM(e),d=pM(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(v=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?uM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,cM("linearToOutputTexel",e.outputColorSpace),dM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=od(a),a=Kp(a,e),a=jp(a,e),o=od(o),o=Kp(o,e),o=jp(o,e),a=Qp(a),o=Qp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+a,T=m+g+o,S=Yp(s,s.VERTEX_SHADER,y),R=Yp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(R)||"",N=P.trim(),z=L.trim(),V=I.trim(),B=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let W=Jp(s,S,"vertex"),K=Jp(s,R,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+W+`
`+K)}else N!==""?zt("WebGLProgram: Program Info Log:",N):(z===""||V==="")&&(q=!1);q&&(w.diagnostics={runnable:B,programLog:N,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:g}})}s.deleteShader(S),s.deleteShader(R),_=new $r(s,p),x=mM(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,rM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=aM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}function RM(i){return i===ps||i===fo||i===po}function CM(i,t,e,n,s,r){let a=new Da,o=new ld,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,A,w,P,L){let I=w.fog,N=P.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||z,V),q=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ht=K!==void 0?K.length:0,xt=0;N.morphAttributes.position!==void 0&&(xt=1),N.morphAttributes.normal!==void 0&&(xt=2),N.morphAttributes.color!==void 0&&(xt=3);let Nt,Y,yt,At;if(q){let bt=Ri[q];Nt=bt.vertexShader,Y=bt.fragmentShader}else{Nt=_.vertexShader,Y=_.fragmentShader;let bt=o.getVertexShaderStage(_),Qt=o.getFragmentShaderStage(_);o.update(_,bt,Qt),yt=bt.id,At=Qt.id}let Ft=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,kt=!!_.map,ee=!!_.matcap,pe=!!B,tt=pe&&B.isPMREMTexture===!0,ut=!!_.aoMap,ot=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,$t=!!_.displacementMap,Dt=!!_.emissiveMap,ne=!!_.metalnessMap,ce=!!_.roughnessMap,xe=_.anisotropy>0,O=_.clearcoat>0,$e=_.diffuseRoughness>0,ie=_.dispersion>0,Te=_.retroreflectivity>0,lt=_.iridescence>0,ze=_.sheen>0,Ht=_.transmission>0,Xt=xe&&!!_.anisotropyMap,C=O&&!!_.clearcoatMap,M=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,et=$e&&!!_.diffuseRoughnessMap,Q=lt&&!!_.iridescenceMap,ct=lt&&!!_.iridescenceThicknessMap,pt=ze&&!!_.sheenColorMap,Z=ze&&!!_.sheenRoughnessMap,J=!!_.specularMap,dt=!!_.specularColorMap,Rt=!!_.specularIntensityMap,D=Ht&&!!_.transmissionMap,$=Ht&&!!_.thicknessMap,nt=!!_.gradientMap,at=!!_.alphaMap,vt=_.alphaTest>0,St=!!_.alphaHash,Gt=!!_.extensions,it=Ei;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=i.toneMapping);let Kt=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Lt={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:Y,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:ee,envMap:pe,envMapMode:pe&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?Kt.length-1:null,envMapSize:tt?Kt[0].width:null,aoMap:ut,lightMap:ot,bumpMap:Tt,normalMap:_t,displacementMap:$t,emissiveMap:Dt,normalMapObjectSpace:_t&&_.normalMapType===xp,normalMapTangentSpace:_t&&_.normalMapType===mo,packedNormalMap:_t&&_.normalMapType===mo&&RM(_.normalMap.format),metalnessMap:ne,roughnessMap:ce,anisotropy:xe,anisotropyMap:Xt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:$e,diffuseRoughnessMap:et,dispersion:ie,retroreflection:Te,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:ze,sheenColorMap:pt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:dt,specularIntensityMap:Rt,transmission:Ht,transmissionMap:D,thicknessMap:$,gradientMap:nt,opaque:_.transparent===!1&&_.blending===Vr&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:vt,alphaHash:St,combine:_.combine,mapUv:kt&&d(_.map.channel),aoMapUv:ut&&d(_.aoMap.channel),lightMapUv:ot&&d(_.lightMap.channel),bumpMapUv:Tt&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:$t&&d(_.displacementMap.channel),emissiveMapUv:Dt&&d(_.emissiveMap.channel),metalnessMapUv:ne&&d(_.metalnessMap.channel),roughnessMapUv:ce&&d(_.roughnessMap.channel),anisotropyMapUv:Xt&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:dt&&d(_.specularColorMap.channel),specularIntensityMapUv:Rt&&d(_.specularIntensityMap.channel),transmissionMapUv:D&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:at&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||xe),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(kt||at),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:xt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===De,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function v(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)x.push(A),x.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(x,_),m(x,_)),x.push(_.customProgramCacheKey),x.join()}function g(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function m(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let x=u[_.type],A;if(x){let w=Ri[x];A=Up.clone(w.uniforms)}else A=_.uniforms;return A}function T(_,x){let A=h.get(x);return A!==void 0?++A.usedTimes:(A=new TM(i,x,_,s),c.push(A),h.set(x,A)),A}function S(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:E}}function IM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function PM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function l(u,d,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let T=o(u,d,p,v,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(u,d,p,v,g,m){let y=o(u,d,p,v,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||PM),n.length>1&&n.sort(d||em),s.length>1&&s.sort(d||em)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function LM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nm,i.set(n,[a])):s>=r.length?(a=new nm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function DM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ft};break;case"SpotLight":e={position:new U,direction:new U,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function NM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function FM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function OM(i){let t=new DM,e=NM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Yt,a=new Yt;function o(c){let h=0,f=0,u=0,d=0,p=0,v=0,g=0,m=0,y=0,T=0,S=0,R=0,E=0,_=0,x=0,A=0;c.sort(FM);for(let P=0,L=c.length;P<L;P++){let I=c[P],N=I.color,z=I.intensity,V=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ps?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*z,f+=N.g*z,u+=N.b*z;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=B;let ht=W.getViewportCount();for(let xt=0;xt<ht;xt++)n.sunShadowMatrix[v+xt]=W.getMatrix(xt),n.sunShadowCascade[v+xt]=W._cascadeData[xt];v+=ht,p++}n.sun[d]=q,d++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=I.shadow.matrix,R++}n.directional[g]=q,g++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(N).multiplyScalar(z),q.distance=V,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[y]=q;let W=I.shadow;if(I.map&&(n.spotLightMap[x]=I.map,x++,W.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[y]=W.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=B,_++}y++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(N).multiplyScalar(z),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=q,T++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(z),q.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[S]=q,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==T||w.hemiLength!==S||w.numSunShadows!==p||w.numDirectionalShadows!==R||w.numPointShadows!==E||w.numSpotShadows!==_||w.numSpotMaps!==x)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-A,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A,w.sunLength=d,w.directionalLength=g,w.pointLength=m,w.spotLength=y,w.rectAreaLength=T,w.hemiLength=S,w.numSunShadows=p,w.numDirectionalShadows=R,w.numPointShadows=E,w.numSpotShadows=_,w.numSpotMaps=x,n.version=UM++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let S=c[y];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function im(i){let t=new OM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function BM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new im(i),t.set(s,[o])):r>=a.length?(o=new im(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function VM(i,t,e){let n=new wi,s=new st,r=new st,a=new we,o=new zl,l=new kl,c={},h=e.maxTextureSize,f={[hs]:ln,[ln]:hs,[De]:De},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:zM,fragmentShader:kM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let m=this.type;this.render=function(E,_,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Zf&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Gs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=E.length;N<z;N++){let V=E[N],B=V.shadow;if(B===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Gr){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Nn(s.x,s.y,{format:ps,type:cn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Hi(s.x,s.y,an),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=yi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe}else V.isPointLight?(B.map=new vo(s.x),B.map.depthTexture=new za(s.x,di)):(B.map=new Nn(s.x,s.y),B.map.depthTexture=new Hi(s.x,s.y,di)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=yi,this.type===ro?(B.map.depthTexture.compareFunction=W?Fu:Uu,B.map.depthTexture.minFilter=Le,B.map.depthTexture.magFilter=Le):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,x);let ht=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:x.layers;for(let xt=0;xt<K;xt++){let Nt=B.getCamera(xt);if(V.isPointLight){let Y=B.camera,yt=B.matrix,At=V.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),_o.setFromMatrixPosition(V.matrixWorld),Y.position.copy(_o),nd.copy(Y.position),nd.add(HM[xt]),Y.up.copy(GM[xt]),Y.lookAt(nd),Y.updateMatrixWorld(),yt.makeTranslation(-_o.x,-_o.y,-_o.z),sm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(sm,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(xt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(a)}n=B.getFrustum(xt),S(_,x,Nt,V,ht,this.type)}B.isPointLightShadow!==!0&&this.type===Gr&&y(B,x),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,P)};function y(E,_){let x=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nn(s.x,s.y,{format:ps,type:cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,x,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,x,d,v,null)}function T(E,_,x,A){let w=null,P=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)w=P;else if(w=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=w.uuid,I=_.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let z=N[I];z===void 0&&(z=w.clone(),N[I]=z,_.addEventListener("dispose",R)),w=z}if(w.visible=_.visible,w.wireframe=_.wireframe,A===Gr?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=x}return w}function S(E,_,x,A,w,P){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Gr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let N=t.update(E),z=E.material;if(Array.isArray(z)){let V=N.groups;for(let B=0,q=V.length;B<q;B++){let W=V[B],K=z[W.materialIndex];if(K&&K.visible){let ht=T(E,K,A,P);E.onBeforeShadow(i,E,_,x,N,ht,W),i.renderBufferDirect(x,null,N,ht,E,W),E.onAfterShadow(i,E,_,x,N,ht,W)}}}else if(z.visible){let V=T(E,z,A,P);E.onBeforeShadow(i,E,_,x,N,V,null),i.renderBufferDirect(x,null,N,V,E,null),E.onAfterShadow(i,E,_,x,N,V,null)}}let I=E.children;for(let N=0,z=I.length;N<z;N++)S(I[N],_,x,A,w,P)}function R(E){E.target.removeEventListener("dispose",R);for(let x in c){let A=c[x],w=E.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function WM(i,t){function e(){let D=!1,$=new we,nt=null,at=new we(0,0,0,0);return{setMask:function(vt){nt!==vt&&!D&&(i.colorMask(vt,vt,vt,vt),nt=vt)},setLocked:function(vt){D=vt},setClear:function(vt,St,Gt,it,Kt){Kt===!0&&(vt*=it,St*=it,Gt*=it),$.set(vt,St,Gt,it),at.equals($)===!1&&(i.clearColor(vt,St,Gt,it),at.copy($))},reset:function(){D=!1,nt=null,at.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,nt=null,at=null,vt=null;return{setReversed:function(St){if($!==St){let Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),$=St;let it=vt;vt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(St){St?Mt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(St){nt!==St&&!D&&(i.depthMask(St),nt=St)},setFunc:function(St){if($&&(St=Rp[St]),at!==St){switch(St){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=St}},setLocked:function(St){D=St},setClear:function(St){vt!==St&&(vt=St,$&&(St=1-St),i.clearDepth(St))},reset:function(){D=!1,nt=null,at=null,vt=null,$=!1}}}function s(){let D=!1,$=null,nt=null,at=null,vt=null,St=null,Gt=null,it=null,Kt=null;return{setTest:function(Lt){D||(Lt?Mt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Lt){$!==Lt&&!D&&(i.stencilMask(Lt),$=Lt)},setFunc:function(Lt,bt,Qt){(nt!==Lt||at!==bt||vt!==Qt)&&(i.stencilFunc(Lt,bt,Qt),nt=Lt,at=bt,vt=Qt)},setOp:function(Lt,bt,Qt){(St!==Lt||Gt!==bt||it!==Qt)&&(i.stencilOp(Lt,bt,Qt),St=Lt,Gt=bt,it=Qt)},setLocked:function(Lt){D=Lt},setClear:function(Lt){Kt!==Lt&&(i.clearStencil(Lt),Kt=Lt)},reset:function(){D=!1,$=null,nt=null,at=null,vt=null,St=null,Gt=null,it=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,T=null,S=null,R=null,E=null,_=null,x=new ft(0,0,0),A=0,w=!1,P=null,L=null,I=null,N=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let K=null,ht={},xt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Y=new we().fromArray(xt),yt=new we().fromArray(Nt);function At(D,$,nt,at){let vt=new Uint8Array(4),St=i.createTexture();i.bindTexture(D,St),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<nt;Gt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D($+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return St}let Ft={};Ft[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Er),_t(!1),$t(pu),Mt(i.CULL_FACE),ot(Gs);function Mt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ot(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ce(D,$){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[D]===$?!1:(i.bindFramebuffer(D,$),u[D]=$,!0)}function kt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function ee(D,$){let nt=p,at=!1;if(D){nt=d.get($),nt===void 0&&(nt=[],d.set($,nt));let vt=D.textures;if(nt.length!==vt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Gt=vt.length;St<Gt;St++)nt[St]=i.COLOR_ATTACHMENT0+St;nt.length=vt.length,at=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,at=!0);at&&i.drawBuffers(nt)}function pe(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let tt={[Vs]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};tt[Qf]=i.MIN,tt[tp]=i.MAX;let ut={[ep]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(D,$,nt,at,vt,St,Gt,it,Kt,Lt){if(D===Gs){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),D!==Jf){if(D!==m||Lt!==w){if((y!==Vs||R!==Vs)&&(i.blendEquation(i.FUNC_ADD),y=Vs,R=Vs),Lt)switch(D){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",D);break}else switch(D){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",D);break}T=null,S=null,E=null,_=null,x.set(0,0,0),A=0,m=D,w=Lt}return}vt=vt||$,St=St||nt,Gt=Gt||at,($!==y||vt!==R)&&(i.blendEquationSeparate(tt[$],tt[vt]),y=$,R=vt),(nt!==T||at!==S||St!==E||Gt!==_)&&(i.blendFuncSeparate(ut[nt],ut[at],ut[St],ut[Gt]),T=nt,S=at,E=St,_=Gt),(it.equals(x)===!1||Kt!==A)&&(i.blendColor(it.r,it.g,it.b,Kt),x.copy(it),A=Kt),m=D,w=!1}function Tt(D,$){D.side===De?Ot(i.CULL_FACE):Mt(i.CULL_FACE);let nt=D.side===ln;$&&(nt=!nt),_t(nt),D.blending===Vr&&D.transparent===!1?ot(Gs):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let at=D.stencilWrite;o.setTest(at),at&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function $t(D){D!==$f?(Mt(i.CULL_FACE),D!==L&&(D===pu?i.cullFace(i.BACK):D===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),L=D}function Dt(D){D!==I&&(B&&i.lineWidth(D),I=D)}function ne(D,$,nt){D?(Mt(i.POLYGON_OFFSET_FILL),(N!==$||z!==nt)&&(N=$,z=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Ot(i.POLYGON_OFFSET_FILL)}function ce(D){D?Mt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function xe(D){D===void 0&&(D=i.TEXTURE0+V-1),K!==D&&(i.activeTexture(D),K=D)}function O(D,$,nt){nt===void 0&&(K===null?nt=i.TEXTURE0+V-1:nt=K);let at=ht[nt];at===void 0&&(at={type:void 0,texture:void 0},ht[nt]=at),(at.type!==D||at.texture!==$)&&(K!==nt&&(i.activeTexture(nt),K=nt),i.bindTexture(D,$||Ft[D]),at.type=D,at.texture=$)}function $e(){let D=ht[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function lt(){try{i.texSubImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function ze(){try{i.texSubImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function k(){try{i.texImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function et(){try{i.texImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Q(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ct(D,$){f[D]!==$&&(i.pixelStorei(D,$),f[D]=$)}function pt(D){Y.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function Z(D){yt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),yt.copy(D))}function J(D,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let at=nt.get(D);at===void 0&&(at=i.getUniformBlockIndex($,D.name),i.uniformBlockBinding($,at,at),nt.set(D,at))}function dt(D,$,nt){let vt=c.get($).get(D);l[vt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,nt),l[vt]=nt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ht={},u={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,T=null,S=null,R=null,E=null,_=null,x=new ft(0,0,0),A=0,w=!1,P=null,L=null,I=null,N=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ot,bindFramebuffer:Ce,getBoundFramebuffer:kt,drawBuffers:ee,useProgram:pe,setBlending:ot,setMaterial:Tt,setFlipSided:_t,setCullFace:$t,setLineWidth:Dt,setPolygonOffset:ne,setScissorTest:ce,activeTexture:xe,bindTexture:O,unbindTexture:$e,compressedTexImage2D:ie,compressedTexImage3D:Te,texImage2D:k,texImage3D:et,pixelStorei:ct,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:M,texSubImage2D:lt,texSubImage3D:ze,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Xt,scissor:pt,viewport:Z,reset:Rt}}function XM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return g?new OffscreenCanvas(C,M):Ar("canvas")}function y(C,M,k){let et=1,Q=Xt(C);if((Q.width>k||Q.height>k)&&(et=k/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(et*Q.width),pt=Math.floor(et*Q.height);u===void 0&&(u=m(ct,pt));let Z=M?m(ct,pt):u;return Z.width=ct,Z.height=pt,Z.getContext("2d").drawImage(C,0,0,ct,pt),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+pt+")."),Z}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function T(C){return C.type===an&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,M,k,et,Q,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&pt&&(Z=pt.R16_EXT),k===i.SHORT&&pt&&(Z=pt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&pt&&(Z=pt.RG16_EXT),k===i.SHORT&&pt&&(Z=pt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGB16_EXT),k===i.SHORT&&pt&&(Z=pt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let J=ct?Ia:ue.getTransfer(Q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=J===Me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGBA16_EXT),k===i.SHORT&&pt&&(Z=pt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,M){let k;return C?M===null||M===di||M===Xs?k=i.DEPTH24_STENCIL8:M===an?k=i.DEPTH32F_STENCIL8:M===Wr&&(k=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===di||M===Xs?k=i.DEPTH_COMPONENT24:M===an?k=i.DEPTH_COMPONENT32F:M===Wr&&(k=i.DEPTH_COMPONENT16),k}function x(C,M){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fe&&C.minFilter!==Le?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=new WeakRef(C);n.get(C).__ref=M,p.add(M),v.register(C,M,M)}function w(C){let M=n.get(C).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function P(C){I(C.target)}function L(C){N(C.target)}function I(C){C.removeEventListener("dispose",P),w(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function N(C){C.removeEventListener("dispose",L),w(C),q(C)}function z(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):I(M))}p.clear(),f.clear()}function V(C){let M=n.get(C);if(M.__webglInit===void 0)return;let k=C.source,et=d.get(k);if(et){let Q=et[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(et).length===0&&d.delete(k)}n.remove(C)}function B(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let k=C.source,et=d.get(k);delete et[M.__cacheKey],a.memory.textures--}function q(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&I(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ct=0;ct<M.__webglFramebuffer[Q].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=C.textures;for(let Q=0,ct=et.length;Q<ct;Q++){let pt=n.get(et[Q]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(C)}let W=0;function K(){W=0}function ht(){return W}function xt(C){W=C}function Nt(){let C=W;return C>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function Y(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function yt(C,M){let k=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let et=C.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function At(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ot(k,C,M);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Ft(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){ot(k,C,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Mt(C,M){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Tt(k,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Ot={[Us]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},Ce={[Fe]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[Tu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[gp]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},kt={[yp]:i.NEVER,[Ou]:i.ALWAYS,[Mp]:i.LESS,[Uu]:i.LEQUAL,[Sp]:i.EQUAL,[Fu]:i.GEQUAL,[bp]:i.GREATER,[wp]:i.NOTEQUAL};function ee(C,M){let k=M.magFilter,et=M.minFilter;if(M.type===an&&M.format!==yi&&M.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((k!==Fe||et!==Fe&&et!==nc)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Fe,et=et!==Fe&&et!==Le&&M.mipmaps.length>0?nc:Fe),i.texParameteri(C,i.TEXTURE_WRAP_S,Ot[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ot[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ot[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ce[k]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ce[et]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Fe||M.minFilter!==Tu&&M.minFilter!==fs||M.type===an&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pe(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",P),A(M));let et=M.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let ct=Y(M);if(ct!==C.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ct].usedTimes++;let pt=Q[C.__cacheKey];pt!==void 0&&(Q[C.__cacheKey].usedTimes--,pt.usedTimes===0&&B(M)),C.__cacheKey=ct,C.__webglTexture=Q[ct].texture}return k}function tt(C,M,k){return Math.floor(Math.floor(C/k)/M)}function ut(C,M,k,et){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,et,M.data);else{ct.sort((Rt,D)=>Rt.start-D.start);let pt=0;for(let Rt=1;Rt<ct.length;Rt++){let D=ct[pt],$=ct[Rt],nt=D.start+D.count,at=tt($.start,M.width,4),vt=tt(D.start,M.width,4);$.start<=nt+1&&at===vt&&tt($.start+$.count-1,M.width,4)===at?D.count=Math.max(D.count,$.start+$.count-D.start):(++pt,ct[pt]=$)}ct.length=pt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Rt=0,D=ct.length;Rt<D;Rt++){let $=ct[Rt],nt=Math.floor($.start/4),at=Math.ceil($.count/4),vt=nt%M.width,St=Math.floor(nt/M.width),Gt=at,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,vt,St,Gt,it,k,et,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ot(C,M,k){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let Q=pe(C,M),ct=M.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+k);let pt=n.get(ct);if(ct.version!==pt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=ue.getPrimaries(ue.workingColorSpace),Kt=M.colorSpace===Wi?null:ue.getPrimaries(M.colorSpace),Lt=M.colorSpace===Wi||it===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,s.maxTextureSize);J=Ht(M,J);let dt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),D=E(M.internalFormat,dt,Rt,M.normalized,M.colorSpace,M.isVideoTexture);ee(et,M);let $,nt=M.mipmaps,at=M.isVideoTexture!==!0,vt=pt.__version===void 0||Q===!0,St=ct.dataReady,Gt=x(M,J);if(M.isDepthTexture)D=_(M.format===Ti,M.type),vt&&(at?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,dt,Rt,null));else if(M.isDataTexture)if(nt.length>0){at&&vt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)$=nt[it],at?St&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,dt,Rt,$.data):e.texImage2D(i.TEXTURE_2D,it,D,$.width,$.height,0,dt,Rt,$.data);M.generateMipmaps=!1}else at?(vt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,J.width,J.height),St&&ut(M,J,dt,Rt)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,dt,Rt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,nt[0].width,nt[0].height,J.depth);for(let it=0,Kt=nt.length;it<Kt;it++)if($=nt[it],M.format!==On)if(dt!==null)if(at){if(St)if(M.layerUpdates.size>0){let Lt=Yu($.width,$.height,M.format,M.type);for(let bt of M.layerUpdates){let Qt=$.data.subarray(bt*Lt/$.data.BYTES_PER_ELEMENT,(bt+1)*Lt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,bt,$.width,$.height,1,dt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,D,$.width,$.height,J.depth,0,$.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,dt,Rt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,D,$.width,$.height,J.depth,0,dt,Rt,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&vt&&e.texStorage2D(i.TEXTURE_2D,Gt,D,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)$=nt[it],M.format!==On?dt!==null?at?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,D,$.width,$.height,0,$.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?St&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,dt,Rt,$.data):e.texImage2D(i.TEXTURE_2D,it,D,$.width,$.height,0,dt,Rt,$.data)}else if(M.isDataArrayTexture)if(at){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,D,J.width,J.height,J.depth),St)if(M.layerUpdates.size>0){let it=Yu(J.width,J.height,M.format,M.type);for(let Kt of M.layerUpdates){let Lt=J.data.subarray(Kt*it/J.data.BYTES_PER_ELEMENT,(Kt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,J.width,J.height,1,dt,Rt,Lt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Rt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,dt,Rt,J.data);else if(M.isData3DTexture)at?(vt&&e.texStorage3D(i.TEXTURE_3D,Gt,D,J.width,J.height,J.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Rt,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,dt,Rt,J.data);else if(M.isFramebufferTexture){if(vt)if(at)e.texStorage2D(i.TEXTURE_2D,Gt,D,J.width,J.height);else{let it=J.width,Kt=J.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,D,it,Kt,0,dt,Rt,null),it>>=1,Kt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),f.add(M),it.onpaint=Qt=>{let Ye=Qt.changedElements;for(let ii of f)Ye.includes(ii.image)&&(ii.needsUpdate=!0)},it.requestPaint();return}let Kt;try{Kt=it.getElementImageDefaultSize(J)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;it.requestPaint();return}let Lt=Math.ceil(Kt.width),bt=Math.ceil(Kt.height);if(Lt===0||bt===0)return;(vt||C.__width!==Lt||C.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Lt,C.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Lt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(at&&vt){let it=Xt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,D,it.width,it.height)}for(let it=0,Kt=nt.length;it<Kt;it++)$=nt[it],at?St&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt,Rt,$):e.texImage2D(i.TEXTURE_2D,it,D,dt,Rt,$);M.generateMipmaps=!1}else if(at){if(vt){let it=Xt(J);e.texStorage2D(i.TEXTURE_2D,Gt,D,it.width,it.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Rt,J)}else e.texImage2D(i.TEXTURE_2D,0,D,dt,Rt,J);T(M)&&M.mipmapsAutoUpdate===!0&&S(et),pt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Tt(C,M,k){if(M.image.length!==6)return;let et=pe(C,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let ct=n.get(Q);if(Q.version!==ct.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let pt=ue.getPrimaries(ue.workingColorSpace),Z=M.colorSpace===Wi?null:ue.getPrimaries(M.colorSpace),J=M.colorSpace===Wi||pt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,Rt=M.image[0]&&M.image[0].isDataTexture,D=[];for(let bt=0;bt<6;bt++)!dt&&!Rt?D[bt]=y(M.image[bt],!0,s.maxCubemapSize):D[bt]=Rt?M.image[bt].image:M.image[bt],D[bt]=Ht(M,D[bt]);let $=D[0],nt=r.convert(M.format,M.colorSpace),at=r.convert(M.type),vt=E(M.internalFormat,nt,at,M.normalized,M.colorSpace),St=M.isVideoTexture!==!0,Gt=ct.__version===void 0||et===!0,it=Q.dataReady,Kt=x(M,$);ee(i.TEXTURE_CUBE_MAP,M);let Lt;if(M.isDepthTexture){if(vt=_(M.format===Ti,M.type),Gt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,$.width,$.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,$.width,$.height,0,nt,at,null)}else if(dt){St&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,vt,$.width,$.height);for(let bt=0;bt<6;bt++){Lt=D[bt].mipmaps;for(let Qt=0;Qt<Lt.length;Qt++){let Ye=Lt[Qt];M.format!==On?nt!==null?St?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,Ye.width,Ye.height,nt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,vt,Ye.width,Ye.height,0,Ye.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,0,0,Ye.width,Ye.height,nt,at,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt,vt,Ye.width,Ye.height,0,nt,at,Ye.data)}}}else{if(Lt=M.mipmaps,St&&Gt){Lt.length>0&&Kt++;let bt=Xt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){St?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,D[bt].width,D[bt].height,nt,at,D[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,D[bt].width,D[bt].height,0,nt,at,D[bt].data);for(let Qt=0;Qt<Lt.length;Qt++){let ii=Lt[Qt].image[bt].image;St?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,ii.width,ii.height,nt,at,ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,vt,ii.width,ii.height,0,nt,at,ii.data)}}else{St?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,nt,at,D[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,nt,at,D[bt]);for(let Qt=0;Qt<Lt.length;Qt++){let Ye=Lt[Qt];St?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,0,0,nt,at,Ye.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Qt+1,vt,nt,at,Ye.image[bt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function _t(C,M,k,et,Q,ct){let pt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),J=E(k.internalFormat,pt,Z,k.normalized,k.colorSpace),dt=n.get(M),Rt=n.get(k);if(Rt.__renderTarget=M,!dt.__hasExternalTextures){let D=Math.max(1,M.width>>ct),$=Math.max(1,M.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,D,$,M.depth,0,pt,Z,null):e.texImage2D(Q,ct,J,D,$,0,pt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Rt.__webglTexture,0,Te(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Rt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(C,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let et=M.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ct=_(M.stencilBuffer,Q),pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(M),ct,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let et=M.textures;for(let Q=0;Q<et.length;Q++){let ct=et[Q],pt=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),J=E(ct.internalFormat,pt,Z,ct.normalized,ct.colorSpace);lt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(M),J,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(C,M,k){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);Q.__renderTarget=M;let ct=et?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||ct.width!==M.width||ct.height!==M.height)&&(ct.width=M.width,ct.height=M.height,M.depthTexture.needsUpdate=!0),et?Mt(M.depthTexture,0):yt(M.depthTexture,0);let pt=Q.__webglTexture,Z=Te(M),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=M.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===yi)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,pt,0);else if(M.depthTexture.format===Ti)lt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(C){let M=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=et}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Dt(M.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Dt(M.__webglFramebuffer[0],C,0):Dt(M.__webglFramebuffer,C,0);else if(k){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),$t(M.__webglDepthbuffer[et],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$t(M.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,M,k){let et=n.get(C);M!==void 0&&_t(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ne(C)}function xe(C){let M=C.texture,k=n.get(C),et=n.get(M);C.addEventListener("dispose",L),A(C);let Q=C.textures,ct=C.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++),ct){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[Z][J]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Z=0,J=Q.length;Z<J;Z++){let dt=n.get(Q[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let dt=r.convert(J.format,J.colorSpace),Rt=r.convert(J.type),D=E(J.internalFormat,dt,Rt,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),$=Te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ee(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)_t(k.__webglFramebuffer[Z][J],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _t(k.__webglFramebuffer[Z],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Z=0,J=Q.length;Z<J;Z++){let dt=Q[Z],Rt=n.get(dt),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),ee(D,dt),_t(k.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+Z,D,0),T(dt)&&S(D)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),ee(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)_t(k.__webglFramebuffer[J],C,M,i.COLOR_ATTACHMENT0,Z,J);else _t(k.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Z,0);T(M)?S(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ne(C)}function O(C){let M=C.textures;for(let k=0,et=M.length;k<et;k++){let Q=M[k];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ct=R(C),pt=n.get(Q).__webglTexture;e.bindTexture(ct,pt),S(ct),e.unbindTexture()}}}let $e=[];function ie(C){if(C.samples>0){if(lt(C)===!1){let M=C.textures,k=C.width,et=C.height,Q=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),Z=M.length>1;if(Z)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Rt=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,Q,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&$e.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Rt=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function lt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ht(C,M){let k=C.colorSpace,et=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Fs&&k!==Wi&&(ue.getTransfer(k)===Me?(et!==On||Q!==Cn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",k)),M}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=K,this.getTextureUnits=ht,this.setTextureUnits=xt,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=Mt,this.rebindTextures=ce,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=lt,this.dispose=z}function qM(i,t){function e(n,s=Wi){let r,a=ue.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Ru)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===On)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Xr)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc||n===gc||n===_c||n===fo||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===po||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function JM(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Xu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),T=y.envMap,S=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function KM(i,t,e,n){let s={},r={};function a(y,T){let S=T.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,T){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let R=T.program;n.updateUBOMapping(y,R);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let T=i.createBuffer(),S=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],S=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,_=S.length;E<_;E++){let x=S[E];if(Array.isArray(x))for(let A=0,w=x.length;A<w;A++)h(x[A],E,A,R);else h(x,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,S,R){if(u(y,T,S,R)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let x=0;for(let A=0;A<_.length;A++){let w=_[A],P=v(w,!0);f(w,y.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function u(y,T,S,R){let E=y.value,_=T+"_"+S;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);let x=R[_],A=!1;for(let w=0;w<E.length;w++)d(E[w],x,w)===!0&&(A=!0);return A}return d(E,R,_)}function d(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let R=T[S];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let T=y.uniforms,S=0,R=16;for(let _=0,x=T.length;_<x;_++){let A=Array.isArray(T[_])?T[_]:[T[_]];for(let w=0,P=A.length;w<P;w++){let L=A[w],I=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(T[_])||Array.isArray(L.value),z=S;for(let B=0,q=I.length;B<q;B++){let W=I[B],K=v(W,N),ht=S%R,xt=ht%K.boundary,Nt=ht+xt;S+=xt,Nt!==0&&R-Nt<K.storage&&(S+=R-Nt),B===0&&(z=S),S+=K.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let E=S%R;return E>0&&(S+=R-E),y.__size=S,y.__cache={},this}function v(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let T=y.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}function QM(){return Ai===null&&(Ai=new ui(jM,16,16,ps,cn),Ai.name="DFG_LUT",Ai.minFilter=Le,Ai.magFilter=Le,Ai.wrapS=qn,Ai.wrapT=qn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var f_,p_,m_,g_,__,x_,v_,y_,M_,S_,b_,w_,E_,T_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,$_,Y_,Z_,J_,K_,j_,Q_,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,_x,xx,vx,yx,Mx,Sx,bx,wx,Ex,Tx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Gx,Vx,Wx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,_v,xv,vv,yv,Mv,Sv,bv,wv,Ev,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,kv,Hv,Gv,Vv,Wv,Xv,qt,vo,Gc,qv,kp,$v,id,wt,Ri,kc,Zv,am,Hp,ey,ny,om,lm,iy,sy,ry,ms,gy,cm,hm,um,dm,fm,pm,Gp,Vp,Wp,Xp,qp,sd,rd,ad,ed,$r,rM,aM,Zp,hM,Hc,gM,xM,yM,SM,wM,AM,ld,cd,UM,zM,kM,HM,GM,sm,_o,nd,$M,YM,hd,ud,ZM,mm,jM,Ai,Wc,Qn=nn(()=>{td();td();f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,__=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M_=`#ifdef USE_BATCHING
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
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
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
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,hx=`uniform sampler2D dfgLUT;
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
}`,ux=`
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,zv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:f_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:__,alphatest_pars_fragment:x_,aomap_fragment:v_,aomap_pars_fragment:y_,batching_pars_vertex:M_,batching_vertex:S_,begin_vertex:b_,beginnormal_vertex:w_,bsdfs:E_,iridescence_fragment:T_,bumpmap_pars_fragment:A_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:I_,clipping_planes_vertex:P_,color_fragment:L_,color_pars_fragment:D_,color_pars_vertex:N_,color_vertex:U_,common:F_,defaultnormal_vertex:O_,displacementmap_pars_vertex:B_,displacementmap_vertex:z_,emissivemap_fragment:k_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:V_,envmap_fragment:W_,envmap_common_pars_fragment:X_,envmap_pars_fragment:q_,envmap_pars_vertex:$_,envmap_physical_pars_fragment:sx,envmap_vertex:Y_,fog_vertex:Z_,fog_pars_vertex:J_,fog_fragment:K_,fog_pars_fragment:j_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:tx,lights_lambert_fragment:ex,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:xx,map_fragment:vx,map_pars_fragment:yx,map_particle_fragment:Mx,map_particle_pars_fragment:Sx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Ix,normal_fragment_maps:Px,normal_pars_fragment:Lx,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Fx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:zx,opaque_fragment:kx,packing:Hx,premultiplied_alpha_fragment:Gx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Zx,shadowmap_vertex:Jx,shadowmask_pars_fragment:Kx,skinbase_vertex:jx,skinning_pars_vertex:Qx,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:_v,depth_vert:xv,depth_frag:vv,distance_vert:yv,distance_frag:Mv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:wv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Iv,meshmatcap_frag:Pv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:zv,points_vert:kv,points_frag:Hv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:Xv},vo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Gs});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=Le),new Hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new te(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vi||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};qv=256,kp=256,$v=512,id=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(go(6/r),16),qv),o=Math.min(2*a,kp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vc(a,!1,!1),n.texture.minFilter=Le);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(go(s),kp),$v);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};wt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ri={basic:{uniforms:pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:pn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:pn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:pn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ft(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:pn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:pn([wt.points,wt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:pn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:pn([wt.common,wt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:pn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:pn([wt.sprite,wt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:pn([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:pn([wt.lights,wt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ri.physical={uniforms:pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};kc={r:0,b:0,g:0},Zv=new Yt,am=new Wt;am.set(-1,0,0,0,1,0,0,0,1);Hp=256,ey=3,ny=20,om=256,lm=16,iy=3,sy=new U,ry=new ft,ms=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ry));let g=new Hr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,go(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===ds?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vc(t,!1,!1),n=Math.log2(t)-ey;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=oy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(om*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ly());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};gy={[vu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[Su]:"ACES_FILMIC_TONE_MAPPING",[ao]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};cm=new sn,hm=new Hi(1,1),um=new za(1),dm=new La,fm=new Il,pm=new Ba,Gp=[],Vp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iM(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;$r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};rM=37297,aM=0;Zp=new Wt;hM={[vu]:"Linear",[yu]:"Reinhard",[Mu]:"Cineon",[Su]:"ACESFilmic",[ao]:"AgX",[wu]:"Neutral",[bu]:"Custom"};Hc=new U;gM=/^[ \t]*#include +<([\w\d./]+)>/gm;xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;yM={[ro]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};SM={[ds]:"ENVMAP_MODE_REFRACTION"};wM={[ec]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};AM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cd(t),e.set(t,n)),n}},cd=class{constructor(t){this.id=AM++,this.code=t,this.usedTimes=0}};UM=0;zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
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
}`,HM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],GM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],sm=new Yt,_o=new U,nd=new U;$M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:$M,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new hd,m={},y=e.getContextAttributes(),T=null,S=null,R=[],E=[],_=new st,x=null,A=null,w=new vn;w.viewport=new we;let P=new vn;P.viewport=new we;let L=[w,P],I=new Ql,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let yt=R[Y];return yt===void 0&&(yt=new Pr,R[Y]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Y){let yt=R[Y];return yt===void 0&&(yt=new Pr,R[Y]=yt),yt.getGripSpace()},this.getHand=function(Y){let yt=R[Y];return yt===void 0&&(yt=new Pr,R[Y]=yt),yt.getHandSpace()};function V(Y){let yt=E.indexOf(Y.inputSource);if(yt===-1)return;let At=R[yt];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<R.length;Y++){let yt=E[Y];yt!==null&&(E[Y]=null,R[Y].disconnect(yt))}N=null,z=null,g.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,S=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Ti:yi,Ft=y.stencil?Xs:di);let Ot={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Nn(u.textureWidth,u.textureHeight,{format:On,type:Cn,depthTexture:new Hi(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Nn(d.framebufferWidth,d.framebufferHeight,{format:On,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(Y){for(let yt=0;yt<Y.removed.length;yt++){let At=Y.removed[yt],Ft=E.indexOf(At);Ft>=0&&(E[Ft]=null,R[Ft].disconnect(At))}for(let yt=0;yt<Y.added.length;yt++){let At=Y.added[yt],Ft=E.indexOf(At);if(Ft===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=E.length){E.push(At),Ft=Ot;break}else if(E[Ot]===null){E[Ot]=At,Ft=Ot;break}if(Ft===-1)break}let Mt=R[Ft];Mt&&Mt.connect(At)}}function W(Y,yt){yt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(yt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let yt=Y.near,At=Y.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(At=g.depthFar)),I.near=P.near=w.near=yt,I.far=P.far=w.far=At,(N!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,z=I.far),I.layers.mask=Y.layers.mask|6,w.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Ft=Y.parent,Mt=I.cameras;W(I,Ft);for(let Ot=0;Ot<Mt.length;Ot++)W(Mt[Ot],Ft);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,I,Ft)};function K(Y,yt,At){At===null?Y.matrix.copy(yt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(yt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(yt.projectionMatrix),Y.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Y){return m[Y]};let ht=null;function xt(Y,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Ft=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let kt=0;kt<At.length;kt++){let ee=At[kt],pe=null;if(d!==null)pe=d.getViewport(ee);else{let ut=f.getViewSubImage(u,ee);pe=ut.viewport,kt===0&&(t.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(S))}let tt=L[kt];tt===void 0&&(tt=new vn,tt.layers.enable(kt),tt.viewport=new we,L[kt]=tt),tt.matrix.fromArray(ee.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ee.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(pe.x,pe.y,pe.width,pe.height),kt===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let kt=f.getDepthInformation(At[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<At.length;kt++){let ee=At[kt].camera;if(ee){let pe=m[ee];pe||(pe=new ka,m[ee]=pe);let tt=f.getCameraImage(ee);pe.sourceTexture=tt}}}}for(let At=0;At<R.length;At++){let Ft=E[At],Mt=R[At];Ft!==null&&Mt!==void 0&&Mt.update(Ft,yt,c||a)}ht&&ht(Y,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Nt=new rm;Nt.setAnimationLoop(xt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},ZM=new Yt,mm=new Wt;mm.set(-1,0,0,0,1,0,0,0,1);jM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;Wc=class{constructor(t={}){let{canvas:e=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([lc,oc,ac]),m=new Set([Cn,di,Wr,Xs,sc,rc]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,_=[],x=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,L=null,I=null,N=null,z=null;this._outputColorSpace=He;let V=0,B=0,q=null,W=-1,K=null,ht=new we,xt=new we,Nt=null,Y=new ft(0),yt=0,At=e.width,Ft=e.height,Mt=1,Ot=null,Ce=null,kt=new we(0,0,At,Ft),ee=new we(0,0,At,Ft),pe=!1,tt=new wi,ut=new Pl,ot=!1,Tt=!1,_t=new Yt,$t=new U,Dt=new we,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function xe(){return q===null?Mt:1}let O=n;function $e(b,F){return e.getContext(b,F)}let ie,Te,lt,ze,Ht,Xt,C,M,k,et,Q,ct,pt,Z,J,dt,Rt,D,$,nt,at,vt,St;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),O===null){let F="webgl2";if(O=$e(F,b),O===null)throw $e(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(b){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt("WebGLRenderer: "+b.message),b}function Gt(){ie=new hy(O),ie.init(),at=new qM(O,ie),Te=new Qv(O,ie,t,at),lt=new WM(O,ie),Te.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),I=O.createFramebuffer(),N=O.createFramebuffer(),z=O.createFramebuffer(),ze=new fy(O),Ht=new IM,Xt=new XM(O,ie,lt,Ht,Te,at,ze),C=new cy(w),M=new d_(O),vt=new Kv(O,M),k=new uy(O,M,ze,vt),et=new my(O,k,M,vt,ze),D=new py(O,Te,Xt),J=new ty(Ht),Q=new CM(w,C,ie,Te,vt,J),ct=new JM(w,Ht),pt=new LM,Z=new BM(ie),Rt=new Jv(w,C,lt,et,p,l),dt=new VM(w,et,Te),St=new KM(O,ze,Te,lt),$=new jv(O,ie,ze),nt=new dy(O,ie,ze),ze.programs=Q.programs,w.capabilities=Te,w.extensions=ie,w.properties=Ht,w.renderLists=pt,w.shadowMap=dt,w.state=lt,w.info=ze}v!==Cn&&(A=new _y(v,e.width,e.height,o,s,r));let it=new ud(w,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(b){b===void 0||b===Mt||(Mt=b,this.setSize(At,Ft,!1))},this.getSize=function(b){return b.set(At,Ft)},this.setSize=function(b,F,X=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=b,Ft=F,e.width=Math.floor(b*Mt),e.height=Math.floor(F*Mt),X===!0&&(e.style.width=b+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(At*Mt,Ft*Mt).floor()},this.setDrawingBufferSize=function(b,F,X){At=b,Ft=F,Mt=X,e.width=Math.floor(b*X),e.height=Math.floor(F*X),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(v===Cn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ht)},this.getViewport=function(b){return b.copy(kt)},this.setViewport=function(b,F,X,H){b.isVector4?kt.set(b.x,b.y,b.z,b.w):kt.set(b,F,X,H),lt.viewport(ht.copy(kt).multiplyScalar(xe()).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,F,X,H){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,F,X,H),lt.scissor(xt.copy(ee).multiplyScalar(xe()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(b){lt.setScissorTest(pe=b)},this.setOpaqueSort=function(b){Ot=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let H=0;if(b){let G=!1;if(q!==null){let mt=q.texture.format;G=g.has(mt)}if(G){let mt=q.texture.type,Ct=m.has(mt),gt=Rt.getClearColor(),Et=Rt.getClearAlpha(),Ut=gt.r,Vt=gt.g,he=gt.b;Ct?(y[0]=Ut,y[1]=Vt,y[2]=he,y[3]=Et,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=Ut,T[1]=Vt,T[2]=he,T[3]=Et,O.clearBufferiv(O.COLOR,0,T))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),A!==null&&A.dispose(),Rt.dispose(),pt.dispose(),Z.dispose(),Xt.dispose(),Ht.dispose(),C.dispose(),et.dispose(),k.dispose(),vt.dispose(),St.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Zd),it.removeEventListener("sessionend",Jd),Ts.stop()};function Kt(b){b.preventDefault(),Pa("WebGLRenderer: Context Lost."),P=!0}function Lt(){Pa("WebGLRenderer: Context Restored."),P=!1;let b=ze.autoReset,F=dt.enabled,X=dt.autoUpdate,H=dt.needsUpdate,G=dt.type;Gt(),ze.autoReset=b,dt.enabled=F,dt.autoUpdate=X,dt.needsUpdate=H,dt.type=G}function bt(b){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){let F=b.target;F.removeEventListener("dispose",Qt),Ye(F)}function Ye(b){ii(b),Ht.remove(b)}function ii(b){let F=Ht.get(b).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,H,G,mt){F===null&&(F=ne);let Ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Lg(b,F,X,H,G);lt.setMaterial(H,Ct);let Et=X.index,Ut=1;if(H.wireframe===!0){if(Et=k.getWireframeAttribute(X),Et===void 0)return;Ut=2}let Vt=X.drawRange,he=X.attributes.position,Pt=Vt.start*Ut,se=(Vt.start+Vt.count)*Ut;mt!==null&&(Pt=Math.max(Pt,mt.start*Ut),se=Math.min(se,(mt.start+mt.count)*Ut)),Et!==null?(Pt=Math.max(Pt,0),se=Math.min(se,Et.count)):he!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,he.count));let ke=se-Pt;if(ke<0||ke===1/0)return;vt.setup(G,H,gt,X,Et);let Re,Ae=$;if(Et!==null&&(Re=M.get(Et),Ae=nt,Ae.setIndex(Re)),G.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*xe()),Ae.setMode(O.LINES)):Ae.setMode(O.TRIANGLES);else if(G.isLine){let hn=H.linewidth;hn===void 0&&(hn=1),lt.setLineWidth(hn*xe()),G.isLineSegments?Ae.setMode(O.LINES):G.isLineLoop?Ae.setMode(O.LINE_LOOP):Ae.setMode(O.LINE_STRIP)}else G.isPoints?Ae.setMode(O.POINTS):G.isSprite&&Ae.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hn=G._multiDrawStarts,It=G._multiDrawCounts,_n=G._multiDrawCount,ye=Et?M.get(Et).bytesPerElement:1,As=Ht.get(H).currentProgram.getUniforms();for(let un=0;un<_n;un++)As.setValue(O,"_gl_DrawID",un),Ae.render(hn[un]/ye,It[un])}else if(G.isInstancedMesh)Ae.renderInstances(Pt,ke,G.count);else if(X.isInstancedBufferGeometry){let hn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,hn);Ae.renderInstances(Pt,ke,It)}else Ae.render(Pt,ke)};function Yd(b,F,X,H){L!==null&&b.isNodeMaterial&&L.setObject(H,b),ot===!0&&J.setState(b,X,!1),b.transparent===!0&&b.side===De&&b.forceSinglePass===!1?(b.side=ln,b.needsUpdate=!0,pa(b,F,H),b.side=hs,b.needsUpdate=!0,pa(b,F,H),b.side=De):pa(b,F,H)}this.compile=function(b,F,X=null){X===null&&(X=b),L!==null&&L.renderStart(b,F,X),E=Z.get(X),E.init(F),x.push(E),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Tt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Tt),ot===!0&&J.setGlobalState(this.clippingPlanes,F),L!==null&&dt.render(E.state.shadowsArray,X,F);let H=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let gt=mt[Ct];Yd(gt,X,F,G),H.add(gt)}else Yd(mt,X,F,G),H.add(mt)}),E=x.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(b,F,X=null){let H=this.compile(b,F,X);return new Promise(G=>{function mt(){if(H.forEach(function(Ct){let Et=Ht.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&H.delete(Ct)}),H.size===0){G(b);return}setTimeout(mt,10)}ie.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ah=null;function Ig(b){Ah&&Ah(b)}function Zd(){Ts.stop()}function Jd(){Ts.start()}let Ts=new rm;Ts.setAnimationLoop(Ig),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(b){Ah=b,it.setAnimationLoop(b),b===null?Ts.stop():Ts.start()},it.addEventListener("sessionstart",Zd),it.addEventListener("sessionend",Jd),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(b,F);let X=it.enabled===!0&&it.isPresenting===!0,H=A!==null&&(q===null||X)&&A.begin(w,q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,F,q),E=Z.get(b,x.length),E.init(F),E.state.textureUnits=Xt.getTextureUnits(),x.push(E),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ut.setFromArrayCamera(F):tt.setFromProjectionMatrix(_t,$n,F.reversedDepth),Tt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Tt),R=pt.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Ct=w.xr.getDepthSensingMesh();Ct!==null&&Rh(Ct,F,-1/0,w.sortObjects)}Rh(b,F,0,w.sortObjects),R.finish(),L!==null&&L.updateLights(E.state.lightsArray),w.sortObjects===!0&&R.sort(Ot,Ce),ce=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ce&&Rt.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ot===!0&&J.beginShadows();let G=E.state.shadowsArray;if(dt.render(G,b,F),ot===!0&&J.endShadows(),(H&&A.hasRenderPass())===!1){let Ct=R.opaque,gt=R.transmissive;if(E.setupLights(),F.isArrayCamera){let Et=F.cameras;if(gt.length>0)for(let Ut=0,Vt=Et.length;Ut<Vt;Ut++){let he=Et[Ut];jd(Ct,gt,b,he)}ce&&Rt.render(b);for(let Ut=0,Vt=Et.length;Ut<Vt;Ut++){let he=Et[Ut];Kd(R,b,he,he.viewport)}}else gt.length>0&&jd(Ct,gt,b,F),ce&&Rt.render(b),Kd(R,b,F)}q!==null&&B===0&&(Xt.updateMultisampleRenderTarget(q),Xt.updateRenderTargetMipmap(q)),H&&A.end(w),b.isScene===!0&&b.onAfterRender(w,b,F),vt.resetDefaultState(),W=-1,K=null,x.pop(),x.length>0?(E=x[x.length-1],Xt.setTextureUnits(E.state.textureUnits),ot===!0&&J.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,L!==null&&L.renderEnd()};function Rh(b,F,X,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Ct=F.isArrayCamera?ut:tt;if(!b.frustumCulled||b.intersectsFrustum(Ct)){H&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let gt=et.update(b),Et=b.material;Et.visible&&R.push(b,gt,Et,X,Dt.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Ct=F.isArrayCamera?ut:tt;if(!b.frustumCulled||b.intersectsFrustum(Ct)){let gt=et.update(b),Et=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Dt.copy(gt.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){let Ut=gt.groups;for(let Vt=0,he=Ut.length;Vt<he;Vt++){let Pt=Ut[Vt],se=Et[Pt.materialIndex];se&&se.visible&&R.push(b,gt,se,X,Dt.z,Pt,F)}}else Et.visible&&R.push(b,gt,Et,X,Dt.z,null,F)}}}let mt=b.children;for(let Ct=0,gt=mt.length;Ct<gt;Ct++)Rh(mt[Ct],F,X,H)}function Kd(b,F,X,H){let{opaque:G,transmissive:mt,transparent:Ct}=b;E.setupLightsView(X),ot===!0&&J.setGlobalState(w.clippingPlanes,X),H&&lt.viewport(ht.copy(H)),G.length>0&&Fo(G,F,X),mt.length>0&&Fo(mt,F,X),Ct.length>0&&Fo(Ct,F,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function jd(b,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Nn(1,1,{generateMipmaps:!0,type:Pt?cn:Cn,minFilter:fs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let mt=E.state.transmissionRenderTarget[H.id],Ct=H.viewport||ht;mt.setSize(Ct.z*w.transmissionResolutionScale,Ct.w*w.transmissionResolutionScale);let gt=w.getRenderTarget(),Et=w.getActiveCubeFace(),Ut=w.getActiveMipmapLevel();w.setRenderTarget(mt),w.getClearColor(Y),yt=w.getClearAlpha(),yt<1&&w.setClearColor(16777215,.5),w.clear(),ce&&Rt.render(X);let Vt=w.toneMapping;w.toneMapping=Ei;let he=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),ot===!0&&J.setGlobalState(w.clippingPlanes,H),Fo(b,X,H),Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,ke=F.length;se<ke;se++){let Re=F[se],{object:Ae,geometry:hn,material:It,group:_n}=Re;if(It.side===De&&Ae.layers.test(H.layers)){let ye=It.side;It.side=ln,It.needsUpdate=!0,Qd(Ae,X,H,hn,It,_n),It.side=ye,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt))}w.setRenderTarget(gt,Et,Ut),w.setClearColor(Y,yt),he!==void 0&&(H.viewport=he),w.toneMapping=Vt}function Fo(b,F,X){let H=F.isScene===!0?F.overrideMaterial:null;for(let G=0,mt=b.length;G<mt;G++){let Ct=b[G],{object:gt,geometry:Et,group:Ut}=Ct,Vt=Ct.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),gt.layers.test(X.layers)&&Qd(gt,F,X,Et,Vt,Ut)}}function Qd(b,F,X,H,G,mt){L!==null&&G.isNodeMaterial&&L.setObject(b,G),b.onBeforeRender(w,F,X,H,G,mt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(w,F,X,H,b,mt),G.transparent===!0&&G.side===De&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,w.renderBufferDirect(X,F,H,G,b,mt),G.side=hs,G.needsUpdate=!0,w.renderBufferDirect(X,F,H,G,b,mt),G.side=De):w.renderBufferDirect(X,F,H,G,b,mt),b.onAfterRender(w,F,X,H,G,mt)}function tf(b){let F=0;for(let X of b)X.texture!==null&&F++;return F}function pa(b,F,X){F.isScene!==!0&&(F=ne);let H=Ht.get(b),G=E.state.lights,mt=E.state.shadowsArray,Ct=G.state.version,gt=Q.getParameters(b,G.state,mt,F,X,E.state.lightProbeGridArray),Et=Q.getProgramCacheKey(gt),Ut=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Vt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,Vt),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Qt),Ut=new Map,H.programs=Ut,H.programVariants=new Map);let he=Ut.get(Et);if(he!==void 0){if(H.currentProgram===he&&H.lightsStateVersion===Ct)return nf(b,gt),he}else gt.uniforms=Q.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,X,gt),b.onBeforeCompile(gt,w),he=Q.acquireProgram(gt,Et),Ut.set(Et,he),H.uniforms=gt.uniforms;let Pt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=J.uniform),nf(b,gt),H.needsLights=Ng(b),H.lightsStateVersion=Ct,H.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=tf(E.state.lightProbeGridArray),H.currentProgram=he,H.uniformsList=null,he}function Pg(b,F,X,H,G){let mt=Ht.get(b),Ct=mt.currentProgram.id+","+H+","+G,gt=mt.programVariants.get(Ct);return gt===void 0?(gt=pa(b,F,X),mt.programVariants.set(Ct,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=G),gt}function ef(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=$r.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function nf(b,F){let X=Ht.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Lg(b,F,X,H,G){F.isScene!==!0&&(F=ne),Xt.resetTextureUnits();let mt=F.fog,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,gt=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ue.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ut=C.get(H.envMap||Ct,Et),Vt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,he=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,ke=!!X.morphAttributes.color,Re=Ei;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Re=w.toneMapping);let Ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,hn=Ae!==void 0?Ae.length:0,It=Ht.get(H),_n=E.state.lights;if(ot===!0&&(Tt===!0||b!==K)){let Ie=b===K&&H.id===W;J.setState(H,b,Ie)}let ye=!1,As=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&It.batching===!1||!G.isBatchedMesh&&It.batching===!0||G.isBatchedMesh&&It.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&It.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&It.instancing===!1||!G.isInstancedMesh&&It.instancing===!0||G.isSkinnedMesh&&It.skinning===!1||!G.isSkinnedMesh&&It.skinning===!0||G.isInstancedMesh&&It.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&It.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&It.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&It.instancingMorph===!1&&G.morphTexture!==null||It.envMap!==Ut||H.fog===!0&&It.fog!==mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==he||It.morphTargets!==Pt||It.morphNormals!==se||It.morphColors!==ke||It.morphTargetsCount!==hn||It.numLightProbeGrids!==tf(E.state.lightProbeGridArray)?ye=!0:(It.outputColorSpace!==gt||It.toneMapping!==Re)&&(As=!0):(ye=!0,It.__version=H.version);let un=It.currentProgram;(ye===!0||As===!0)&&(un=As===!0?Pg(H,F,G,gt,Re):pa(H,F,G),L&&H.isNodeMaterial&&L.onUpdateProgram(H,un,It));let Oo=!1,Qi=!1,Rs=!1,ge=un.getUniforms(),en=It.uniforms;if(lt.useProgram(un.program)&&(Oo=!0,Qi=!0,Rs=!0),H.id!==W&&(W=H.id,Qi=!0),Oo||K!==b){lt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(O,"projectionMatrix",b.projectionMatrix),ge.setValue(O,"viewMatrix",b.matrixWorldInverse);let Ke=ge.map.cameraPosition;Ke!==void 0&&Ke.setValue(O,$t.setFromMatrixPosition(b.matrixWorld)),Te.logarithmicDepthBuffer&&ge.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Qi=!0,Rs=!0)}if(It.needsLights&&(_n.state.sunShadowMap.length>0&&ge.setValue(O,"sunShadowMap",_n.state.sunShadowMap,Xt),_n.state.directionalShadowMap.length>0&&ge.setValue(O,"directionalShadowMap",_n.state.directionalShadowMap,Xt),_n.state.spotShadowMap.length>0&&ge.setValue(O,"spotShadowMap",_n.state.spotShadowMap,Xt),_n.state.pointShadowMap.length>0&&ge.setValue(O,"pointShadowMap",_n.state.pointShadowMap,Xt)),G.isSkinnedMesh){ge.setOptional(O,G,"bindMatrix"),ge.setOptional(O,G,"bindMatrixInverse");let Ie=G.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ge.setValue(O,"boneTexture",Ie.boneTexture,Xt))}G.isBatchedMesh&&(ge.setOptional(O,G,"batchingTexture"),ge.setValue(O,"batchingTexture",G._matricesTexture,Xt),ge.setOptional(O,G,"batchingIdTexture"),ge.setValue(O,"batchingIdTexture",G._indirectTexture,Xt),ge.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(O,"batchingColorTexture",G._colorsTexture,Xt));let si=X.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&D.update(G,X,un),(Qi||It.receiveShadow!==G.receiveShadow)&&(It.receiveShadow=G.receiveShadow,ge.setValue(O,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(en.envMapIntensity.value=F.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=QM()),Qi){if(ge.setValue(O,"toneMappingExposure",w.toneMappingExposure),It.needsLights&&Dg(en,Rs),mt&&H.fog===!0&&ct.refreshFogUniforms(en,mt),ct.refreshMaterialUniforms(en,H,Mt,Ft,E.state.transmissionRenderTarget[b.id]),It.needsLights&&It.numLightProbeGrids>0){let Ie=S,Ke=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(Ie.textures[Ke]=_i.texture,Ie.min[Ke]=_i.boundingBox.min,Ie.max[Ke]=_i.boundingBox.max,Ie.resolution[Ke]=_i.resolution,Ie.intensity[Ke]=_i.intensity,Ke++);for(let _i in Ie)Ie[_i].length=Ke;en.probesSH.value=Ie.textures,en.probesMin.value=Ie.min,en.probesMax.value=Ie.max,en.probesResolution.value=Ie.resolution,en.probesIntensity.value=Ie.intensity}$r.upload(O,ef(It),en,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($r.upload(O,ef(It),en,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(O,"center",G.center),ge.setValue(O,"modelViewMatrix",G.modelViewMatrix),ge.setValue(O,"normalMatrix",G.normalMatrix),ge.setValue(O,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let Ke=0,_i=Ie.length;Ke<_i;Ke++){let rf=Ie[Ke];St.update(rf,un),St.bind(rf,un)}}return un}function Dg(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Ng(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,F,X){let H=Ht.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ht.get(b.texture).__webglTexture=F,Ht.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let X=Ht.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){q=b,V=F,B=X;let H=null,G=!1,mt=!1;if(b){let gt=Ht.get(b);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),ht.copy(b.viewport),xt.copy(b.scissor),Nt=b.scissorTest,lt.viewport(ht),lt.scissor(xt),lt.setScissorTest(Nt),W=-1;return}else if(gt.__webglFramebuffer===void 0)Xt.setupRenderTarget(b);else if(gt.__hasExternalTextures)Xt.rebindTextures(b,Ht.get(b.texture).__webglTexture,Ht.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(gt.__boundDepthTexture!==Vt){if(Vt!==null&&Ht.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(b)}}let Et=b.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(mt=!0);let Ut=Ht.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?H=Ut[F][X]:H=Ut[F],G=!0):b.samples>0&&Xt.useMultisampledRTT(b)===!1?H=Ht.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[X]:H=Ut,ht.copy(b.viewport),xt.copy(b.scissor),Nt=b.scissorTest}else ht.copy(kt).multiplyScalar(Mt).round(),xt.copy(ee).multiplyScalar(Mt).round(),Nt=pe;if(X!==0&&(H=I),lt.bindFramebuffer(O.FRAMEBUFFER,H)&&lt.drawBuffers(b,H),lt.viewport(ht),lt.scissor(xt),lt.setScissorTest(Nt),G){let gt=Ht.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,X)}else if(mt){let gt=F;for(let Et=0;Et<b.textures.length;Et++){let Ut=Ht.get(b.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Ut.__webglTexture,X,gt)}}else if(b!==null&&X!==0){let gt=Ht.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,X)}W=-1};function sf(b){let F=Ht.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=Te.textureFormatReadable(b.format),F.__typeReadable=Te.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,X,H,G,mt,Ct,gt=0){if(!(b&&b.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ut=lt.getBoundFramebuffer(O.READ_FRAMEBUFFER);lt.bindFramebuffer(O.READ_FRAMEBUFFER,Et);try{let Vt=b.textures[gt],he=Vt.format,Pt=Vt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let se=sf(Vt);if(se.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&X>=0&&X<=b.height-G&&O.readPixels(F,X,H,G,at.convert(he),at.convert(Pt),mt)}finally{lt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,H,G,mt,Ct,gt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct]),Array.isArray(Et)&&(Et=Et[0]),Et)if(F>=0&&F<=b.width-H&&X>=0&&X<=b.height-G){let Ut=lt.getBoundFramebuffer(O.READ_FRAMEBUFFER);lt.bindFramebuffer(O.READ_FRAMEBUFFER,Et);let Vt=b.textures[gt],he=Vt.format,Pt=Vt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let se=sf(Vt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(F,X,H,G,at.convert(he),at.convert(Pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(O.READ_FRAMEBUFFER,Ut);let Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ap(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ke),O.deleteSync(Re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){let H=Math.pow(2,-X),G=Math.floor(b.image.width*H),mt=Math.floor(b.image.height*H),Ct=F!==null?F.x:0,gt=F!==null?F.y:0;Xt.setTexture2D(b,0),lt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Ct,gt,G,mt),lt.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,H=null,G=0,mt=0){let Ct,gt,Et,Ut,Vt,he,Pt,se,ke,Re=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(X!==null)Ct=X.max.x-X.min.x,gt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Vt=X.min.y,he=X.isBox3?X.min.z:0;else{let ge=Math.pow(2,-G);Ct=Math.floor(b.width*ge),gt=Math.floor(b.height*ge),b.isDataArrayTexture?Et=Re.depth:b.isData3DTexture?Et=Math.floor(Re.depth*ge):Et=1,Ut=0,Vt=0,he=0}H!==null?(Pt=H.x,se=H.y,ke=H.z):(Pt=0,se=0,ke=0);let Ae=at.convert(F.format),hn=at.convert(F.type),It;F.isData3DTexture?(Xt.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xt.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(Xt.setTexture2D(F,0),It=O.TEXTURE_2D),lt.activeTexture(O.TEXTURE0),lt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),lt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),lt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=lt.getParameter(O.UNPACK_ROW_LENGTH),ye=lt.getParameter(O.UNPACK_IMAGE_HEIGHT),As=lt.getParameter(O.UNPACK_SKIP_PIXELS),un=lt.getParameter(O.UNPACK_SKIP_ROWS),Oo=lt.getParameter(O.UNPACK_SKIP_IMAGES);lt.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),lt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),lt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),lt.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),lt.pixelStorei(O.UNPACK_SKIP_IMAGES,he);let Qi=b.isDataArrayTexture||b.isData3DTexture,Rs=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let ge=Ht.get(b),en=Ht.get(F),si=Ht.get(ge.__renderTarget),Ie=Ht.get(en.__renderTarget);lt.bindFramebuffer(O.READ_FRAMEBUFFER,si.__webglFramebuffer),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ke=0;Ke<Et;Ke++)Qi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(b).__webglTexture,G,he+Ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,mt,ke+Ke)),O.blitFramebuffer(Ut,Vt,Ut+Ct,Vt+gt,Pt,se,Pt+Ct,se+gt,O.DEPTH_BUFFER_BIT,O.NEAREST);lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Ht.has(b)){let ge=Ht.get(b),en=Ht.get(F);lt.bindFramebuffer(O.READ_FRAMEBUFFER,N),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let si=0;si<Et;si++)Qi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ge.__webglTexture,G,he+si):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,G),Rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,en.__webglTexture,mt,ke+si):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,en.__webglTexture,mt),G!==0?O.blitFramebuffer(Ut,Vt,Ut+Ct,Vt+gt,Pt,se,Pt+Ct,se+gt,O.COLOR_BUFFER_BIT,O.NEAREST):Rs?O.copyTexSubImage3D(It,mt,Pt,se,ke+si,Ut,Vt,Ct,gt):O.copyTexSubImage2D(It,mt,Pt,se,Ut,Vt,Ct,gt);lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(It,mt,Pt,se,ke,Ct,gt,Et,Ae,hn,Re.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,mt,Pt,se,ke,Re.width,Re.height,Et,Ae,Re.data):O.texSubImage3D(It,mt,Pt,se,ke,Ct,gt,Et,Ae,hn,Re):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Pt,se,Ct,gt,Ae,hn,Re.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Pt,se,Re.width,Re.height,Ae,Re.data):O.texSubImage2D(O.TEXTURE_2D,mt,Pt,se,Ct,gt,Ae,hn,Re);lt.pixelStorei(O.UNPACK_ROW_LENGTH,_n),lt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye),lt.pixelStorei(O.UNPACK_SKIP_PIXELS,As),lt.pixelStorei(O.UNPACK_SKIP_ROWS,un),lt.pixelStorei(O.UNPACK_SKIP_IMAGES,Oo),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(It),lt.unbindTexture()},this.initRenderTarget=function(b){Ht.get(b).__webglFramebuffer===void 0&&Xt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xt.setTextureCube(b,0):b.isData3DTexture?Xt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xt.setTexture2DArray(b,0):Xt.setTexture2D(b,0),lt.unbindTexture()},this.resetState=function(){V=0,B=0,q=null,lt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}});var $c,gm=nn(()=>{Qn();$c=class extends eo{constructor(t){super(t),this.type=cn}parse(t){let a=function(x,A){switch(x){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},f=function(x,A,w){A=A||1024;let L=x.pos,I=-1,N=0,z="",V=String.fromCharCode.apply(null,new Uint16Array(x.subarray(L,L+128)));for(;0>(I=V.indexOf(`
`))&&N<A&&L<x.byteLength;)z+=V,N+=V.length,L+=128,V=String.fromCharCode.apply(null,new Uint16Array(x.subarray(L,L+128)));return-1<I?(w!==!1&&(x.pos+=N+I+1),z+V.slice(0,I)):!1},u=function(x){let A=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,V;for((x.pos>=x.byteLength||!(z=f(x)))&&a(1,"no header found"),(V=z.match(A))||a(3,"bad initial token"),N.valid|=1,N.programtype=V[1],N.string+=z+`
`;z=f(x),z!==!1;){if(N.string+=z+`
`,z.charAt(0)==="#"){N.comments+=z+`
`;continue}if((V=z.match(w))&&(N.gamma=parseFloat(V[1])),(V=z.match(P))&&(N.exposure=parseFloat(V[1])),(V=z.match(L))&&(N.valid|=2,N.format=V[1]),(V=z.match(I))&&(N.valid|=4,N.height=parseInt(V[1],10),N.width=parseInt(V[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},d=function(x,A,w){let P=A;if(P<8||P>32767||x[0]!==2||x[1]!==2||x[2]&128)return new Uint8Array(x);P!==(x[2]<<8|x[3])&&a(3,"wrong scanline width");let L=new Uint8Array(4*A*w);L.length||a(4,"unable to allocate buffer space");let I=0,N=0,z=4*P,V=new Uint8Array(4),B=new Uint8Array(z),q=w;for(;q>0&&N<x.byteLength;){N+4>x.byteLength&&a(1),V[0]=x[N++],V[1]=x[N++],V[2]=x[N++],V[3]=x[N++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=P)&&a(3,"bad rgbe scanline format");let W=0,K;for(;W<z&&N<x.byteLength;){K=x[N++];let xt=K>128;if(xt&&(K-=128),(K===0||W+K>z)&&a(3,"bad scanline data"),xt){let Nt=x[N++];for(let Y=0;Y<K;Y++)B[W++]=Nt}else B.set(x.subarray(N,N+K),W),W+=K,N+=K}let ht=P;for(let xt=0;xt<ht;xt++){let Nt=0;L[I]=B[xt+Nt],Nt+=P,L[I+1]=B[xt+Nt],Nt+=P,L[I+2]=B[xt+Nt],Nt+=P,L[I+3]=B[xt+Nt],I+=4}q--}return L},p=function(x,A,w,P){let L=x[A+3],I=Math.pow(2,L-128)/255;w[P+0]=x[A+0]*I,w[P+1]=x[A+1]*I,w[P+2]=x[A+2]*I,w[P+3]=1},v=function(x,A,w,P){let L=x[A+3],I=Math.pow(2,L-128)/255;w[P+0]=jn.toHalfFloat(Math.min(x[A+0]*I,65504)),w[P+1]=jn.toHalfFloat(Math.min(x[A+1]*I,65504)),w[P+2]=jn.toHalfFloat(Math.min(x[A+2]*I,65504)),w[P+3]=jn.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let m=u(g),y=m.width,T=m.height,S=d(g.subarray(g.pos),y,T),R,E,_;switch(this.type){case an:_=S.length/4;let x=new Float32Array(_*4);for(let w=0;w<_;w++)p(S,w*4,x,w*4);R=x,E=an;break;case cn:_=S.length/4;let A=new Uint16Array(_*4);for(let w=0;w<_;w++)v(S,w*4,A,w*4);R=A,E=cn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:T,data:R,header:m.string,gamma:m.gamma,exposure:m.exposure,type:E,colorSpace:Fs,minFilter:Le,magFilter:Le,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}}});function _m(){try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),matchMedia("(pointer: coarse)").matches||/swiftshader|basic render|llvmpipe|mali|adreno|powervr|videocore/i.test(e)||/intel/i.test(e)&&!/\barc\b/i.test(e)||/radeon\(tm\) (vega|graphics)|radeon graphics/i.test(e)?"low":"medium"}catch{return"low"}}var dd,_e,fd,$s=nn(()=>{dd={low:{key:"low",crowd:34,carLod:1,foeLod:1,maxRatio:1.1,touchRatio:2,haze:0,smoke:50,props:0},medium:{key:"medium",crowd:70,carLod:1,foeLod:1,maxRatio:1.5,touchRatio:2.5,haze:1,smoke:90,props:1},high:{key:"high",crowd:150,carLod:0,foeLod:1,maxRatio:2,touchRatio:3,haze:1,smoke:140,props:1}},_e={...dd.medium},fd=i=>Object.assign(_e,dd[i]??dd.medium)});async function Zc(i){let t=await Mm(i+".bin"),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={};for(let[r,a]of Object.entries(n.groups)){let o=s[r]=new ve;o.scale1=a.scale,o.vc0=a.vc;let l=0;for(let[c,[h,f,u,d]]of Object.entries(a.a)){let p=new tS[d](t,4+e+h,f*u);if(c==="index"){o.setIndex(new me(p,1));continue}if(c.startsWith("uv")){let[v,g,m]=a.uv[l++],y=new Float32Array(f*2);for(let T=0;T<f;T++)y[T*2]=v+p[T*2]/65535*m,y[T*2+1]=g+p[T*2+1]/65535*m;o.setAttribute(c,new me(y,2))}else o.setAttribute(c,new me(p,u,c!=="mid"))}o.computeBoundingSphere()}return{H:n,G:s}}async function Sm(i){let t=await Mm(i+"_vc.bin"),e=new Float32Array(t,0,4),n=e[1],s=e[2];return{max:e[0],vis:new Uint8Array(t,16,n*s),w:n,n:s,vc:new Uint8Array(t,16+n*s)}}function Jc(i){i.uniforms.uVis=pi.uVis,i.fragmentShader=Jt(Jt(i.fragmentShader,"#include <common>",`#include <common>
`+pd),"#include <lights_fragment_end>",`#include <lights_fragment_end>
float sv=sunVis(${eS});reflectedLight.directDiffuse*=sv;reflectedLight.directSpecular*=sv;`)}function bm(i,t){let e=new ui(new Uint8Array([...i.vis,...t.vis]),i.w,i.n*2,Xr);return e.magFilter=e.minFilter=Le,e.unpackAlignment=1,e.needsUpdate=!0,e}function wm(i,t,e){let n=-e,s=Math.floor(n/96+.5),r=s?i.street:i.start,a=Math.max(0,Math.min(r.w-1.001,(t+13.75)*2)),o=Math.max(0,Math.min(r.n-1.001,(n-96*s+48)*2-.5)),l=Math.floor(a),c=Math.floor(o),h=o-c,f=u=>r.vis[u*r.w+l]/255;return f(c)+(f(c+1)-f(c))*h}function iS(i,t,e,n,s,r){let a=_e.key==="low",o=i.map?Bn((i.src==="tex"?"w_"+i.map:t)+".webp",!0,!0):null,l=i.src==="tex"&&!a?Bn("w_"+i.map+"_n.webp",!1,!0):null,c=new ft().setRGB(...i.tint),h={uMax:{value:e*Math.PI},uN:{value:l},uNk:{value:1.1*i.nk}};if(s)return fi(new We({color:c,map:o}),u=>{Object.assign(u.uniforms,h),u.vertexShader=Jt(Jt(u.vertexShader,"#include <common>",`#include <common>
attribute vec4 vc;varying vec3 vLc;`),"#include <uv_vertex>",`#include <uv_vertex>
vLc=vc.rgb;`),u.fragmentShader=Jt(Jt(u.fragmentShader,"#include <common>",`#include <common>
uniform float uMax;varying vec3 vLc;`),"reflectedLight.indirectDiffuse += vec3( 1.0 );",`${nS}reflectedLight.indirectDiffuse+=lmv*RECIPROCAL_PI;`)},"v"+!!o);let f={color:c,map:o,lightMap:n};return!(i.gloss>.45)||a?fi(new We(f),u=>{Object.assign(u.uniforms,h),u.fragmentShader=Jt(Jt(u.fragmentShader,"#include <common>",`#include <common>
uniform float uMax,uNk;uniform sampler2D uN;`),"reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;",`${xm}${l?vm+"lmv*=dk;":""}reflectedLight.indirectDiffuse+=lmv*RECIPROCAL_PI;`)},"b"+!!l+!!o):fi(new yn({...f,normalMap:l,normalScale:new st(.5,.5),roughness:r?.34:.62,envMapIntensity:r?.8:.55}),u=>{Object.assign(u.uniforms,h),u.vertexShader=Jt(Jt(u.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;`),"#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let d=qt.envmap_physical_pars_fragment;r&&(d=Jt(Jt(d,"vec3 getIBLRadiance(",`varying vec3 vW;vec3 bx(vec3 d){vec3 a=(vec3(${r.map(p=>p.toFixed(2)).join(",")})-vW)/d,b=(vec3(${(-r[0]).toFixed(2)},0.,${(-r[2]).toFixed(2)})-vW)/d,m=max(a,b);return vW+d*min(min(m.x,m.y),m.z)-vec3(0.,.9,0.);}
vec3 getIBLRadiance(`),"reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );","reflectVec = normalize(bx(transformDirectionByInverseViewMatrix( reflectVec, viewMatrix )));")),u.fragmentShader=Jt(Jt(Jt(u.fragmentShader,"#include <common>",`#include <common>
uniform float uMax,uNk;uniform sampler2D uN;`),"#include <envmap_physical_pars_fragment>",d),"#include <aomap_fragment>",`${xm}${vm}float occ=clamp(dot(lmv,vec3(.33))*${r?".9":".7"},0.,1.);reflectedLight.directDiffuse=vec3(0.);reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectDiffuse=lmv*dk*RECIPROCAL_PI*diffuseColor.rgb;reflectedLight.indirectSpecular*=occ;`)},"g"+!!r)}function yo(i,t,e){if(!i.index)return i;let n=i.attributes.position,s=i.attributes.uv1??i.attributes.uv,r=i.attributes.mid,a=r&&i.attributes.normal,o=a?.itemSize,l=a?(a.array instanceof Int8Array?127:a.array instanceof Int16Array?32767:1)/1.5:1,c=i.index.array,h=t/e/(n.normalized?32767:1),f=n.data?0:n.itemSize,u=new Map,d=new Uint32Array(n.count),p=[],v=new Set;for(let m=0;m<n.count;m++){let y=m*f,T=`${Math.round(n.array[y]*h)},${Math.round(n.array[y+1]*h)},${Math.round(n.array[y+2]*h)}${s?","+Math.round(s.array[m*2]*24)+","+Math.round(s.array[m*2+1]*24):""}${r?","+r.array[m*r.itemSize]:""}${a?","+Math.round(a.array[m*o]/l)+Math.round(a.array[m*o+1]/l)+Math.round(a.array[m*o+2]/l):""}`,S=u.get(T);S===void 0&&u.set(T,S=m),d[m]=S}for(let m=0;m<c.length;m+=3){let y=d[c[m]],T=d[c[m+1]],S=d[c[m+2]];if(y===T||T===S||y===S)continue;let R=Math.min(y,T,S),E=R===y?y+","+T+","+S:R===T?T+","+S+","+y:S+","+y+","+T;v.has(E)||(v.add(E),p.push(y,T,S))}if(p.length>c.length*.85)return i;let g=new ve;for(let m in i.attributes)g.setAttribute(m,i.attributes[m]);return g.setIndex(p),g.boundingSphere=i.boundingSphere,g}function rS(i,t){let e=i.attributes.position.array,n=i.attributes.position.itemSize,s=i.index.array,r=[],a=new U,o=new U,l=new U;for(let f=0;f<s.length;f+=3)a.fromArray(e,s[f]*n),o.fromArray(e,s[f+1]*n).sub(a),l.fromArray(e,s[f+2]*n).sub(a),r.push([o.cross(l).length(),f]);r.sort((f,u)=>u[0]-f[0]);let c=[];for(let[,f]of r.slice(0,Math.ceil(r.length*t)))c.push(s[f],s[f+1],s[f+2]);let h=new ve;for(let f in i.attributes)h.setAttribute(f,i.attributes[f]);return h.setIndex(c),h.boundingSphere=i.boundingSphere,h}function Mo({H:i,G:t},e,n,s,r){let a={},o=[];n.channel=1;for(let[l,c]of Object.entries(t)){if(l.includes("@"))continue;let h=l.split(/[~#]/)[0],f=c.vc0!==void 0||!!c.attributes.vc,u=i.mats[h],d=c;if(c.vc0!==void 0){d=new ve,d.setIndex(c.index);for(let y in c.attributes)d.setAttribute(y,c.attributes[y]);d.boundingSphere=c.boundingSphere;let m=c.attributes.position.count;d.setAttribute("vc",new me(new Uint8Array(e.vc.buffer,e.vc.byteOffset+c.vc0*4,m*4),4,!0))}let p=a[h+f]??=h.includes("glass")?sS():u.em?new We({color:new ft().setRGB(...u.tint).multiplyScalar(ym[h]?ym[h](s):Math.min(6,u.em))}):iS(u,h,e.max,n,f,h==="floor"?r:null),v=h==="yellow"||h==="paint";if(v&&(p.polygonOffset=!0,p.polygonOffsetFactor=p.polygonOffsetUnits=-2),!r&&_e.key!=="high"&&/tyre|tool|cart|seat|hydrant/.test(h)&&(c.thinN??=yo(d,c.scale1,/seat/.test(h)?.06:.09),c.thinN!==d)){let m=new ve;m.setIndex(c.thinN.index);for(let y in d.attributes)m.setAttribute(y,d.attributes[y]);m.boundingSphere=d.boundingSphere,d=m}let g=d;if(!r&&d.index.count>2400&&!aS(l,t)&&(c.thinI??=yo(d,c.scale1,.2),c.thinI!==d&&c.thinI.index!==d.index)){g=new ve,g.setIndex(c.thinI.index);for(let m in d.attributes)g.setAttribute(m,d.attributes[m]);g.boundingSphere=d.boundingSphere}o.push({g:d,t:g,m:p,s:c.scale1,small:/hydrant|iron/.test(h),far:l.endsWith("#far"),near:!!t[l+"#far"],o:["road","floor","pit","walk"].includes(h)?1:v?1.5:0})}return o}function So(i){let t=new Ge;t.nr=[],t.fr=[],t.th=[],t.sm=[];for(let e of i){let n=new te(e.g,e.m);n.scale.setScalar(e.s),n.renderOrder=e.o,t.add(n),e.t!==e.g&&t.th.push([n,e.g,e.t]),e.small&&t.sm.push(n),e.far?t.fr.push(n):e.near&&t.nr.push(n)}return t}var tS,Mm,fi,Jt,Bn,pi,pd,eS,xm,nS,vm,sS,ym,aS,Yc,Jr=nn(()=>{Qn();$s();_s();qt.tonemapping_fragment=`#if defined( TONE_MAPPING )
vec3 tc=toneMapping(gl_FragColor.rgb);tc=pow(max(tc,0.),vec3(1.22))*1.10;float tl=dot(tc,vec3(.2126,.7152,.0722));gl_FragColor.rgb=clamp(mix(vec3(tl),tc,1.16),0.,1.);
#endif`;tS={int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array,uint8:Uint8Array},Mm=i=>gs(()=>fetch("./assets/"+i).then(t=>{if(!t.ok)throw new Error(i);return t.arrayBuffer()})),fi=(i,t,e)=>(i.onBeforeCompile=t,i.customProgramCacheKey=()=>e,i),Jt=(i,t,e)=>{if(!i.includes(t))throw new Error("\u0448\u0435\u0439\u0434\u0435\u0440: "+t);return i.replace(t,e)};Bn=(i,t=!1,e=!1)=>{let n=Em(i,t,e);return n.flipY=!1,n},pi={uRun:{value:0},uVis:{value:null},uLit:{value:0},uNeon:{value:0}},pd="uniform sampler2D uVis;float sunVis(vec3 w){float y=-w.z,k=floor(y/96.+.5),l=clamp((y-96.*k+48.)/96.,.003,.997);return texture2D(uVis,vec2((w.x+14.)/28.,(l+(abs(k)<.5?0.:1.))*.5)).r;}",eS="(cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz)";xm="vec3 lmv=texture2D(lightMap,vLightMapUv).rgb;lmv*=lmv*uMax;",nS="vec3 lmv=vLc*vLc*uMax;",vm="vec2 nn=texture2D(uN,vMapUv).xy*2.-1.;float dk=1.+uNk*dot(nn,vec2(.55,.7));";sS=()=>fi(new yn({color:"#0b1014",roughness:.06,envMapIntensity:.9}),i=>{i.uniforms.uLit=pi.uLit,i.vertexShader=Jt(Jt(i.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;`),"#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=Jt(Jt(i.fragmentShader,"#include <common>",`#include <common>
varying vec3 vW;uniform float uLit;`),"#include <emissivemap_fragment>",`vec2 wc=vec2((-vW.z-(vW.x>0.?2.:1.))/3.,(vW.y-.89)/3.),wi=floor(wc),wf=fract(wc);float wh=fract(sin(dot(wi+step(0.,vW.x)*17.,vec2(12.9898,78.233)))*43758.5453);float shop=step(wc.y,1.);
if(uLit>.02&&(shop>.5?wh<.8:wh<.42*uLit+.06)){vec3 wk=wh*7.-floor(wh*7.)<.75?vec3(1.,.66,.34):vec3(.72,.86,1.);totalEmissiveRadiance+=wk*uLit*(shop>.5?.5:.34)*(.45+.55*smoothstep(1.,.2,abs(wf.x-.5)*2.))*(.55+.45*wf.y);}`)},"glass"),ym={glow:i=>.5+i.night*5.5,neona:i=>.12+i.neon*3.2,neonb:i=>.12+i.neon*3.2};aS=(i,t)=>!!t[i+"#far"];Yc=class{constructor(t,e,n,s){this.k={},this.t={value:0},this.o=new Oe;let r={value:new ft(...n.leafA)},a={value:new ft(...n.leafS)},o={value:s},l=new We({map:Bn("w_bark.webp",!0,!0),color:new ft(...n.leafA).multiplyScalar(.95).add(new ft(...n.leafS).multiplyScalar(.12))});for(let c of["ash","ash2","aspen"]){let h=e["leaf@"+c],f=e["bark@"+c];if(!h.far){let p=h.index.count,v=h.attributes.position,g=[],m=new Int16Array(v.array),y=h.far=new ve;for(let T=0;T<p;T+=6)if(T/6%3===0){let S=[...new Set([0,1,2,3,4,5].map(E=>h.index.getX(T+E)))],R=[0,1,2].map(E=>S.reduce((_,x)=>_+v.array[x*4+E],0)/S.length);for(let E of S)for(let _ of[0,1,2])m[E*4+_]=Math.max(-32767,Math.min(32767,R[_]+(v.array[E*4+_]-R[_])*1.6));for(let E=0;E<6;E++)g.push(h.index.getX(T+E))}for(let T in h.attributes)y.setAttribute(T,h.attributes[T]);y.setAttribute("position",new me(m,4,!0)),y.setIndex(g)}let u=fi(new We({map:Bn(`w_leaf_${c.replace("2","")}.webp`,!0),color:c==="aspen"?new ft().setRGB(.34,.66,.5):"#fff",alphaTest:.42,side:De}),p=>{Object.assign(p.uniforms,{uL:o,uA:r,uS:a,uT:this.t}),p.vertexShader=Jt(Jt(p.vertexShader,"#include <common>",`#include <common>
varying vec3 vC;uniform vec3 uL,uA,uS;uniform float uT;`),"#include <begin_vertex>","vec3 transformed=position;transformed.x+=sin(uT*1.7+position.y*9.+instanceMatrix[3].z)*.0022;vec3 lc=position-vec3(0.,.62,0.);vec3 lp=normalize(mat3(instanceMatrix)*lc);float r=length(lc*vec3(1.35,1.5,1.35));float dl=clamp(dot(lp,uL)*.6+.45,0.,1.);float ins=smoothstep(.12,.62,r);vC=uA*(.5+.6*ins)*(.75+.4*lp.y)+uS*dl*dl*ins;"),p.fragmentShader=Jt(Jt(p.fragmentShader,"#include <common>",`#include <common>
varying vec3 vC;`),"#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vC;`)},"leaf"),d=(p,v,g)=>{let m=new Kn(p,v,60);return m.frustumCulled=!1,m.renderOrder=-1,m.s=g,m.count=0,t.add(m),m};this.k[c]=[[d(h,u,h.scale1),d(f,l,f.scale1)],[d(h.far,u,h.scale1),d(f.far??=rS(f,.3),l,f.scale1)]]}}place(t,e,n,s){let r=t.position.z;if(this.z!==void 0&&Math.abs(this.z-r)<1.5&&this.d===e)return;this.z=r,this.d=e;let a={},o=this.o,l=Math.round(-r/96),c=_e.key==="low"?125:190,h=_e.key==="high"?34:_e.key==="medium"?24:14;for(let f in this.k)a[f]=[0,0];for(let f=-2;f<=2;f++)for(let[u,d,p,v,g]of l+f?s:n){let m=-p-(l+f)*96,y=(m-r)*e;if(y<-12||y>c)continue;let T=y>h?1:0,S=a[u][T];if(!(S>59)){a[u][T]++,o.position.set(d,.1,m),o.rotation.y=v;for(let R of this.k[u][T])o.scale.setScalar(g*R.s),o.updateMatrix(),R.setMatrixAt(S,o.matrix)}}for(let f in this.k)for(let u of[0,1])for(let d of this.k[f][u])d.count=a[f][u],d.visible=d.count>0,d.instanceMatrix.needsUpdate=!0}}});async function Ys(i){return Am[i]??=Promise.all([0,1].map(async t=>{let e=Bn(`${i}${t}_ao.webp`),n=await Zc(`cars/${i}${t}`);return await e.ready,{...n,ao:e}})).then(t=>{let{len:e,w:n,wr:s,tw:r,axle:a,lampF:o,lampR:l}=t[0].H;return fe.cars[i]={S:{len:e,w:n,wr:s,tw:r,axle:a,lampF:o,lampR:l},lods:t,shadow:Bn(`${i}_shadow.webp`)}},t=>{throw Am[i]=null,t})}var md,fe,gs,Em,Rm,Tm,bo,Cm,Im,Am,Pm,_s=nn(()=>{Qn();gm();Jr();md="./assets/",fe={cars:{},sky:{},skies:{},tex:{}},gs=async(i,t=4)=>{for(let e=1;;e++)try{return await i()}catch(n){if(e>=t)throw n;await new Promise(s=>setTimeout(s,350*e))}},Em=(i,t=!0,e=!0)=>{let n=i+t;if(fe.tex[n])return fe.tex[n];let s=new sn;return s.ready=gs(()=>new kr().loadAsync(md+"tex/"+i)).then(r=>{s.image=r,s.needsUpdate=!0},()=>{}),t&&(s.colorSpace=He),e&&(s.wrapS=s.wrapT=Us),s.anisotropy=8,fe.tex[n]=s},Rm=i=>gs(()=>new $c().loadAsync(`${md}bake/${i}_env.hdr`)).then(t=>(t.mapping=Ws,t)),Tm=async(i,t)=>{let e=Sm(`bake/${i}_${t}`),n=Bn(`${i}_${t}_lm.webp`);return await n.ready,Object.assign(await e,{lm:n})},bo=i=>fe.sky[i]??=Promise.all([Rm(i),gs(()=>new Hs().loadAsync(`${md}sky/${i}.webp`)),Tm("start",i),Tm("street",i)]).then(([t,e,n,s])=>(e.colorSpace=He,e.wrapS=Us,fe.skies[i]={hdr:t,bg:e,start:n,street:s}),t=>{throw fe.sky[i]=null,t}),Cm=()=>fe.streetP??=Promise.all(["start","street"].map(i=>Zc("bake/"+i))).then(async([i,t])=>{fe.seg={start:i,street:t};let e=new Set;for(let{H:n}of[i,t])for(let[s,r]of Object.entries(n.mats))r.map&&(e.add([r.src==="tex"?"w_"+r.map:s,!0].join()),r.src==="tex"&&e.add(["w_"+r.map+"_n",!1].join()));await Promise.all([...e].map(n=>{let[s,r]=n.split(",");return Bn(s+".webp",r==="true",!0).ready}))}),Im=()=>fe.garageP??=Promise.all([Zc("bake/garage"),Rm("garage"),Bn("garage_lm.webp").ready]).then(([i,t])=>{fe.garage={...i,hdr:t,lm:Bn("garage_lm.webp")}}),Am={};Pm=["matiz","nexia","cobalt","gentra","malibu","burgut"]});function Qc(i,t){let{data:e,width:n,height:s}=i.image,r=jn.fromHalfFloat,a=[0,0,0,0],o=[0,0,0,0];for(let l=1;l<s;l+=4){let c=(.5-(l+.5)/s)*Math.PI,h=Math.cos(c),f=c>0?a:o;for(let u=0;u<n;u+=4){let d=(l*n+u)*4;for(let p=0;p<3;p++)f[p]+=Math.min(12,r(e[d+p]))*h;f[3]+=h}}In.s.value.setRGB(a[0]/a[3],a[1]/a[3],a[2]/a[3]).multiplyScalar(t),In.g.value.setRGB(o[0]/o[3],o[1]/o[3],o[2]/o[3]).multiplyScalar(t)}function Lm(i){i.uniforms.uAs=In.s,i.uniforms.uAg=In.g,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAs,uAg;`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(uAg,uAs,inverseTransformDirection(normal,viewMatrix).y*.5+.5);
#include <aomap_fragment>`)}function Kr(i){if(!jc()||i.fine||(i.roughness??1)<.2)delete i.fine;else{let{roughness:e,metalness:n,envMapIntensity:s,...r}=i,a=new Qa(r);return a.onBeforeCompile=o=>{Lm(o),Jc(o)},a}let t=new yn(i);return t.onBeforeCompile=Jc,t}var In,jc,th,Kc,eh=nn(()=>{Qn();$s();Jr();In={s:{value:new ft},g:{value:new ft}},jc=()=>_e.key!=="high";th=(i,t)=>(i.onBeforeCompile=e=>{i.isMeshLambertMaterial&&Lm(e),Jc(e),t(e)},i),Kc=class{constructor(t){this.scene=t,this.b=new Map,this.shared={},this.cull=[]}add(t,e,n,s){let r=!e.map&&!e.transparent&&!(e.emissiveIntensity&&e.emissive?.getHex())&&!e.isMeshBasicMaterial&&!e.normalMap,a=s.far?90:170,o=e.roughness??.9,l=r?`p${e.isMeshLambertMaterial?"L":o<.2?.1:o<.6?.5:.85}_${(e.metalness??0)>.25?.5:0}`:e.uuid,c=r?this.shared[l]??=e.isMeshLambertMaterial?Kr({color:"#fff",vertexColors:!0}):Kr({fine:1,vertexColors:!0,roughness:o<.2?.08:o<.6?.48:.85,metalness:(e.metalness??0)>.25?.5:0}):e;c!==e&&e.metalness>.25&&o<.2&&(c.metalness=.35);for(let h of n){let f=[l,Math.floor(h[2]/a)+":"+a,s.far??0,+!!s.cast,+!!s.recv,s.order??0].join("|"),u=this.b.get(f);u||this.b.set(f,u={m:c,plain:r,o:s,n:0,i:0,l:[],z0:1e9,z1:-1e9}),u.l.push([t,h,e]),u.n+=t.attributes.position.count,u.i+=t.index?t.index.count:t.attributes.position.count,u.z0=Math.min(u.z0,h[2]),u.z1=Math.max(u.z1,h[2])}}flush(){let t=new Oe,e=new Yt,n=new Wt,s=new ft,r=new U;for(let a of this.b.values()){let o=new Float32Array(a.n*3),l=new Int8Array(a.n*4),c=a.plain||a.l.some(([m,y])=>y[5]||m.attributes.color),h=c?new Uint16Array(a.n*4):null,f=a.plain?null:new Float32Array(a.n*2),u=new(a.n>65535?Uint32Array:Uint16Array)(a.i),d=0,p=0;for(let[m,y,T]of a.l){t.position.set(y[0],y[1],y[2]),t.rotation.set(0,y[3]||0,0);let S=y[4]??1;Array.isArray(S)?t.scale.set(...S):t.scale.setScalar(S),t.updateMatrix(),e.copy(t.matrix),n.getNormalMatrix(e);let R=m.attributes,E=R.position.count;s.set(y[5]??"#fff"),a.plain&&s.multiply(T.color);for(let x=0;x<E;x++){if(r.fromBufferAttribute(R.position,x).applyMatrix4(e),o.set([r.x,r.y,r.z],(d+x)*3),r.fromBufferAttribute(R.normal,x).applyMatrix3(n).normalize(),l.set([r.x*127,r.y*127,r.z*127],(d+x)*4),h){let A=R.color;h.set([s.r*(A?A.getX(x):1)*65535,s.g*(A?A.getY(x):1)*65535,s.b*(A?A.getZ(x):1)*65535,65535],(d+x)*4)}f&&R.uv&&f.set([R.uv.getX(x),R.uv.getY(x)],(d+x)*2)}let _=m.index?m.index.count:E;for(let x=0;x<_;x++)u[p++]=d+(m.index?m.index.getX(x):x);d+=E}let v=new ve;v.setAttribute("position",new me(o,3)),v.setAttribute("normal",new me(l,4,!0)),h&&(v.setAttribute("color",new me(h,4,!0)),a.m.vertexColors=!0),f&&v.setAttribute("uv",new me(f,2)),v.setIndex(new me(u,1)),v.computeBoundingSphere();let g=new te(v,a.m);g.castShadow=!!a.o.cast,g.receiveShadow=!!a.o.recv,g.renderOrder=a.o.order??0,g.matrixAutoUpdate=!1,this.scene.add(g),a.o.far&&this.cull.push([g,a.z0,a.z1,a.o.far])}this.b.clear()}}});async function Om(){if(Xe)return Xe;let i=await gs(()=>fetch(Dm+"people.bin").then(a=>{if(!a.ok)throw new Error("people");return a.arrayBuffer()})),t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=new Hs,r=[...new Set(Object.keys(e.clips).map(a=>a.slice(2)))];return e.names=r,e.buf=i,e.o=n,await Promise.all(e.ppl.map(async a=>{a.map=await gs(()=>s.loadAsync(`${Dm}${a.id}.webp`)),a.map.colorSpace=He,a.map.flipY=!1,a.map.anisotropy=4,a.geo=a.lods.map(o=>{let l=new Gi,c=(h,f,u,d,p=!0)=>new me(new h(i,n+f,u),d,p);return l.setAttribute("position",c(Int16Array,o.p,o.c*4,4)),l.setAttribute("normal",c(Int8Array,o.n,o.c*4,4)),l.setAttribute("uv",c(Uint16Array,o.uv,o.c*2,2)),l.setAttribute("aB",c(Uint8Array,o.b,o.c*4,4,!1)),l.setIndex(new me(new Uint16Array(i,n+o.i,o.t*3),1)),l.boundingSphere=new Jn(new U,1e6),l})})),Xe=e}function lS(i){let t=Xe.names,e=Js*3,n=t.length*Eo,s=new Uint16Array(e*n*4),r=new Yt,a=new Yt,o=new Zn,l=new U,c=new U(1,1,1),h=new Yt().makeScale(.01,.01,.01).multiply(new Yt().fromArray(i.rootM)),f=i.inv.map(y=>new Yt().fromArray(y).multiply(new Yt().makeScale(250,250,250))),u=i.par.map(()=>new Yt),d=jn.toHalfFloat,p=i.rest[0].map(Math.abs).indexOf(Math.max(...i.rest[0].map(Math.abs))),v=new Float32Array(Xe.buf,Xe.o+Xe.clips[i.sex+"_idle_neutral_01"].p,3)[p],g=i.rest[0][p]/v;t.forEach((y,T)=>{let S=Xe.clips[i.sex+"_"+y]??Xe.clips["m_"+y],R=new Int16Array(Xe.buf,Xe.o+S.q,Zs*Js*4),E=new Float32Array(Xe.buf,Xe.o+S.p,Zs*3);for(let _=0;_<=Zs;_++){let x=_%Zs;for(let A=0;A<Js;A++){let w=(x*Js+A)*4;if(o.set(R[w],R[w+1],R[w+2],R[w+3]).normalize(),A===0)for(let I=0;I<3;I++)l.setComponent(I,I===p?E[x*3+I]*g:i.rest[0][I]+(E[x*3+I]-E[I])*g*.6);else l.fromArray(i.rest[A]);a.compose(l,o,c),u[A].multiplyMatrices(i.par[A]<0?h:u[i.par[A]],a),r.multiplyMatrices(u[A],f[A]);let P=r.elements,L=((T*Eo+_)*e+A*3)*4;for(let I=0;I<3;I++)for(let N=0;N<4;N++)s[L+I*4+N]=d(P[N*4+I])}}});let m=new ui(s,e,n,On,cn);return m.magFilter=m.minFilter=Le,m.needsUpdate=!0,m}function cS(i){let t=Kr({map:i.map,alphaTest:.42,roughness:.86,envMapIntensity:.85,side:De});i.bones??=lS(i);let e=Xe.names.length*Eo;return th(t,n=>{n.uniforms.uB={value:i.bones},n.uniforms.uT=Fm,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 aB,aA;attribute vec3 aC;varying vec3 vCl;uniform sampler2D uB;uniform float uT;
      mat3x4 bn(float b,float y){float x=b*3.+.5;return mat3x4(textureLod(uB,vec2(x/${Js*3}.,y),0.),textureLod(uB,vec2((x+1.)/${Js*3}.,y),0.),textureLod(uB,vec2((x+2.)/${Js*3}.,y),0.));}
      mat3x4 ps(float row,float ph){float y=(row+fract(uT*${(oS/Zs).toFixed(4)}+ph)*${Zs}.+.5)/${e}.;float w=aB.z/255.;mat3x4 m=bn(aB.x,y);return w>.98?m:m*w+bn(aB.y,y)*(1.-w);}`).replace("#include <beginnormal_vertex>","mat3x4 bM=ps(aA.x,aA.y); if(aA.w>.01) bM=bM*(1.-aA.w)+ps(aA.z,aA.y)*aA.w; vec3 objectNormal=normalize(vec4(normal,0.)*bM);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*bM; vCl=aC;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCl;`).replace("#include <map_fragment>",`#include <map_fragment>
if(vMapUv.x<.6667) diffuseColor.rgb*=vCl; diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.86);`)}),t.customProgramCacheKey=()=>"people",t}var Dm,oS,Zs,Eo,Js,Fm,Xe,gd,xs,Nm,wo,hS,Um,jr,nh=nn(()=>{Qn();$s();_s();eh();Dm="./assets/people/",oS=15,Zs=60,Eo=Zs+1,Js=23,Fm={value:0},Xe=null;gd={wait:["idle_neutral_01","idle_neutral_03","idle_look_around_01","gestic_talk_neutral_01","gestic_listen_neutral_01"],start:["cheer_01","wave_01","claphands_01","cheer_03"],run:["claphands_01","cheer_01","idle_look_around_01","wave_01","cheer_03"],win:["cheer_01","cheer_03","claphands_01","wave_01"],lose:["gestic_listen_sad_01","claphands_01","idle_neutral_03","gestic_listen_sad_01"]},xs=(...i)=>({wait:i,start:i,run:i,win:i,lose:i}),Nm={fan:gd,sit:{...xs("sit_chair_idle_neutral_01"),start:["sit_chair_idle_neutral_01","cheer_01"],win:["cheer_01","claphands_01","cheer_03"]},talk:{...gd,wait:["gestic_talk_neutral_01","gestic_talk_excited_01"],run:["gestic_talk_excited_01","claphands_01"]},listen:{...gd,wait:["gestic_listen_neutral_01","idle_neutral_01"],run:["idle_look_around_01","claphands_01"]},mech:{...xs("work_mid","crouch_gestic","idle_neutral_03"),win:["cheer_01","claphands_01"]},work:xs("work_mid"),crouch:xs("crouch_idle","crouch_gestic"),racer:{...xs("idle_neutral_03","cell_phone_talk_01","idle_look_around_01"),win:["claphands_01"]},judge:xs("idle_neutral_01","gestic_presentation_left_01","idle_look_around_01"),marshal:{...xs("idle_neutral_03","idle_look_around_01"),start:["wave_01"]},phone:xs("cell_phone_talk_01")},wo={mech:["Construction_Male_04","Gardener_Male_01"],work:["Gardener_Male_01","Construction_Male_04"],crouch:["Construction_Male_04"],judge:["Construction_Male_07"],marshal:["Construction_Male_07"],racer:["Male_Adult_08","Male_Adult_06","Male_Adult_10"]},hS=new Set(["Construction_Male_04","Construction_Male_07","Gardener_Male_01"]),jr=class{constructor(t,e,n=3){if(this.group=new Ge,this.room=!e,this.f=0,this.mood="wait",!Xe){this.list=[];return}let s=n,r=()=>(s=s*16807%2147483647)/2147483647,a=Xe.ppl.map((f,u)=>u).filter(f=>!hS.has(Xe.ppl[f].id)),o=f=>Xe.ppl.findIndex(u=>u.id===f),l=-1;this.list=t.map(f=>{let u=wo[f.role]?o(wo[f.role][Math.floor(r()*wo[f.role].length)]):a[Math.floor(r()*a.length)];u===l&&!wo[f.role]&&(u=a[(a.indexOf(u)+3)%a.length]),l=u;let d=.72+r()*.42,p=new ft().setHSL(r(),r()*.22,.5).multiplyScalar(2*d),v=Xe.ppl[u].id.includes("Child");return{...f,a:u,k:f.k??(v?.95+r()*.1:.94+r()*.12),ph:r(),c:wo[f.role]?new ft(1,1,1):p,r0:f.ry,cur:0,old:0,bl:0,next:r()*6,rnd:r}});for(let f of this.list)f.cur=f.old=this.pick(f);let c={};for(let f of this.list)c[f.a]=(c[f.a]||0)+1;this.pool={};for(let[f,u]of Object.entries(c)){let d=Xe.ppl[f];d.cheap!==jc()&&(d.mat?.dispose(),d.mat=cS(d),d.cheap=jc()),this.pool[f]=[0,1].map(p=>{let v=new Gi;for(let[T,S]of Object.entries(d.geo[p].attributes))v.setAttribute(T,S);v.setIndex(d.geo[p].index),v.boundingSphere=d.geo[p].boundingSphere;let g=new Tn(new Float32Array(u*4),4),m=new Tn(new Float32Array(u*3),3);v.setAttribute("aA",g),v.setAttribute("aC",m);let y=new Kn(v,d.mat,u);return y.frustumCulled=!1,y.count=0,y.userData.keep=!0,y.receiveShadow=!1,this.group.add(y),{m:y,A:g,C:m}})}Um??=(()=>{let f=document.createElement("canvas");f.width=f.height=64;let u=f.getContext("2d"),d=u.createRadialGradient(32,32,2,32,32,32);return d.addColorStop(0,"rgba(0,0,0,.75)"),d.addColorStop(.5,"rgba(0,0,0,.35)"),d.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=d,u.fillRect(0,0,64,64),new An(f)})();let h=new Ve(.95,.95);h.rotateX(-Math.PI/2),this.blob=new Kn(h,new We({map:Um,transparent:!0,depthWrite:!1,opacity:e?.night>.6?.55:.8,polygonOffset:!0,polygonOffsetFactor:-8}),Math.max(1,this.list.length)),this.blob.frustumCulled=!1,this.blob.count=0,this.blob.renderOrder=2,this.group.add(this.blob),this.o=new Oe,this.fr=new wi,this.pv=new Yt,this.sph=new Jn(new U,1.3)}pick(t){let e=Nm[t.role][this.mood]??Nm[t.role].wait;return Xe.names.indexOf(e[Math.floor(t.rnd()*e.length)])}update(t,e,n,s,r){if(!this.list.length)return;if(Fm.value=n,typeof s=="string"&&s!==this.mood){this.mood=s;for(let d of this.list)d.next=n+d.rnd()*(s==="start"||s==="win"?.7:1.6)}this.f++,t.updateMatrixWorld();let a=t.position.x,o=t.position.z,l=this.px===void 0||Math.abs(o-this.pz)+Math.abs(a-this.px)>3;this.px=a,this.pz=o;for(let d of this.list)d.bl>0&&(d.bl=Math.max(0,d.bl-r*3.2));if(this.f%3&&!l)return;this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let c=[];for(let d of this.list){let p=d.x-a,v=d.z-o,g=p*p+v*v;if(!(g>19e3||this.room&&g<5)){if(n>d.next){let m=this.pick(d);m!==d.cur&&(d.old=d.cur,d.cur=m,d.bl=1),d.next=n+4+d.rnd()*9}this.sph.center.set(d.x,d.y+.9,d.z),this.fr.intersectsSphere(this.sph)&&(d.d=g,c.push(d))}}c.length>_e.crowd&&(c.sort((d,p)=>d.d-p.d),c.length=_e.crowd);for(let d of Object.values(this.pool))d[0].m.count=d[1].m.count=0;let h=0,f=_e.key==="high"?260:_e.key==="medium"?60:30,u=this.o;for(let d of c){let p=this.pool[d.a][d.d<f?0:1],v=p.m.count++,g=d.r0;if(d.role==="fan"&&this.mood!=="wait"){let y=Math.atan2((d.x<0?2:-2)-d.x,e-2-d.z)-d.r0;y=Math.atan2(Math.sin(y),Math.cos(y)),g+=qr.clamp(y,-1.05,1.05)}d.rr=(d.rr??g)+Math.atan2(Math.sin(g-(d.rr??g)),Math.cos(g-(d.rr??g)))*.16,u.position.set(d.x,d.y,d.z),u.rotation.y=d.rr,u.scale.setScalar(d.k),u.updateMatrix(),p.m.setMatrixAt(v,u.matrix),p.A.setXYZW(v,d.cur*Eo,d.ph,d.old*Eo,d.bl),p.C.setXYZ(v,d.c.r,d.c.g,d.c.b),d.d<1600&&(u.position.y+=.012,u.updateMatrix(),this.blob.setMatrixAt(h++,u.matrix))}this.blob.count=h,this.blob.instanceMatrix.needsUpdate=!0;for(let d of Object.values(this.pool))for(let p of d)p.m.count?p.m.instanceMatrix.needsUpdate=p.A.needsUpdate=p.C.needsUpdate=!0:p.m.visible=!1;for(let d of Object.values(this.pool))for(let p of d)p.m.visible=p.m.count>0;this.shown=c.length}dispose(){for(let t of Object.values(this.pool??{}))for(let e of t)e.m.dispose(),e.m.geometry.dispose();this.blob?.dispose()}}});function _d(i,t){if(t<=i[0][0])return i[0][1]*zn(t/i[0][0],.3,1);for(let n=1;n<i.length;n++)if(t<=i[n][0]){let[s,r]=i[n-1],[a,o]=i[n];return r+(o-r)*(t-s)/(a-s)}let e=i[i.length-1];return Math.max(0,e[1]-(t-e[0])*5e-4)}function Bm(i,t,e=.9,n=()=>.5){let s=new ta(i),r=new ea(s,e,n),a=-1.2,o=null;for(;s.x<t&&a<60;)s.step(r.step(a>=0)),a+=na,!o&&s.kmh>=100&&(o=a);return{t:a,t100:o,v:s.kmh,car:s}}var Qr,zn,na,uS,ta,ea,xd=nn(()=>{Qr=60/(2*Math.PI),zn=(i,t,e)=>i<t?t:i>e?e:i,na=1/1e3;uS=i=>{let t=zn((.72-i)/.5,0,1);return t*t*(3-2*t)},ta=class{constructor(t){this.s=t,this.reset()}reset(){this.w=this.s.idle/Qr,this.ww=0,this.v=0,this.x=0,this.a=0,this.thr=0,this.clutch=1,this.boost=0,this.gear=0,this.lever=null,this.running=!0,this.crank=0,this.cut=0,this.temp=0,this.slip=0,this.spin=0,this.tq=0,this.damage={engine:0,gearbox:0,clutch:0},this.events=[]}get rpm(){return this.w*Qr}get kmh(){return this.v*3.6}emit(t,e){this.events.push({type:t,...e})}drain(){let t=this.events;return this.events=[],t}ratio(t){return t>0?this.s.ratios[t-1]*this.s.final:0}rpmIn(t){return this.v/this.s.r*this.ratio(t)*Qr}shift(t){if(t===this.gear&&!this.lever||t<0||t>this.s.ratios.length||this.lever&&this.lever.to===t)return!1;if(this.gear&&this.clutch<.5&&Math.abs(this.tq)>this.s.peak*.3)return this.damage.gearbox+=.015,this.emit("stuck"),!1;let e=this.gear;return this.gear=0,t===0?(this.lever=null,this.emit("neutral"),!0):(this.lever={from:e,to:t,t:this.s.shiftTime},!0)}engage(){let{from:t,to:e}=this.lever;this.lever=null;let n=this.rpmIn(e),s=Math.abs(n-this.rpm)<260;if(this.clutch<.55&&!s){this.damage.gearbox+=.05,this.emit("grind",{to:e});return}this.gear=e,this.emit("gear",{from:t,to:e,rpm:this.rpm,target:n})}step(t,e=na){let n=this.s;this.thr+=zn(t.throttle-this.thr,-e*14,e*9),this.clutch=zn(t.clutch,0,1),this.lever&&(this.lever.t-=e)<=0&&this.engage();let s=this.rpm,r=n.peak*(.1+.11*(s/n.redline)),a;if(this.running){let T=zn((s/n.redline-.22)/.33,0,1)*this.thr;this.boost+=(T-this.boost)*e*(T>this.boost?2.6:9),s>n.redline&&(this.cut=.05,this.emit("limit")),this.cut-=e;let S=this.cut>0?0:this.thr,R=n.peak*_d(n.curve,s)*(1+n.turbo*this.boost),E=zn((n.idle+40-s)/220,0,1)*n.peak*.3;a=Math.max((R+r)*S,r*0+E+(s<n.idle+40?r:0))-r,s<n.idle*.45&&(this.running=!1,this.emit("stall",{gear:this.gear})),s>n.redline*1.07&&(this.damage.engine+=e*1.2*(s/n.redline-1.07)*10,this.emit("overrev"))}else this.boost=0,a=-Math.min(r*2.2,this.w*n.je/e),t.starter?this.gear&&this.clutch<.6?(this.crank=0,this.emit("blocked")):(this.crank+=e,a=((230+40*Math.sin(this.crank*38))/Qr-this.w)*n.je/.03,this.crank>.65&&(this.running=!0,this.crank=0,this.w=n.idle*1.35/Qr,this.emit("started"))):this.crank=0;let o=9.81,l=n.mass*this.a*n.cg/n.wb,c=zn(n.mass*o*n.split+(n.drive==="R"?l:-l),n.mass*o*.2,n.mass*o*.95),h=this.ww*n.r-this.v,f=Math.max(.8,.07*this.v),u=Math.abs(h)/f,d=u<1?u*(1.5-.5*u*u):.8+.2*Math.exp(-(u-1)*.55),p=Math.sign(h)*d*n.mu*c;this.spin=u>1.4&&Math.abs(h)>1.2?zn((u-1.2)/3,0,1):0;let v=this.ratio(this.gear),g=0;if(v){let T=n.jw/(v*v),S=p*n.r/(v*n.eff),R=this.w-this.ww*v,E=(R/e+a/n.je+S/T)/(1/n.je+1/T),_=1-.45*zn((this.temp-.75)/.5,0,1),x=n.clutch*uS(this.clutch)*_;g=zn(E,-x,x),this.slip=R*Qr;let A=Math.abs(g*R);this.temp=Math.min(1.5,this.temp+A*e*(this.gentle?.3:1)/n.heat),this.temp>1&&(this.damage.clutch+=e*.12,this.emit("burn"))}else this.slip=0;this.temp=Math.max(0,this.temp-e*.02*(1+this.temp)),this.tq=g,this.w=Math.max(0,this.w+(a-g)/n.je*e),this.ww=Math.max(0,this.ww+(g*v*n.eff-p*n.r)/n.jw*e);let m=.6*n.cda*this.v*this.v+(this.v>.02?n.mass*o*.013:0),y=(p-m)/n.mass;t.brake&&(y-=Math.min(7.5,this.v/e),this.ww=Math.min(this.ww,this.v/n.r)),this.a+=(y-this.a)*e*18,this.v=Math.max(0,this.v+y*e),this.x+=this.v*e}},ea=class{constructor(t,e,n=Math.random){this.car=t,this.k=e,this.t=0,this.phase="stage",this.rel=1,this.rnd=n,this.reaction=.2+(1-e)*.42+n()*.08,this.out={throttle:0,clutch:1,starter:!1,brake:!1},this.plan()}plan(){let{s:t}=this.car,e=(1-this.k)*(this.rnd()-.6)*.16;this.shiftAt=Math.min(t.shiftRpm*(1+e),t.redline*.995)}step(t,e=na){let{car:n,out:s}=this,r=n.s,a=this.k;if(this.phase==="stage"){!n.gear&&!n.lever&&n.shift(1);let o=r.launchRpm;s.clutch=1,s.throttle=zn((o-n.rpm)/600+.12,0,.8),t&&(this.reaction-=e)<=0&&(this.phase="launch",this.rel=.74)}else if(this.phase==="launch"){let o=r.launchRpm*.62;this.rel=Math.max(0,this.rel-e*(n.rpm>o?.5+a*.5:.04)),s.clutch=this.rel;let l=n.ww*r.r-n.v-Math.max(.8,.07*n.v)*(1.5+(1-a)*2);s.throttle=zn(1-l*.35,.25,1),this.rel<=0&&(this.phase="drive")}else if(this.phase==="drive"){let o=n.ww*r.r-n.v-Math.max(.8,.07*n.v)*(1.5+(1-a)*2);s.throttle=zn(1-o*.35,.3,1),s.clutch=0,n.gear<r.ratios.length&&n.rpm>this.shiftAt&&n.spin<.5&&(this.phase="shift",this.t=0,this.did=!1)}else if(this.phase==="shift"){this.t+=e;let o=.05+(1-a)*.22;s.throttle=0,s.clutch=Math.min(1,this.t/.06),this.t>o&&!this.did&&(this.did=!0,this.next=n.gear+1,n.shift(this.next)),this.did&&n.gear===this.next&&this.t>o+.03&&(this.phase="release",this.rel=.72)}else this.phase==="release"&&(this.rel-=e*(3+a*5),s.clutch=Math.max(0,this.rel),s.throttle=1,this.rel<=0&&(this.phase="drive",this.plan()));return s}}});function ia(i,t={},e=0,n={}){let s=vs[i],r={...sh(),...t},a=d=>Md[d].k[r[d]],o=d=>n[d]??1,l=s.peak*a("engine")*a("exhaust")*(.8+.2*o("engine")),c=s.redline+r.engine*170,h={...s,peak:l,redline:c,turbo:a("turbo"),mass:s.mass*a("weight")+75,curve:r.engine?s.curve.map(([d,p])=>[d*(1+r.engine*.025),p]):s.curve,clutch:s.peak*1.55*a("clutch")*(.7+.3*o("clutch")),shiftTime:a("gearbox")*(1+(1-o("gearbox"))*1.2),mu:s.mu*a("tires"),final:s.final*(1+e*.06),eff:.92};h.heat=3e4*(s.mass/850)*(1+r.clutch*.35);let f=0,u=0;for(let d=1500;d<=c;d+=50){let p=ih(h,d)*d/7023.5;p>f&&(f=p,u=d)}h.hp=f,h.hpAt=u,h.nm=0;for(let d=1e3;d<=c;d+=100)h.nm=Math.max(h.nm,ih(h,d));return h.shiftRpm=Math.min(c*.985,u*1.07),h.launchRpm=s.drive==="R"?3e3:2600+(s.cyl===3?700:0),h}function ih(i,t){let e=Math.min(1,Math.max(0,(t/i.redline-.22)/.33));return i.peak*_d(i.curve,t)*(1+i.turbo*e)}var vd,dS,fS,pS,yd,vs,Md,Sd,bd,sh,wd,Mn,Sn,Ci,Ii,zm,Ed,To,km=nn(()=>{xd();vd=[[800,.62],[1500,.78],[2500,.92],[3500,1],[4500,.98],[5500,.87],[6200,.74],[7e3,.5]],dS=[[800,.66],[1500,.84],[2500,.96],[3400,1],[4400,.97],[5200,.9],[6e3,.78],[6800,.5]],fS=[[800,.45],[1500,.72],[2e3,.96],[2500,1],[4500,1],[5300,.9],[6e3,.76],[6800,.5]],pS=[[800,.66],[1500,.8],[2500,.92],[4e3,1],[5200,.97],[6200,.87],[7e3,.72],[7800,.45]],yd=[{id:"matiz",name:"Matiz",price:0,scale:1,cyl:3,peak:69,curve:dS,redline:6200,idle:850,je:.075,ratios:[3.82,2.21,1.42,1.03,.84],final:4.44,r:.27,mass:850,split:.6,drive:"F",cda:.7,jw:.9,wb:2.34,cg:.56,mu:.86},{id:"nexia",name:"Nexia",price:11e3,scale:1.8,cyl:4,peak:128,curve:vd,redline:6400,idle:820,je:.11,ratios:[3.55,1.95,1.28,.97,.76],final:3.94,r:.285,mass:1050,split:.6,drive:"F",cda:.66,jw:1.1,wb:2.52,cg:.54,mu:.88},{id:"cobalt",name:"Cobalt",price:24e3,scale:2.8,cyl:4,peak:146,curve:vd,redline:6600,idle:800,je:.12,ratios:[3.55,1.95,1.28,.97,.78],final:4.3,r:.3,mass:1125,split:.6,drive:"F",cda:.68,jw:1.25,wb:2.62,cg:.55,mu:.9},{id:"gentra",name:"Gentra",price:46e3,scale:4.2,cyl:4,peak:182,curve:vd,redline:6800,idle:800,je:.13,ratios:[3.45,2.05,1.42,1.07,.85],final:4.1,r:.3,mass:1180,split:.6,drive:"F",cda:.65,jw:1.3,wb:2.6,cg:.53,mu:.94},{id:"malibu",name:"Malibu Turbo",price:98e3,scale:7,cyl:4,peak:353,curve:fS,redline:6500,idle:780,je:.17,ratios:[3.3,1.95,1.32,1,.8,.66],final:3.55,r:.33,mass:1480,split:.6,drive:"F",cda:.64,jw:1.7,wb:2.83,cg:.54,mu:1},{id:"burgut",name:"Burgut GT",price:215e3,scale:12,cyl:8,peak:560,curve:pS,redline:7300,idle:850,je:.22,ratios:[2.75,1.85,1.38,1.1,.88,.7],final:3.6,r:.34,mass:1520,split:.53,drive:"R",cda:.66,jw:2.2,wb:2.7,cg:.5,mu:1.12}],vs=Object.fromEntries(yd.map(i=>[i.id,i])),Md={engine:{cost:[1500,3400,7200],k:[1,1.08,1.17,1.3]},exhaust:{cost:[900,2100,4400],k:[1,1.04,1.08,1.13]},turbo:{cost:[3200,6200,11e3],k:[0,.24,.45,.7]},clutch:{cost:[800,1900,4200],k:[1,1.4,1.95,2.8]},gearbox:{cost:[1100,2500,5200],k:[.17,.13,.095,.06]},tires:{cost:[900,2300,4900],k:[1,1.1,1.24,1.42]},weight:{cost:[1e3,2600,5600],k:[1,.95,.9,.84]}},Sd=Object.keys(Md),bd=(i,t,e)=>Math.round(Md[t].cost[e]*vs[i].scale/100)*100,sh=()=>Object.fromEntries(Sd.map(i=>[i,0])),wd=3;Mn=(i,t,e,n,s,r,a,o=0)=>({id:i,car:t,dist:e,skill:n,prize:s,parts:r,color:a,tune:o}),Sn=(i,t,e,n,s,r,a)=>({engine:i,exhaust:t,turbo:e,clutch:n,gearbox:s,tires:r,weight:a}),Ci=[{id:"l1",sky:"day",rivals:[Mn("sardor","matiz",201,.25,1500,Sn(0,0,0,0,0,0,0),"#d9d9d2"),Mn("laylo","matiz",201,.5,2e3,Sn(1,0,0,0,0,0,0),"#e58ab0"),Mn("bobur","matiz",402,.7,3500,Sn(2,1,0,1,1,1,1),"#2d7d46")]},{id:"l2",sky:"sunset",rivals:[Mn("jasur","nexia",402,.4,4500,Sn(0,0,0,0,0,0,0),"#f2f2ee"),Mn("nodira","nexia",402,.55,5500,Sn(1,0,0,0,1,1,0),"#7c2f3b"),Mn("otabek","nexia",402,.75,8500,Sn(2,2,0,1,1,1,1),"#17181c")]},{id:"l3",sky:"night",rivals:[Mn("timur","cobalt",402,.6,1e4,Sn(1,1,0,0,1,1,1),"#e9e9e9"),Mn("kamila","cobalt",402,.75,12500,Sn(2,1,0,1,2,2,1),"#2f6fd0"),Mn("sherzod","cobalt",402,.82,19e3,Sn(2,2,1,2,2,2,2),"#e07b1a")]},{id:"l4",sky:"dawn",rivals:[Mn("aziz","gentra",402,.72,24e3,Sn(1,2,1,1,1,2,1),"#c9ccd1"),Mn("malika","gentra",402,.8,32e3,Sn(2,2,1,2,2,2,2),"#b3202c"),Mn("rustam","gentra",402,.86,52e3,Sn(3,2,2,2,2,2,2),"#101114")]},{id:"l5",sky:"neon",rivals:[Mn("damir","malibu",402,.84,58e3,Sn(2,1,1,1,2,2,2),"#f4f4f4"),Mn("zarina","malibu",402,.9,65e3,Sn(3,2,1,2,3,3,2),"#6a3fc4"),Mn("burgut","burgut",402,.94,15e4,Sn(1,1,0,1,2,2,1),"#0c0d10")]}],Ii=Ci.flatMap((i,t)=>i.rivals.map((e,n)=>({...e,league:t,boss:n===i.rivals.length-1}))),zm=1200,Ed=(i,t,e)=>t?e?i.prize:Math.round(i.prize*.45/100)*100:Math.round(i.prize*.25/100)*100,To=["#c8102e","#f2f2ee","#1c1d22","#1f5fbf","#f0b400","#2f8f5b","#e58ab0","#8a8f98"]});function Gm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Hm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let p=Hm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Hm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new me(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);o.setComponent(u+f,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var mS,vE,Vm=nn(()=>{Qn();mS=new Float64Array(1),vE=new Int32Array(mS.buffer)});var Wm,gS,_S,Xm,xS,rh,ah,oh,Td=nn(()=>{Qn();$s();Wm=(i,t)=>{let e=document.createElement("canvas");return e.width=e.height=i,t(e.getContext("2d"),i),e},Xm=()=>_S??=new An(Wm(128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,.55)"),t.addColorStop(.4,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)})),xS=()=>gS??=new An(Wm(128,i=>{for(let t=0;t<46;t++){let e=Math.random()*6.283,n=Math.random()**.7*34,s=64+Math.cos(e)*n,r=64+Math.sin(e)*n,a=10+Math.random()*18,o=i.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.17)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,128,128)}})),rh=class{constructor(t=140){this.n=t,this.i=0,this.p=Array.from({length:t},()=>({life:0}));let e=this.g=new Gi,n=new Ve(1,1);e.setIndex(n.index),e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv),this.a=new Tn(new Float32Array(t*4),4),this.b=new Tn(new Float32Array(t*4),4),this.r=new Tn(new Float32Array(t),1);for(let[s,r]of[["aP",this.a],["aC",this.b],["aR",this.r]])r.setUsage(zu),e.setAttribute(s,r);this.tint=new ft(1,1,1),this.group=new te(e,new rn({transparent:!0,depthWrite:!1,uniforms:{t:{value:xS()},k:{value:this.tint}},vertexShader:"attribute vec4 aP,aC;attribute float aR;varying vec2 u;varying vec4 c;void main(){u=uv;c=aC;float s=sin(aR),q=cos(aR);vec4 v=viewMatrix*vec4(aP.xyz,1.);v.xy+=mat2(q,s,-s,q)*position.xy*aP.w;c.a*=smoothstep(.6,2.4,-v.z);gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D t;uniform vec3 k;varying vec2 u;varying vec4 c;void main(){float a=texture2D(t,u).a*c.a;gl_FragColor=vec4(c.rgb*k*(.8+.35*u.y),a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.group.frustumCulled=!1,this.group.renderOrder=6,e.instanceCount=0,this.c=new ft}emit(t,e,n,s={}){let r=this.p[this.i++%Math.min(this.n,_e.smoke)];this.c.set(s.c??"#d9dade"),Object.assign(r,{x:t,y:e,z:n,vx:(Math.random()-.5)*(s.w??.8),vy:s.vy??.25+Math.random()*.5,vz:s.vz??1,life:1,d:s.d??1.5,s:s.s??.5,g:s.g??3.6,a:s.a??.4,r:Math.random()*6.28,q:(Math.random()-.5)*1.2,cr:this.c.r,cg:this.c.g,cb:this.c.b})}update(t){let e=0;for(let n of this.p){if(n.life<=0||(n.life-=t/n.d,n.life<=0))continue;let s=Math.exp(-t*1.3);n.vx*=s,n.vz*=s,n.x+=(n.vx+.25)*t,n.y+=n.vy*t,n.z+=n.vz*t,n.r+=n.q*t;let r=n.s*(1+Math.sqrt(1-n.life)*n.g),a=Math.min(1,(1-n.life)*9);this.a.setXYZW(e,n.x,Math.max(n.y,r*.3),n.z,r),this.b.setXYZW(e,n.cr,n.cg,n.cb,n.a*n.life*a),this.r.setX(e++,n.r)}this.g.instanceCount=e,this.group.visible=e>0,e&&(this.a.needsUpdate=this.b.needsUpdate=this.r.needsUpdate=!0)}clear(){for(let t of this.p)t.life=0;this.g.instanceCount=0}},ah=class{constructor(t=360){this.n=t,this.i=0,this.last={};let e=this.g=new ve;this.P=new me(new Float32Array(t*12),3),this.A=new me(new Float32Array(t*16),4),e.setAttribute("position",this.P),e.setAttribute("color",this.A);let n=[];for(let s=0;s<t;s++)n.push(s*4,s*4+1,s*4+2,s*4,s*4+2,s*4+3);e.setIndex(n),this.group=new te(e,new We({color:"#070708",vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,side:De,forceSinglePass:!0})),this.group.frustumCulled=!1,this.group.renderOrder=1}mark(t,e,n,s,r){let a=this.last[t];if(r<.04){delete this.last[t];return}if(!a){this.last[t]={z:n,a:r};return}if(Math.abs(a.z-n)<.28)return;let o=this.i++%this.n,l=.009;[[e-s,a.z,a.a],[e+s,a.z,a.a],[e+s,n,r],[e-s,n,r]].forEach(([c,h,f],u)=>{this.P.setXYZ(o*4+u,c,l,h),this.A.setXYZW(o*4+u,1,1,1,f)}),this.P.needsUpdate=this.A.needsUpdate=!0,this.last[t]={z:n,a:r}}clear(){this.P.array.fill(0),this.A.array.fill(0),this.P.needsUpdate=this.A.needsUpdate=!0,this.last={},this.i=0}},oh=class{constructor(t=46){let e=new Gi,n=new Ve(.075,.05);e.setIndex(n.index),e.setAttribute("position",n.attributes.position);let s=new Float32Array(t*4);for(let r=0;r<t*4;r++)s[r]=Math.random();e.setAttribute("aS",new Tn(s,4)),e.instanceCount=t,this.u={t:{value:0},z:{value:0},k:{value:new ft}},this.group=new te(e,new rn({side:De,uniforms:this.u,vertexShader:"attribute vec4 aS;uniform float t,z;varying float s;void main(){s=aS.w;float a=t*(1.5+aS.x*2.)+aS.w*6.;vec3 p=position;p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;p.xy=mat2(cos(a*.7),sin(a*.7),-sin(a*.7),cos(a*.7))*p.xy;vec3 o=vec3(mod(aS.x*22.+t*.7+sin(t+aS.w*9.)*.6,22.)-11.,mod(aS.y*5.-t*(.22+aS.z*.2),5.)+.05,z+12.-mod(aS.z*46.+z,46.));p*=smoothstep(1.2,3.5,distance(o,cameraPosition));gl_Position=projectionMatrix*viewMatrix*vec4(p+o,1.);}",fragmentShader:`uniform vec3 k;varying float s;void main(){gl_FragColor=vec4(mix(vec3(.22,.2,.05),vec3(.34,.19,.06),s)*k,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.group.frustumCulled=!1}update(t,e){this.u.t.value=t,this.u.z.value=e}}});function SS(i,t,e){return e=vS((e-i)/(t-i),0,1),e*e*(3-2*e)}var vS,IE,yS,qm,bn,Yi,Rd,Ee,MS,Pn,Zi,sa,$i,Ad,Ks,$m,lh,Ym=nn(()=>{Qn();Vm();_s();$s();eh();Jr();nh();Td();({clamp:vS,lerp:IE}=qr),yS={day:{sun:"#ffe0ba",sunI:4.2,sunDir:[.36,.56,.72],du:[-.62,.78],fog:"#b9c3cd",night:0,neon:0,bg:1.15,tint:"#ffffff",exp:1.6,hill:"#7d90a6",leafA:[.4,.5,.6],leafS:[1.75,1.55,1.15]},sunset:{sun:"#ffb070",sunI:4.4,sunDir:[.17,.27,-.95],du:[.5,-.87],fog:"#c9a08a",night:.35,neon:.2,bg:1,tint:"#fff2e8",exp:1.35,hill:"#7a6a7c",leafA:[.36,.36,.44],leafS:[1.9,1.15,.55]},dawn:{sun:"#ffd0a0",sunI:3.4,sunDir:[-.32,.36,.88],du:[-.62,-.78],fog:"#b4b8c4",night:.2,neon:.1,bg:1,tint:"#fff8f0",exp:1.45,hill:"#76839a",leafA:[.38,.44,.54],leafS:[1.6,1.25,.85]},night:{sun:"#ffc88c",sunI:2.4,sunDir:[.12,1,.2],du:[-.35,-.94],fog:"#0d121b",night:1,neon:.35,bg:.16,tint:"#8fb0ff",exp:1.5,hill:"#0a0e17",leafA:[.1,.1,.12],leafS:[.34,.27,.17]},neon:{sun:"#ffd8c0",sunI:2.2,sunDir:[.12,1,.2],du:[.25,-.97],fog:"#2a2036",night:1,neon:1,bg:.3,tint:"#c9b2ff",exp:1.45,hill:"#1a1628",leafA:[.17,.13,.22],leafS:[.32,.24,.26]}},qm={value:0},bn={me:1.95,foe:-1.95},Yi=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new An(s);return n&&(r.colorSpace=He),r.anisotropy=4,r},Rd=7,Ee=()=>(Rd=Rd*16807%2147483647)/2147483647,MS=i=>i[Math.floor(Ee()*i.length)],Pn=(i,t={})=>Kr({color:i,roughness:.8,...t}),Zi=(i,t,e,n,s=0,r=0,a=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),a&&i.rotateZ(a),i.translate(t,e,n),i),sa=(i,t,e,n,s,r,a=0)=>Zi(new rs(i,t,e),n,s,r,0,a),$i=(i,t,e,n,s,r,a=10)=>Zi(new Rn(i,t,e,a),n,s,r),Ad=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=new ft(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new me(s,3)),i},Ks=i=>Gm(i.map(t=>t.index?t.toNonIndexed():t)),$m=(i,t,e,n=512,s=128)=>Yi(n,s,r=>{r.fillStyle=t,r.fillRect(0,0,n,s),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle";let a=s*.56;do r.font=`800 ${a}px "Unbounded Variable", Arial`,a-=3;while(r.measureText(i).width>n*.86);r.fillText(i,n/2,s*.54)}),lh=class{constructor(t,e,n,s,r){Rd=11,this.key=e,this.dist=n,this.r=t;let a=this.S=yS[e],o=this.scene=new Os;o.fog=new Na(a.fog,a.night>.6?25:45,_e.key==="low"?260:330),o.background=new ft(a.fog);let l=new ms(t);this.env=l.fromEquirectangular(r.hdr),l.dispose(),o.environment=this.env.texture,Qc(r.hdr,1),this.amb=[In.s.value.clone(),In.g.value.clone()],this.far=new Ge,o.add(this.far),this.sky(a,r),this.mountains(a);let c=this.sun=new so(a.sun,a.sunI);this.dir=new U(...a.sunDir).normalize(),this.down=this.dir.clone().negate(),o.add(c,c.target),this.segs(a,r),this.spots=[],this.batch=new Kc(o),this.build(a,n,s),this.batch.flush(),this.cull=[...this.cull??[],...this.batch.cull],this.crowd=new jr(this.spots,a),o.add(this.crowd.group),this.leaves=new oh(_e.haze?46:0),this.leaves.u.k.value.set(a.sun).multiplyScalar(a.night>.6?.12:1.5),o.add(this.leaves.group)}segs(t,e){this.L=e,this.vis=bm(e.start,e.street),pi.uLit.value=t.night;let n=Mo(fe.seg.start,e.start,e.start.lm,t),s=Mo(fe.seg.street,e.street,e.street.lm,t);this.startG=So(n),this.scene.add(this.startG),this.pool=Array.from({length:_e.key==="high"?5:4},()=>{let r=So(s);return this.scene.add(r),r}),this.trees=new Yc(this.scene,fe.seg.street.G,t,this.dir),this.signs()}signs(){let t=[["DORIXONA","#1b6b3f"],["NON","#8a4a1c"],["CHOYXONA","#7a1f18"],["GULLAR","#5d3a78"],["OZIQ-OVQAT","#1c4f7c"],["KITOB","#2c5a5a"]],e=[[1,-35.5,0],[1,4,1],[1,34,2],[-1,-38.5,3],[-1,1,4],[-1,31,5]],n=new Ve(4.2,.62),s=this.S.night;this.signM=t.map(([a,o])=>new We({map:$m(a,o,"#f6f1e4",512,76),color:new ft().setScalar(this.key==="day"?.9:s>.6?1.3:.75)}));let r=(a,o,l,c)=>{let h=new te(n,this.signM[c]);h.position.set(o*11.38,4.02,-l),h.rotation.y=-o*Math.PI/2,a.add(h)};for(let a of this.pool)for(let[o,l,c]of e)r(a,o,l,c);r(this.startG,1,-29.5,4),r(this.startG,-1,-35,1)}place(t){let e=t.position.z,n=t.matrixWorld.elements,s=n[10]<-.25,r=Math.round(-e/96),a=this.pool.length,o=(h,f)=>{let u=-f*96;h.position.z=u;let d=Math.abs(e-u)<(_e.key==="high"?66:0);for(let v of h.nr)v.visible=d;for(let v of h.fr)v.visible=!d;let p=Math.abs(e-u)>(_e.key==="high"?125:85);for(let v of h.sm)v.visible=!p;for(let[v,g,m]of h.th)v.geometry=p?m:g},l=0,c=!1;for(let h=Math.abs(n[10])>.8?0:-1;h<=a;h++){let f=s?r-h:r+h;if(!f){c=!0;continue}l<a&&(this.pool[l].visible=!0,o(this.pool[l++],f))}for(;l<a;)this.pool[l++].visible=!1;this.startG.visible=c,c&&o(this.startG,0),this.trees.place(t,s?1:-1,fe.seg.start.H.trees,fe.seg.street.H.trees)}sunAt(t,e){return wm(this.L,t,e)}sky(t,e){let n=new rn({side:ln,depthWrite:!1,fog:!1,uniforms:{t:{value:e.bg},k:{value:new ft(t.tint).multiplyScalar(t.bg)},f:{value:new ft(t.fog)},du:{value:(Math.atan2(t.sunDir[2],t.sunDir[0])-Math.atan2(t.du[1],t.du[0]))/(Math.PI*2)*(t.night>.6?0:1)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;gl_Position.z*=.999999;}",fragmentShader:`uniform sampler2D t;uniform vec3 k,f;uniform float du;varying vec3 d;void main(){vec3 v=normalize(d);float u=atan(v.z,v.x)*.15915494+.5-du,y=asin(clamp(v.y,-1.,1.))*.31830989+.5;vec2 q=vec2(u,(y-.4375)/.5625);vec3 c=textureGrad(t,q,vec2(.0008,0.),vec2(0.,.0015)).rgb;c*=k*1.35;c=mix(c,f,smoothstep(.10,-.01,v.y)*.85);gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),s=new te(new ks(850,32,20),n);s.renderOrder=3,s.frustumCulled=!1,this.far.add(s)}mountains(t){let s=new ft(t.fog),r=new ft(t.hill),a=new ft(t.night>.6?"#2a3348":"#e8edf2").lerp(s,.35),o=(p,v)=>{let g=0,m=1,y=5;for(let T=0;T<6;T++)g+=m*(1-Math.abs(Math.sin(p*y+v*(T+1)*1.7))),m*=.52,y*=2.13;return g/2};for(let[p,v,g,m,y]of[[165,.34,12,1.3,1],[80,.5,4,4.1,0]]){let T=[],S=[],R=[];for(let x=0;x<=220;x++){let A=x/220*6.2832,w=.55+.45*Math.sin(A*2-.6),P=g+p*o(A,m)*w;for(let L=0;L<=5;L++){let I=L/5;T.push(Math.cos(A)*(780+(1-I)*-60+26*o(A+I*.13,m+3)),-12+(P+12)*I,Math.sin(A)*(780+(1-I)*-60+26*o(A+I*.13,m+3)));let N=r.clone().multiplyScalar(.8+.4*o(A*1.3+I,m)).lerp(s,v+(1-I)*.4);y&&I>.5&&N.lerp(a,SS(.55,.95,I+.25*(o(A*3+I,2)-.7))*.85),S.push(N.r,N.g,N.b)}}for(let x=0;x<220;x++)for(let A=0;A<5;A++){let w=x*6+A;R.push(w,w+1,w+7,w,w+7,w+6)}let E=new ve;E.setAttribute("position",new be(T,3)),E.setAttribute("color",new be(S,3)),E.setIndex(R);let _=new te(E,new We({vertexColors:!0,side:De,fog:!1}));_.renderOrder=2,_.frustumCulled=!1,this.far.add(_)}let l=new ft(t.hill).lerp(s,.45),c=new We({color:l,fog:!1}),h=[$i(4,6,90,0,45,0),$i(11,7,12,0,92,0),$i(3,4,40,0,118,0),$i(8,5,7,0,128,0),$i(.8,2.4,70,0,168,0)];for(let p of[0,2.09,4.19])h.push(Zi(new Rn(1.8,2.6,98,6),Math.cos(p)*14,44,Math.sin(p)*14,Math.sin(p)*-.26,0,Math.cos(p)*.26));let f=new te(Ks(h),c);f.position.set(120,-8,-600),f.renderOrder=2,this.far.add(f);let u=[];for(let p=0;p<90;p++){let v=p/90*6.283+Ee()*.05,g=14+Ee()*Ee()*46,m=430+Ee()*60;u.push(sa(14+Ee()*30,g,14,Math.cos(v)*m,g/2-4,Math.sin(v)*m,-v+1.57))}let d=new te(Ks(u),new We({color:new ft(t.hill).lerp(s,.62),fog:!1}));if(d.renderOrder=2,d.frustumCulled=!1,this.far.add(d),t.night>.3){let p=[],v=[];for(let y=0;y<520;y++){let T=Ee()*6.283;p.push(Math.cos(T)*424,1+Ee()*Ee()*30,Math.sin(T)*424);let S=new ft(MS(["#ffcf8f","#ffe6bd","#cfe0ff"])).multiplyScalar(t.night*(.4+Ee()));v.push(S.r,S.g,S.b)}p.push(120,195,-596),v.push(3,.3,.2);let g=new ve;g.setAttribute("position",new be(p,3)),g.setAttribute("color",new be(v,3));let m=new Oa(g,new Fr({size:2.2,sizeAttenuation:!1,vertexColors:!0,fog:!1}));m.renderOrder=2,m.frustumCulled=!1,this.far.add(m)}}inst(t,e,n,s={}){if(!n.length)return[];if(!s.live)return this.batch.add(t,e,n,s);let r=s.chunk??90,a=new Map,o=new Oe,l=new ft,c=[];for(let h of n){let f=Math.floor(h[2]/r);(a.get(f)??a.set(f,[]).get(f)).push(h)}for(let h of a.values()){let f=new Kn(t,e,h.length);if(h.forEach((u,d)=>{o.position.set(u[0],u[1],u[2]),o.rotation.set(0,u[3]||0,0);let p=u[4]??1;Array.isArray(p)?o.scale.set(...p):o.scale.setScalar(p),o.updateMatrix(),f.setMatrixAt(d,o.matrix),u[5]&&f.setColorAt(d,l.set(u[5]))}),f.castShadow=!!s.cast,f.receiveShadow=!!s.recv,f.renderOrder=s.order??0,f.computeBoundingSphere(),this.scene.add(f),c.push(f),s.far){let u=h.map(d=>d[2]);(this.cull??=[]).push([f,Math.min(...u),Math.max(...u),s.far])}}return c}mesh(t,e,n={}){let s=new te(t,e);return s.castShadow=!!n.cast,s.receiveShadow=!!n.recv,s.renderOrder=n.order??0,this.scene.add(s),s}plane(t,e,n,s,r,a,o={}){let l=new Ve(t,e,1,Math.max(1,Math.round(e/60)));return l.rotateX(-Math.PI/2),l.translate(s,r,a),this.mesh(l,n,o)}build(t,e,n){let s=e+610,r=150,a=(x,A=r,w=r-s)=>{let P=[];for(let L=A;L>w;L-=x)P.push(L);return P},o=Pn("#a3a8aa",{metalness:.55,roughness:.48}),l=(x,A,w,P,L,I={})=>this.plane(A,w,Pn(I.c??"#fff",{map:x,transparent:!0,depthWrite:!1,roughness:I.r??.85,polygonOffset:!0,polygonOffsetFactor:-2,opacity:I.a??1}),P,.006+(I.y??0),L,{order:1.6}),c=Yi(128,1024,(x,A,w)=>{for(let P=0;P<60;P++){let L=20+Math.random()*88,I=200+Math.random()*820,N=3+Math.random()*14,z=x.createLinearGradient(0,w,0,w-I);z.addColorStop(0,`rgba(9,9,10,${.1+Math.random()*.16})`),z.addColorStop(1,"rgba(9,9,10,0)"),x.fillStyle=z,x.fillRect(L-N/2,w-I,N,I)}});for(let x of[bn.me,bn.foe])for(let A of[-.7,.7])l(c,.5,46,x+A,-21),l(c,.34,30,x+A*1.05,-46,{a:.6});let h=Yi(128,128,x=>{x.fillStyle="#3a3a3b",x.beginPath(),x.arc(64,64,62,0,7),x.fill(),x.strokeStyle="#19191a",x.lineWidth=5,x.stroke(),x.lineWidth=4;for(let A=-5;A<6;A++)for(let w of[1,-1])x.beginPath(),x.moveTo(64+A*14-50*w,14),x.lineTo(64+A*14+50*w,114),x.stroke()});for(let x=0;x*47<s-20;x++)l(h,.72,.72,x%2?-3.9:4.1,r-12-x*47,{r:.5,y:.001});let f=Yi(512,64,x=>{for(let A=0;A<2;A++)for(let w=0;w<16;w++)x.fillStyle=(w+A)%2?"#17171a":"#d9d7cf",x.fillRect(w*32,A*32,32,32);for(let A=0;A<700;A++)x.fillStyle=`rgba(40,40,42,${Math.random()*.4})`,x.fillRect(Math.random()*512,Math.random()*64,6*Math.random(),3)});l(f,10.4,1.3,0,-e,{y:.002});let u=Yi(8,8,x=>{x.fillStyle="#dcdad1",x.fillRect(0,0,8,8)});l(u,10.4,.16,0,-.12,{y:.002,a:.9});for(let x of[bn.me,bn.foe]){for(let w of[-1.35,1.35])l(u,.1,5.2,x+w,2.5,{y:.002,a:.8});let A=Yi(128,128,w=>{w.fillStyle="#d9d7cf",w.font="900 110px Arial",w.textAlign="center",w.textBaseline="middle",w.fillText(x>0?"2":"1",64,70)});l(A,1.1,1.8,x,-3.4,{y:.002,a:.8})}let d=new Br([[-.3,0],[-.3,.08],[-.13,.32],[-.09,.82],[.09,.82],[.13,.32],[.3,.08],[.3,0]].map(([x,A])=>new st(x,A))),p=new Ja(d,{depth:1.98,bevelEnabled:!1});p.translate(0,0,-.99);let v=Pn("#b3aea4",{map:Bn("w_concrete_pavement.webp",!0,!0),roughness:.93}),g=a(2,15,-44);this.inst(p,v,g.flatMap(x=>[[-6.25,.02,x],[6.25,.02,x]]),{cast:!0,recv:!0});let m=n.boards.map(x=>x.replace(`-
`,"").replace(`
`," ")).concat("MATIZCHI"),y=[["#0c5f63","#f3ede0"],["#a92a1c","#f3ede0"],["#d79a1a","#1b1a17"],["#1d232b","#e6b04a"]],T=m.map((x,A)=>Pn("#fff",{map:$m(x,...y[A%4]),roughness:.7})),S=new Ve(3.7,.5);m.forEach((x,A)=>{let w=[];for(let L=A;L<14;L+=m.length)w.push([-6.135,.54,12-L*4,Math.PI/2],[6.135,.54,12-L*4,-Math.PI/2]);let P=S.clone();P.rotateX(-.09),this.inst(P,T[A],w)});let R=new Ka(.24,.1,6,11);R.rotateX(Math.PI/2),R.translate(0,.1,0);let E=[];for(let[x,A]of[[-46,-54],[-e+34,-e+20],[-e-6,-e-22]])for(let w=x;w>A;w-=.7)for(let P=0;P<4;P++)for(let L of[-1,1])E.push([L*6.62+Ee()*.04,P*.2,w,Ee(),1,Math.floor(-w/2.1)%2?"#c9c5bb":P%4===3?"#a32a20":"#1b1b1d"]);this.inst(R,Pn("#fff",{roughness:.92}),_e.props?E:E.filter((x,A)=>A%2),{far:75});let _=Ks([Ad(new Ha(.13,.5,12).translate(0,.28,0),"#d4501a"),Ad($i(.09,.11,.1,0,.3,0,12),"#e4e0d6"),Ad(sa(.34,.04,.34,0,.02,0),"#c2461a")]);this.inst(_,Pn("#fff",{vertexColors:!0,roughness:.6}),[[-5.1,0,8],[-5.1,0,5],[-5.2,0,-e-3],[5.2,0,-e-3],[0,0,9],[0,0,11.5]],{far:90}),this.paddock(t,t.night,n,e);for(let x=100;x<e;x+=100)for(let A of[-6.7,6.7]){let w=new Ge,P=Yi(128,96,N=>{N.fillStyle="#e9e6dc",N.fillRect(0,0,128,96),N.fillStyle="#a92a1c",N.fillRect(0,0,128,14),N.fillStyle="#1b1a17",N.font="800 48px Arial",N.textAlign="center",N.fillText(x,64,70)}),L=new te(new Ve(1.1,.82),Pn("#fff",{map:P}));L.position.y=1.95;let I=new te(L.geometry,o);I.position.y=1.95,I.rotation.y=Math.PI,w.add(L,I,new te($i(.03,.03,1.6,0,.8,-.02),o)),w.position.set(A,.1,-x),this.scene.add(w)}}paddock(t,e,n,s){let r=this.scene,a=7,o=5.4,l=-13.2,c=A=>11-A*o,h=9.2,f=5,u=4,d=40,p=(A,w,P)=>{let L=[];for(let B of[-1,1]){for(let[q,W]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])L.push($i(.035,.035,6.4,B*6.75+q,6.4/2,W,6));for(let q=.3;q<6.4;q+=.55)for(let W of[-.22,.22])L.push(Zi(new Rn(.018,.018,.7,5),B*6.75,q,W,0,0,(Math.round(q/.55)%2?1:-1)*.72));L.push(sa(.9,.14,.9,B*6.75,.1,0))}for(let[B,q]of[[6.4,-.22],[6.4,.22],[6.4-.44,-.22],[6.4-.44,.22]])L.push(Zi(new Rn(.035,.035,13.9,6),0,B,q,0,0,Math.PI/2));for(let B=-6.4;B<6.5;B+=.55)for(let q of[-.22,.22])L.push(Zi(new Rn(.018,.018,.7,5),B,6.4-.22,q,0,0,(Math.round(B/.55)%2?1:-1)*.9));this.mesh(Ks(L).translate(0,0,A),Pn("#b7babb",{metalness:.7,roughness:.35}));let N=Yi(1024,128,B=>{B.fillStyle=P,B.fillRect(0,0,1024,128);for(let q=0;q<4;q++)for(let W=0;W<4;W++)B.fillStyle=(q+W)%2?"#151517":"#e4e1d8",B.fillRect(q*32,W*32,32,32),B.fillRect(896+q*32,W*32,32,32);B.fillStyle="#f2ece0",B.textAlign="center",B.textBaseline="middle",B.font='800 74px "Unbounded Variable", sans-serif',B.fillText(w,512,68)}),z=Pn("#fff",{map:N,emissiveMap:N,emissive:"#fff",emissiveIntensity:.05+e*.5,roughness:.6});for(let B of[1,-1]){let q=new te(new Ve(10.4,1.3),z);q.position.set(0,6.4+.05,A+B*.3),B<0&&(q.rotation.y=Math.PI),r.add(q)}let V=[];for(let B of[-4,-1.4,1.4,4])V.push(Zi(new Rn(.13,.1,.26,12),B,6.4-.66,A+.1,.5));this.mesh(Ks(V),Pn("#1b1d20",{emissive:"#ffe9c4",emissiveIntensity:e*.8}))};p(-s,n.finish,"#a92a1c"),p(-24,"MATIZCHI","#1d232b");let v=Pn("#fff",{side:De,roughness:.8});th(v,A=>{A.uniforms.uT=qm,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float fp=instanceMatrix[3].z*.7+instanceMatrix[3].x; transformed.z+=sin(uT*5.+position.x*3.2+fp)*.16*position.x; transformed.y+=sin(uT*3.1+position.x*2.+fp)*.05*position.x;`)});let g=new Ve(1.5,.95,10,3);g.translate(.78,0,0);let m=[];for(let[A,w]of[...[14,6,-4,-14,-44,-52].map(P=>[P,-1]),...[8,-40,-48].map(P=>[P,1]),...[12,4,-6,-14].flatMap(P=>[[-s+P,1],[-s+P,-1]])])m.push([w*7.35,0,A]);this.inst(Ks([$i(.03,.045,5.6,0,2.8,0,8),Zi(new ks(.06,8,6),0,5.62,0)]),Pn("#c9cccd",{metalness:.6,roughness:.35}),m),this.inst(g,v,m.map((A,w)=>[A[0],5.05,A[2],-.5-w%3*.2,1,["#1b7f93","#d8d4c8","#2c7a45","#a92a1c","#c98f22"][w%5]]),{live:1}),this.dark=t.night>.6,this.tree=new Ge,this.bulbs=[];let y=[sa(.12,2.75,.12,0,1.38,0),sa(.7,.1,.5,0,.05,0)],T=[];for(let A=0;A<4;A++)for(let w of[-.24,.24]){y.push(sa(.38,.38,.16,w,2.5-A*.4,.02));let P=new Rn(.155,.155,.16,16,1,!0,-Math.PI/2,Math.PI);T.push(Zi(P,w,2.5-A*.4,.17,Math.PI/2));let L=new te(new ks(.125,16,10),Pn("#2a2a2c",{emissive:A<3?"#ff8a00":"#00ff3c",emissiveIntensity:0,roughness:.25}));L.scale.z=.5,L.position.set(w,2.5-A*.4,.1),this.tree.add(L),(this.bulbs[A]??=[]).push(L)}let S=Pn("#17191c",{roughness:.5,side:De}),R=new te(Ks([...y,...T]),S);R.castShadow=!0,this.tree.add(R),this.halo=new Bs(new ss({map:Yi(64,64,A=>{let w=A.createRadialGradient(32,32,0,32,32,32);w.addColorStop(0,"rgba(255,255,255,.7)"),w.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=w,A.fillRect(0,0,64,64)}),blending:us,transparent:!0,depthWrite:!1,opacity:0})),this.halo.scale.setScalar(1.7),this.tree.add(this.halo),this.tree.position.set(0,0,-8.5),r.add(this.tree);let E=(A,w,P,L,I,N)=>this.spots.push({x:A,y:w,z:P,ry:L,role:I,...N}),_=-Math.PI/2,x=A=>A<0?Math.PI/2:-Math.PI/2;E(-5.2,0,-12,Math.PI*.1,"marshal"),E(7.15,.13,.6,-1.9,"judge"),E(-5.2,0,3.4,1.9,"judge"),E(-5,0,-s+5,.6,"marshal");for(let A=0;A<a;A++){let w=c(A);E(l-1.6+Ee(),.13,w+.9,2.2+Ee(),"mech"),A%2?(E(l+1.5,.13,w-.4,1.2,"talk"),E(l+2.35,.13,w+.1,-1.9,"listen")):E(l+1.2,.13,w,1.5,"racer")}for(let A=0;A<90;A++){let w=Math.floor(Ee()*f);E(h+w*1.05+.02,.42*(w+1)+.1,u-1-Ee()*(d-2),_+(Ee()-.5)*.3,Ee()<.55?"sit":"fan")}for(let A=0;A<46;A++){let w=Ee()<.7?-1:1,P=w<0?14-Ee()*56:14-Ee()*9;E(w*(7+Ee()*1.3),.13,P,x(w)+(Ee()-.5)*.6,"fan")}for(let A=0;A<64;A++){let w=Ee()<.5?-1:1;E(w*(7+Ee()*2.4),.13,-s+24-Ee()*44,x(w)+(Ee()-.5)*.5,"fan")}for(let A=0;A<26;A++){let w=Ee()<.5?-1:1,P=-52-Ee()*(s-90),L=x(w);E(w*8.4,.13,P,L,"talk"),E(w*8.4+.1,.13,P-.95,L+w*1.5,"listen")}}setLights(t){this.bulbs.forEach((e,n)=>e.forEach(s=>{s.material.emissiveIntensity=t===4?n===3?this.dark?.75:1.7:0:n<t?this.dark?1:1.9:0})),this.halo.material.opacity=t?.55:0,this.halo.material.color.set(t===4?"#3dff7a":"#ffa630"),this.halo.position.set(0,t===4?1.3:2.5-(t-1)*.4,.2)}update(t,e,n,s,r=.016){qm.value=n,pi.uVis.value=this.vis,pi.uRun.value=1,In.s.value.copy(this.amb[0]),In.g.value.copy(this.amb[1]),t.updateMatrixWorld(),this.place(t),this.trees.t.value=n,this.leaves.update(n,e),this.far.position.set(t.position.x,0,t.position.z);for(let[a,o,l,c]of this.cull??[])a.visible=t.position.z>o-c&&t.position.z<l+c;this.sun.target.position.set(0,0,e),this.sun.position.copy(this.dir).multiplyScalar(40).add(this.sun.target.position),this.crowd.update(t,e,n,s,r)}dispose(){this.crowd.dispose(),this.vis.dispose();for(let t of["start","street"])this.L[t].lm.dispose();this.scene.traverse(t=>{if(t.userData.keep)return;let e=[t.material].flat();t.geometry?.dispose?.();for(let n of e)if(n){for(let s of["map","emissiveMap","alphaMap"])n[s]?.isCanvasTexture&&n[s].dispose();n.dispose()}t.dispose?.()}),this.env.dispose()}}});var ch,Ao,Zm=nn(()=>{Qn();_s();eh();Jr();nh();ch=[5,3.6,6],Ao=class{constructor(t){let{H:e,G:n,hdr:s,lm:r}=fe.garage,a=this.scene=new Os;a.background=new ft("#aebccb"),this.angle=.72,this.h=1.35,this.zoom=1;let o=new ms(t);this.env=o.fromEquirectangular(s),o.dispose(),a.environment=this.env.texture,Qc(s,1.1),this.amb=[In.s.value.clone(),In.g.value.clone()],this.list=Mo({H:e,G:n},{max:e.max},r,{night:1,neon:0},ch),a.add(So(this.list)),this.spot=new Ge,a.add(this.spot),this.crowd=new jr([{x:-2.35,y:0,z:4.72,ry:0,role:"work"},{x:3.55,y:0,z:2.5,ry:1.4,role:"judge"},{x:-3.95,y:0,z:-4.5,ry:.8,role:"talk"}],null,5),a.add(this.crowd.group)}show(t){this.spot.clear(),this.view=t,t.group.position.set(0,0,0),t.group.rotation.y=Math.PI,t.setLod(0),this.spot.add(t.group)}setColor(t){this.view?.setColor(t)}update(t,e,n){pi.uRun.value=0,In.s.value.copy(this.amb[0]),In.g.value.copy(this.amb[1]),this.crowd.update(t,0,e,"wait",n)}dispose(){this.crowd.dispose();for(let t of new Set(this.list.map(e=>e.m)))t.dispose();this.env.dispose()}}});function Cd(i,t,e){Object.assign(i.uniforms,t,{uRun:pi.uRun,uVis:pi.uVis}),i.vertexShader=Jt(Jt(i.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;`),"#include <fog_vertex>",`#include <fog_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vW=(modelMatrix*wq).xyz;`);let n=qt.envmap_physical_pars_fragment;n=Jt(n,"vec3 getIBLRadiance(",`uniform float uRun,uOff;uniform vec3 uCar;varying vec3 vW;${pd}
vec3 slide(vec3 d,float o){vec3 p=vW-uCar;p.y+=1.;float tx=((d.x>0.?11.5:-11.5)-p.x)/(abs(d.x)<1e-3?1e-3:d.x);vec3 h=p+d*min(tx,90.);h.z+=o;h.y-=1.;float up=smoothstep(8.,13.,h.y);return normalize(mix(normalize(h),d,up));}
vec3 getIBLRadiance(`),n=Jt(n,"vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );",`vec4 envMapColor;float lod=roughnessToMip(roughness);if(uRun>.5){envMapColor=textureLod(envMap,envMapRotation*slide(reflectVec,uOff*14.-14.),lod);${e?"envMapColor=mix(envMapColor,textureLod(envMap,envMapRotation*slide(reflectVec,uOff*14.),lod),1.-uOff);":""}}else envMapColor=textureLod(envMap,envMapRotation*reflectVec,lod);`),i.fragmentShader=Jt(Jt(i.fragmentShader,"#include <envmap_physical_pars_fragment>",n),"#include <lights_fragment_end>",`#include <lights_fragment_end>
float sv=uRun>.5?sunVis(vW):1.;reflectedLight.directDiffuse*=sv;reflectedLight.directSpecular*=sv;
#ifdef USE_CLEARCOAT
clearcoatSpecularDirect*=sv;
#endif`)}function wS(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=t.getContext("2d");e.scale(2,2),e.fillStyle="#e9e9e4",e.fillRect(0,0,256,56),e.strokeStyle="#111",e.lineWidth=2.5,e.strokeRect(3,3,250,50),e.fillStyle="#111",e.font="bold 36px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,120,30,208),e.fillStyle="#1aa3dd",e.fillRect(232,8,16,13),e.fillStyle="#fff",e.fillRect(232,21,16,13),e.fillStyle="#2f9e44",e.fillRect(232,34,16,13);let n=new An(t);return n.colorSpace=He,n.anisotropy=8,n}var Jm,bS,Km,tg,Id,jm,Qm,Ro,ra,eg=nn(()=>{Qn();_s();Jr();Jm=(i,t,e)=>Math.min(e,Math.max(t,i)),bS={matiz:1.25,nexia:1.15,burgut:.7};Km=i=>{i.fragmentShader=Jt(i.fragmentShader,"#include <aomap_fragment>",`#include <aomap_fragment>
float ao0=texture2D(aoMap,vAoMapUv).r;reflectedLight.directDiffuse*=smoothstep(.12,.6,ao0);reflectedLight.directSpecular*=smoothstep(.2,.7,ao0);`)};tg=Yt,Id=new tg,jm=new tg,Qm=new U,Ro=Math.PI,ra=class{constructor(t,e,n="01 A 777 AA",s={}){let r=fe.cars[t],a=r.lods[0].H,o=r.S;o.soft=bS[t]??1,this.id=t,this.S=o,this.H=a,this.C=r,this.plate=n,this.group=new Ge,this.body=new Ge,this.group.add(this.body),this.zc=o.len/2-.02,this.mats=[];let l=this.u={uCar:{value:new U},uOff:{value:0},uLamp:{value:0},uDirt:{value:.3}},c=g=>(this.mats.push(g),g);this.paint={color:new ft(e)};let h=g=>m=>{Cd(m,l,!1),m.fragmentShader=Jt(m.fragmentShader,"#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),4.);diffuseColor.a=clamp(diffuseColor.a+fr*${g}+dot(totalSpecular,vec3(.25)),0.,1.);
#include <opaque_fragment>`)},f=c(fi(new yn({color:"#0a0f0e",roughness:.03,transparent:!0,opacity:.45,depthWrite:!1}),h(".6"),"c-gl")),u=c(fi(new yn({color:"#dfe6ea",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1}),h(".7"),"c-ln"));this.lensr=c(fi(new yn({color:"#5a0306",roughness:.05,transparent:!0,opacity:.74,emissive:"#ff0a04",emissiveIntensity:.03,depthWrite:!1}),h(".4"),"c-lr")),this.paints=[],this.lodK=s.lod??0,r.lite??=[1,2].map(g=>{let m=r.lods[1],y=g===1?{parts:.02,wheel:.018}:{paint:.05,parts:.05,wheel:.04,glass:.05},T={...m.G};for(let S in y)T[S]=yo(m.G[S],m.G[S].scale1,y[S]),T[S].scale1=m.G[S].scale1;return{H:m.H,G:T,ao:m.ao}}),this.lods=[r.lods[0],...r.lite].map(({H:g,G:m,ao:y},T)=>{y.channel=0;let S=c(new ja({color:e,metalness:.3,roughness:.42,clearcoat:1,clearcoatRoughness:.03,aoMap:y}));this.paints.push(S),fi(S,L=>{Cd(L,l,!0),Km(L),L.fragmentShader=Jt(Jt(Jt(L.fragmentShader,"#include <common>",`#include <common>
uniform float uDirt;`),"#include <color_fragment>",`#include <color_fragment>
float dst=uDirt*(1.-smoothstep(.18,.62,vW.y))*.75;dst*=.65+.35*fract(sin(dot(floor(vec2(vW.z-uCar.z,vW.y)*90.),vec2(12.9898,78.233)))*43758.5453);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.145,.115),dst*.75);`),"#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=1.-dst*.8;material.roughness=mix(material.roughness,.95,dst);`)},"c-paint");let R=g.names.length,E=g.pal.map(L=>new we(L[0],L[1],L[2],L[3])),_=g.pal.map(L=>L[4]),x=g.names.map(L=>L==="bulb"?1:L==="drl"?2:0),A=c(fi(new yn({aoMap:y,aoMapIntensity:.85,side:De}),L=>{Cd(L,l,!1),Km(L),L.uniforms.pal={value:E},L.uniforms.met={value:_},L.uniforms.emi={value:x},L.vertexShader=Jt(Jt(L.vertexShader,"#include <common>",`#include <common>
attribute vec4 mid;uniform vec4 pal[${R}];uniform float met[${R}];uniform float emi[${R}];varying vec4 vP;varying vec2 vQ;`),"#include <uv_vertex>",`#include <uv_vertex>
int mi=int(mid.x+.5);vP=pal[mi];vQ=vec2(met[mi],emi[mi]);`),L.fragmentShader=Jt(Jt(Jt(Jt(Jt(L.fragmentShader,"#include <common>",`#include <common>
varying vec4 vP;varying vec2 vQ;uniform float uLamp;`),"#include <color_fragment>","diffuseColor.rgb=vP.rgb;"),"#include <roughnessmap_fragment>","float roughnessFactor=vP.a;"),"#include <metalnessmap_fragment>","float metalnessFactor=vQ.x;"),"#include <emissivemap_fragment>","totalEmissiveRadiance=vQ.y>1.5?vec3(.9,.95,1.)*(.6+uLamp*3.):vQ.y>.5?vec3(1.,.93,.8)*(.05+uLamp*9.):vec3(0.);")},"c-parts"+R)),w=new Ge;w.position.z=-this.zc,w.visible=T===this.lodK;for(let[L,I,N]of[["paint",S,-3],["parts",A,-3],["lens",u,5],["lensr",this.lensr,5],["glass",f,6]])if(m[L]){let z=new te(m[L],I);z.scale.setScalar(m[L].scale1),z.renderOrder=N,w.add(z)}this.body.add(w);let P=["wheel","cal"].map(L=>{let I=new Kn(m[L],A,4);return I.frustumCulled=!1,I.renderOrder=-2,I.visible=T===this.lodK,this.group.add(I),I});return{g:w,wh:P,sc:[m.wheel.scale1,m.cal.scale1]}});let d=this.pm=new yn({map:wS(n),roughness:.5}),p=new Ve(.5,.11);a.plates.forEach(([g,m,y],T)=>{let S=new te(p,d);S.position.set(g,m,y-this.zc),T||(S.rotation.y=Ro),this.body.add(S)});let v=this.blob=new te(new Ve(o.w+1.19,o.len+1.18),new rn({uniforms:{t:{value:r.shadow}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;varying vec2 u;void main(){float a=1.-smoothstep(.0,.88,texture2D(t,vec2(u.x,1.-u.y)).r);gl_FragColor=vec4(0.,0.,0.,a*.93);}",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));v.rotation.x=-Ro/2,v.position.y=.012,v.renderOrder=1.8,this.group.add(v),this.w=a.wheels.map(([g,m,y],T)=>({x:g,y:m,z:y-this.zc,left:g<0,front:T<2,a:0,dy:0})),this.sp={pitch:[0,0],roll:[0,0],heave:[0,0]},this.setWheels()}castSun(t){let e=this.sm=new rn({uniforms:{uL:{value:t},k:{value:0}},vertexShader:"uniform vec3 uL;void main(){vec4 p=modelMatrix*vec4(position,1.);p.xyz-=uL*((p.y-.014)/uL.y);p.y=.014;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"uniform float k;void main(){gl_FragColor=vec4(0.,0.,0.,k);}",transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Nu,stencilZPass:Du,side:De,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),n=this.cast=new Ge,s=this.C.lods[1].G,r=(l,c,h,f,u)=>{let d=new te(l,e);d.scale.setScalar(c),d.position.set(h,f,u),d.frustumCulled=!1,d.renderOrder=2,n.add(d)};for(let l of["paint","glass"])r(s[l].sil??=yo(s[l],s[l].scale1,.07),s[l].scale1,0,0,-this.zc);let a=this.S.wr,o=new Rn(a,a,this.S.tw,20).rotateZ(Ro/2);for(let l of this.w)r(o,1,l.x,l.y,l.z);this.group.add(n)}sunShade(t){this.cast&&(this.cast.visible=t>.04,this.sm.uniforms.k.value=t*.58)}setWheels(){for(let t of this.lods)if(t.g.visible){this.w.forEach((e,n)=>{Id.makeRotationY(e.left?Ro:0).setPosition(e.x,e.y+e.dy,e.z),t.wh[0].setMatrixAt(n,jm.makeRotationX(e.left?e.a:-e.a).premultiply(Id).scale(Qm.setScalar(t.sc[0]))),t.wh[1].setMatrixAt(n,jm.makeRotationX(e.front!==e.left?1.9:-1.9+Ro).premultiply(Id).scale(Qm.setScalar(t.sc[1])))});for(let e of t.wh)e.instanceMatrix.needsUpdate=!0}}setLod(t){t!==this.lodK&&(this.lodK=t,this.lods.forEach((e,n)=>{e.g.visible=n===t;for(let s of e.wh)s.visible=n===t}),this.setWheels())}setColor(t){this.paint.color.set(t);for(let e of this.paints)e.color.set(t)}lights(t){this.u.uLamp.value=t?1:0,this.on=t}spring(t,e,n,s,r){let a=this.sp[t],o=Math.max(1,Math.ceil(r/.008));for(let l=0;l<o;l++){let c=r/o;a[1]+=((e-a[0])*n-a[1]*s)*c,a[0]+=a[1]*c}return a[0]}update(t,e,n,s=0){let r=t?t.a:0,a=this.S.soft,o=t?t.v:0,l=t&&t.lever?1:0;e=Math.min(e,.05);let c=this.spring("pitch",Jm(r*.0066*a,-.05,.055),150,13,e),h=t?(t.tq||0)/(t.s.peak||100)*(1-(t.clutch||0)):0,f=this.spring("roll",Jm(h*.011*a,-.02,.02),170,12,e),u=Math.min(1,o/25),d=(T,S)=>Math.sin(o*.35*T+n*T+S),p=this.spring("heave",-Math.abs(c)*.16-l*.004+u*.0045*(d(5.1,0)+d(8.3,2))*a,260,15,e),v=t&&t.running?Math.max(0,1-t.rpm/1500)*.0028+4e-4:0,g=t?(t.lugging||0)*.009:0;this.body.rotation.x=c+u*.0012*d(6.7,1),this.body.rotation.z=f+Math.sin(n*61)*v+Math.sin(n*40)*g,this.body.position.y=p,this.lensr.emissiveIntensity=s?1.2:this.on?.2:.03;let m=this.group.position;if(this.u.uCar.value.copy(m),this.u.uOff.value=(-m.z%14+14)%14/14,!t)return;let y=t.s.drive==="R";for(let T of this.w)T.a+=(T.front!==y?t.ww:o/t.s.r)*e,T.dy=u*.004*d(9+(T.front?0:2),(T.left?-1:1)+(T.front?0:1.6));this.setWheels()}dispose(){for(let t of this.mats)t.dispose();for(let t of this.lods)for(let e of t.wh)e.dispose();this.pm.map.dispose(),this.pm.dispose(),this.blob.material.dispose(),this.blob.geometry.dispose(),this.sm?.dispose()}}});function ys(){if(de){de.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;de=new i,Ji=de.createDynamicsCompressor(),Ji.threshold.value=-16;let t=de.createGain();t.gain.value=sg?.8:0,Ji.connect(t).connect(de.destination),Ji.out=t,aa=de.createBuffer(1,de.sampleRate*1.5,de.sampleRate);let e=aa.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Po(i){sg=i,Ji&&Ji.out.gain.setTargetAtTime(i?.8:0,de.currentTime,.03)}function hh(i){de&&(i?de.suspend():de.resume())}function ig(i,t){let e=i+(t?"h":"s");if(Pd[e])return Pd[e];let n=de.sampleRate,s=10,r=Math.round(n*120/rg),a=r*s,o=de.createBuffer(1,a,n),l=o.getChannelData(0),c=i===8?[62,124,310]:i===3?[105,230,610]:[85,190,520];for(let f=0;f<s;f++)for(let u=0;u<i;u++){let d=i===8?u%2?.1:-.06:u%2?.012:0,p=Math.round((f+(u+d)/i)*r),v=(.85+Math.random()*.3)*(1-u%3*.08);for(let g=0;g<r*.7;g++){let m=g/n,y=Math.exp(-m*(t?95:130)),T=(p+g+a)%a;l[T]+=v*y*(Math.sin(6.283*c[0]*m)+.7*Math.sin(6.283*c[1]*m+.6)+(t?.55:.2)*Math.sin(6.283*c[2]*m)+(t?.5:.16)*(Math.random()*2-1)*Math.exp(-m*260))}}let h=0;for(let f of l)h=Math.max(h,Math.abs(f));for(let f=0;f<a;f++)l[f]/=h;return Pd[e]=o}function js(i,t,e,n,s="lowpass",r=2){if(!de)return;let a=de.currentTime,o=de.createBufferSource(),l=de.createBiquadFilter(),c=de.createGain();o.buffer=aa,l.type=s,l.Q.value=r,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(t,a+e),c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l).connect(c).connect(Ji),o.start(a,Math.random()),o.stop(a+e)}function mi(i,t,e,n,s="sine",r=0){if(!de)return;let a=de.currentTime+r,o=de.createOscillator(),l=de.createGain();o.type=s,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(t,a+e),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l).connect(Ji),o.start(a),o.stop(a+e)}var de,Ji,aa,sg,ng,rg,Pd,Co,Io,Je,ag=nn(()=>{sg=!0,ng=new Set;rg=1500,Pd={};Co=(i,t)=>{let e=de.createBufferSource();e.buffer=i,e.loop=!0;let n=de.createGain();return n.gain.value=0,e.connect(n).connect(t),e.start(),{s:e,g:n}},Io=class{constructor(t,e=1,n=0){if(!de)return;this.vol=e,this.lp=de.createBiquadFilter(),this.lp.type="lowpass";let s=de.createStereoPanner?de.createStereoPanner():de.createGain();s.pan&&(s.pan.value=n),this.lp.connect(s).connect(Ji),this.hard=Co(ig(t,!0),this.lp),this.soft=Co(ig(t,!1),this.lp),this.bp=de.createBiquadFilter(),this.bp.type="bandpass",this.bp.frequency.value=1150,this.bp.Q.value=5,this.bp.connect(s),this.tire=Co(aa,this.bp),this.hp=de.createBiquadFilter(),this.hp.type="bandpass",this.hp.Q.value=9,this.hp.connect(s),this.turbo=Co(aa,this.hp),this.wl=de.createBiquadFilter(),this.wl.type="lowpass",this.wl.frequency.value=420,this.wl.connect(s),this.wind=Co(aa,this.wl),this.out=s,ng.add(this)}update(t){if(!de||!this.lp)return;let e=de.currentTime,n=(l,c,h=.025)=>l.setTargetAtTime(c,e,h),s=this.vol,r=Math.max(.08,t.rpm/rg),a=t.rpm>40?1:0,o=t.cut>0?.1:t.thr;n(this.hard.s.playbackRate,r),n(this.soft.s.playbackRate,r),n(this.hard.g.gain,a*s*(.05+.5*o)*(t.running?1:.3)),n(this.soft.g.gain,a*s*(.42-.2*o)*(t.running?1:.5)),n(this.lp.frequency,500+2600*o+t.rpm*.45),n(this.tire.g.gain,s*t.spin*.5),n(this.bp.frequency,950+t.spin*350),n(this.turbo.g.gain,s*(t.s.turbo?t.boost*.5:0)),n(this.hp.frequency,2600+t.boost*3600),n(this.wind.g.gain,s*Math.min(.35,(t.v/60)**2*.5)),t.s.turbo&&this.b>.55&&t.thr<.3?(js(5200,1400,.22,.18*s,"bandpass"),this.b=0):this.b=t.thr>.5?t.boost:this.b}stop(){if(this.lp){for(let t of[this.hard,this.soft,this.tire,this.turbo,this.wind])t.s.stop();this.out.disconnect(),ng.delete(this)}}};Je={tick:()=>mi(700,520,.05,.08,"triangle"),shift:()=>{js(900,260,.07,.5),mi(150,80,.07,.3)},grind:()=>{for(let i=0;i<7;i++)setTimeout(()=>{js(2300+Math.random()*900,1400,.06,.5,"bandpass",7),mi(170+Math.random()*60,120,.05,.22,"sawtooth")},i*45)},stall:()=>{mi(75,28,.5,.6,"triangle"),js(320,60,.45,.5)},crank:()=>{js(700,420,.09,.3,"bandpass",4),mi(210,165,.09,.12,"sawtooth")},lamp:()=>mi(440,440,.18,.22,"square"),green:()=>mi(880,880,.5,.24,"square"),cash:()=>{[660,880,1320].forEach((i,t)=>mi(i,i,.16,.14,"triangle",t*.07))},wrench:()=>{for(let i=0;i<4;i++)setTimeout(()=>js(3600,2600,.035,.3,"bandpass",8),i*70)},win:()=>[523,659,784,1047].forEach((i,t)=>mi(i,i,.3,.17,"triangle",t*.12)),lose:()=>[392,330,262].forEach((i,t)=>mi(i,i,.32,.15,"triangle",t*.16)),bad:()=>mi(200,140,.2,.2,"square"),pop:()=>{js(1800,200,.12,.8)}}});var ES,TS,AS,Qs,tr,Ld,uh,j,Dd,og,ti,Ms,lg=nn(()=>{ES={title:["Matizchi","\u041C\u0430\u0442\u0438\u0437\u0447\u0438","Matizchi"],tagline:["Matizdan Burgut GT gacha. Mexanika, debriyaj va bitta to\u02BBg\u02BBri yo\u02BBl.","\u041E\u0442 \u041C\u0430\u0442\u0438\u0437\u0430 \u0434\u043E \u0411\u0443\u0440\u0433\u0443\u0442\u0430. \u041C\u0435\u0445\u0430\u043D\u0438\u043A\u0430, \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u043E\u0434\u043D\u0430 \u043F\u0440\u044F\u043C\u0430\u044F.","From a Matiz to the Burgut GT. Manual gearbox, real clutch, one straight road."],play:["Boshlash","\u041D\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u044C\u0435\u0440\u0443","Start career"],cont:["Davom etish","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Continue"],school:["Haydash maktabi","\u0410\u0432\u0442\u043E\u0448\u043A\u043E\u043B\u0430","Driving school"],schoolAgain:["Haydash maktabini takrorlash","\u041F\u0440\u043E\u0439\u0442\u0438 \u0430\u0432\u0442\u043E\u0448\u043A\u043E\u043B\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437","Repeat driving school"],career:["Karyera","\u041A\u0430\u0440\u044C\u0435\u0440\u0430","Career"],parts:["Qismlar","\u0417\u0430\u043F\u0447\u0430\u0441\u0442\u0438","Parts"],cars:["Mashinalar","\u041C\u0430\u0448\u0438\u043D\u044B","Cars"],tune:["Sozlash","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430","Tuning"],settings:["Sozlamalar","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","Settings"],back:["Orqaga","\u041D\u0430\u0437\u0430\u0434","Back"],l1:["Hovli","\u0414\u0432\u043E\u0440","The yard"],l2:["Halqa yo\u02BBli","\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u0430\u044F","Ring road"],l3:["Tungi shahar","\u041D\u043E\u0447\u043D\u043E\u0439 \u0433\u043E\u0440\u043E\u0434","Night city"],l4:["Tong ligasi","\u041B\u0438\u0433\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430","Dawn league"],l5:["Afsonalar","\u041B\u0435\u0433\u0435\u043D\u0434\u044B","Legends"],beaten:["Yengildi","\u041F\u043E\u0431\u0435\u0436\u0434\u0451\u043D","Beaten"],locked:["Avval oldingisini yeng","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0431\u0435\u0434\u0438 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E","Beat the previous one first"],race:["Poygaga","\u041D\u0430 \u0441\u0442\u0430\u0440\u0442","To the start"],again:["Yana","\u0415\u0449\u0451 \u0440\u0430\u0437","Again"],replay:["Qayta poyga","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","Replay"],next:["Keyingi raqib","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A","Next rival"],garage:["Garaj","\u0412 \u0433\u0430\u0440\u0430\u0436","Garage"],boss:["Liga boshlig\u02BBi","\u0411\u043E\u0441\u0441 \u043B\u0438\u0433\u0438","League boss"],prize:["Sovrin","\u041F\u0440\u0438\u0437","Prize"],dist:["Masofa","\u0414\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044F","Distance"],hisTime:["Raqib vaqti","\u0412\u0440\u0435\u043C\u044F \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430","Rival time"],yourTime:["Sening mashinang","\u0422\u0432\u043E\u044F \u043C\u0430\u0448\u0438\u043D\u0430 \u043C\u043E\u0436\u0435\u0442","Your car can do"],m:["m","\u043C","m"],s:["s","\u0441","s"],hp:["o.k.","\u043B.\u0441.","hp"],kg:["kg","\u043A\u0433","kg"],nm:["Nm","\u041D\u043C","Nm"],kmh:["km/soat","\u043A\u043C/\u0447","km/h"],mln:["mln so\u02BBm","\u043C\u043B\u043D \u0441\u0443\u043C","M so\u02BBm"],k:["ming so\u02BBm","\u0442\u044B\u0441. \u0441\u0443\u043C","K so\u02BBm"],rpm:["ayl/daq","\u043E\u0431/\u043C\u0438\u043D","rpm"],power:["Quvvat","\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C","Power"],torque:["Moment","\u041C\u043E\u043C\u0435\u043D\u0442","Torque"],weight_:["Vazn","\u0412\u0435\u0441","Weight"],quarter:["402 m","402 \u043C","402 m"],engine:["Dvigatel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C","Engine"],exhaust:["Chiqarish","\u0412\u044B\u0445\u043B\u043E\u043F","Exhaust"],turbo:["Turbo","\u0422\u0443\u0440\u0431\u0438\u043D\u0430","Turbo"],clutch:["Debriyaj","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Clutch"],gearbox:["Uzatma qutisi","\u041A\u043E\u0440\u043E\u0431\u043A\u0430","Gearbox"],tires:["Shinalar","\u0428\u0438\u043D\u044B","Tyres"],weight:["Yengillatish","\u041E\u0431\u043B\u0435\u0433\u0447\u0435\u043D\u0438\u0435","Weight cut"],engine_d:["Ko\u02BBproq moment va yuqoriroq aylanish","\u0411\u043E\u043B\u044C\u0448\u0435 \u0442\u044F\u0433\u0438 \u0438 \u0432\u044B\u0448\u0435 \u043F\u0440\u0435\u0434\u0435\u043B \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432","More torque, higher rev limit"],exhaust_d:["Dvigatel erkinroq nafas oladi","\u041C\u043E\u0442\u043E\u0440 \u043B\u0435\u0433\u0447\u0435 \u0434\u044B\u0448\u0438\u0442","The engine breathes easier"],turbo_d:["Katta quvvat, lekin past aylanishda kechikadi","\u041C\u043D\u043E\u0433\u043E \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438, \u043D\u043E \u043D\u0430 \u043D\u0438\u0437\u043A\u0438\u0445 \u043E\u0431\u043E\u0440\u043E\u0442\u0430\u0445 \u0441\u043F\u0438\u0442","Big power, but it lags at low revs"],clutch_d:["Kuchli motorni ushlaydi, sekinroq qiziydi","\u0414\u0435\u0440\u0436\u0438\u0442 \u043C\u043E\u0449\u043D\u044B\u0439 \u043C\u043E\u0442\u043E\u0440 \u0438 \u043C\u0435\u043D\u044C\u0448\u0435 \u0433\u0440\u0435\u0435\u0442\u0441\u044F","Holds a strong engine, heats up less"],gearbox_d:["Richag tezroq yuradi","\u0420\u044B\u0447\u0430\u0433 \u0445\u043E\u0434\u0438\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435","The lever moves faster"],tires_d:["Startda kamroq sirpanadi","\u041C\u0435\u043D\u044C\u0448\u0435 \u0431\u0443\u043A\u0441\u0443\u0435\u0442 \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435","Less wheelspin off the line"],weight_d:["Ortiqcha hammasi olib tashlanadi","\u0412\u0441\u0451 \u043B\u0438\u0448\u043D\u0435\u0435 \u0434\u043E\u043B\u043E\u0439","Everything extra goes"],max:["Maksimum","\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C","Maxed"],buy:["Olish","\u041A\u0443\u043F\u0438\u0442\u044C","Buy"],sit:["Tanlash","\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u044C","Drive this"],yours:["Hozirgi","\u0422\u0435\u043A\u0443\u0449\u0430\u044F","Current"],owned:["Seniki","\u0422\u0432\u043E\u044F","Owned"],noCash:["Pul yetmaydi","\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0434\u0435\u043D\u0435\u0433","Not enough money"],slipWarn:["Debriyaj bu motorni ushlay olmaydi, sirpanadi. Kuchlirog\u02BBini qo\u02BBy.","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0430\u043A\u043E\u0439 \u043C\u043E\u0442\u043E\u0440 \u0438 \u0431\u0443\u0434\u0435\u0442 \u0431\u0443\u043A\u0441\u043E\u0432\u0430\u0442\u044C. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0443\u0441\u0438\u043B\u0435\u043D\u043D\u043E\u0435.","The clutch cannot hold this engine and will slip. Fit a stronger one."],final:["Bosh uzatma","\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043F\u0430\u0440\u0430","Final drive"],short:["Tezroq razgon","\u0420\u0435\u0437\u0447\u0435 \u0440\u0430\u0437\u0433\u043E\u043D","Quicker launch"],long:["Uzunroq uzatmalar","\u0414\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438","Longer gears"],color:["Rang","\u0426\u0432\u0435\u0442","Colour"],repair:["Ta\u02BCmirlash","\u041F\u043E\u0447\u0438\u043D\u0438\u0442\u044C","Repair"],health:["Holati","\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435","Condition"],fine:["Hammasi joyida","\u0412\u0441\u0451 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E","All good"],dyno:["Dinamometr","\u0414\u0438\u043D\u043E\u0441\u0442\u0435\u043D\u0434","Dyno"],gfx:["Grafika","\u0413\u0440\u0430\u0444\u0438\u043A\u0430","Graphics"],low:["Past","\u041D\u0438\u0437\u043A\u0430\u044F","Low"],medium:["O\u02BBrta","\u0421\u0440\u0435\u0434\u043D\u044F\u044F","Medium"],high:["Yuqori","\u0412\u044B\u0441\u043E\u043A\u0430\u044F","High"],gfxNote:["O\u02BByin sekin ishlasa, pastroq darajani tanlang","\u0415\u0441\u043B\u0438 \u0438\u0433\u0440\u0430 \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043D\u0438\u0436\u0435","If the game runs slowly, pick a lower level"],loading:["Yuklanmoqda","\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430","Loading"],sound:["Ovoz","\u0417\u0432\u0443\u043A","Sound"],lang:["Til","\u042F\u0437\u044B\u043A","Language"],pedal:["Debriyajni boshqarish","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435\u043C","Clutch control"],manual:["O\u02BBzim bosaman","\u0412\u044B\u0436\u0438\u043C\u0430\u044E \u0441\u0430\u043C","I press it"],auto:["Avtomatik","\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438","Automatic"],autoNote:["Avtomatikda sovrin 30% kam","\u0421 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043F\u0440\u0438\u0437 \u043D\u0430 30% \u043C\u0435\u043D\u044C\u0448\u0435","Automatic clutch pays 30% less"],on:["Yoqilgan","\u0412\u043A\u043B\u044E\u0447\u0451\u043D","On"],off:["O\u02BBchiq","\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D","Off"],reset:["Karyerani noldan boshlash","\u041D\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u044C\u0435\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E","Reset career"],sure:["Rostdanmi? Hammasi o\u02BBchadi","\u0422\u043E\u0447\u043D\u043E? \u0412\u0441\u0451 \u0443\u0434\u0430\u043B\u0438\u0442\u0441\u044F","Sure? Everything is erased"],pause:["Pauza","\u041F\u0430\u0443\u0437\u0430","Paused"],resume:["Davom etish","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume"],restart:["Qaytadan","\u0417\u0430\u043D\u043E\u0432\u043E","Restart"],quit:["Garajga","\u0412 \u0433\u0430\u0440\u0430\u0436","To garage"],gas:["Gaz","\u0413\u0430\u0437","Gas"],cl:["Debriyaj","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Clutch"],ignite:["Kalit","\u0417\u0430\u0432\u0435\u0441\u0442\u0438","Start"],temp:["Debriyaj harorati","\u041D\u0430\u0433\u0440\u0435\u0432 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u044F","Clutch heat"],n:["N","N","N"],stage:["Debriyajni bos va 1-uzatmani qo\u02BBsh","\u0412\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u043F\u0435\u0440\u0432\u0443\u044E","Press the clutch and select 1st"],stageAuto:["1-uzatmani qo\u02BBsh","\u0412\u043A\u043B\u044E\u0447\u0438 \u043F\u0435\u0440\u0432\u0443\u044E \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0443","Select 1st gear"],ready:["Aylanishni ushla","\u0414\u0435\u0440\u0436\u0438 \u043E\u0431\u043E\u0440\u043E\u0442\u044B","Hold the revs"],go:["Ketdik!","\u041F\u043E\u0435\u0445\u0430\u043B\u0438!","Go!"],perfect:["A\u02BClo o\u02BBtish!","\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E!","Perfect shift!"],good:["Yaxshi","\u0425\u043E\u0440\u043E\u0448\u043E","Good"],early:["Erta","\u0420\u0430\u043D\u043E","Too early"],late:["Kech","\u041F\u043E\u0437\u0434\u043D\u043E","Too late"],grind:["Qarsilladi! Debriyajni to\u02BBliq bos","\u0425\u0440\u0443\u0441\u0442! \u0412\u044B\u0436\u0438\u043C\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0434\u043E \u043A\u043E\u043D\u0446\u0430","Crunch! Press the clutch fully"],stuck:["Richag qisilgan: debriyajni bos","\u0420\u044B\u0447\u0430\u0433 \u0437\u0430\u0436\u0430\u0442: \u0432\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Lever is jammed: press the clutch"],stall:["O\u02BBchib qoldi!","\u0417\u0430\u0433\u043B\u043E\u0445!","Stalled!"],stallHelp:["Debriyajni bosib turib, kalitni ushla","\u0412\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0434\u0435\u0440\u0436\u0438 \xAB\u0417\u0430\u0432\u0435\u0441\u0442\u0438\xBB","Hold the clutch and the Start button"],blocked:["Uzatma qo\u02BBshilgan: debriyajni bos","\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430: \u0432\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Car is in gear: press the clutch"],burn:["Debriyaj kuyyapti!","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0433\u043E\u0440\u0438\u0442!","Clutch is burning!"],overrev:["Motor zo\u02BBriqdi!","\u041C\u043E\u0442\u043E\u0440 \u043F\u0435\u0440\u0435\u043A\u0440\u0443\u0442\u0438\u043B\u043E!","Over-revved!"],started:["Yurdi!","\u0417\u0430\u0432\u0451\u043B\u0441\u044F!","Running!"],falseStart:["Erta qo\u02BBzg\u02BBalding! Qaytadan","\u0424\u0430\u043B\u044C\u0441\u0442\u0430\u0440\u0442! \u0415\u0449\u0451 \u0440\u0430\u0437","False start! Try again"],falseStart2:["Yana erta start. Mag\u02BBlubiyat","\u0412\u0442\u043E\u0440\u043E\u0439 \u0444\u0430\u043B\u044C\u0441\u0442\u0430\u0440\u0442. \u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435","Second false start. You lose"],rpmHint:["Aylanish kam: gaz qo\u02BBsh","\u041C\u0430\u043B\u043E \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432: \u0434\u043E\u0431\u0430\u0432\u044C \u0433\u0430\u0437","Low revs: add gas"],win:["G\u02BBalaba!","\u041F\u043E\u0431\u0435\u0434\u0430!","You win!"],lose:["Mag\u02BBlubiyat","\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435","You lost"],time:["Vaqt","\u0412\u0440\u0435\u043C\u044F","Time"],react:["Reaksiya","\u0420\u0435\u0430\u043A\u0446\u0438\u044F","Reaction"],trap:["Finish tezligi","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043D\u0430 \u0444\u0438\u043D\u0438\u0448\u0435","Finish speed"],shifts:["A\u02BClo o\u02BBtishlar","\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439","Perfect shifts"],earned:["Topding","\u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043B","Earned"],best:["Rekord","\u0420\u0435\u043A\u043E\u0440\u0434","Best"],gap:["Farq","\u0420\u0430\u0437\u043D\u0438\u0446\u0430","Gap"],leagueUp:["Liga o\u02BBtildi","\u041B\u0438\u0433\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430","League complete"],champion:["Sen shahar afsonasisan. Karyera tugadi!","\u0422\u044B \u043B\u0435\u0433\u0435\u043D\u0434\u0430 \u0433\u043E\u0440\u043E\u0434\u0430. \u041A\u0430\u0440\u044C\u0435\u0440\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430!","You are the city legend. Career complete!"],you:["Sen","\u0422\u044B","You"],tipStall:["O\u02BBchmasligi uchun gazni 3000 atrofida ushla va debriyajni sekin qo\u02BByib yubor.","\u0427\u0442\u043E\u0431\u044B \u043D\u0435 \u0433\u043B\u043E\u0445\u043D\u0443\u0442\u044C, \u0434\u0435\u0440\u0436\u0438 \u043E\u043A\u043E\u043B\u043E 3000 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432 \u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u0432\u043D\u043E.","To avoid stalling, hold about 3000 rpm and ease the clutch out."],tipShift:["Strelka yashil zonaga kirganda uzatmani almashtir.","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u0437\u0435\u043B\u0451\u043D\u0443\u044E \u0437\u043E\u043D\u0443.","Shift when the needle enters the green zone."],tipPower:["Haydash zo\u02BBr, mashina kuchsiz. Qism ol.","\u0415\u0434\u0435\u0448\u044C \u0445\u043E\u0440\u043E\u0448\u043E, \u043D\u043E \u043C\u0430\u0448\u0438\u043D\u0430 \u0441\u043B\u0430\u0431\u0435\u0435. \u041A\u0443\u043F\u0438 \u0437\u0430\u043F\u0447\u0430\u0441\u0442\u0438.","Good driving, but the car is slower. Buy parts."],tipHeat:["Debriyaj qizib ketdi. Uni yarim holatda uzoq ushlama.","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u043E\u0441\u044C. \u041D\u0435 \u0434\u0435\u0440\u0436\u0438 \u043F\u0435\u0434\u0430\u043B\u044C \u043D\u0430\u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443.","The clutch overheated. Do not ride it half-pressed."],s1:["Debriyajni bosib tur","\u0412\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0434\u0435\u0440\u0436\u0438","Press and hold the clutch"],s1d:["Motor g\u02BBildirakdan ajraladi. Shusiz uzatma qo\u02BBshilmaydi.","\u041C\u043E\u0442\u043E\u0440 \u043E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0441\u044F \u043E\u0442 \u043A\u043E\u043B\u0451\u0441. \u0411\u0435\u0437 \u044D\u0442\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0441\u044F.","It separates the engine from the wheels. No gear goes in without it."],s2:["1-uzatmani qo\u02BBsh","\u0412\u043A\u043B\u044E\u0447\u0438 \u043F\u0435\u0440\u0432\u0443\u044E","Select 1st gear"],s2d:["Debriyajni hali qo\u02BByib yuborma.","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439.","Keep the clutch pressed."],s3:["Gaz ber: 2500\u20134500","\u0414\u0430\u0439 \u0433\u0430\u0437: 2500\u20134500 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432","Rev to 2500\u20134500"],s3d:["Aylanish past bo\u02BBlsa, motor startda o\u02BBchadi.","\u0415\u0441\u043B\u0438 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432 \u043C\u0430\u043B\u043E, \u043C\u043E\u0442\u043E\u0440 \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435 \u0437\u0430\u0433\u043B\u043E\u0445\u043D\u0435\u0442.","With low revs the engine stalls at launch."],s4:["Gazni ushlab, debriyajni qo\u02BByib yubor","\u0414\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Keep the gas, release the clutch"],s4d:["Mashina qo\u02BBzg\u02BBaladi.","\u041C\u0430\u0448\u0438\u043D\u0430 \u0442\u0440\u043E\u043D\u0435\u0442\u0441\u044F.","The car moves off."],s5:["Yashil zonani kut","\u0420\u0430\u0437\u0433\u043E\u043D\u044F\u0439\u0441\u044F \u0434\u043E \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u0437\u043E\u043D\u044B","Accelerate to the green zone"],s5d:["Taxometrdagi yashil zona: almashtirish payti.","\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u0437\u043E\u043D\u0430 \u043D\u0430 \u0442\u0430\u0445\u043E\u043C\u0435\u0442\u0440\u0435: \u043F\u043E\u0440\u0430 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C\u0441\u044F.","The green zone on the tachometer means shift now."],s6:["Gazni qo\u02BBy, debriyaj, 2, debriyajni qo\u02BBy, gaz","\u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0433\u0430\u0437, \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0432\u0442\u043E\u0440\u0430\u044F, \u043E\u0442\u043F\u0443\u0441\u0442\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0433\u0430\u0437","Off gas, clutch in, 2nd, clutch out, gas"],s6d:["Shoshma, tartib muhim.","\u041D\u0435 \u0441\u043F\u0435\u0448\u0438, \u0432\u0430\u0436\u0435\u043D \u043F\u043E\u0440\u044F\u0434\u043E\u043A.","Take your time, the order matters."],s7:["Endi o\u02BBzing: 3-uzatmagacha","\u0422\u0435\u043F\u0435\u0440\u044C \u0441\u0430\u043C: \u0434\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439","Now on your own: up to 3rd"],s7d:["Xuddi shu harakatlar.","\u0422\u0435 \u0436\u0435 \u0441\u0430\u043C\u044B\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F.","Exactly the same moves."],s8:["Tayyorsan!","\u0422\u044B \u0433\u043E\u0442\u043E\u0432!","You are ready!"],s8d:["Hovlida Sardor kutyapti.","\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0443\u0436\u0435 \u0436\u0434\u0451\u0442 \u0421\u0430\u0440\u0434\u043E\u0440.","Sardor is waiting in the yard."],skip:["O\u02BBtkazib yuborish","\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"],toCareer:["Karyeraga","\u041A \u043A\u0430\u0440\u044C\u0435\u0440\u0435","To career"],keys:["W gaz \xB7 Space debriyaj \xB7 E/Q uzatma \xB7 R kalit \xB7 C kamera","W \u0433\u0430\u0437 \xB7 \u041F\u0440\u043E\u0431\u0435\u043B \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \xB7 E/Q \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \xB7 R \u0437\u0430\u0432\u0435\u0441\u0442\u0438 \xB7 C \u043A\u0430\u043C\u0435\u0440\u0430","W gas \xB7 Space clutch \xB7 E/Q gears \xB7 R start \xB7 C camera"],rotate:["Telefonni yonboshlat","\u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0431\u043E\u043A\u043E\u043C","Turn your phone sideways"],touchHelp:["Pedalni sekin qo\u02BByib yuborish uchun barmog\u02BBingni tepaga sur. Uzatmani bosib yoki surib tanla.","\u0427\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0435\u0434\u0430\u043B\u044C \u043F\u043B\u0430\u0432\u043D\u043E, \u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u0435\u0446 \u0432\u0432\u0435\u0440\u0445. \u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0443 \u0432\u044B\u0431\u0438\u0440\u0430\u0439 \u043A\u0430\u0441\u0430\u043D\u0438\u0435\u043C \u0438\u043B\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435\u043C.","Slide your finger up to ease off a pedal. Tap or drag to pick a gear."],noGl:["Bu qurilma 3D grafikani qo\u02BBllamaydi.","\u042D\u0442\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443.","This device does not support 3D graphics."],boards:[[`TEZCODE
GAMES`,`OSH
MARKAZI`,`SHINA
SERVIS`],[`TEZCODE
GAMES`,`\u0426\u0415\u041D\u0422\u0420
\u041F\u041B\u041E\u0412\u0410`,`\u0428\u0418\u041D\u041E-
\u041C\u041E\u041D\u0422\u0410\u0416`],[`TEZCODE
GAMES`,`PLOV
CENTER`,`TYRE
SERVICE`]],finish:["MARRA","\u0424\u0418\u041D\u0418\u0428","FINISH"]},TS={sardor:["Sardor","\u0421\u0430\u0440\u0434\u043E\u0440","Sardor"],laylo:["Laylo","\u041B\u0430\u0439\u043B\u043E","Laylo"],bobur:["Bobur aka","\u0411\u043E\u0431\u0443\u0440-\u0430\u043A\u0430","Bobur aka"],jasur:["Jasur","\u0416\u0430\u0441\u0443\u0440","Jasur"],nodira:["Nodira","\u041D\u043E\u0434\u0438\u0440\u0430","Nodira"],otabek:["Otabek","\u041E\u0442\u0430\u0431\u0435\u043A","Otabek"],timur:["Timur","\u0422\u0438\u043C\u0443\u0440","Timur"],kamila:["Kamila","\u041A\u0430\u043C\u0438\u043B\u0430","Kamila"],sherzod:["Sherzod","\u0428\u0435\u0440\u0437\u043E\u0434","Sherzod"],aziz:["Aziz","\u0410\u0437\u0438\u0437","Aziz"],malika:["Malika","\u041C\u0430\u043B\u0438\u043A\u0430","Malika"],rustam:["Rustam usta","\u0423\u0441\u0442\u0430 \u0420\u0443\u0441\u0442\u0430\u043C","Usta Rustam"],damir:["Damir","\u0414\u0430\u043C\u0438\u0440","Damir"],zarina:["Zarina","\u0417\u0430\u0440\u0438\u043D\u0430","Zarina"],burgut:["Burgut","\u0411\u0443\u0440\u0433\u0443\u0442","Burgut"]},AS={sardor:["Guvohnomani kecha oldim. Yutqazsang, uyat bo\u02BBladi.","\u042F \u043F\u0440\u0430\u0432\u0430 \u0432\u0447\u0435\u0440\u0430 \u043F\u043E\u043B\u0443\u0447\u0438\u043B. \u041F\u0440\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u043C\u043D\u0435 \u0431\u0443\u0434\u0435\u0442 \u0441\u0442\u044B\u0434\u043D\u043E.","I got my licence yesterday. Losing to me would hurt."],laylo:["Bozorga ham shunaqa haydayman.","\u042F \u0442\u0430\u043A \u043D\u0430 \u0431\u0430\u0437\u0430\u0440 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0435\u0437\u0436\u0443.","This is how I drive to the bazaar."],bobur:["Hovlida mendan tez Matiz yo\u02BBq, uka.","\u0411\u044B\u0441\u0442\u0440\u0435\u0435 \u043C\u043E\u0435\u0433\u043E \u041C\u0430\u0442\u0438\u0437\u0430 \u0432\u043E \u0434\u0432\u043E\u0440\u0435 \u043D\u0435\u0442, \u0431\u0440\u0430\u0442\u0438\u0448\u043A\u0430.","No Matiz in this yard beats mine, little brother."],jasur:["Matizda keldingmi? Mayli, kutib turaman.","\u0422\u044B \u043D\u0430 \u041C\u0430\u0442\u0438\u0437\u0435? \u041B\u0430\u0434\u043D\u043E, \u043D\u0430 \u0444\u0438\u043D\u0438\u0448\u0435 \u043F\u043E\u0434\u043E\u0436\u0434\u0443.","You came in a Matiz? Fine, I will wait at the finish."],nodira:["Startni uxlab qolma, asosiysi shu.","\u0413\u043B\u0430\u0432\u043D\u043E\u0435, \u0441\u0442\u0430\u0440\u0442 \u043D\u0435 \u043F\u0440\u043E\u0441\u043F\u0438.","Just do not sleep through the start."],otabek:["Halqa yo\u02BBlida hamma meni taniydi.","\u041D\u0430 \u043A\u043E\u043B\u044C\u0446\u0435\u0432\u043E\u0439 \u043C\u0435\u043D\u044F \u0432\u0441\u0435 \u0437\u043D\u0430\u044E\u0442.","Everyone on the ring road knows me."],timur:["Kunduzi taksiman, kechasi poygachi.","\u0414\u043D\u0451\u043C \u044F \u0442\u0430\u043A\u0441\u0438, \u043D\u043E\u0447\u044C\u044E \u0433\u043E\u043D\u0449\u0438\u043A.","Taxi by day, racer by night."],kamila:["Uzatmani men almashtiraman, sen tomosha qil.","\u0421\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u043F\u043E-\u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u043C\u0443.","Watch how shifting is really done."],sherzod:["Turbo hushtagini eshitasanmi? Bu oxirgi ovoz.","\u0421\u043B\u044B\u0448\u0438\u0448\u044C \u0441\u0432\u0438\u0441\u0442 \u0442\u0443\u0440\u0431\u0438\u043D\u044B? \u0417\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0439.","Hear that turbo whistle? Remember it."],aziz:["Tongda yo\u02BBl bo\u02BBsh. Bahona ham yo\u02BBq.","\u041D\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0435 \u0434\u043E\u0440\u043E\u0433\u0430 \u043F\u0443\u0441\u0442\u0430\u044F. \u041E\u0442\u0433\u043E\u0432\u043E\u0440\u043E\u043A \u043D\u0435\u0442.","The road is empty at dawn. No excuses."],malika:["Motorni o\u02BBzim yig\u02BBdim. Har bir boltini.","\u042D\u0442\u043E\u0442 \u043C\u043E\u0442\u043E\u0440 \u044F \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u0441\u0430\u043C\u0430. \u0414\u043E \u0431\u043E\u043B\u0442\u0430.","I built this engine myself. Every bolt."],rustam:["Shogirdlarimni yengding. Endi ustani yengib ko\u02BBr.","\u0423\u0447\u0435\u043D\u0438\u043A\u043E\u0432 \u0442\u044B \u043E\u0431\u043E\u0448\u0451\u043B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0430\u0441\u0442\u0435\u0440\u0430.","You beat my students. Now try the master."],damir:["Bu yerda pul emas, soniyaning yuzdan biri gapiradi.","\u0417\u0434\u0435\u0441\u044C \u0440\u0435\u0448\u0430\u044E\u0442 \u043D\u0435 \u0434\u0435\u043D\u044C\u0433\u0438, \u0430 \u0441\u043E\u0442\u044B\u0435 \u0434\u043E\u043B\u0438.","Money does not matter here. Hundredths do."],zarina:["Uch yil yutqazmadim. Bugun ham boshlamayman.","\u0422\u0440\u0438 \u0433\u043E\u0434\u0430 \u0431\u0435\u0437 \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0439. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043D\u0435 \u043D\u0430\u0447\u043D\u0443.","Three years unbeaten. Not starting today."],burgut:["Matizdan boshlagan bola senmisan? Qani, uchamiz.","\u042D\u0442\u043E \u0442\u044B \u043D\u0430\u0447\u0438\u043D\u0430\u043B \u0441 \u041C\u0430\u0442\u0438\u0437\u0430? \u041D\u0443, \u043F\u043E\u043B\u0435\u0442\u0435\u043B\u0438.","You are the kid who started with a Matiz? Let us fly."]},Qs=["uz","ru","en"],tr=0,Ld=i=>{tr=Math.max(0,Qs.indexOf(i)),document.documentElement.lang=Qs[tr]},uh=()=>Qs[tr],j=i=>ES[i]?.[tr]??i,Dd=i=>TS[i][tr],og=i=>AS[i][tr],ti=(i,t=2)=>i.toFixed(t).replace(".",tr===2?".":","),Ms=i=>i>=1e3?ti(Math.floor(i/10)/100,i>=1e5||i%1e3<10?0:i%100<10?1:2)+" "+j("mln"):i+" "+j("k")});var tb={};function ir(){Hn=innerWidth,Gn=innerHeight,Nd=Math.min(Hn/100,Gn/56.25),document.documentElement.style.setProperty("--u",Nd+"px"),En.setPixelRatio(ws),En.setSize(Hn,Gn,!1),oe.aspect=Hn/Gn,oe.updateProjectionMatrix();let i=le("#tach"),t=Math.min(devicePixelRatio||1,3);i.width=i.height=Math.round(21*Nd*t)}function gi(i=rt.cur,t=rt.cars[i]?.color??To[1]){if(cg=i+t,!fe.cars[i]){Ys(i).then(()=>{cg===i+t&&gi(i,t)},()=>{});return}if(qe.view?.id===i&&qe.view.col===t&&qe.view.gfx===_e.key)return;qe.view?.dispose();let e=new ra(i,t,vg);e.col=t,e.gfx=_e.key,qe.show(e)}function Be(){Pi.hidden=Ne!=="race";let i=le(".body")?.scrollTop,t=Be.tab;Be.tab=Ne+ji,Ne==="title"?bs.innerHTML=`<div class="title"><h1>${j("title")}</h1><p>${j("tagline")}</p><div class="row">${tn(rt.school?"garage":"school",j(rt.school?"cont":"play"),"go")}</div></div>${IS()}`:Ne==="garage"?(bs.innerHTML=PS(),t===Be.tab&&i?le(".body").scrollTop=i:ji==="career"&&le(".step.now")?.scrollIntoView({block:"center"})):Ne==="rival"?bs.innerHTML=BS():Ne==="race"&&(bs.innerHTML="")}function PS(){let i=er??rt.cur,t=rt.cars[i]??{},e=ia(i,t.parts,t.tune,t.health),n=["career","parts","cars","tune"].map(s=>`<button data-act="tab" data-arg="${s}" class="${ji===s?"on":""}">${j(s)}</button>`).join("");return`<div class="top"><h2>${vs[i].name}</h2><span class="cash">${Ms(rt.cash)}</span></div>
  <div class="stats"><div><b>${Math.round(e.hp)} ${j("hp")}</b><span>${j("power")}</span></div><div><b>${Math.round(e.mass-75)} ${j("kg")}</b><span>${j("weight_")}</span></div><div><b>${ti(Uo(i,t.parts,t.tune,t.health))} ${j("s")}</b><span>${j("quarter")}</span></div></div>
  <div class="panel"><div class="tabs">${n}<button class="gear ${ji==="settings"?"on":""}" data-act="tab" data-arg="settings" aria-label="${j("settings")}"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M10 2h4l.6 2.700 2 .8L19 4l2 2-1.500 2.400.8 2L23 11v3l-2.700.6-.8 2L21 19l-2 2-2.400-1.500-2 .8L14 23h-4l-.6-2.700-2-.8L5 21l-2-2 1.500-2.400-.8-2L1 14v-3l2.700-.6.8-2L3 6l2-2 2.400 1.500 2-.8zM12 8.500a4 4 0 100 8 4 4 0 000-8z"/></svg></button></div><div class="body">${{career:LS,parts:DS,cars:NS,tune:US,settings:OS}[ji]()}</div></div>`}function LS(){let i=Eh();return Ci.map((t,e)=>`<div class="lg">${e+1}. ${j(t.id)}<small>${t.rivals.filter(n=>rt.beaten.includes(n.id)).length} / ${t.rivals.length}</small></div>`+Ii.filter(n=>n.league===e).map(n=>{let s=rt.beaten.includes(n.id),r=qd(n),a=Ii.indexOf(n);return`<button class="step ${s?"won":n===i?"now":"lock"}" style="margin-left:${a%3*1.1}rem;width:calc(100% - ${a%3*1.1}rem)" ${r?`data-act="rival" data-arg="${n.id}"`:"disabled"}><i class="sw" style="background:${n.color}"></i><span><b>${Dd(n.id)}</b><small>${vs[n.car].name}, ${n.dist} ${j("m")}${n.boss?" \xB7 "+j("boss"):""}</small></span><em>${s?j("beaten"):Ms(n.prize)}</em></button>`}).join("")).join("")+`<div style="margin-top:1.200rem">${tn("school",j("schoolAgain"))}</div>`}function DS(){let i=Vn(),t=Xd(),e=i.parts.turbo?t.nm:t.peak;return(t.clutch<e*1.03?`<div class="warn">${j("slipWarn")}</div>`:"")+Sd.map(n=>{let s=i.parts[n],r=s<3&&bd(rt.cur,n,s);return`<div class="part"><b>${j(n)}<span class="pips">${[1,2,3].map(a=>`<i class="${a<=s?"f":""}"></i>`).join("")}</span></b><small>${j(n+"_d")}</small>${r?tn("part",Ms(r),r<=rt.cash?"dark":"",n,r>rt.cash):tn("",j("max"),"","",!0)}</div>`}).join("")}function NS(){return yd.map(i=>{let t=rt.cars[i.id],e=ia(i.id,t?.parts,t?.tune,t?.health);return`<div class="car"><button data-act="look" data-arg="${i.id}" style="text-align:left"><b>${i.name}</b><small>${Math.round(e.hp)} ${j("hp")}, ${Math.round(e.nm)} ${j("nm")}, ${Math.round(e.mass-75)} ${j("kg")}, ${ti(Uo(i.id,t?.parts,t?.tune,t?.health),1)} ${j("s")}</small></button>${i.id===rt.cur?tn("",j("yours"),"","",!0):t?tn("sit",j("sit"),"dark",i.id):tn("buycar",Ms(i.price),i.price<=rt.cash?"go":"",i.id,i.price>rt.cash)}</div>`}).join("")}function yg(){let i=Vn().health;return Math.ceil((3-i.engine-i.gearbox-i.clutch)*900*vs[rt.cur].scale/100)*100}function US(){let i=Vn(),t=yg();return`<div class="f"><label>${j("dyno")}</label>${FS(Xd())}</div>
  <div class="f"><label>${j("final")}</label><div class="seg">${Array.from({length:wd*2+1},(e,n)=>wd-n).map(e=>`<button data-act="final" data-arg="${e}" class="${i.tune===e?"on":""}">${e>0?"+"+e:e<0?"\u2212"+-e:0}</button>`).join("")}</div><div class="ends"><span>${j("short")}</span><span>${j("long")}</span></div></div>
  <div class="f"><label>${j("health")}</label><div class="hl">${["engine","gearbox","clutch"].map(e=>`<div>${j(e)}<div class="bar"><i class="${i.health[e]<.7?"low":""}" style="width:${i.health[e]*100}%"></i></div></div>`).join("")}</div>${t?tn("repair",`${j("repair")}: ${Ms(t)}`,"dark","",t>rt.cash):`<p class="note">${j("fine")}</p>`}</div>
  <div class="f"><label>${j("color")}</label><div class="cols">${To.map(e=>`<button data-act="color" data-arg="${e}" class="${i.color===e?"on":""}" style="background:${e}" aria-label="${e}"></button>`).join("")}</div></div>`}function FS(i){let n=c=>34+c/8e3*352,s=[],r=[],a=Math.max(i.hp,1)*1.15,o=i.nm*1.15,l=c=>166-c*144;for(let c=1e3;c<=i.redline;c+=100){let h=ih(i,c);r.push(`${n(c).toFixed(1)},${l(h/o).toFixed(1)}`),s.push(`${n(c).toFixed(1)},${l(h*c/7023.5/a).toFixed(1)}`)}return`<svg class="dyno" viewBox="0 0 420 190">${[1,2,3,4,5,6,7].map(c=>`<line x1="${n(c*1e3)}" x2="${n(c*1e3)}" y1="22" y2="166" stroke="#e2d8c2"/><text x="${n(c*1e3)}" y="182" text-anchor="middle">${c}000</text>`).join("")}<polyline points="${r}" fill="none" stroke="#0a7c7c" stroke-width="3"/><polyline points="${s}" fill="none" stroke="#d8321f" stroke-width="3"/><text x="34" y="15" style="fill:#d8321f">${j("power")}: ${Math.round(i.hp)} ${j("hp")}</text><text x="386" y="15" text-anchor="end" style="fill:#0a7c7c">${j("torque")}: ${Math.round(i.nm)} ${j("nm")}</text></svg>`}function BS(){let i=la,t=Mg(i),e=Uo(i.car,i.parts,i.tune,void 0,i.dist,i.skill),n=!rt.beaten.includes(i.id);return`<div class="top"><h2>${vs[i.car].name}</h2></div><div class="stats"><div><b>${Math.round(t.hp)} ${j("hp")}</b><span>${j("power")}</span></div><div><b>${Math.round(t.mass-75)} ${j("kg")}</b><span>${j("weight_")}</span></div></div>
  <div class="panel"><div class="rival"><h2>${Dd(i.id)}</h2>${i.boss?`<p>${j("boss")}: ${j(Ci[i.league].id)}</p>`:""}<q>${og(i.id)}</q><table class="tab"><tr><td>${j("dist")}</td><td>${i.dist} ${j("m")}</td></tr><tr><td>${j("hisTime")}</td><td>\u2248 ${ti(e,1)} ${j("s")}</td></tr><tr><td>${j("yourTime")}</td><td>\u2248 ${ti(CS(i.dist),1)} ${j("s")}</td></tr><tr><td>${j("prize")}</td><td>${Ms(Ed(i,!0,n))}</td></tr></table><div class="foot">${tn("garage",j("back"))}${tn("start",j("race"),"go")}</div></div></div>`}function Sg(i){if(!(!i||i.disabled||!i.dataset.act||!i.isConnected)){try{ys(),Po(rt.sound),Je.tick()}catch{}fa[i.dataset.act]?.(i.dataset.arg),Ne==="race"&&i.blur()}}function Eg(i,t){let e=null,n=0,s=r=>gn(1-(n-r.clientY)/(i.offsetHeight*.75),0,1);i.addEventListener("pointerdown",r=>{r.preventDefault(),ys(),r.pointerType!=="mouse"&&Pi.classList.add("touch"),e=r.pointerId,n=r.clientY,i.setPointerCapture(e),t(1)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&t(s(r))});for(let r of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(r,a=>{a.pointerId===e&&(e=null,t(0))})}function Tg(i){let t=Es.getBoundingClientRect(),e=(i.clientX-t.left)/t.width*70,n=(i.clientY-t.top)/t.height*68,s=gn(Math.round((e-12)/23),0,2),r=n<27?s*2+1:n>41?s*2+2:0;r>re.me.s.ratios.length&&(r=0),r!==kd&&(kd=r,Lo(r))}function Lo(i){let t=re;!t||t.over||t.phase==="fin"||i>t.me.s.ratios.length||(rt.auto?i!==t.me.gear&&(t.pending=i):t.me.shift(i))}function HS(i){let t=re,e=t.me,n=Math.max(kS()?1:0,Zt.gasT);Zt.gas+=gn(n-Zt.gas,-i*12,i*(Zt.gasT?14:5));let s=Zt.gas;if(rt.auto){let r=Zt.clutch;t.pending!==null&&t.pending!==void 0?(s=0,r=Math.min(1,r+i*16),r>.7&&!e.lever&&(e.gear===t.pending?t.pending=null:e.running&&(e.shift(t.pending),t.pending||(t.pending=null)))):e.running?e.gear&&e.v<5?(t.phase==="run"||t.school>=3)&&Zt.gas>.15?r=e.rpm>1700?Math.max(0,Math.min(r,.75)-i*.62):Math.min(1,r+i*.5):e.v<2.5&&(r=Math.min(1,r+i*9)):e.gear&&e.rpmIn(e.gear)<e.s.idle?r=1:r=Math.max(0,Math.min(r,.74)-i*7):r=1,Zt.clutch=r}else{let r=Math.max(zS()?1:0,Zt.clutchT);if(r>=Zt.clutch)Zt.clutch=Math.min(r,Zt.clutch+i*18);else{let a=e.v<4&&e.gear>0&&!Zt.clutchT,o=Zt.clutch>.72?12:a?.95:7;Zt.clutch=Math.max(r,Zt.clutch-i*o)}}t.input.throttle=s,t.input.clutch=Zt.clutch,t.input.starter=Zt.key||ei.has("KeyR")}function mh(i){let t=Ci[i?i.league:0].sky;if(!fe.raceReady||!fe.skies[t]||!fe.cars[rt.cur]||i&&!fe.cars[i.car]){if(dh)return;dh=!0;let l=le(".go");l&&(l.textContent=j("loading")+"\u2026"),Promise.all([fe.race,bo(t),Ys(rt.cur),i&&Ys(i.car)]).then(()=>{dh=!1,Ne!=="race"&&mh(i)},()=>{dh=!1,Be()});return}ys(),Po(rt.sound),Hd();let e=i?i.league:0,n=i?i.dist:402,s=Ci[e].sky+n+uh();s!==_h&&(Se?.scene.remove(Li.group,fh.group),Se?.dispose(),Se=new lh(En,Ci[e].sky,n,{boards:j("boards"),finish:j("finish")},fe.skies[Ci[e].sky]),_h=s,Se.scene.add(Li.group,fh.group),Li.tint.set(Se.S.sun).lerp(new ft("#fff"),.5).multiplyScalar(Se.S.night>.6?.16:1)),Li.clear(),fh.clear();let r=new ta(Xd()),a=re={r:i,dist:n,me:r,phase:"stage",t:0,clock:0,input:{throttle:0,clutch:0,starter:!1,brake:!1},shifts:[],fouls:0,over:!1,foeT:null,myT:null,react:null,school:i?null:0,heatWarn:0,burned:!1,stalls:0,pending:null,intro:0};r.gentle=rt.auto,a.view=new ra(rt.cur,Vn().color,vg,{lod:_e.carLod}),Se.scene.add(a.view.group),a.snd=new Io(r.s.cyl,1,.15),i&&(a.foe=new ta(Mg(i)),a.ai=new ea(a.foe,i.skill),a.foeView=new ra(i.car,i.color,"01 "+"BCDFGHK"[Ii.indexOf(i)%7]+" "+(100+Ii.indexOf(i)*57)+" TZ",{lod:_e.foeLod}),Se.scene.add(a.foeView.group),a.foeSnd=new Io(a.foe.s.cyl,.34,-.6));for(let l of[a.view,a.foeView])l&&(l.castSun(Se.down),Se.S.night>.25&&GS(l));Se.setLights(0),Pi.classList.remove("end"),Ne="race",Wn=!1,Th(),Zt.clutch=Zt.gas=0,Sh(!0),le("#pc b").textContent=j("cl"),le("#pg b").textContent=j("gas"),le("#key span").textContent=j("ignite"),le("#heat span").textContent=j("temp"),le("#rot").textContent=j("rotate"),le("#tl").textContent=n+" "+j("m"),document.querySelector("#track .foe").hidden=!i,le("#pc").style.display=rt.auto?"none":"",Pi.classList.toggle("autoc",rt.auto),le("#msg").className="",matchMedia("(pointer:coarse)").matches&&Pi.classList.add("touch"),a.loading=!0,Pi.classList.add("wait"),le("#wait").textContent=j("loading")+"\u2026",a.view.group.position.set(bn.me,0,a.view.S.len/2),a.foeView?.group.position.set(bn.foe,0,a.foeView.S.len/2);let o=()=>{if(re===a){try{QS()}catch{}a.loading=!1,Pi.classList.remove("wait"),bh=performance.now()}};Promise.race([En.compileAsync(Se.scene,oe),new Promise(l=>setTimeout(l,12e3))]).then(o,o),Be(),Gd(),ni.start({rival:i?.id??"school"})}function GS(i){if(!Fd){let t=document.createElement("canvas");t.width=128,t.height=256;let e=t.getContext("2d");e.filter="blur(7px)";for(let n of[40,88]){let s=e.createRadialGradient(n,235,4,n,150,150);s.addColorStop(0,"rgba(255,240,205,.75)"),s.addColorStop(.5,"rgba(255,235,195,.22)"),s.addColorStop(1,"rgba(255,230,190,0)"),e.fillStyle=s,e.beginPath(),e.moveTo(n-9,250),e.lineTo(n-50,0),e.lineTo(n+50,0),e.lineTo(n+9,250),e.fill()}Fd=new An(t)}{let t=new te(new Ve(5.2,13),new We({map:Fd,transparent:!0,blending:us,depthWrite:!1,opacity:.5*Se.S.night}));t.rotation.x=-Math.PI/2,t.position.set(0,.035,-i.S.len/2-6.3),t.renderOrder=3,i.group.add(t)}i.lights(!0),i.flares=[];for(let[t,e,n]of[[-1,"#fff0d0",1.5],[1,"#ff3018",.7]])for(let s of[-1,1]){let r=new Bs(new ss({map:Xm(),color:e,blending:us,transparent:!0,depthWrite:!1,opacity:.5*Se.S.night}));r.scale.setScalar(n);{let a=t<0?i.S.lampF:i.S.lampR;r.position.set(s*a[0],a[1],t*(i.S.len/2-.02))}r.userData={k:t,o:.55*Se.S.night},r.renderOrder=5,i.body.add(r),i.flares.push(r)}}function Hd(){if(re){re.snd?.stop(),re.foeSnd?.stop();for(let i of[re.view,re.foeView])i&&(Se.scene.remove(i.group),i.dispose());re=null,Wn=!1,le("#coach").className="off",le("#rot").className=""}}function Do(i){i===Wn||!re||(Wn=i,Th(),hh(i),i?ni.pause():ni.resume(),bs.innerHTML=i?`<div class="modal"><div><h2>${j("pause")}</h2>${tn("resume",j("resume"),"go")}${tn("restart",j("restart"))}${tn(re.r?"garage":"skip",j(re.r?"quit":"skip"))}<p class="note">${j(wh?"touchHelp":"keys")}</p></div></div>`:"")}function kn(i,t="",e="",n=1.3){let s=le("#msg");if(s.textContent=j(i),e){let r=document.createElement("small");r.textContent=e.length<12&&j(e)!==e?j(e):j(e),s.append(r)}s.className="on "+t,Mh=n}function Gd(){let i=re,t=le("#coach"),e="",n="";i.school!==null?(e=j("s"+(i.school+1)),n=j("s"+(i.school+1)+"d")):i.phase==="stage"&&!i.me.gear?e=j(rt.auto?"stageAuto":"stage"):(i.phase==="tree"||i.phase==="stage"&&i.me.gear)&&(e=j("ready")),i.me&&!i.me.running&&!i.over&&(e=j("stall"),n=j("stallHelp"));let s=e+n;i.ck!==s&&(i.ck=s,t.className=e?"":"off",t.firstElementChild.textContent=e,t.lastElementChild.textContent=n)}function VS(i,t){let e=i.me;for(let n of e.drain())n.type==="gear"?(Je.shift(),n.from&&n.to>n.from&&(i.pendingShift={from:n.from,to:n.to,rpm:i.preRpm})):n.type==="neutral"?Je.shift():n.type==="grind"?(Je.grind(),kn("grind","bad"),i.shifts.push(0),navigator.vibrate?.(120)):n.type==="stuck"?(Je.bad(),kn("stuck","bad")):n.type==="stall"?(Je.stall(),i.stalls++,kn("stall","bad","stallHelp",2.2),navigator.vibrate?.(200),i.school!==null&&i.school>1&&i.school<7&&(i.school=1)):n.type==="started"?kn("started","good"):n.type==="blocked"&&Mh<=0?(Je.bad(),kn("blocked","bad")):n.type==="burn"?(i.burned=!0,on>i.heatWarn&&(i.heatWarn=on+3,kn("burn","bad"))):n.type==="overrev"&&on>(i.orWarn||0)&&(i.orWarn=on+2,kn("overrev","bad"));if(Zt.clutch>.3&&!i.wasC&&(i.wasC=!0,i.preRpm=e.rpm,i.cT=0),i.wasC&&(i.cT+=t),Zt.clutch<.3){if(i.wasC&&i.pendingShift&&e.running){let n=i.pendingShift.rpm/e.s.shiftRpm,s=n>.93&&n<=1.045&&i.cT<1?2:n<.82?0:1;i.shifts.push(s),kn(s===2?"perfect":n<.93?"early":n>1.045?"late":"good",s===2?"good":"sun",`${ti(i.cT)} ${j("s")}`,.9),s===2&&Je.green()}i.pendingShift=null,i.wasC=!1}!e.running&&Zt.key+ei.has("KeyR")&&on>(i.ckT||0)&&Zt.clutch>.6&&(i.ckT=on+.11,Je.crank())}function WS(i,t){if(i.over)return;let e=i.me,n=e.rpm>e.s.shiftRpm*.93,s=i.school,r=[rt.auto||Zt.clutch>.9,e.gear===1,e.rpm>2500&&e.rpm<4600,e.v>4&&Zt.clutch<.2,n,e.gear===2&&Zt.clutch<.3,e.gear===3&&Zt.clutch<.3][s];if(s===7){(i.end=(i.end||0)+t)>2.2&&XS();return}if(e.x>i.dist){i.school=7;return}e.running&&(i.hold=r?(i.hold||0)+t:0,i.hold>[.35,.05,.5,.1,.02,.1,.1][s]&&(i.school++,i.hold=0,Je.lamp()))}function XS(){re.over=!0,Pi.classList.add("end"),rt.school=!0,wn(),ni.gameOver({}),bs.innerHTML=`<div class="res"><h2 class="win">${j("s8")}</h2><p style="margin-top:.6rem">${j("s8d")}</p><div class="foot">${tn("school",j("again"))}${tn("garage",j("toCareer"),"go")}</div></div>`}function qS(i,t){let e=i.me;HS(t),(i.phase==="fin"||i.school===7)&&(i.input.throttle=0,i.input.clutch=1,i.input.brake=!0);for(let n=0,s=Math.round(t/na);n<s;n++){if(e.step(i.input),i.foe){let r=i.foe.x>i.dist?{throttle:0,clutch:1,brake:i.foe.x>i.dist+40}:i.ai.step(i.phase==="run"||i.phase==="fin");i.foe.step(r)}i.phase==="run"&&(i.clock+=na,i.react===null&&e.x>.15&&(i.react=i.clock),i.foe&&i.foeT===null&&i.foe.x>=i.dist&&(i.foeT=i.clock),i.myT===null&&e.x>=i.dist&&(i.myT=i.clock,i.trap=e.kmh))}if(i.foe?.drain(),i.t+=t,VS(i,t),i.school!==null){i.clock=0,WS(i,t),Gd();return}if(i.phase==="stage")e.gear===1&&e.running&&e.v<.1&&(rt.auto||Zt.clutch>.5)?(i.phase="tree",i.t=0,i.lamp=0,i.wait=2.5+Math.random()*.8):e.x>.4&&ug(i);else if(i.phase==="tree"){let n=Math.min(3,Math.floor(i.t/.75));n!==i.lamp&&(i.lamp=n,Se.setLights(n),n&&Je.lamp()),e.x>.4?ug(i):i.t>i.wait&&(i.phase="run",i.clock=0,Se.setLights(4),Je.green(),kn("go","good","",.8))}else if(i.phase==="run")if(i.myT!==null){i.phase="fin",i.t=0;let n=i.foeT===null;kn(n?"win":"lose",n?"good":"bad","",2),n?Je.win():Je.lose()}else i.foeT!==null&&i.clock>i.foeT+25&&(i.phase="fin",i.t=0,kn("lose","bad"));else i.phase==="fin"&&i.t>2.1&&!i.over&&$S(i);Gd()}function ug(i){if(Je.bad(),i.fouls++){kn("falseStart2","bad","",2),i.phase="fin",i.t=0,i.dq=!0;return}kn("falseStart","bad","",2),i.phase="stage",i.me.reset(),Zt.clutch=0,i.foe.reset(),i.ai=new ea(i.foe,i.r.skill),Se.setLights(0)}function $S(i){i.over=!0,Pi.classList.add("end");let t=i.r,e=!i.dq&&i.myT!==null&&(i.foeT===null||i.myT<i.foeT),n=!rt.beaten.includes(t.id),s=i.shifts.filter(p=>p===2).length,r=Uo(rt.cur,Vn().parts,Vn().tune,Vn().health,t.dist,.8),a=i.dq?0:Ed(t,e,n)*(1+(e?s*.03:0))*(rt.auto?.7:1);a=Math.round(a/50)*50,rt.cash+=a;let o=Vn().health;for(let p of["engine","gearbox","clutch"])o[p]=Math.max(.3,o[p]-Math.min(.35,i.me.damage[p]));e&&n&&rt.beaten.push(t.id);let l=rt.cur+t.dist;i.myT&&!i.dq&&(!rt.best[l]||i.myT<rt.best[l])&&(rt.best[l]=+i.myT.toFixed(3)),wn();let c=rt.beaten.length===Ii.length;ni.gameOver(e?{score:rt.beaten.length}:{}),a&&setTimeout(Je.cash,300);let h=i.stalls?"tipStall":i.burned?"tipHeat":!e&&i.shifts.length&&s<i.shifts.length/2?"tipShift":!e&&!i.dq&&i.myT<r+.6?"tipPower":"",f=i.myT!==null&&i.foeT!==null?ti(Math.abs(i.myT-i.foeT)):null,u=(p,v)=>`<tr><td>${p}</td><td>${v}</td></tr>`,d=Eh();bs.innerHTML=`<div class="res"><h2 class="${e?"win":"lose"}">${j(e?"win":"lose")}</h2>${e&&n&&t.boss?`<p><b>${c?j("champion"):`${j("leagueUp")}: ${j(Ci[t.league].id)}`}</b></p>`:""}<table class="tab" style="margin-top:.8rem">${i.myT?u(j("time"),ti(i.myT,3)+" "+j("s")):""}${f?u(j("gap"),f+" "+j("s")):""}${i.myT?u(j("react"),ti(i.react??0,3)+" "+j("s"))+u(j("trap"),Math.round(i.trap)+" "+j("kmh"))+u(j("shifts"),`${s} / ${i.shifts.length}`)+u(j("best"),ti(rt.best[l],3)+" "+j("s")):""}${u(j("earned"),Ms(a))}</table>${h?`<div class="tip">${j(h)}</div>`:""}<div class="foot">${tn("garage",j("garage"))}${tn("restart",j("again"),e&&n&&d?"":"go")}${e&&d&&qd(d)?tn("next",j("next"),n?"go":""):""}</div></div>`}function YS(i){let t=dg.canvas,e=t.width/2,n=dg,s=Math.ceil((i.s.redline+500)/1e3)*1e3,r=l=>Math.PI*(.75+1.5*(l/s));Od+=(i.rpm-Od)*.5,n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e*2,e*2),n.translate(e,e),n.fillStyle="#f7f1e2",n.beginPath(),n.arc(0,0,e*.97,0,7),n.fill(),n.lineWidth=e*.05,n.strokeStyle="#1b1a17",n.stroke();let a=(l,c,h,f=.1,u=.84)=>{n.beginPath(),n.arc(0,0,e*u,r(l),r(c)),n.lineWidth=e*f,n.strokeStyle=h,n.stroke()};a(i.s.redline*.99,s,"#d8321f"),a(i.s.shiftRpm*.93,Math.min(i.s.shiftRpm*1.045,i.s.redline*.99),"#19a05f"),i.v<3&&a(2500,4e3,"#f5b51b",.05,.79),n.fillStyle="#1b1a17",n.strokeStyle="#1b1a17",n.textAlign="center",n.textBaseline="middle";for(let l=0;l<=s;l+=500){let c=r(l),h=l%1e3===0,f=Math.cos(c),u=Math.sin(c);n.lineWidth=e*(h?.028:.014),n.beginPath(),n.moveTo(f*e*.89,u*e*.89),n.lineTo(f*e*(h?.77:.82),u*e*(h?.77:.82)),n.stroke(),h&&(n.font=`700 ${e*.145}px "Unbounded Variable"`,n.fillText(l/1e3,f*e*.63,u*e*.63))}n.font=`800 ${e*.3}px "Unbounded Variable"`,n.fillText(Math.round(i.kmh),0,e*.5),n.font=`600 ${e*.1}px "Golos Text Variable"`,n.fillText(j("kmh"),0,e*.72);let o=r(Math.min(Od,s));n.save(),n.rotate(o),n.fillStyle="#d8321f",n.beginPath(),n.moveTo(-e*.16,-e*.028),n.lineTo(e*.8,-e*.01),n.lineTo(e*.8,e*.01),n.lineTo(-e*.16,e*.028),n.fill(),n.restore(),n.fillStyle="#1b1a17",n.beginPath(),n.arc(0,0,e*.19,0,7),n.fill(),n.fillStyle=i.lever?"#f5b51b":"#fff",n.font=`800 ${e*.22}px "Unbounded Variable"`,n.fillText(i.gear||"N",0,e*.012)}function Sh(i){if(i){let a=re.me.s.ratios.length,o=a>4?3:2;Es.innerHTML=`<svg viewBox="0 0 70 68"><rect x="0" y="0" width="70" height="68" rx="7" fill="#10181ab8"/><g stroke="#8c9699" stroke-width="5" stroke-linecap="round"><path d="M12 34H58"/>${[0,1,2].slice(0,o).map(l=>`<path d="M${12+l*23} 12V${l*2+2<=a?56:34}"/>`).join("")}</g><circle class="knob" r="10" fill="#d8321f" stroke="#fff" stroke-width="1.5"/>${Array.from({length:a},(l,c)=>{let[h,f]=hg(c+1);return`<text x="${h}" y="${f}">${c+1}</text>`}).join("")}</svg>`}let t=re.me,e=t.lever?t.lever.to:t.gear,n=Es.querySelector(".knob"),[s,r]=hg(e);(Sh.g!==e||i)&&(Sh.g=e,n.setAttribute("cx",s),n.setAttribute("cy",r))}function ZS(i){let t=i.me;YS(t),Sh(),le("#pc").style.setProperty("--p",Zt.clutch),le("#pg").style.setProperty("--p",Zt.gas),document.querySelector("#track .me").style.left=gn(t.x/i.dist,0,1)*100+"%",i.foe&&(document.querySelector("#track .foe").style.left=gn(i.foe.x/i.dist,0,1)*100+"%"),le("#clock").textContent=i.school!==null?"":ti(i.myT??i.clock,2);let e=le("#heat i");e.style.width=gn(t.temp,0,1)*100+"%",e.style.background=t.temp>.75?"#ff4b33":"",No.hidden=t.running||i.over,le("#rot").className=i.intro<4.2&&!i.over?"on":""}function fg(i,t,e,n,s){let r=-t.x,a=s.S,o=a.len,l=t.s.drive==="R",c=r+(l?a.axle[1]:a.axle[0]),h=a.w/2-a.tw,f=e>0?"m":"f";for(let d of[-1,1])t.spin>.12&&Math.random()<n*46*t.spin&&Li.emit(e+d*h,.16,c+.3,{vz:1.8+t.v*.3,a:.2+.42*t.spin,s:.42,d:1.9,g:4.2,w:1.5}),fh.mark(f+d,e+d*h,c,a.tw*.42,t.v>.3?Math.min(.75,t.spin*1.1):0);t.temp>.8&&Math.random()<n*22&&Li.emit(e,.3,r+1,{c:"#77777c",a:.5,s:.35});let u=[e+a.w*.28,.3,r+o+.05];if(t.running&&t.v<6&&Math.random()<n*9&&Li.emit(...u,{a:.1+.12*t.thr,s:.14,vz:1.4,d:.9,w:.3}),t.lever&&!s.wasL)for(let d=0;d<4;d++)Li.emit(...u,{c:"#5b5b60",a:.34,s:.16,vz:1.2+t.v*.55+d*.5,d:.7,w:.5});s.wasL=!!t.lever,_e.haze&&t.v>14&&Math.random()<n*t.v*.32&&Li.emit(e+(Math.random()<.5?-1:1)*(a.w/2+.1),.06,r+o,{c:"#a89a80",a:.1+t.v*.0022,s:.4,vz:t.v*.35,d:1.3,g:5,w:1.6})}function KS(i,t,e,n,s,r,a){let o=JS[xh],l=e+r/2,c=bn.me,h=50,f=!1,u=14,d=.17,p=n.spin*.018+(s/70)**2*.022;if(ph=!1,i.intro<4.2&&(i.intro+=t*(Zt.gas>.1||Zt.clutch>.3||n.gear||i.phase!=="stage"?5:1)),i.phase==="fin")if(d=0,p=0,i.finA=(i.finA??0)+t,!(i.myT!==null&&i.finA>.12))mn.copy(ae.p),Ss.set(c,.7,l),u=30;else if(i.finA<1.25)mn.set(5,.85,-i.dist-13),Ss.set(c*.6,.75,l),f=ae.key!=="line",ae.key="line",h=gn(1500/(Math.abs(l-mn.z)+20),26,58),u=40;else{f=ae.key!=="orbit",ae.key="orbit";let S=i.finA-1.25,R=a?-.22-Math.min(S*.05,.4):-2.62+Math.min(S,14)*.012,E=a?5.5:7;mn.set(gn(c-Math.sin(R)*E,-4.9,5.2),a?.85+Math.min(1,S*.1):1.9,l-Math.cos(R)*E),Ss.set(c,.62,l),h=40,u=22}else if(i.intro<4.2&&o!=="x"){let y=mg(gn(i.intro/2.6,0,1)),T=mg(gn((i.intro-2.6)/1.6,0,1));f=i.intro<=t*6&&ae.key!=="intro",ae.key="intro";let S=i.foe?-3.9+y*8.4:4.6;if(mn.set(S,.75+y*.75,e-4.6+y*1.2),Ss.set(i.foe?-1.6+y*3:c,.72,e+1.2),h=40+T*10,gg(oa,pg,o==="cine"?"chase":o,e,l,n,s,r),T>0){let R=Math.atan2(mn.x-c,mn.z-l),E=Math.atan2(oa.x-c,oa.z-l),_=Math.hypot(mn.x-c,mn.z-l),x=Math.hypot(oa.x-c,oa.z-l),A=E-R;A>0&&(A-=6.2832),A<-6.2832&&(A+=6.2832),Math.abs(A)>Math.PI&&(A+=A<0?6.2832:-6.2832);let w=R+A*T,P=_+(x-_)*T;mn.set(gn(c+Math.sin(w)*P,-5,5.2),mn.y+(oa.y-mn.y)*T,l+Math.cos(w)*P),Ss.lerp(pg,T)}d=.17*T,u=30}else{let y=ae.key;ae.key=o,h=gg(mn,Ss,o,e,l,n,s,r),ph=o==="hood",o==="cine"?(f=ae.shot!==ae.was,ae.was=ae.shot,d=.06,u=30,p*=.6):o==="side"?(d=.08,u=9):o==="hood"&&(u=60),y!==o&&y!=="intro"&&(f=!0)}let v=e-(ae.z??e),g=ae.key==="line"||ae.key==="cine"&&ae.fixed;ae.z=e,Math.abs(v)>6&&(f=!0),g||(ae.p.z+=v),ae.l.z+=v,f||Wn?(ae.p.copy(mn),ae.l.copy(Ss)):(ae.p.lerp(mn,1-Math.exp(-t*u)),ae.l.lerp(Ss,1-Math.exp(-t*(u+6)))),g&&ae.p.copy(mn),ae.vy=f?d:(ae.vy??d)+(d-(ae.vy??d))*(1-Math.exp(-t*8)),wg=ae.vy;let m=(y,T)=>Math.sin(on*y)*.6+Math.sin(on*T+1.7)*.4;return oe.position.copy(ae.p),Wn||(oe.position.x+=m(47,71)*p,oe.position.y=Math.max(.25,oe.position.y+m(59,83)*p)),oe.lookAt(ae.l),ph&&(oe.rotation.z+=i.view.body.rotation.z),ae.f=f?h:(ae.f??h)+(h-(ae.f??h))*(1-Math.exp(-t*9))}function gg(i,t,e,n,s,r,a,o){let l=bn.me,c=Math.min(16,a*.26),h=Math.min(1,a/45);if(ae.fixed=!1,e==="hood")return i.set(l,1.12+re.view.body.rotation.x*1.6,n+o*.2),t.set(l*.8,.9+re.view.body.rotation.x*12,n-30),62+c;if(e==="far")return i.set(l+.35,3.4,n+o+7.4+r.a*.05),t.set(l-1.35,.75,n-9),50+c;if(e==="side")return i.set(5.35,1,s-1.9-h*.7),t.set(l-1.1,.72,s-.5+h*.3),66+c*.4;if(e==="cine"){let f=Math.floor((r.x+12)/58),u=f%4;if(ae.shot=f,r.x<14)return i.set(l+2.5,.55,n+o+2.3),t.set(l-.9,.85,n-4),52+c;if(u===0||u===2){ae.fixed=!0;let d=u?-1:1,p=-(f*58-12+40);return i.set(d*5.2,u?2.6:.7,p),t.set(l*.8,.7,s),gn(1150/(Math.abs(s-p)+14),22,62)}return u===1?(i.set(l+1.9,.5,n+o+2.1),t.set(l-.7,.8,n-6),56+c):(i.set(.05,1.25,n-5.4),t.set(l-.5,.7,n+3),46+c*.6)}return i.set(l+.4,1.85-h*.25,n+o+4.5-h*.7+r.a*.06),t.set(l-1.3,.78,n-9),50+c}function jS(i){let t=Ne==="garage"?ji:Ne,e=_g[t]??_g.title,n=qe,s=n.view?.S.len??4,r=Hn<Gn;n.k!==t&&(n.k=t,n.to=1,n.hold=0,n.sway=0);let a=1-Math.exp(-i*2.6);if(da===null&&!(n.hold>on)){n.sway=(n.sway??0)+i;let p=e[0]+Math.sin(n.sway*.16)*.5-n.angle;p=Math.atan2(Math.sin(p),Math.cos(p)),n.angle+=p*a,n.h+=(e[1]-n.h)*a,n.zoom+=(e[2]-n.zoom)*a}let o=(3.1+s*.72)*n.zoom*(r?1.45:1.1),l=n.angle,c=r?0:Ne==="title"?-.2:.235,h=r?Ne==="title"?.12:.2:-.02;n.vx=(n.vx??c)+(c-(n.vx??c))*a*1.5,n.vy=(n.vy??h)+(h-(n.vy??h))*a*1.5;let f=Math.sin(l)*o,u=-Math.cos(l)*o,d=Math.min(1,(ch[0]-.4)/Math.abs(f),(ch[2]-.4)/Math.abs(u));oe.fov=gn(2*Math.atan(Math.tan((r?31:19)*Math.PI/180)*(1+(1-d)*.75)/d)*180/Math.PI,20,r?88:70),oe.setViewOffset(Hn,Gn,Hn*n.vx,Gn*n.vy,Hn,Gn),oe.position.set(-f*d,n.h,-u*d),oe.lookAt(0,e[3],0),oe.updateProjectionMatrix()}function QS(){Se.scene.traverse(i=>{for(let t of[i.material].flat())if(t)for(let e of["map","lightMap","normalMap","aoMap","emissiveMap"])t[e]?.image&&En.initTexture(t[e])}),Se.update(oe,-1,on,"wait"),En.render(Se.scene,oe)}function Rg(i){requestAnimationFrame(Rg);let t=Math.max(0,Math.min(.1,(i-bh)/1e3));if(bh=i,on+=t,Ne==="race"&&re?.loading)return;if(Ne==="race"&&re){let n=re;if(!Wn){for(Bd+=t;Bd>=.004;)if(qS(n,.004),Bd-=.004,!re)return;Mh-=t,Mh<=0&&le("#msg").classList.remove("on"),n.view.group.position.set(bn.me,0,n.view.S.len/2-n.me.x),n.me.lugging=n.me.gear&&Zt.clutch<.3&&n.me.rpm<1300&&n.me.running?1:0,n.view.update(n.me,t,on,n.phase==="fin"&&n.me.v>.3?1:0),n.snd.update(n.me),fg(n,n.me,bn.me,t,n.view),n.foe&&(n.foeView.group.position.set(bn.foe,0,n.foeView.S.len/2-n.foe.x),n.foeView.update(n.foe,t,on,n.foe.x>n.dist+40&&n.foe.v>.3?1:0),n.foeSnd.vol=.4/(1+Math.abs(n.foe.x-n.me.x)*.06),n.foeSnd.update(n.foe),fg(n,n.foe,bn.foe,t,n.foeView)),Li.update(t),ZS(n)}let s=-n.me.x,r=n.me,a=r.v,o=n.view.S.len,l=n.myT!==null&&(n.foeT===null||n.myT<n.foeT)&&!n.dq;n.view.sunShade(Se.S.night>.6?0:Se.sunAt(bn.me,s)),n.foeView&&n.foeView.sunShade(Se.S.night>.6?0:Se.sunAt(bn.foe,-n.foe.x));let c=KS(n,Wn?0:t,s,r,a,o,l),h=Hn<Gn;oe.setViewOffset(Hn,Gn,n.over&&!h?Hn*.2:0,(wg+(h?n.over?.22:.1:0))*Gn,Hn,Gn);let f=c+(Hn<Gn?24:0);Math.abs(oe.fov-f)>.02&&(oe.fov=f,oe.updateProjectionMatrix()),Ki&&(oe.clearViewOffset(),oe.position.set(...Ki.p),oe.lookAt(...Ki.l),oe.fov=Ki.f,oe.updateProjectionMatrix()),n.view.body.visible=!ph;for(let d of[n.view,n.foeView])if(d?.flares)for(let p of d.flares){let v=(oe.position.z-(d.group.position.z+p.position.z))*p.userData.k,g=Math.hypot(oe.position.x-d.group.position.x,v)||1;p.material.opacity=p.userData.o*gn(v/g,0,1)**2}if(n.foeView){let d=Math.abs(oe.position.z-n.foeView.group.position.z),p=_e.carLod,v=_e.key==="high"?24:13;n.foeView.setLod(d<9?p:d>v?2:d>11&&n.foeView.lodK!==2||d<v-2&&n.foeView.lodK===2?1:n.foeView.lodK)}let u=n.phase==="fin"?l?"win":"lose":n.phase==="run"?n.clock<3.5?"start":"run":"wait";Se.update(oe,s-1,on,u,t),En.toneMappingExposure=Se.S.exp,En.render(Se.scene,oe)}else jS(t),Ki&&(oe.clearViewOffset(),oe.position.set(...Ki.p),oe.lookAt(...Ki.l),oe.fov=Ki.f,oe.updateProjectionMatrix()),qe.update(oe,on,t),En.toneMappingExposure=1.75,En.render(qe.scene,oe);if(document.hidden||window.__g?.noAdapt||on<5){ca=0;return}if(nr+=(t-nr)*.04,nr<.0192){ca=Math.max(0,ca-t);return}if((ca+=t)<2)return;ca=0;let e=wh?ha()*.62:Math.min(ha(),Math.max(ha()*.62,.93));if(gh.length===2&&nr>gh[0]*.93){ws=ha(),Vd=!0,ir();return}!Vd&&ws>e+.01&&(gh.push(nr),ws=Math.max(e,ws*.88),nr=.0167,ir())}var le,gn,bs,Pi,ni,Wd,rt,re,Wn,xg,wn,RS,wh,En,oe,ha,ws,Hn,Gn,Nd,qe,Li,fh,Ne,ji,Se,_h,on,ua,er,xh,Vn,Xd,Ud,Uo,CS,vg,cg,Eh,qd,tn,IS,OS,la,Mg,fa,vh,bg,zd,da,wg,ph,ei,Zt,zS,kS,Th,No,Es,yh,kd,hg,dh,Fd,Mh,Ki,dg,Od,JS,ae,Ag,oa,pg,mg,_g,gh,Vd,bh,Bd,ca,nr,mn,Ss,Cg=nn(()=>{Qn();xd();km();Ym();Zm();Td();$s();_s();eg();ag();lg();le=i=>document.querySelector(i),gn=(i,t,e)=>Math.min(e,Math.max(t,i)),bs=le("#ui"),Pi=le("#hud"),ni=window.TezcodeSdk.createGameSdk({storageKey:"matizchi.progress",onSaveRequest:()=>wn(),onStateChange:i=>{i==="paused"&&re&&!re.over&&!Wn&&Do(!0)}}),Wd=()=>({cash:zm,cur:"matiz",cars:{matiz:{parts:sh(),tune:0,color:To[0],health:{engine:1,gearbox:1,clutch:1}}},beaten:[],best:{},sound:!0,auto:!1,school:!1,lang:null,shellLang:null,gfx:null}),rt=Wd(),re=null,Wn=!1,xg=()=>{let i=ni.loadProgress({schemaVersion:1});i.ok&&i.data?.cars?.[i.data.cur]&&(rt={...Wd(),...i.data})},wn=()=>ni.saveProgress(rt,1);xg();RS=()=>{let i=ni.platformLanguage;if(rt.lang&&rt.shellLang===i)return rt.lang;let t=i??new URLSearchParams(location.search).get("lang")??navigator.language.split("-")[0];return Qs.includes(t)?t:"uz"};Ld(RS());wh=matchMedia("(pointer:coarse)").matches;rt.gfx??=_m();fd(rt.gfx);try{En=new Wc({canvas:le("#gl"),antialias:/[?&]debug\b.*[?&]aa=1/.test(location.search)||wh||rt.gfx==="high",stencil:!0,powerPreference:"high-performance"})}catch{throw bs.innerHTML=`<div class="title"><h1>Matizchi</h1><p>${j("noGl")}</p></div>`,ni.ready(),new Error("no webgl")}En.toneMapping=ao;oe=new vn(50,16/9,.1,1200),ha=()=>Math.min(devicePixelRatio||1,wh?_e.touchRatio:_e.maxRatio),ws=ha(),Hn=0,Gn=0,Nd=10;addEventListener("resize",ir);addEventListener("orientationchange",()=>{for(let i of[120,500])setTimeout(ir,i)});ir();le("#gl").addEventListener("webglcontextlost",i=>{i.preventDefault();let t="matizchi.lost",e=()=>{try{if(Date.now()-(sessionStorage.getItem(t)||0)<3e4)return;sessionStorage.setItem(t,Date.now())}catch{return}location.reload()};document.hidden?document.addEventListener("visibilitychange",e,{once:!0}):e()});qe=new Ao(En),Li=new rh,fh=new ah,Ne="title",ji="career",Se=null,_h="",on=0,ua=!1,er=null,xh=0,Vn=()=>rt.cars[rt.cur],Xd=(i=rt.cur)=>ia(i,rt.cars[i]?.parts,rt.cars[i]?.tune,rt.cars[i]?.health),Ud=new Map,Uo=(i,t,e,n,s=402,r=.8)=>{let a=JSON.stringify([i,t,e,n,s,r]);return Ud.has(a)||Ud.set(a,Bm(ia(i,t,e,n),s,r).t),Ud.get(a)},CS=i=>{let t=Vn();return Uo(rt.cur,t.parts,t.tune,t.health,i)},vg="01 A 777 AA",cg="";Eh=()=>Ii.find(i=>!rt.beaten.includes(i.id));fe.race.then(()=>bo(Ci[Eh()?.league??0].sky)).then(async()=>{for(let i of Pm)await Ys(i)}).catch(()=>{});qd=i=>{let t=Ii.indexOf(i);return t===0||rt.beaten.includes(Ii[t-1].id)},tn=(i,t,e="",n="",s=!1)=>`<button class="btn ${e}" data-act="${i}" data-arg="${n}" ${s?"disabled":""}>${t}</button>`,IS=()=>`<div class="langs">${Qs.map(i=>`<button data-act="lang" data-arg="${i}" class="${i===uh()?"on":""}">${i.toUpperCase()}</button>`).join("")}</div>`;OS=()=>`<div class="f"><label>${j("pedal")}</label><div class="seg"><button data-act="auto" data-arg="" class="${rt.auto?"":"on"}">${j("manual")}</button><button data-act="auto" data-arg="1" class="${rt.auto?"on":""}">${j("auto")}</button></div><p class="note">${j("autoNote")}</p></div>
  <div class="f"><label>${j("gfx")}</label><div class="seg">${["low","medium","high"].map(i=>`<button data-act="gfx" data-arg="${i}" class="${rt.gfx===i?"on":""}">${j(i)}</button>`).join("")}</div><p class="note">${j("gfxNote")}</p></div>
  <div class="f"><label>${j("sound")}</label><div class="seg"><button data-act="sound" data-arg="1" class="${rt.sound?"on":""}">${j("on")}</button><button data-act="sound" data-arg="" class="${rt.sound?"":"on"}">${j("off")}</button></div></div>
  <div class="f"><label>${j("lang")}</label><div class="seg">${Qs.map(i=>`<button data-act="lang" data-arg="${i}" class="${i===uh()?"on":""}">${{uz:"O\u02BBzbekcha",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",en:"English"}[i]}</button>`).join("")}</div></div>
  <div class="f">${tn("reset",j(ua?"sure":"reset"),ua?"go":"")}</div>`,la=null,Mg=i=>ia(i.car,i.parts,i.tune);fa={garage(){Hd(),er=null,Ne="garage",gi(),Be()},tab(i){ji=i,ua=!1,er&&(er=null,gi()),Be()},lang(i){Ld(i),rt.lang=i,rt.shellLang=ni.platformLanguage,_h="",wn(),Be()},sound(i){rt.sound=!!i,Po(rt.sound),wn(),Be()},gfx(i){rt.gfx=i,fd(i),_h="",ws=ha(),gh=[],Vd=!1,ca=0,nr=.016;{let t=qe;t.view?.dispose(),t.dispose(),qe=new Ao(En)}gi(),ir(),wn(),Be()},auto(i){rt.auto=!!i,wn(),Be()},reset(){if(!ua){ua=!0,Be();return}let i={lang:rt.lang,shellLang:rt.shellLang,sound:rt.sound,gfx:rt.gfx};rt={...Wd(),...i},ua=!1,wn(),ji="career",Ne="title",gi(),Be()},part(i){let t=Vn(),e=bd(rt.cur,i,t.parts[i]);t.parts[i]>2||e>rt.cash||(rt.cash-=e,t.parts[i]++,i==="clutch"&&(t.health.clutch=1),Je.wrench(),wn(),Be())},look(i){er=i,gi(i),Be()},sit(i){rt.cur=i,er=null,wn(),gi(),Be()},buycar(i){let t=vs[i];rt.cars[i]||t.price>rt.cash||(rt.cash-=t.price,rt.cars[i]={parts:sh(),tune:0,color:To[1],health:{engine:1,gearbox:1,clutch:1}},rt.cur=i,er=null,Je.cash(),wn(),gi(),Be())},final(i){Vn().tune=+i,wn(),Be()},color(i){Vn().color=i,qe.setColor(i),qe.view&&(qe.view.col=i),wn(),Be()},repair(){let i=yg();i>rt.cash||(rt.cash-=i,Vn().health={engine:1,gearbox:1,clutch:1},Je.wrench(),wn(),Be())},rival(i){la=Ii.find(t=>t.id===i),qd(la)&&(Ne="rival",gi(la.car,la.color),Be())},start(){mh(la)},school(){mh(null)},pause(){Ne==="race"&&!re.over&&Do(!Wn)},resume(){Do(!1)},restart(){Do(!1),mh(re.r)},next(){Hd(),fa.rival(Eh().id)},cam(){xh=(xh+1)%5},skip(){rt.school=!0,wn(),ji="career",fa.garage()}};vh=new Map,bg=-1e4;document.addEventListener("pointerdown",i=>{if(i.pointerType==="mouse")return;let t=i.target.closest?.("[data-act]");t&&vh.set(i.pointerId,{b:t,x:i.clientX,y:i.clientY})});document.addEventListener("pointerup",i=>{let t=vh.get(i.pointerId);t&&(vh.delete(i.pointerId),!(Math.hypot(i.clientX-t.x,i.clientY-t.y)>24)&&(bg=performance.now(),Sg(t.b)))});document.addEventListener("pointercancel",i=>vh.delete(i.pointerId));document.addEventListener("touchend",()=>{try{ys()}catch{}},{passive:!0});document.addEventListener("click",i=>{i.detail&&performance.now()-bg<700||Sg(i.target.closest("[data-act]"))});for(let i of["gesturestart","dblclick"])document.addEventListener(i,t=>t.preventDefault());zd=0,da=null,wg=0,ph=!1;le("#gl").addEventListener("pointerdown",i=>{da=i.clientX,zd=i.clientY});addEventListener("pointermove",i=>{da!==null&&Ne!=="race"&&(qe.angle+=(i.clientX-da)*.008,da=i.clientX,qe.h=gn(qe.h+(i.clientY-zd)*.008,.35,3),zd=i.clientY,qe.hold=on+6)});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{da=null});le("#gl").addEventListener("wheel",i=>{Ne!=="race"&&(qe.zoom=gn(qe.zoom*(1+i.deltaY*8e-4),.62,1.15),qe.hold=on+6)},{passive:!0});ei=new Set,Zt={clutchT:0,gasT:0,clutch:0,gas:0,key:!1},zS=()=>ei.has("Space")||ei.has("KeyS")||ei.has("ShiftLeft")||ei.has("ShiftRight"),kS=()=>ei.has("KeyW")||ei.has("ArrowUp");addEventListener("keydown",i=>{if(Ne!=="race"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat))return;if(i.code==="Escape")return fa.pause();if(Wn||re.over)return;Pi.classList.remove("touch"),ei.add(i.code),ys();let t=re.pending??re.me.lever?.to??re.me.gear,e=/^(?:Digit|Numpad)(\d)$/.exec(i.code);e?Lo(+e[1]):i.code==="KeyE"||i.code==="ArrowRight"?Lo(t+1):i.code==="KeyQ"||i.code==="ArrowLeft"?Lo(Math.max(0,t-1)):i.code==="KeyN"?Lo(0):i.code==="KeyC"&&fa.cam()});addEventListener("keyup",i=>ei.delete(i.code));Th=()=>{ei.clear(),Zt.clutchT=Zt.gasT=0,Zt.key=!1};addEventListener("blur",Th);Eg(le("#pc"),i=>{Zt.clutchT=i});Eg(le("#pg"),i=>{Zt.gasT=i});No=le("#key");No.addEventListener("pointerdown",i=>{i.preventDefault(),ys(),Zt.key=!0,No.setPointerCapture(i.pointerId)});for(let i of["pointerup","pointercancel","lostpointercapture"])No.addEventListener(i,()=>{Zt.key=!1});Es=le("#gate"),yh=null,kd=null,hg=i=>i?[12+23*(i-1>>1),i%2?12:56]:[35,34];Es.addEventListener("pointerdown",i=>{!re||re.over||Wn||(i.preventDefault(),ys(),yh=i.pointerId,kd=null,Es.setPointerCapture(yh),Tg(i))});Es.addEventListener("pointermove",i=>{i.pointerId===yh&&Tg(i)});for(let i of["pointerup","pointercancel"])Es.addEventListener(i,()=>{yh=null});for(let i of[le("#pc"),le("#pg"),No,Es])i.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());dh=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(Th(),re&&!re.over?Do(!0):hh(!0)):Wn||hh(!1)});Mh=0,Ki=null;dg=le("#tach").getContext("2d"),Od=0;JS=["chase","cine","side","hood","far"],ae={p:new U,l:new U,key:"",shot:-1},Ag=U,oa=new Ag,pg=new Ag,mg=i=>i*i*(3-2*i);_g={title:[.72,1.25,1,.6],career:[.62,1.3,1,.6],parts:[1,.9,.9,.55],cars:[.8,1.15,1.02,.6],tune:[2.45,1.35,.94,.62],settings:[.5,1.7,1.06,.6],rival:[-.6,1,.94,.6]};gh=[],Vd=!1,bh=performance.now(),Bd=0,ca=0,nr=.0167,mn=new U,Ss=new U;gi();Be();Po(rt.sound);ni.autoPause(document);addEventListener("storage",()=>{re||(xg(),Ne==="garage"&&(gi(),Be()))});document.fonts?.load('800 20px "Unbounded Variable"',"\u0424\u0424").catch(()=>{});document.fonts?.load('800 20px "Unbounded Variable"',"FM").catch(()=>{});requestAnimationFrame(i=>{bh=i,Rg(i),ni.ready()});/[?&]debug\b/.test(location.search)&&(window.__g={get ready(){return!!fe.raceReady},cam:i=>{Ki=i},get S(){return rt},set S(i){rt=i},get race(){return re},acts:fa,inp:Zt,keys:ei,renderer:En,get ratio(){return ws},set ratio(i){ws=i,ir()},get mode(){return Ne},camMode:i=>{xh=i},get world(){return Se},get garage(){return qe}})});_s();nh();var eb=document.querySelector("#load i"),nb=0,$d=[Ys("matiz"),Om(),Im(),document.fonts.load('800 20px "Unbounded Variable"',"F\u0424")];for(let i of $d)i.then(()=>{eb.style.width=++nb/$d.length*100+"%"},()=>{});var ib=async()=>{try{await Promise.all($d)}catch(i){let t=document.querySelector("#load span");throw t.innerHTML='Yuklanmadi. / \u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u043E\u0441\u044C. / Failed to load. <button onclick="location.reload()">\u21BB</button>',window.TezcodeSdk?.createGameSdk({storageKey:"matizchi.progress"}).ready(),i}fe.race=Promise.all([Cm(),bo("day")]).then(()=>{fe.raceReady=!0}),fe.race.catch(()=>{}),await Promise.resolve().then(()=>(Cg(),tb)),document.querySelector("#load").remove()};ib();})();
