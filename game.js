(()=>{var Ye=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};function Tg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function um(){let i=Jr("canvas");return i.style.display="block",i}function no(...i){let t="THREE."+i.shift();Kr?Kr("log",t,...i):console.log(t,...i)}function dm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=dm(i);let t="THREE."+i.shift();if(Kr)Kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=dm(i);let t="THREE."+i.shift();if(Kr)Kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in qf||(qf[t]=!0,Vt(...i))}function fm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function Cg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ig(i,t,e){return i!==t?(e-i)/(t-i):0}function Ka(i,t,e){return(1-e)*i+e*t}function Pg(i,t,e,n){return Ka(i,t,1-Math.exp(-e*n))}function Lg(i,t=1){return t-Math.abs(vd(i,t*2)-t)}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fg(i,t){return i+Math.random()*(t-i)}function Og(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&($f=i);let t=$f+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zg(i){return i*Ja}function kg(i){return i*jr}function Hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Wg(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}function pu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function bu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ks.fromArray(i,r);let o=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function vl(i,t,e,n,s,r){kr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xa.x=r*kr.x-s*kr.y,Xa.y=s*kr.x+r*kr.y):Xa.copy(kr),i.copy(t),i.x+=Xa.x,i.y+=Xa.y,i.applyMatrix4(gm)}function ox(i,t,e,n,s,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Cs,o),l===null)return null;Il.copy(o),Il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Il);return c<e.near||c>e.far?null:{distance:c,point:Il.clone(),object:i}}function Pl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Sl),i.getVertexAttribute("position",l,wl),i.getVertexAttribute("position",c,El);let h=ox(i,t,e,n,Sl,wl,El,fp);if(h){let d=new F;ea.getBarycoord(fp,Sl,wl,El,d),s&&(i.getVertexAttribute("uv",o,Tl),i.getVertexAttribute("uv",l,Al),i.getVertexAttribute("uv",c,Rl),h.uv=new st().addScaledVector(Tl,d.x).addScaledVector(Al,d.y).addScaledVector(Rl,d.z)),r&&(i.getVertexAttribute("uv1",o,Tl),i.getVertexAttribute("uv1",l,Al),i.getVertexAttribute("uv1",c,Rl),h.uv1=new st().addScaledVector(Tl,d.x).addScaledVector(Al,d.y).addScaledVector(Rl,d.z)),a&&(i.getVertexAttribute("normal",o,hp),i.getVertexAttribute("normal",l,up),i.getVertexAttribute("normal",c,dp),h.normal=new F().addScaledVector(hp,d.x).addScaledVector(up,d.y).addScaledVector(dp,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};ea.getNormal(Sl,wl,El,f.normal),h.face=f,h.barycoord=d}return h}function _p(i,t,e,n,s,r,a){let o=Ou.distanceSqToPoint(i);if(o<e){let l=new F;Ou.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function bd(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Mp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function hx(i,t){let e=1-i;return e*e*t}function ux(i,t){return 2*(1-i)*i*t}function dx(i,t){return i*i*t}function ja(i,t,e,n){return hx(i,t)+ux(i,e)+dx(i,n)}function fx(i,t){let e=1-i;return e*e*e*t}function px(i,t){let e=1-i;return 3*e*e*i*t}function mx(i,t){return 3*(1-i)*i*i*t}function gx(i,t){return i*i*i*t}function Qa(i,t,e,n,s){return fx(i,t)+px(i,e)+mx(i,n)+gx(i,s)}function xx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bx(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return vo(r,a,e,o,l,c,0),a}function xm(i,t,e,n,s){let r;if(s===Dx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bp(a/n|0,i[a],i[a+1],r);return r&&la(r,r.next)&&(Mo(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(la(e,e.next)||We(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ax(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vx(i,n,s,r):_x(i)){t.push(l.i,i.i,c.i),Mo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=yx(sr(i),t),vo(i,t,e,n,s,r,2)):a===2&&Mx(i,t,e,n,s,r):vo(sr(i),t,e,n,s,r,1);break}}}function _x(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Za(s,o,r,l,a,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),y=Math.max(o,l,c),g=Math.max(h,d,f),m=zu(u,p,t,e,n),_=zu(y,g,t,e,n),S=i.prevZ,w=i.nextZ;for(;S&&S.z>=m&&w&&w.z<=_;){if(S.x>=u&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Za(o,h,l,d,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=u&&w.x<=y&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Za(o,h,l,d,c,f,w.x,w.y)&&We(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=y&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Za(o,h,l,d,c,f,S.x,S.y)&&We(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=_;){if(w.x>=u&&w.x<=y&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Za(o,h,l,d,c,f,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function yx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!la(n,s)&&vm(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),Mo(e),Mo(e.next),e=i=s),e=e.next}while(e!==i);return sr(e)}function Mx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ix(a,o)){let l=ym(a,o);a=sr(a,a.next),l=sr(l,l.next),vo(a,t,e,n,s,r,0),vo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bx(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=xm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cx(c))}s.sort(Sx);for(let r=0;r<s.length;r++)e=wx(s[r],e);return e}function Sx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wx(i,t){let e=Ex(i,t);if(!e)return t;let n=ym(e,i);return sr(n,n.next),sr(e,e.next)}function Ex(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(la(i,e))return e;do{if(la(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_m(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Tx(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Tx(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Ax(i,t,e,n){let s=i;do s.z===0&&(s.z=zu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rx(s)}function Rx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function zu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _m(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Za(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&_m(i,t,e,n,s,r,a,o)}function Ix(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Px(i,t)&&(yo(i,t)&&yo(t,i)&&Lx(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||la(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function la(i,t){return i.x===t.x&&i.y===t.y}function vm(i,t,e,n){let s=Ol(We(i,t,e)),r=Ol(We(i,t,n)),a=Ol(We(e,n,i)),o=Ol(We(e,n,t));return!!(s!==r&&a!==o||s===0&&Fl(i,e,t)||r===0&&Fl(i,n,t)||a===0&&Fl(e,i,n)||o===0&&Fl(e,t,n))}function Fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ol(i){return i>0?1:i<0?-1:0}function Px(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Lx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ym(i,t){let e=ku(i.i,i.x,i.y),n=ku(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bp(i,t,e,n){let s=ku(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ku(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Sp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Ux(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ep(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ep(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}function Gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function bm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function kx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Tp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Rp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Zx(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Jx(i){Math.abs(i)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),i=se(i,-65504,65504),rs.floatView[0]=i;let t=rs.uint32View[0],e=t>>23&511;return rs.baseTable[e]+((t&8388607)>>rs.shiftTable[e])}function Kx(i){let t=i>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[t]+(i&1023)]+rs.exponentTable[t],rs.floatView[0]}function Td(i,t,e,n){let s=jx(n);switch(e){case cd:return i*t;case pa:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:case Gc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Fo:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rh:case ah:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oo:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jx(i){switch(i){case qn:case rd:return{byteLength:1,components:1};case fa:case ad:case Sn:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case Ri:case Cc:case _n:return{byteLength:4,components:1};case od:case ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Dp,qu,Np,Co,Up,ua,Cs,bn,Pe,lr,da,Is,$u,Yu,Fp,cr,Op,Bp,zp,kp,Hp,Gp,Vp,Wp,Zu,Ju,Xp,qp,$p,Yp,Zp,Jp,Kp,jp,Qp,Wl,Xl,ql,Yr,$l,Yl,Zl,Jl,Ac,tm,em,Vi,Ku,ju,Qu,td,ed,Io,nd,id,us,Ps,hr,Po,Vn,ui,Kl,Xe,Rc,sd,ke,nm,Ls,qn,rd,ad,fa,Cc,Ri,_n,Sn,Ic,Pc,ur,od,ld,cd,hd,si,Bi,Wi,pa,Lc,Ds,Dc,Nc,Lo,Do,No,Uo,Uc,Fc,Oc,Bc,zc,kc,Hc,Gc,Vc,Fo,Wc,Xc,qc,$c,Yc,Zc,Jc,Kc,jc,Qc,th,eh,nh,ih,sh,rh,ah,oh,lh,ch,Oo,hh,to,jl,Gl,Du,Nu,Uu,Fu,im,Bo,sm,ds,Ze,er,eo,Ae,Vl,ud,dd,rm,am,om,lm,fd,cm,hm,pd,md,gd,xd,_d,di,Zr,Ag,qf,Kr,pm,zi,Rn,$f,Ja,jr,Ns,Ad,st,Wn,Rd,F,ou,Yf,Cd,Zt,lu,Zf,Jf,xe,Ar,Ql,Xg,Qr,qg,hu,gn,Id,Re,tc,ei,io,ec,Tc,jt,Rr,Mi,$g,Yg,vs,cl,Qn,Kf,jf,ki,so,Zg,Qf,Cr,Qi,hl,ka,Jg,Kg,tp,ep,np,ip,jg,Ir,uu,du,fu,Ce,ze,Qg,ta,mm,bi,Zs,ot,Cn,nr,os,Si,ts,mu,es,Pr,Lr,sp,gu,xu,_u,vu,yu,Mu,ea,Hi,ns,wi,ul,Dr,Nr,Ur,ys,Ms,Js,Ha,dl,fl,Ks,tx,rn,pl,ex,Kt,na,ia,_e,nx,Ga,Su,pi,ix,hi,wu,Fr,ti,Va,Fi,ml,gl,le,ro,Un,sa,Eu,sx,rx,Ei,ax,Ti,Ss,Or,Wa,Br,zr,kr,Xa,gm,xl,qa,_l,ap,Tu,op,ir,is,Au,yl,Ml,ao,Se,lp,js,bl,cp,Sl,wl,El,hp,up,dp,Tl,Al,Rl,Ru,Cl,fp,Il,qt,Ai,Xn,Hr,pp,Ll,mp,lx,$a,Ya,Je,Qs,cx,Dl,Gi,gp,nc,ra,xp,Ou,Nl,Ul,oo,lo,In,ls,co,ho,Pn,uo,un,fo,ic,ni,aa,sc,vp,yp,Cu,Iu,Pu,rc,po,ac,mo,oc,go,lc,xo,Bu,cc,_o,oa,Hu,tr,bo,Nx,So,Ne,rr,ws,Mm,Ox,Bx,xn,hc,an,wo,cs,uc,dc,Es,fc,pc,mc,gc,ii,Ts,xc,_c,vc,Eo,As,yc,$r,Mc,Sm,Rs,ss,Gu,bc,Vr,ca,To,ar,Sc,Lu,Cp,Ip,wc,zl,kl,Oi,Ao,bs,Pp,Lp,Fn,Ro,Vu,or,hs,Wr,Xr,ha,Ec,wd,Hx,Ed,Gx,Vx,Wx,Xx,qx,$x,Yx,Hl,Wu,Be,wS,Pd,Xu,rs,mi,Ld=Ye(()=>{Dp=0,qu=1,Np=2,Co=1,Up=2,ua=3,Cs=0,bn=1,Pe=2,lr=0,da=1,Is=2,$u=3,Yu=4,Fp=5,cr=100,Op=101,Bp=102,zp=103,kp=104,Hp=200,Gp=201,Vp=202,Wp=203,Zu=204,Ju=205,Xp=206,qp=207,$p=208,Yp=209,Zp=210,Jp=211,Kp=212,jp=213,Qp=214,Wl=0,Xl=1,ql=2,Yr=3,$l=4,Yl=5,Zl=6,Jl=7,Ac=0,tm=1,em=2,Vi=0,Ku=1,ju=2,Qu=3,td=4,ed=5,Io=6,nd=7,id=300,us=301,Ps=302,hr=303,Po=304,Vn=1e3,ui=1001,Kl=1002,Xe=1003,Rc=1004,sd=1005,ke=1006,nm=1007,Ls=1008,qn=1009,rd=1010,ad=1011,fa=1012,Cc=1013,Ri=1014,_n=1015,Sn=1016,Ic=1017,Pc=1018,ur=1020,od=35902,ld=35899,cd=1021,hd=1022,si=1023,Bi=1026,Wi=1027,pa=1028,Lc=1029,Ds=1030,Dc=1031,Nc=1033,Lo=33776,Do=33777,No=33778,Uo=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Hc=37496,Gc=37488,Vc=37489,Fo=37490,Wc=37491,Xc=37808,qc=37809,$c=37810,Yc=37811,Zc=37812,Jc=37813,Kc=37814,jc=37815,Qc=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,rh=36492,ah=36494,oh=36495,lh=36283,ch=36284,Oo=36285,hh=36286,to=2300,jl=2301,Gl=2302,Du=2303,Nu=2400,Uu=2401,Fu=2402,im=3200,Bo=0,sm=1,ds="",Ze="srgb",er="srgb-linear",eo="linear",Ae="srgb",Vl=7680,ud=7681,dd=517,rm=519,am=512,om=513,lm=514,fd=515,cm=516,hm=517,pd=518,md=519,gd=35044,xd=35048,_d="300 es",di=2e3,Zr=2001;Ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ag.Float16Array=Float16Array);qf={},Kr=null;pm={[Wl]:Wl,[ql]:Zl,[$l]:$l,[Yr]:Yl,[Xl]:Xl,[Zl]:ql,[Jl]:Jl,[Yl]:Yr},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=1234567,Ja=Math.PI/180,jr=180/Math.PI;Ns={DEG2RAD:Ja,RAD2DEG:jr,generateUUID:fs,clamp:se,euclideanModulo:vd,mapLinear:Cg,inverseLerp:Ig,lerp:Ka,damp:Pg,pingpong:Lg,smoothstep:Dg,smootherstep:Ng,randInt:Ug,randFloat:Fg,randFloatSpread:Og,seededRandom:Bg,degToRad:zg,radToDeg:kg,isPowerOfTwo:Hg,ceilPowerOfTwo:Gg,floorPowerOfTwo:zo,setQuaternionFromProperEuler:Vg,normalize:Md,denormalize:yd},Ad=class Ad{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ad.prototype.isVector2=!0;st=Ad,Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*y;g<0&&(f=-f,u=-u,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rd=class Rd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rd.prototype.isVector3=!0;F=Rd,ou=new F,Yf=new Wn,Cd=class Cd{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],y=s[0],g=s[3],m=s[6],_=s[1],S=s[4],w=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+l*R,r[3]=a*g+o*S+l*E,r[6]=a*m+o*w+l*x,r[1]=c*y+h*_+d*R,r[4]=c*g+h*S+d*E,r[7]=c*m+h*w+d*x,r[2]=f*y+u*_+p*R,r[5]=f*g+u*S+p*E,r[8]=f*m+u*w+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,p=e*d+n*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cd.prototype.isMatrix3=!0;Zt=Cd,lu=new Zt,Zf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe=Wg();Ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ar===void 0&&(Ar=Jr("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xg=0,Qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cu(s[a].image)):r.push(cu(s[a]))}else r=cu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};qg=0,hu=new F,gn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=ke,a=Ls,o=si,l=qn,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=fs(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=id;gn.DEFAULT_ANISOTROPY=1;Id=class Id{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(u+1)/2,R=(m+1)/2,E=(h+f)/4,x=(d+y)/4,v=(p+g)/4;return S>w&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=x/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=v/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;Re=Id,tc=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ec=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Tc=class Tc{constructor(t,e,n,s,r,a,o,l,c,h,d,f,u,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,y,g)}set(t,e,n,s,r,a,o,l,c,h,d,f,u,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),a=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f+y*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($g,t,Yg)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),vs.crossVectors(n,Qn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),vs.crossVectors(n,Qn)),vs.normalize(),cl.crossVectors(Qn,vs),s[0]=vs.x,s[4]=cl.x,s[8]=Qn.x,s[1]=vs.y,s[5]=cl.y,s[9]=Qn.y,s[2]=vs.z,s[6]=cl.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],y=n[6],g=n[10],m=n[14],_=n[3],S=n[7],w=n[11],R=n[15],E=s[0],x=s[4],v=s[8],M=s[12],b=s[1],C=s[5],I=s[9],P=s[13],D=s[2],O=s[6],G=s[10],N=s[14],B=s[3],z=s[7],Z=s[11],at=s[15];return r[0]=a*E+o*b+l*D+c*B,r[4]=a*x+o*C+l*O+c*z,r[8]=a*v+o*I+l*G+c*Z,r[12]=a*M+o*P+l*N+c*at,r[1]=h*E+d*b+f*D+u*B,r[5]=h*x+d*C+f*O+u*z,r[9]=h*v+d*I+f*G+u*Z,r[13]=h*M+d*P+f*N+u*at,r[2]=p*E+y*b+g*D+m*B,r[6]=p*x+y*C+g*O+m*z,r[10]=p*v+y*I+g*G+m*Z,r[14]=p*M+y*P+g*N+m*at,r[3]=_*E+S*b+w*D+R*B,r[7]=_*x+S*C+w*O+R*z,r[11]=_*v+S*I+w*G+R*Z,r[15]=_*M+S*P+w*N+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*u-c*f,S=o*u-c*d,w=o*f-l*d,R=a*u-c*h,E=a*f-l*h,x=a*d-o*h;return e*(y*_-g*S+m*w)-n*(p*_-g*R+m*E)+s*(p*S-y*R+m*x)-r*(p*w-y*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-n*a,S=e*l-s*a,w=e*c-r*a,R=n*l-s*o,E=n*c-r*o,x=s*c-r*l,v=h*y-d*p,M=h*g-f*p,b=h*m-u*p,C=d*g-f*y,I=d*m-u*y,P=f*m-u*g,D=_*P-S*I+w*C+R*b-E*M+x*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(o*P-l*I+c*C)*O,t[1]=(s*I-n*P-r*C)*O,t[2]=(y*x-g*E+m*R)*O,t[3]=(f*E-d*x-u*R)*O,t[4]=(l*b-a*P-c*M)*O,t[5]=(e*P-s*b+r*M)*O,t[6]=(g*w-p*x-m*S)*O,t[7]=(h*x-f*w+u*S)*O,t[8]=(a*I-o*b+c*v)*O,t[9]=(n*b-e*I-r*v)*O,t[10]=(p*E-y*w+m*_)*O,t[11]=(d*w-h*E-u*_)*O,t[12]=(o*M-a*C-l*v)*O,t[13]=(e*C-n*M+s*v)*O,t[14]=(y*S-p*R-g*_)*O,t[15]=(h*R-d*S+f*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,p=r*d,y=a*h,g=a*d,m=o*d,_=l*c,S=l*h,w=l*d,R=n.x,E=n.y,x=n.z;return s[0]=(1-(y+m))*R,s[1]=(u+w)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(u-w)*E,s[5]=(1-(f+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+S)*x,s[9]=(g-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,e.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===di)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Tc.prototype.isMatrix4=!0;jt=Tc,Rr=new F,Mi=new jt,$g=new F(0,0,0),Yg=new F(1,1,1),vs=new F,cl=new F,Qn=new F,Kf=new jt,jf=new Wn,ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zg=0,Qf=new F,Cr=new Wn,Qi=new jt,hl=new F,ka=new F,Jg=new F,Kg=new Wn,tp=new F(1,0,0),ep=new F(0,1,0),np=new F(0,0,1),ip={type:"added"},jg={type:"removed"},Ir={type:"childadded",child:null},uu={type:"childremoved",child:null},du=!0,fu=!0,Ce=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ki,n=new Wn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Zt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=du,this.matrixWorldAutoUpdate=fu,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(tp,t)}rotateY(t){return this.rotateOnAxis(ep,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,e){return Qf.copy(t).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tp,t)}translateY(t){return this.translateOnAxis(ep,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ka,hl,this.up):Qi.lookAt(hl,ka,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ip),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jg),uu.child=t,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ip),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,Jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu=t}};Ce.DEFAULT_UP=new F(0,1,0);ze=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Zs={h:0,s:0,l:0};ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=vd(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pu(a,r,t+1/3),this.g=pu(a,r,t),this.b=pu(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=mm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return xe.workingToColorSpace(Cn.copy(this),t),Math.round(se(Cn.r*255,0,255))*65536+Math.round(se(Cn.g*255,0,255))*256+Math.round(se(Cn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Ze){xe.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(Zs),bi.s===0&&(bi.h=Zs.h),Zs.s===0&&(Zs.h=bi.h);let n=Ka(bi.h,Zs.h,e),s=Ka(bi.s,Zs.s,e),r=Ka(bi.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ot;ot.NAMES=mm;nr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new F,ts=new F,mu=new F,es=new F,Pr=new F,Lr=new F,sp=new F,gu=new F,xu=new F,_u=new F,vu=new Re,yu=new Re,Mu=new Re,ea=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Si.subVectors(s,e),ts.subVectors(n,e),mu.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(ts),l=Si.dot(mu),c=ts.dot(ts),h=ts.dot(mu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vu.setScalar(0),yu.setScalar(0),Mu.setScalar(0),vu.fromBufferAttribute(t,e),yu.fromBufferAttribute(t,n),Mu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vu,r.x),a.addScaledVector(yu,r.y),a.addScaledVector(Mu,r.z),a}static isFrontFacing(t,e,n,s){return Si.subVectors(n,e),ts.subVectors(t,e),Si.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Si.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,n),Lr.subVectors(r,n),gu.subVectors(t,n);let l=Pr.dot(gu),c=Lr.dot(gu);if(l<=0&&c<=0)return e.copy(n);xu.subVectors(t,s);let h=Pr.dot(xu),d=Lr.dot(xu);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Pr,a);_u.subVectors(t,r);let u=Pr.dot(_u),p=Lr.dot(_u);if(p>=0&&u<=p)return e.copy(r);let y=u*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Lr,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return sp.subVectors(r,s),o=(d-h)/(d-h+(u-p)),e.copy(s).addScaledVector(sp,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(n).addScaledVector(Pr,a).addScaledVector(Lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ha),dl.subVectors(this.max,Ha),Dr.subVectors(t.a,Ha),Nr.subVectors(t.b,Ha),Ur.subVectors(t.c,Ha),!bu(tx,Dr,Nr,Ur,dl)))return!1;ys.subVectors(Nr,Dr),Ms.subVectors(Ur,Nr),Js.subVectors(Dr,Ur);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Js.z,Js.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Js.z,0,-Js.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Js.y,Js.x,0];return bu(e,Dr,Nr,Ur,dl)?(fl.crossVectors(ys,Ms),e=[fl.x,fl.y,fl.z],bu(e,Dr,Nr,Ur,dl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new F,new F,new F,new F,new F,new F,new F,new F],wi=new F,ul=new Hi,Dr=new F,Nr=new F,Ur=new F,ys=new F,Ms=new F,Js=new F,Ha=new F,dl=new F,fl=new F,Ks=new F,tx=[1,0,0,0,1,0,0,0,1];rn=new F,pl=new st,ex=0,Kt=class extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.array)}},na=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ia=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}},_e=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},nx=new Hi,Ga=new F,Su=new F,pi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ga.subVectors(t,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ga.copy(t.center).add(Su)),this.expandByPoint(Ga.copy(t.center).sub(Su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ix=0,hi=new jt,wu=new Ce,Fr=new F,ti=new Hi,Va=new Hi,Fi=new F,ml=new F,gl=new F,le=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?ia:na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,ti.min),gl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(ml.addVectors(ti.min,Va.min),gl.addVectors(ti.max,Va.max),ti.expandByPoint(ml),ti.expandByPoint(gl)):(ti.expandByPoint(Va.min),ti.expandByPoint(Va.max))}ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fi.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(t,c),Fi.add(Fr)),s=Math.max(s,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new F,l[M]=new F;let h=new F,d=new F,f=new F,u=new st,p=new st,y=new st,g=new F,m=new F;function _(M,b,C){c[M]=c[b]=c[C]=1,h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),u.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),y.fromBufferAttribute(r,C),d.sub(h),f.sub(h),p.sub(u),y.sub(u);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(I),o[M].add(g),o[b].add(g),o[C].add(g),l[M].add(m),l[b].add(m),l[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let M=0,b=S.length;M<b;++M){let C=S[M],I=C.start,P=C.count;for(let D=I,O=Math.min(t.count,I+P);D<O;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new F,R=new F,E=new F,x=new F;function v(M){E.fromBufferAttribute(s,M),x.copy(E);let b=o[M];w.copy(b),w.sub(E.multiplyScalar(E.dot(b))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),R.crossVectors(x,b);let I=R.dot(l[M])<0?-1:1;a.setXYZW(M,w.x,w.y,w.z,I)}for(let M=0,b=n.count;M<b;++M)c[M]&&v(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fi.fromBufferAttribute(t,e),Fi.normalize(),t.setXYZ(e,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new Kt(f,h,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gd,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Un=new F,sa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?uh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.data.array)}},Eu=new F,sx=new F,rx=new Zt,Ei=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eu.subVectors(n,e).cross(sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rx.getNormalMatrix(t),s=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ax=0,Ti=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=da,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Ju,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ss=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wa=new F,Br=new F,zr=new F,kr=new st,Xa=new st,gm=new jt,xl=new F,qa=new F,_l=new F,ap=new st,Tu=new st,op=new st,ir=class extends Ce{constructor(t=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ro(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new sa(n,3,0,!1)),Or.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=Or,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),gm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;vl(xl.set(-.5,-.5,0),zr,a,Br,s,r),vl(qa.set(.5,-.5,0),zr,a,Br,s,r),vl(_l.set(.5,.5,0),zr,a,Br,s,r),ap.set(0,0),Tu.set(1,0),op.set(1,1);let o=t.ray.intersectTriangle(xl,qa,_l,!1,Wa);if(o===null&&(vl(qa.set(-.5,.5,0),zr,a,Br,s,r),Tu.set(0,1),o=t.ray.intersectTriangle(xl,_l,qa,!1,Wa),o===null))return;let l=t.ray.origin.distanceTo(Wa);l<t.near||l>t.far||e.push({distance:l,point:Wa.clone(),uv:ea.getInterpolation(Wa,xl,qa,_l,ap,Tu,op,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};is=new F,Au=new F,yl=new F,Ml=new F,ao=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Au.copy(t).add(e).multiplyScalar(.5),yl.copy(e).sub(t).normalize(),Ml.copy(this.origin).sub(Au);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yl),o=Ml.dot(this.direction),l=-Ml.dot(yl),c=Ml.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Au).addScaledVector(yl,f),u}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,S=n.z-a.z,w=Math.abs(l),R=Math.abs(c),E=Math.abs(h),x,v,M,b,C,I,P,D,O,G,N,B;if(w>=R&&w>=E?(M=l,I=d,O=p,B=m,l>=0?(x=c,v=h,b=f,C=u,P=y,D=g,G=_,N=S):(x=h,v=c,b=u,C=f,P=g,D=y,G=S,N=_)):R>=E?(M=c,I=f,O=y,B=_,c>=0?(x=h,v=l,b=u,C=d,P=g,D=p,G=S,N=m):(x=l,v=h,b=d,C=u,P=p,D=g,G=m,N=S)):(M=h,I=u,O=g,B=S,h>=0?(x=l,v=c,b=d,C=f,P=p,D=y,G=m,N=_):(x=c,v=l,b=f,C=d,P=y,D=p,G=_,N=m)),M===0)return null;let z=x/M,Z=v/M,at=1/M,lt=b-z*I,Tt=C-Z*I,$=P-z*O,ut=D-Z*O,Rt=G-z*B,zt=N-Z*B,Mt=Rt*ut-zt*$,kt=lt*zt-Tt*Rt,Fe=$*Tt-ut*lt;if(s){if(Mt<0||kt<0||Fe<0)return null}else if((Mt<0||kt<0||Fe<0)&&(Mt>0||kt>0||Fe>0))return null;let Wt=Mt+kt+Fe;if(Wt===0)return null;let oe=at*(Mt*I+kt*O+Fe*B);return(Wt>0?oe<0:oe>0)?null:this.at(oe/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lp=new jt,js=new ao,bl=new pi,cp=new F,Sl=new F,wl=new F,El=new F,hp=new F,up=new F,dp=new F,Tl=new st,Al=new st,Rl=new st,Ru=new Re,Cl=new Re,fp=new F,Il=new F,qt=class extends Ce{constructor(t=new le,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Cl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ru.fromBufferAttribute(a[c],e),o?Cl.addScaledVector(Ru,d):Cl.addScaledVector(Ru.sub(n),d))}n.add(Cl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(bl.containsPoint(js.origin)===!1&&(js.intersectSphere(bl,cp)===null||js.origin.distanceToSquared(cp)>(t.far-t.near)**2))&&(lp.copy(r).invert(),js.copy(t.ray).applyMatrix4(lp),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let w=_,R=S;w<R;w+=3){let E=o.getX(w),x=o.getX(w+1),v=o.getX(w+2);s=Pl(this,m,t,n,c,h,d,E,x,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),S=o.getX(g+1),w=o.getX(g+2);s=Pl(this,a,t,n,c,h,d,_,S,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let w=_,R=S;w<R;w+=3){let E=w,x=w+1,v=w+2;s=Pl(this,m,t,n,c,h,d,E,x,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=p,m=y;g<m;g+=3){let _=g,S=g+1,w=g+2;s=Pl(this,a,t,n,c,h,d,_,S,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ai=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,h=Xe,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xn=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new jt,pp=new jt,Ll=[],mp=new Hi,lx=new jt,$a=new qt,Ya=new pi,Je=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),mp.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(mp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),Ya.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($a.geometry=this.geometry,$a.material=this.material,$a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),t.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),pp.multiplyMatrices(n,Hr),$a.matrixWorld=pp,$a.raycast(t,Ll);for(let a=0,o=Ll.length;a<o;a++){let l=Ll[a];l.instanceId=r,l.object=this,e.push(l)}Ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,pa,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qs=new pi,cx=new st(.5,.5),Dl=new F,Gi=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],S=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,m-p,R-_).normalize(),s[1].setComponents(c+a,u+h,m+p,R+_).normalize(),s[2].setComponents(c+o,u+d,m+y,R+S).normalize(),s[3].setComponents(c-o,u-d,m-y,R-S).normalize(),n)s[4].setComponents(l,f,g,w).normalize(),s[5].setComponents(c-l,u-f,m-g,R-w).normalize();else if(s[4].setComponents(c-l,u-f,m-g,R-w).normalize(),e===di)s[5].setComponents(c+l,u+f,m+g,R+w).normalize();else if(e===Zr)s[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=cx.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gp=new jt,nc=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(gp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},ra=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xp=new jt,Ou=new ao,Nl=new pi,Ul=new F,oo=class extends Ce{constructor(t=new le,e=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;xp.copy(s).invert(),Ou.copy(t.ray).applyMatrix4(xp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,y=u;p<y;p++){let g=c.getX(p);Ul.fromBufferAttribute(d,g),_p(Ul,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,y=u;p<y;p++)Ul.fromBufferAttribute(d,p),_p(Ul,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};lo=class extends gn{constructor(t=[],e=us,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends gn{constructor(t,e,n=Ri,s,r,a,o=Xe,l=Xe,c,h=Bi,d=1){if(h!==Bi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends ls{constructor(t,e=Ri,n=us,s,r,a=Xe,o=Xe,l,c=Bi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function p(y,g,m,_,S,w,R,E,x,v,M){let b=w/x,C=R/v,I=w/2,P=R/2,D=E/2,O=x+1,G=v+1,N=0,B=0,z=new F;for(let Z=0;Z<G;Z++){let at=Z*C-P;for(let lt=0;lt<O;lt++){let Tt=lt*b-I;z[y]=Tt*_,z[g]=at*S,z[m]=D,c.push(z.x,z.y,z.z),z[y]=0,z[g]=0,z[m]=E>0?1:-1,h.push(z.x,z.y,z.z),d.push(lt/x),d.push(1-Z/v),N+=1}}for(let Z=0;Z<v;Z++)for(let at=0;at<x;at++){let lt=f+at+O*Z,Tt=f+at+O*(Z+1),$=f+(at+1)+O*(Z+1),ut=f+(at+1)+O*Z;l.push(lt,Tt,ut),l.push(Tt,$,ut),B+=6}o.addGroup(u,B,M),u+=B,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},uo=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},un=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,y=[],g=n/2,m=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _e(d,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(u,2));function _(){let w=new F,R=new F,E=0,x=(e-t)/n;for(let v=0;v<=r;v++){let M=[],b=v/r,C=b*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,D=P*l+o,O=Math.sin(D),G=Math.cos(D);R.x=C*O,R.y=-b*n+g,R.z=C*G,d.push(R.x,R.y,R.z),w.set(O,x,G).normalize(),f.push(w.x,w.y,w.z),u.push(P,1-b),M.push(p++)}y.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){let b=y[M][v],C=y[M+1][v],I=y[M+1][v+1],P=y[M][v+1];(t>0||M!==0)&&(h.push(b,C,P),E+=3),(e>0||M!==r-1)&&(h.push(C,I,P),E+=3)}c.addGroup(m,E,0),m+=E}function S(w){let R=p,E=new st,x=new F,v=0,M=w===!0?t:e,b=w===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*b,0),f.push(0,b,0),u.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let D=I/s*l+o,O=Math.cos(D),G=Math.sin(D);x.x=M*G,x.y=g*b,x.z=M*O,d.push(x.x,x.y,x.z),f.push(0,b,0),E.x=O*.5+.5,E.y=G*.5*b+.5,u.push(E.x,E.y),p++}for(let I=0;I<s;I++){let P=R+I,D=C+I;w===!0?h.push(D,D+1,P):h.push(D+1,D,P),v+=3}c.addGroup(m,v,w===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class i extends un{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ic=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new F,w=new F,R=new F;for(let E=0;E<e.length;E+=3)u(e[E+0],S),u(e[E+1],w),u(e[E+2],R),l(S,w,R,_)}function l(_,S,w,R){let E=R+1,x=[];for(let v=0;v<=E;v++){x[v]=[];let M=_.clone().lerp(w,v/E),b=S.clone().lerp(w,v/E),C=E-v;for(let I=0;I<=C;I++)I===0&&v===E?x[v][I]=M:x[v][I]=M.clone().lerp(b,I/C)}for(let v=0;v<E;v++)for(let M=0;M<2*(E-v)-1;M++){let b=Math.floor(M/2);M%2===0?(f(x[v][b+1]),f(x[v+1][b]),f(x[v][b])):(f(x[v][b+1]),f(x[v+1][b+1]),f(x[v+1][b]))}}function c(_){let S=new F;for(let w=0;w<r.length;w+=3)S.x=r[w+0],S.y=r[w+1],S.z=r[w+2],S.normalize().multiplyScalar(_),r[w+0]=S.x,r[w+1]=S.y,r[w+2]=S.z}function h(){let _=new F;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let w=g(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;a.push(w,1-R)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let S=a[_+0],w=a[_+2],R=a[_+4],E=Math.max(S,w,R),x=Math.min(S,w,R);E>.9&&x<.1&&(S<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,S){let w=_*3;S.x=t[w+0],S.y=t[w+1],S.z=t[w+2]}function p(){let _=new F,S=new F,w=new F,R=new F,E=new st,x=new st,v=new st;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),E.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),v.set(a[b+4],a[b+5]),R.copy(_).add(S).add(w).divideScalar(3);let C=g(R);y(E,b+0,_,C),y(x,b+2,S,C),y(v,b+4,w,C)}}function y(_,S,w,R){R<0&&_.x===1&&(a[S]=_.x-1),w.x===0&&w.z===0&&(a[S]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new jt;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends aa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};vp=new F,yp=new F,Cu=new bd,Iu=new bd,Pu=new bd,rc=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yp.subVectors(s[0],s[1]).add(s[0]),c=yp);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Cu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,y,g),Iu.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,y,g),Pu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Iu.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Pu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Cu.calc(l),Iu.calc(l),Pu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};po=class extends ni{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qa(t,s.x,r.x,a.x,o.x),Qa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends ni{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qa(t,s.x,r.x,a.x,o.x),Qa(t,s.y,r.y,a.y,o.y),Qa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends ni{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends ni{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends ni{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ja(t,s.x,r.x,a.x),ja(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends ni{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ja(t,s.x,r.x,a.x),ja(t,s.y,r.y,a.y),ja(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Mp(o,l.x,c.x,h.x,d.x),Mp(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Bu=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:po,CubicBezierCurve3:ac,EllipseCurve:aa,LineCurve:mo,LineCurve3:oc,QuadraticBezierCurve:go,QuadraticBezierCurve3:lc,SplineCurve:xo}),cc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_o=class extends cc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new po(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new aa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oa=class extends _o{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _o().fromJSON(s))}return this}};Hu=class{static triangulate(t,e,n=2){return xx(t,e,n)}},tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sp(t),wp(n,t);let a=t.length;e.forEach(Sp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,wp(n,e[l]);let o=Hu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};bo=class i extends le{constructor(t=new oa([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Nx,S,w=!1,R,E,x,v;if(m){S=m.getSpacedPoints(h),w=!0,f=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,tt),E=new F,x=new F,v=new F}f||(g=0,u=0,p=0,y=0);let M=o.extractPoints(c),b=M.shape,C=M.holes;!tr.isClockWise(b)&&(b=b.reverse());for(let tt=0,pt=C.length;tt<pt;tt++){let ht=C[tt];tr.isClockWise(ht)&&(C[tt]=ht.reverse())}function P(tt){let ht=10000000000000001e-36,At=tt[0];for(let vt=1;vt<=tt.length;vt++){let ee=vt%tt.length,Ft=tt[ee],ce=Ft.x-At.x,me=Ft.y-At.y,be=ce*ce+me*me,H=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(At.x),Math.abs(At.y)),nn=ht*H*H;if(be<=nn){tt.splice(ee,1),vt--;continue}At=Ft}}P(b),C.forEach(P);let D=C.length,O=b;for(let tt=0;tt<D;tt++){let pt=C[tt];b=b.concat(pt)}function G(tt,pt,ht){return pt||Gt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(pt,ht)}let N=b.length;function B(tt,pt,ht){let At,vt,ee,Ft=tt.x-pt.x,ce=tt.y-pt.y,me=ht.x-tt.x,be=ht.y-tt.y,H=Ft*Ft+ce*ce,nn=Ft*be-ce*me;if(Math.abs(nn)>Number.EPSILON){let he=Math.sqrt(H),Le=Math.sqrt(me*me+be*be),dt=pt.x-ce/he,qe=pt.y+Ft/he,Xt=ht.x-be/Le,Jt=ht.y+me/Le,L=((Xt-dt)*be-(Jt-qe)*me)/(Ft*be-ce*me);At=dt+Ft*L-tt.x,vt=qe+ce*L-tt.y;let T=At*At+vt*vt;if(T<=2)return new st(At,vt);ee=Math.sqrt(T/2)}else{let he=!1;Ft>Number.EPSILON?me>Number.EPSILON&&(he=!0):Ft<-Number.EPSILON?me<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(be)&&(he=!0),he?(At=-ce,vt=Ft,ee=Math.sqrt(H)):(At=Ft,vt=ce,ee=Math.sqrt(H/2))}return new st(At/ee,vt/ee)}let z=[];for(let tt=0,pt=O.length,ht=pt-1,At=tt+1;tt<pt;tt++,ht++,At++)ht===pt&&(ht=0),At===pt&&(At=0),z[tt]=B(O[tt],O[ht],O[At]);let Z=[],at,lt=z.concat();for(let tt=0,pt=D;tt<pt;tt++){let ht=C[tt];at=[];for(let At=0,vt=ht.length,ee=vt-1,Ft=At+1;At<vt;At++,ee++,Ft++)ee===vt&&(ee=0),Ft===vt&&(Ft=0),at[At]=B(ht[At],ht[ee],ht[Ft]);Z.push(at),lt=lt.concat(at)}let Tt;if(g===0)Tt=tr.triangulateShape(O,C);else{let tt=[],pt=[];for(let ht=0;ht<g;ht++){let At=ht/g,vt=u*Math.cos(At*Math.PI/2),ee=p*Math.sin(At*Math.PI/2)+y;for(let Ft=0,ce=O.length;Ft<ce;Ft++){let me=G(O[Ft],z[Ft],ee);kt(me.x,me.y,-vt),At===0&&tt.push(me)}for(let Ft=0,ce=D;Ft<ce;Ft++){let me=C[Ft];at=Z[Ft];let be=[];for(let H=0,nn=me.length;H<nn;H++){let he=G(me[H],at[H],ee);kt(he.x,he.y,-vt),At===0&&be.push(he)}At===0&&pt.push(be)}}Tt=tr.triangulateShape(tt,pt)}let $=Tt.length,ut=p+y;for(let tt=0;tt<N;tt++){let pt=f?G(b[tt],lt[tt],ut):b[tt];w?(x.copy(R.normals[0]).multiplyScalar(pt.x),E.copy(R.binormals[0]).multiplyScalar(pt.y),v.copy(S[0]).add(x).add(E),kt(v.x,v.y,v.z)):kt(pt.x,pt.y,0)}for(let tt=1;tt<=h;tt++)for(let pt=0;pt<N;pt++){let ht=f?G(b[pt],lt[pt],ut):b[pt];w?(x.copy(R.normals[tt]).multiplyScalar(ht.x),E.copy(R.binormals[tt]).multiplyScalar(ht.y),v.copy(S[tt]).add(x).add(E),kt(v.x,v.y,v.z)):kt(ht.x,ht.y,d/h*tt)}for(let tt=g-1;tt>=0;tt--){let pt=tt/g,ht=u*Math.cos(pt*Math.PI/2),At=p*Math.sin(pt*Math.PI/2)+y;for(let vt=0,ee=O.length;vt<ee;vt++){let Ft=G(O[vt],z[vt],At);kt(Ft.x,Ft.y,d+ht)}for(let vt=0,ee=C.length;vt<ee;vt++){let Ft=C[vt];at=Z[vt];for(let ce=0,me=Ft.length;ce<me;ce++){let be=G(Ft[ce],at[ce],At);w?kt(be.x,be.y+S[h-1].y,S[h-1].x+ht):kt(be.x,be.y,d+ht)}}}Rt(),zt();function Rt(){let tt=s.length/3;if(f){let pt=0,ht=N*pt;for(let At=0;At<$;At++){let vt=Tt[At];Fe(vt[2]+ht,vt[1]+ht,vt[0]+ht)}pt=h+g*2,ht=N*pt;for(let At=0;At<$;At++){let vt=Tt[At];Fe(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let pt=0;pt<$;pt++){let ht=Tt[pt];Fe(ht[2],ht[1],ht[0])}for(let pt=0;pt<$;pt++){let ht=Tt[pt];Fe(ht[0]+N*h,ht[1]+N*h,ht[2]+N*h)}}n.addGroup(tt,s.length/3-tt,0)}function zt(){let tt=s.length/3,pt=0;Mt(O,pt),pt+=O.length;for(let ht=0,At=C.length;ht<At;ht++){let vt=C[ht];Mt(vt,pt),pt+=vt.length}n.addGroup(tt,s.length/3-tt,1)}function Mt(tt,pt){let ht=tt.length;for(;--ht>=0;){let At=ht,vt=ht-1;vt<0&&(vt=tt.length-1);for(let ee=0,Ft=h+g*2;ee<Ft;ee++){let ce=N*ee,me=N*(ee+1),be=pt+At+ce,H=pt+vt+ce,nn=pt+vt+me,he=pt+At+me;Wt(be,H,nn,he)}}}function kt(tt,pt,ht){l.push(tt),l.push(pt),l.push(ht)}function Fe(tt,pt,ht){oe(tt),oe(pt),oe(ht);let At=s.length/3,vt=_.generateTopUV(n,s,At-3,At-2,At-1);ve(vt[0]),ve(vt[1]),ve(vt[2])}function Wt(tt,pt,ht,At){oe(tt),oe(pt),oe(At),oe(pt),oe(ht),oe(At);let vt=s.length/3,ee=_.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ve(ee[0]),ve(ee[1]),ve(ee[3]),ve(ee[1]),ve(ee[2]),ve(ee[3])}function oe(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ve(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ux(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bu[s.type]().fromJSON(s)),new i(n,t.options)}},Nx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-d),new st(f,1-p),new st(y,1-m)]:[new st(o,1-l),new st(h,1-d),new st(u,1-p),new st(g,1-m)]}};So=class i extends ic{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ne=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let S=0;S<c;S++){let w=S*d-r;p.push(w,-_,0),y.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,w=_+c*(m+1),R=_+1+c*(m+1),E=_+1+c*m;u.push(S,w,E),u.push(w,R,E)}this.setIndex(u),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rr=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,f=new F,u=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let _=[],S=m/n,w=a+S*o,R=t*Math.cos(w),E=Math.sqrt(t*t-R*R),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let v=0;v<=e;v++){let M=v/e,b=s+M*r;d.x=-E*Math.cos(b),d.y=R,d.z=E*Math.sin(b),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(M+x,1-S),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let S=h[m][_+1],w=h[m][_],R=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&u.push(S,w,E),(m!==n-1||l<Math.PI)&&u.push(w,R,E)}this.setIndex(u),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ws=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new F,u=new F,p=new F;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let m=0;m<=s;m++){let _=m/s*r;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,w=(s+1)*y+g;l.push(m,_,w),l.push(_,S,w)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Mm={clone:dr,merge:Ln},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends an{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},cs=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uc=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uu:r=t,o=2*e-n;break;case Fu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:a=t,l=2*n-e;break;case Fu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,S=(-1-u)*g+(1.5+u)*y+.5*p,w=u*g-u*y;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+_*a[c+R]+S*a[l+R]+w*a[d+R];return r}},pc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},mc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gc=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=u*f+p*2,_=d[m],S=d[m+1],w=t*f+p*2,R=h[w],E=h[w+1],x=kx(n,e,_,R,s);r[p]=bm(x,y,S,E,g)}return r}};ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bl(t.settings)&&(n.settings={inTangents:Gr(t.settings.inTangents,Array),outTangents:Gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break;case Du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bl(this.settings)&&(Tp(this.settings.inTangents,t),Tp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bl(this.settings)&&(Ap(this.settings.inTangents,t),Ap(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=jl;Ts=class extends ii{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=to;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="color";_c=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="number";vc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Eo=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;As=class extends ii{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=to;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;yc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="vector";$r={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Rp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Rp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Mc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sm=new Mc,Rs=class{constructor(t){this.manager=t!==void 0?t:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";ss={},Gu=class extends Error{constructor(t,e){super(t),this.response=e}},bc=class extends Rs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=$r.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ss[t]!==void 0){ss[t].push({onLoad:e,onProgress:n,onError:s});return}ss[t]=[],ss[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ss[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,p=u!==0,y=0,g=new ReadableStream({start(m){_();function _(){d.read().then(({done:S,value:w})=>{if(S)m.close();else{y+=w.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:u});for(let E=0,x=h.length;E<x;E++){let v=h[E];v.onProgress&&v.onProgress(R)}m.enqueue(w),_()}},S=>{m.error(S)})}}});return new Response(g)}else throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(p=>u.decode(p))}}}).then(c=>{$r.add(`file:${t}`,c);let h=ss[t];delete ss[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=ss[t];if(h===void 0)throw this.manager.itemError(t),c;delete ss[t];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vr=new WeakMap,ca=class extends Rs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=$r.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Vr.get(a);d===void 0&&(d=[],Vr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Jr("img");function l(){h(),e&&e(this);let d=Vr.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Vr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),$r.remove(`image:${t}`);let f=Vr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onError&&p.onError(d)}Vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$r.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},To=class extends Rs{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Ai,o=new bc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Gt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,s),a}createDataTexture(t){let e=new Ai;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:ui,t.wrapT=e.wrapT!==void 0?e.wrapT:ui,t.magFilter=e.magFilter!==void 0?e.magFilter:ke,t.minFilter=e.minFilter!==void 0?e.minFilter:ke,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Ls),e.mipmapCount===1&&(t.minFilter=ke),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ar=class extends Rs{constructor(t){super(t)}load(t,e,n,s){let r=new gn,a=new ca(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Sc=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lu=new jt,Cp=new F,Ip=new F,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cp),Ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zl=new F,kl=new Wn,Oi=new F,Ao=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,kl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zl,kl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new F,Pp=new st,Lp=new st,Fn=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Pp,Lp),e.subVectors(Lp,Pp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ro=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vu=class extends wc{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends Sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Vu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},hs=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Wr=-90,Xr=1,ha=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new Fn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let a=new Fn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let o=new Fn(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let l=new Fn(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new Fn(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ec=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wd="\\[\\]\\.:\\/",Hx=new RegExp("["+wd+"]","g"),Ed="[^"+wd+"]",Gx="[^"+wd.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Ed),Wx=/(WCOD+)?/.source.replace("WCOD",Gx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),$x=new RegExp("^"+Vx+Wx+Xx+qx+"$"),Yx=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],Wu=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(n)||Hl.includes(e.objectIndex)||Hl.includes(s)||Hl.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Wu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];wS=new Float32Array(1),Pd=class Pd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Pd.prototype.isMatrix2=!0;Xu=Pd,rs=Zx();mi=class{static toHalfFloat(t){return Jx(t)}static fromHalfFloat(t){return Kx(t)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Xm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i_(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let y=f[u],g=f[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,y=f.length;p<y;p++){let g=f[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function mh(i,t,e){return new Go(i,{minFilter:Ls,generateMipmaps:t,type:Sn,colorSpace:er,depthBuffer:e})}function ga(i,t,e){return new xn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:bn,blending:lr,depthTest:!1,depthWrite:!1})}function wm(i){return ga(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Em(i){return ga(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function zy(){return ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Hy(i,t,e,n,s,r){let a=new ot(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,p=null;function y(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let x=E.mapping;(x===us||x===Ps||x===hr||x===Po)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(R):E=t.get(E)}return E}function g(R){let E=R.background,x=u.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(R,x));let v=R.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==v){let M=E.image;if(!(M&&(E.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;p===null&&(p=new Ud(i)),x.renderTarget=p.fromTexture(E,v,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function m(R){let E=!1,x=y(R);x===null?S(a,o):x&&x.isColor&&(S(x,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,E){let x=y(E);x&&x.isCubeTexture?(c===void 0&&(c=new qt(new Pn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:dr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qm),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ae,(h!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new qt(new Ne(2,2),new xn({name:"BackgroundMaterial",uniforms:dr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,E){R.getRGB(dh,Sd(i)),e.buffers.color.setClear(dh.r,dh.g,dh.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:m,addToRenderList:_,dispose:w}}function Gy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,I,P,D,O){let G=!1,N=d(C,D,P,I);r!==N&&(r=N,c(r.object)),G=u(C,D,P,O),G&&p(C,D,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,w(C,I,P,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,I,P,D){let O=D.wireframe===!0,G=n[I.id];G===void 0&&(G={},n[I.id]=G);let N=C.isInstancedMesh===!0?C.id:0,B=G[N];B===void 0&&(B={},G[N]=B);let z=B[P.id];z===void 0&&(z={},B[P.id]=z);let Z=z[O];return Z===void 0&&(Z=f(l()),z[O]=Z),Z}function f(C){let I=[],P=[],D=[];for(let O=0;O<e;O++)I[O]=0,P[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function u(C,I,P,D){let O=r.attributes,G=I.attributes,N=0,B=P.getAttributes();for(let z in B)if(B[z].location>=0){let at=O[z],lt=G[z];if(lt===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),at===void 0||at.attribute!==lt||lt&&at.data!==lt.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function p(C,I,P,D){let O={},G=I.attributes,N=0,B=P.getAttributes();for(let z in B)if(B[z].location>=0){let at=G[z];at===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(at=C.instanceColor));let lt={};lt.attribute=at,at&&at.data&&(lt.data=at.data),O[z]=lt,N++}r.attributes=O,r.attributesNum=N,r.index=D}function y(){let C=r.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function g(C){m(C,0)}function m(C,I){let P=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;P[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),O[C]!==I&&(i.vertexAttribDivisor(C,I),O[C]=I)}function _(){let C=r.newAttributes,I=r.enabledAttributes;for(let P=0,D=I.length;P<D;P++)I[P]!==C[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function S(C,I,P,D,O,G,N){N===!0?i.vertexAttribIPointer(C,I,P,O,G):i.vertexAttribPointer(C,I,P,D,O,G)}function w(C,I,P,D){y();let O=D.attributes,G=P.getAttributes(),N=I.defaultAttributeValues;for(let B in G){let z=G[B];if(z.location>=0){let Z=O[B];if(Z===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let at=Z.normalized,lt=Z.itemSize,Tt=t.get(Z);if(Tt===void 0)continue;let $=Tt.buffer,ut=Tt.type,Rt=Tt.bytesPerElement,zt=ut===i.INT||ut===i.UNSIGNED_INT||Z.gpuType===Cc;if(Z.isInterleavedBufferAttribute){let Mt=Z.data,kt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Fe=Z.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Wt=0;Wt<z.locationSize;Wt++)m(z.location+Wt,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Wt=0;Wt<z.locationSize;Wt++)g(z.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Wt=0;Wt<z.locationSize;Wt++)S(z.location+Wt,lt/z.locationSize,ut,at,kt*Rt,(Fe+lt/z.locationSize*Wt)*Rt,zt)}else{if(Z.isInstancedBufferAttribute){for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt,Z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)g(z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Mt=0;Mt<z.locationSize;Mt++)S(z.location+Mt,lt/z.locationSize,ut,at,lt*Rt,lt/z.locationSize*Mt*Rt,zt)}}else if(N!==void 0){let at=N[B];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(z.location,at);break;case 3:i.vertexAttrib3fv(z.location,at);break;case 4:i.vertexAttrib4fv(z.location,at);break;default:i.vertexAttrib1fv(z.location,at)}}}}_()}function R(){M();for(let C in n){let I=n[C];for(let P in I){let D=I[P];for(let O in D){let G=D[O];for(let N in G)h(G[N].object),delete G[N];delete D[O]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let P in I){let D=I[P];for(let O in D){let G=D[O];for(let N in G)h(G[N].object),delete G[N];delete D[O]}}delete n[C.id]}function x(C){for(let I in n){let P=n[I];for(let D in P){let O=P[D];if(O[C.id]===void 0)continue;let G=O[C.id];for(let N in G)h(G[N].object),delete G[N];delete O[C.id]}}}function v(C){for(let I in n){let P=n[I],D=C.isInstancedMesh===!0?C.id:0,O=P[D];if(O!==void 0){for(let G in O){let N=O[G];for(let B in N)h(N[B].object),delete N[B];delete O[G]}delete P[D],Object.keys(P).length===0&&delete n[I]}}}function M(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function Vy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qn&&x!==_n&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:R,samples:E}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ei,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,S=_*4,w=m.clippingState||null;l.value=w,w=h(p,f,S,u);for(let R=0;R!==S;++R)w[R]=e[R];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=u+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,w=u;S!==y;++S,w+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Ky(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$m}u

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
	`)}function jy(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ym}},`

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
	`)}function Qy(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$y}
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
	`)}function tM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===hr||u===Po)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Go(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===hr||u===Po,y=u===us||u===Ps;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new $i(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new $i(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===hr?f.mapping=us:u===Po&&(f.mapping=Ps),f}function l(f){let u=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function eM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function nM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,S=g.count>=65535?ia:na,w=new S(Math.ceil(_/3)*6,1),R=w.array;if(y!==null){let x=y.array;m=y.version;for(let v=0,M=0;v<_;v+=3){let b=x[v+0],C=x[v+1],I=x[v+2];R[M++]=b,R[M++]=C,R[M++]=C,R[M++]=I,R[M++]=I,R[M++]=b}}else{m=g.version;for(let x=0,v=0;x<_;x+=3){let M=x+0,b=x+1,C=x+2;R[v++]=M,R[v++]=b,R[v++]=b,R[v++]=C,R[v++]=C,R[v++]=M}}w.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,w)}function f(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function iM(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let y=0;for(let g=0;g<u;g++)y+=f[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rM(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let M=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let w=o.attributes.position.count*S,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*R*4*d),x=new io(E,w,R,d);x.type=_n,x.needsUpdate=!0;let v=S*4;for(let b=0;b<d;b++){let C=g[b],I=m[b],P=_[b],D=w*R*4*b;for(let O=0;O<C.count;O++){let G=O*v;u===!0&&(s.fromBufferAttribute(C,O),E[D+G+0]=s.x,E[D+G+1]=s.y,E[D+G+2]=s.z,E[D+G+3]=0),p===!0&&(s.fromBufferAttribute(I,O),E[D+G+4]=s.x,E[D+G+5]=s.y,E[D+G+6]=s.z,E[D+G+7]=0),y===!0&&(s.fromBufferAttribute(P,O),E[D+G+8]=s.x,E[D+G+9]=s.y,E[D+G+10]=s.z,E[D+G+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new st(w,R)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function aM(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function lM(i,t,e,n,s,r){let a=new ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new le;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let d=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qt(h,d),u=new Ro(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,S=[],w=!1,R=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(E,x)}},this.setEffects=function(E){S=E,w=S.length>0&&S[0].isRenderPass===!0;let x=a.width,v=a.height;S.length>0&&o===null&&(o=new ei(x,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new ei(x,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(b=>b.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ls(x,v),r===!0&&(c.format=Wi,c.type=ur)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(x,v),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,x){if(g||E.toneMapping===Vi&&S.length===0)return!1;if(_=x,x!==null){let v=x.width,M=x.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return w===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Vi,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=m,g=!0;let x=performance.now(),v=(x-R)/1e3;R=x;let M=a,b=o;for(let C=0;C<S.length;C++){let I=S[C];I.enabled!==!1&&(I.render(E,b,M,v),I.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,d.defines={},xe.getTransfer(p)===Ae&&(d.defines.SRGB_TRANSFER="");let C=oM[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(_),E.render(f,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function xa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xh(i,t){let e=Cm[t];e===void 0&&(e=new Int32Array(t),Cm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function uM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function dM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function fM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Lm.set(n),i.uniformMatrix2fv(this.addr,!1,Lm),fn(e,n)}}function pM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Pm.set(n),i.uniformMatrix3fv(this.addr,!1,Pm),fn(e,n)}}function mM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Im.set(n),i.uniformMatrix4fv(this.addr,!1,Im),fn(e,n)}}function gM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function _M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function vM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function yM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function MM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function bM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function SM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function _h(i){return i.version===0&&(i.compareFunction=md,i.needsUpdate=!0),i}function wM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_h(Jm):r=Zm,e.setTexture2D(t||r,s)}function EM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qm,s)}function TM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_h(Km):r=t0,e.setTextureCube(t||r,s)}function AM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jm,s)}function RM(i){switch(i){case 5126:return cM;case 35664:return hM;case 35665:return uM;case 35666:return dM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return _M;case 35669:case 35673:return vM;case 5125:return yM;case 36294:return MM;case 36295:return bM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}function CM(i,t){i.uniform1fv(this.addr,t)}function IM(i,t){let e=xa(t,this.size,2);i.uniform2fv(this.addr,e)}function PM(i,t){let e=xa(t,this.size,3);i.uniform3fv(this.addr,e)}function LM(i,t){let e=xa(t,this.size,4);i.uniform4fv(this.addr,e)}function DM(i,t){let e=xa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function NM(i,t){let e=xa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function UM(i,t){let e=xa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function FM(i,t){i.uniform1iv(this.addr,t)}function OM(i,t){i.uniform2iv(this.addr,t)}function BM(i,t){i.uniform3iv(this.addr,t)}function zM(i,t){i.uniform4iv(this.addr,t)}function kM(i,t){i.uniform1uiv(this.addr,t)}function HM(i,t){i.uniform2uiv(this.addr,t)}function GM(i,t){i.uniform3uiv(this.addr,t)}function VM(i,t){i.uniform4uiv(this.addr,t)}function WM(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_h(Jm):a=Zm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function XM(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qm,r[a])}function qM(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_h(Km):a=t0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $M(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jm,r[a])}function YM(i){switch(i){case 5126:return CM;case 35664:return IM;case 35665:return PM;case 35666:return LM;case 35674:return DM;case 35675:return NM;case 35676:return UM;case 5124:case 35670:return FM;case 35667:case 35671:return OM;case 35668:case 35672:return BM;case 35669:case 35673:return zM;case 5125:return kM;case 36294:return HM;case 36295:return GM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return $M}}function Dm(i,t){i.seq.push(t),i.map[t.id]=t}function ZM(i,t,e){let n=i.name,s=n.length;for(Dd.lastIndex=0;;){let r=Dd.exec(n),a=Dd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dm(e,c===void 0?new Fd(o,i,t):new Od(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Bd(o),Dm(e,d)),e=d}}}function Nm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function jM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function QM(i){xe._getMatrix(Um,xe.workingColorSpace,i);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jM(i.getShaderSource(t),o)}else return r}function t1(i,t){let e=QM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function n1(i,t){let e=e1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function i1(){xe.getLuminanceCoefficients(fh);let i=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function r1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ho(i){return i!==""}function Om(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function zd(i){return i.replace(o1,l1)}function l1(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zd(e)}function zm(i){return i.replace(c1,h1)}function h1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d1(i){return u1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function p1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function g1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m1[i.combine]||"ENVMAP_BLENDING_NONE"}function x1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=d1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p1(e),d=g1(e),f=s1(e),u=r1(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ho).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ho).join(`
`),g.length>0&&(g+=`
`)):(y=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),g=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),a=zd(a),a=Om(a,e),a=Bm(a,e),o=zd(o),o=Om(o,e),o=Bm(o,e),a=zm(a),o=zm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,S=m+g+o,w=Nm(s,s.VERTEX_SHADER,_),R=Nm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(R)||"",D=C.trim(),O=I.trim(),G=P.trim(),N=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,R);else{let z=Fm(s,w,"vertex"),Z=Fm(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+z+`
`+Z)}else D!==""?Vt("WebGLProgram: Program Info Log:",D):(O===""||G==="")&&(B=!1);B&&(b.diagnostics={runnable:N,programLog:D,vertexShader:{log:O,prefix:y},fragmentShader:{log:G,prefix:g}})}s.deleteShader(w),s.deleteShader(R),x=new ma(s,p),v=a1(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,JM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=KM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}function v1(i){return i===Ds||i===Fo||i===Oo}function y1(i,t,e,n,s,r){let a=new so,o=new kd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,M,b,C,I){let P=b.fog,D=C.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||O,G),B=f[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=Z!==void 0?Z.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let Tt,$,ut,Rt;if(B){let St=qi[B];Tt=St.vertexShader,$=St.fragmentShader}else{Tt=x.vertexShader,$=x.fragmentShader;let St=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,St,re),ut=St.id,Rt=re.id}let zt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),kt=C.isInstancedMesh===!0,Fe=C.isBatchedMesh===!0,Wt=!!x.map,oe=!!x.matcap,ve=!!N,tt=ve&&N.isPMREMTexture===!0,pt=!!x.aoMap,ht=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,ee=!!x.displacementMap,Ft=!!x.emissiveMap,ce=!!x.metalnessMap,me=!!x.roughnessMap,be=x.anisotropy>0,H=x.clearcoat>0,nn=x.diffuseRoughness>0,he=x.dispersion>0,Le=x.retroreflectivity>0,dt=x.iridescence>0,qe=x.sheen>0,Xt=x.transmission>0,Jt=be&&!!x.anisotropyMap,L=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,V=H&&!!x.clearcoatRoughnessMap,et=nn&&!!x.diffuseRoughnessMap,Q=dt&&!!x.iridescenceMap,ft=dt&&!!x.iridescenceThicknessMap,gt=qe&&!!x.sheenColorMap,K=qe&&!!x.sheenRoughnessMap,j=!!x.specularMap,mt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,U=Xt&&!!x.transmissionMap,J=Xt&&!!x.thicknessMap,nt=!!x.gradientMap,ct=!!x.alphaMap,yt=x.alphaTest>0,bt=!!x.alphaHash,$t=!!x.extensions,it=Vi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(it=i.toneMapping);let ie=tt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Nt={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:$,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Fe,batchingColor:Fe&&C._colorsTexture!==null,instancing:kt,instancingColor:kt&&C.instanceColor!==null,instancingMorph:kt&&C.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:oe,envMap:ve,envMapMode:ve&&N.mapping,envMapPMREM:tt,envMapMaxLod:tt?ie.length-1:null,envMapSize:tt?ie[0].width:null,aoMap:pt,lightMap:ht,bumpMap:At,normalMap:vt,displacementMap:ee,emissiveMap:Ft,normalMapObjectSpace:vt&&x.normalMapType===sm,normalMapTangentSpace:vt&&x.normalMapType===Bo,packedNormalMap:vt&&x.normalMapType===Bo&&v1(x.normalMap.format),metalnessMap:ce,roughnessMap:me,anisotropy:be,anisotropyMap:Jt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:nn,diffuseRoughnessMap:et,dispersion:he,retroreflection:Le,iridescence:dt,iridescenceMap:Q,iridescenceThicknessMap:ft,sheen:qe,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:j,specularColorMap:mt,specularIntensityMap:Ct,transmission:Xt,transmissionMap:U,thicknessMap:J,gradientMap:nt,opaque:x.transparent===!1&&x.blending===da&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:yt,alphaHash:bt,combine:x.combine,mapUv:Wt&&u(x.map.channel),aoMapUv:pt&&u(x.aoMap.channel),lightMapUv:ht&&u(x.lightMap.channel),bumpMapUv:At&&u(x.bumpMap.channel),normalMapUv:vt&&u(x.normalMap.channel),displacementMapUv:ee&&u(x.displacementMap.channel),emissiveMapUv:Ft&&u(x.emissiveMap.channel),metalnessMapUv:ce&&u(x.metalnessMap.channel),roughnessMapUv:me&&u(x.roughnessMap.channel),anisotropyMapUv:Jt&&u(x.anisotropyMap.channel),clearcoatMapUv:L&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(x.sheenRoughnessMap.channel),specularMapUv:j&&u(x.specularMap.channel),specularColorMapUv:mt&&u(x.specularColorMap.channel),specularIntensityMapUv:Ct&&u(x.specularIntensityMap.channel),transmissionMapUv:U&&u(x.transmissionMap.channel),thicknessMapUv:J&&u(x.thicknessMap.channel),alphaMapUv:ct&&u(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||be),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Wt||ct),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:lt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let M in x.defines)v.push(M),v.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(g(v,x),m(v,x)),v.push(x.customProgramCacheKey),v.join()}function g(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function m(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let v=f[x.type],M;if(v){let b=qi[v];M=Mm.clone(b.uniforms)}else M=x.uniforms;return M}function S(x,v){let M=h.get(v);return M!==void 0?++M.usedTimes:(M=new x1(i,v,x,s),c.push(M),h.set(v,M)),M}function w(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:E}}function M1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,y,g,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,u,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let S=o(f,u,p,y,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,u,p,y,g,m){let _=o(f,u,p,y,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||b1),n.length>1&&n.sort(u||Hm),s.length>1&&s.sort(u||Hm)}function d(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function S1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gm,i.set(n,[a])):s>=r.length?(a=new Gm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function w1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ot};break;case"SpotLight":e={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function E1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function A1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R1(i){let t=new w1,e=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new jt,a=new jt;function o(c){let h=0,d=0,f=0,u=0,p=0,y=0,g=0,m=0,_=0,S=0,w=0,R=0,E=0,x=0,v=0,M=0;c.sort(A1);for(let C=0,I=c.length;C<I;C++){let P=c[C],D=P.color,O=P.intensity,G=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ds?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*O,d+=D.g*O,f+=D.b*O;else if(P.isSunLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=N;let at=z.getViewportCount();for(let lt=0;lt<at;lt++)n.sunShadowMatrix[y+lt]=z.getMatrix(lt),n.sunShadowCascade[y+lt]=z._cascadeData[lt];y+=at,p++}n.sun[u]=B,u++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=P.shadow.matrix,R++}n.directional[g]=B,g++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(D).multiplyScalar(O),B.distance=G,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[_]=B;let z=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,z.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[_]=z.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=N,x++}_++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(D).multiplyScalar(O),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=B,S++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=B,m++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(O),B.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[w]=B,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let b=n.hash;(b.sunLength!==u||b.directionalLength!==g||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==S||b.hemiLength!==w||b.numSunShadows!==p||b.numDirectionalShadows!==R||b.numPointShadows!==E||b.numSpotShadows!==x||b.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,b.sunLength=u,b.directionalLength=g,b.pointLength=m,b.spotLength=_,b.rectAreaLength=S,b.hemiLength=w,b.numSunShadows=p,b.numDirectionalShadows=R,b.numPointShadows=E,b.numSpotShadows=x,b.numSpotMaps=v,n.version=T1++)}function l(c,h){let d=0,f=0,u=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let w=c[_];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(w.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Vm(i){let t=new R1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function C1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vm(i),t.set(s,[o])):r>=a.length?(o=new Vm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function N1(i,t,e){let n=new Gi,s=new st,r=new st,a=new Re,o=new uc,l=new dc,c={},h=e.maxTextureSize,d={[Cs]:bn,[bn]:Cs,[Pe]:Pe},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:I1,fragmentShader:P1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let m=this.type;this.render=function(E,x,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Up&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Co);let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(lr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=E.length;D<O;D++){let G=E[D],N=G.shadow;if(N===void 0){Vt("WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ua){if(G.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new ei(s.x,s.y,{format:Ds,type:Sn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),N.map.texture.name=G.name+".shadowMap",N.map.depthTexture=new ls(s.x,s.y,_n),N.map.depthTexture.name=G.name+".shadowMapDepth",N.map.depthTexture.format=Bi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Xe,N.map.depthTexture.magFilter=Xe}else G.isPointLight?(N.map=new Go(s.x),N.map.depthTexture=new co(s.x,Ri)):(N.map=new ei(s.x,s.y),N.map.depthTexture=new ls(s.x,s.y,Ri)),N.map.depthTexture.name=G.name+".shadowMap",N.map.depthTexture.format=Bi,this.type===Co?(N.map.depthTexture.compareFunction=z?pd:fd,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Xe,N.map.depthTexture.magFilter=Xe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();G.isPointLight!==!0&&N.updateMatrices(G,v);let at=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let lt=0;lt<Z;lt++){let Tt=N.getCamera(lt);if(G.isPointLight){let $=N.camera,ut=N.matrix,Rt=G.distance||$.far;Rt!==$.far&&($.far=Rt,$.updateProjectionMatrix()),ko.setFromMatrixPosition(G.matrixWorld),$.position.copy(ko),Nd.copy($.position),Nd.add(L1[lt]),$.up.copy(D1[lt]),$.lookAt(Nd),$.updateMatrixWorld(),ut.makeTranslation(-ko.x,-ko.y,-ko.z),Wm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Wm,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(N.map),i.clear());let $=N.getViewport(lt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(a)}n=N.getFrustum(lt),w(x,v,Tt,G,at,this.type)}N.isPointLightShadow!==!0&&this.type===ua&&_(N,v),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,C)};function _(E,x){let v=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new ei(s.x,s.y,{format:Ds,type:Sn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,v,f,y,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,v,u,y,null)}function S(E,x,v,M){let b=null,C=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=b.uuid,P=x.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let O=D[P];O===void 0&&(O=b.clone(),D[P]=O,x.addEventListener("dispose",R)),b=O}if(b.visible=x.visible,b.wireframe=x.wireframe,M===ua?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:d[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=v}return b}function w(E,x,v,M,b,C){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===ua)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let D=t.update(E),O=E.material;if(Array.isArray(O)){let G=D.groups;for(let N=0,B=G.length;N<B;N++){let z=G[N],Z=O[z.materialIndex];if(Z&&Z.visible){let at=S(E,Z,M,C);E.onBeforeShadow(i,E,x,v,D,at,z),i.renderBufferDirect(v,null,D,at,E,z),E.onAfterShadow(i,E,x,v,D,at,z)}}}else if(O.visible){let G=S(E,O,M,C);E.onBeforeShadow(i,E,x,v,D,G,null),i.renderBufferDirect(v,null,D,G,E,null),E.onAfterShadow(i,E,x,v,D,G,null)}}let P=E.children;for(let D=0,O=P.length;D<O;D++)w(P[D],x,v,M,b,C)}function R(E){E.target.removeEventListener("dispose",R);for(let v in c){let M=c[v],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function U1(i,t){function e(){let U=!1,J=new Re,nt=null,ct=new Re(0,0,0,0);return{setMask:function(yt){nt!==yt&&!U&&(i.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){U=yt},setClear:function(yt,bt,$t,it,ie){ie===!0&&(yt*=it,bt*=it,$t*=it),J.set(yt,bt,$t,it),ct.equals(J)===!1&&(i.clearColor(yt,bt,$t,it),ct.copy(J))},reset:function(){U=!1,nt=null,ct.set(-1,0,0,0)}}}function n(){let U=!1,J=!1,nt=null,ct=null,yt=null;return{setReversed:function(bt){if(J!==bt){let $t=t.get("EXT_clip_control");bt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(bt){bt?Mt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(bt){nt!==bt&&!U&&(i.depthMask(bt),nt=bt)},setFunc:function(bt){if(J&&(bt=pm[bt]),ct!==bt){switch(bt){case Wl:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=bt}},setLocked:function(bt){U=bt},setClear:function(bt){yt!==bt&&(yt=bt,J&&(bt=1-bt),i.clearDepth(bt))},reset:function(){U=!1,nt=null,ct=null,yt=null,J=!1}}}function s(){let U=!1,J=null,nt=null,ct=null,yt=null,bt=null,$t=null,it=null,ie=null;return{setTest:function(Nt){U||(Nt?Mt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!U&&(i.stencilMask(Nt),J=Nt)},setFunc:function(Nt,St,re){(nt!==Nt||ct!==St||yt!==re)&&(i.stencilFunc(Nt,St,re),nt=Nt,ct=St,yt=re)},setOp:function(Nt,St,re){(bt!==Nt||$t!==St||it!==re)&&(i.stencilOp(Nt,St,re),bt=Nt,$t=St,it=re)},setLocked:function(Nt){U=Nt},setClear:function(Nt){ie!==Nt&&(i.clearStencil(Nt),ie=Nt)},reset:function(){U=!1,J=null,nt=null,ct=null,yt=null,bt=null,$t=null,it=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,S=null,w=null,R=null,E=null,x=null,v=new ot(0,0,0),M=0,b=!1,C=null,I=null,P=null,D=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=B>=2);let Z=null,at={},lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),$=new Re().fromArray(lt),ut=new Re().fromArray(Tt);function Rt(U,J,nt,ct){let yt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(U,bt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<nt;$t++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(J+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return bt}let zt={};zt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Yr),vt(!1),ee(qu),Mt(i.CULL_FACE),ht(lr);function Mt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Fe(U,J){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[U]===J?!1:(i.bindFramebuffer(U,J),f[U]=J,!0)}function Wt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function oe(U,J){let nt=p,ct=!1;if(U){nt=u.get(J),nt===void 0&&(nt=[],u.set(J,nt));let yt=U.textures;if(nt.length!==yt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,$t=yt.length;bt<$t;bt++)nt[bt]=i.COLOR_ATTACHMENT0+bt;nt.length=yt.length,ct=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(nt)}function ve(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let tt={[cr]:i.FUNC_ADD,[Op]:i.FUNC_SUBTRACT,[Bp]:i.FUNC_REVERSE_SUBTRACT};tt[zp]=i.MIN,tt[kp]=i.MAX;let pt={[Hp]:i.ZERO,[Gp]:i.ONE,[Vp]:i.SRC_COLOR,[Zu]:i.SRC_ALPHA,[Zp]:i.SRC_ALPHA_SATURATE,[$p]:i.DST_COLOR,[Xp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[Ju]:i.ONE_MINUS_SRC_ALPHA,[Yp]:i.ONE_MINUS_DST_COLOR,[qp]:i.ONE_MINUS_DST_ALPHA,[Jp]:i.CONSTANT_COLOR,[Kp]:i.ONE_MINUS_CONSTANT_COLOR,[jp]:i.CONSTANT_ALPHA,[Qp]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(U,J,nt,ct,yt,bt,$t,it,ie,Nt){if(U===lr){g===!0&&(kt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),U!==Fp){if(U!==m||Nt!==b){if((_!==cr||R!==cr)&&(i.blendEquation(i.FUNC_ADD),_=cr,R=cr),Nt)switch(U){case da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFunc(i.ONE,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",U);break}else switch(U){case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $u:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",U);break}S=null,w=null,E=null,x=null,v.set(0,0,0),M=0,m=U,b=Nt}return}yt=yt||J,bt=bt||nt,$t=$t||ct,(J!==_||yt!==R)&&(i.blendEquationSeparate(tt[J],tt[yt]),_=J,R=yt),(nt!==S||ct!==w||bt!==E||$t!==x)&&(i.blendFuncSeparate(pt[nt],pt[ct],pt[bt],pt[$t]),S=nt,w=ct,E=bt,x=$t),(it.equals(v)===!1||ie!==M)&&(i.blendColor(it.r,it.g,it.b,ie),v.copy(it),M=ie),m=U,b=!1}function At(U,J){U.side===Pe?kt(i.CULL_FACE):Mt(i.CULL_FACE);let nt=U.side===bn;J&&(nt=!nt),vt(nt),U.blending===da&&U.transparent===!1?ht(lr):ht(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ct=U.stencilWrite;o.setTest(ct),ct&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function ee(U){U!==Dp?(Mt(i.CULL_FACE),U!==I&&(U===qu?i.cullFace(i.BACK):U===Np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=U}function Ft(U){U!==P&&(N&&i.lineWidth(U),P=U)}function ce(U,J,nt){U?(Mt(i.POLYGON_OFFSET_FILL),(D!==J||O!==nt)&&(D=J,O=nt,a.getReversed()&&(J=-J,nt=-nt),i.polygonOffset(J,nt))):kt(i.POLYGON_OFFSET_FILL)}function me(U){U?Mt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function be(U){U===void 0&&(U=i.TEXTURE0+G-1),Z!==U&&(i.activeTexture(U),Z=U)}function H(U,J,nt){nt===void 0&&(Z===null?nt=i.TEXTURE0+G-1:nt=Z);let ct=at[nt];ct===void 0&&(ct={type:void 0,texture:void 0},at[nt]=ct),(ct.type!==U||ct.texture!==J)&&(Z!==nt&&(i.activeTexture(nt),Z=nt),i.bindTexture(U,J||zt[U]),ct.type=U,ct.texture=J)}function nn(){let U=at[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function dt(){try{i.texSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function qe(){try{i.texSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function V(){try{i.texImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Q(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function ft(U,J){d[U]!==J&&(i.pixelStorei(U,J),d[U]=J)}function gt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function K(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function j(U,J){let nt=c.get(J);nt===void 0&&(nt=new WeakMap,c.set(J,nt));let ct=nt.get(U);ct===void 0&&(ct=i.getUniformBlockIndex(J,U.name),i.uniformBlockBinding(J,ct,ct),nt.set(U,ct))}function mt(U,J,nt){let yt=c.get(J).get(U);l[yt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,at={},f={},l={},u=new WeakMap,p=[],y=null,g=!1,m=null,_=null,S=null,w=null,R=null,E=null,x=null,v=new ot(0,0,0),M=0,b=!1,C=null,I=null,P=null,D=null,O=null,$.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:kt,bindFramebuffer:Fe,getBoundFramebuffer:Wt,drawBuffers:oe,useProgram:ve,setBlending:ht,setMaterial:At,setFlipSided:vt,setCullFace:ee,setLineWidth:Ft,setPolygonOffset:ce,setScissorTest:me,activeTexture:be,bindTexture:H,unbindTexture:nn,compressedTexImage2D:he,compressedTexImage3D:Le,texImage2D:V,texImage3D:et,pixelStorei:ft,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:mt,texStorage2D:L,texStorage3D:T,texSubImage2D:dt,texSubImage3D:qe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Jt,scissor:gt,viewport:K,reset:Ct}}function F1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):Jr("canvas")}function _(L,T,V){let et=1,Q=Jt(L);if((Q.width>V||Q.height>V)&&(et=V/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ft=Math.floor(et*Q.width),gt=Math.floor(et*Q.height);f===void 0&&(f=m(ft,gt));let K=T?m(ft,gt):f;return K.width=ft,K.height=gt,K.getContext("2d").drawImage(L,0,0,ft,gt),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ft+"x"+gt+")."),K}else return"data"in L&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function S(L){return L.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,T,V,et,Q,ft=!1){if(L!==null){if(i[L]!==void 0)return i[L];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt;et&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8),V===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),V===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),T===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8),V===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),V===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),V===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let j=ft?eo:xe.getTransfer(Q);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=j===Ae?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),V===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(L,T){let V;return L?T===null||T===Ri||T===ur?V=i.DEPTH24_STENCIL8:T===_n?V=i.DEPTH32F_STENCIL8:T===fa&&(V=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ri||T===ur?V=i.DEPTH_COMPONENT24:T===_n?V=i.DEPTH_COMPONENT32F:T===fa&&(V=i.DEPTH_COMPONENT16),V}function v(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xe&&L.minFilter!==ke?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){let T=new WeakRef(L);n.get(L).__ref=T,p.add(T),y.register(L,T,T)}function b(L){let T=n.get(L).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function C(L){P(L.target)}function I(L){D(L.target)}function P(L){L.removeEventListener("dispose",C),b(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function D(L){L.removeEventListener("dispose",I),b(L),B(L)}function O(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):P(T))}p.clear(),d.clear()}function G(L){let T=n.get(L);if(T.__webglInit===void 0)return;let V=L.source,et=u.get(V);if(et){let Q=et[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&N(L),Object.keys(et).length===0&&u.delete(V)}n.remove(L)}function N(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let V=L.source,et=u.get(V);delete et[T.__cacheKey],a.memory.textures--}function B(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&P(V),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ft=0;ft<T.__webglFramebuffer[Q].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=L.textures;for(let Q=0,ft=et.length;Q<ft;Q++){let gt=n.get(et[Q]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(L)}let z=0;function Z(){z=0}function at(){return z}function lt(L){z=L}function Tt(){let L=z;return L>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,L}function $(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ut(L,T){let V=n.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let et=L.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function Rt(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ht(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function zt(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ht(V,L,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function Mt(L,T){let V=n.get(L);if(L.version>0&&V.__version!==L.version){At(V,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let kt={[Vn]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},Fe={[Xe]:i.NEAREST,[Rc]:i.NEAREST_MIPMAP_NEAREST,[sd]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[nm]:i.LINEAR_MIPMAP_NEAREST,[Ls]:i.LINEAR_MIPMAP_LINEAR},Wt={[am]:i.NEVER,[md]:i.ALWAYS,[om]:i.LESS,[fd]:i.LEQUAL,[lm]:i.EQUAL,[pd]:i.GEQUAL,[cm]:i.GREATER,[hm]:i.NOTEQUAL};function oe(L,T){let V=T.magFilter,et=T.minFilter;if(T.type===_n&&T.format!==Bi&&T.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((V!==Xe||et!==Xe&&et!==Rc)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Xe,et=et!==Xe&&et!==ke&&T.mipmaps.length>0?Rc:Xe),i.texParameteri(L,i.TEXTURE_WRAP_S,kt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,kt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,kt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Fe[V]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Fe[et]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xe||T.minFilter!==sd&&T.minFilter!==Ls||T.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),M(T));let et=T.source,Q=u.get(et);Q===void 0&&(Q={},u.set(et,Q));let ft=$(T);if(ft!==L.__cacheKey){Q[ft]===void 0&&(Q[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[ft].usedTimes++;let gt=Q[L.__cacheKey];gt!==void 0&&(Q[L.__cacheKey].usedTimes--,gt.usedTimes===0&&N(T)),L.__cacheKey=ft,L.__webglTexture=Q[ft].texture}return V}function tt(L,T,V){return Math.floor(Math.floor(L/V)/T)}function pt(L,T,V,et){let ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,et,T.data);else{ft.sort((Ct,U)=>Ct.start-U.start);let gt=0;for(let Ct=1;Ct<ft.length;Ct++){let U=ft[gt],J=ft[Ct],nt=U.start+U.count,ct=tt(J.start,T.width,4),yt=tt(U.start,T.width,4);J.start<=nt+1&&ct===yt&&tt(J.start+J.count-1,T.width,4)===ct?U.count=Math.max(U.count,J.start+J.count-U.start):(++gt,ft[gt]=J)}ft.length=gt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,U=ft.length;Ct<U;Ct++){let J=ft[Ct],nt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),yt=nt%T.width,bt=Math.floor(nt/T.width),$t=ct,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,yt,bt,$t,it,V,et,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ht(L,T,V){let et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=i.TEXTURE_3D);let Q=ve(L,T),ft=T.source;e.bindTexture(et,L.__webglTexture,i.TEXTURE0+V);let gt=n.get(ft);if(ft.version!==gt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=xe.getPrimaries(xe.workingColorSpace),ie=T.colorSpace===ds?null:xe.getPrimaries(T.colorSpace),Nt=T.colorSpace===ds||it===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=_(T.image,!1,s.maxTextureSize);j=Xt(T,j);let mt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),U=E(T.internalFormat,mt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);oe(et,T);let J,nt=T.mipmaps,ct=T.isVideoTexture!==!0,yt=gt.__version===void 0||Q===!0,bt=ft.dataReady,$t=v(T,j);if(T.isDepthTexture)U=x(T.format===Wi,T.type),yt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,U,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,mt,Ct,null));else if(T.isDataTexture)if(nt.length>0){ct&&yt&&e.texStorage2D(i.TEXTURE_2D,$t,U,nt[0].width,nt[0].height);for(let it=0,ie=nt.length;it<ie;it++)J=nt[it],ct?bt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,mt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,it,U,J.width,J.height,0,mt,Ct,J.data);T.generateMipmaps=!1}else ct?(yt&&e.texStorage2D(i.TEXTURE_2D,$t,U,j.width,j.height),bt&&pt(T,j,mt,Ct)):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,mt,Ct,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,U,nt[0].width,nt[0].height,j.depth);for(let it=0,ie=nt.length;it<ie;it++)if(J=nt[it],T.format!==si)if(mt!==null)if(ct){if(bt)if(T.layerUpdates.size>0){let Nt=Td(J.width,J.height,T.format,T.type);for(let St of T.layerUpdates){let re=J.data.subarray(St*Nt/J.data.BYTES_PER_ELEMENT,(St+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,St,J.width,J.height,1,mt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,mt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,U,J.width,J.height,j.depth,0,J.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,j.depth,mt,Ct,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,U,J.width,J.height,j.depth,0,mt,Ct,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&yt&&e.texStorage2D(i.TEXTURE_2D,$t,U,nt[0].width,nt[0].height);for(let it=0,ie=nt.length;it<ie;it++)J=nt[it],T.format!==si?mt!==null?ct?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,mt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,it,U,J.width,J.height,0,J.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?bt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,mt,Ct,J.data):e.texImage2D(i.TEXTURE_2D,it,U,J.width,J.height,0,mt,Ct,J.data)}else if(T.isDataArrayTexture)if(ct){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,U,j.width,j.height,j.depth),bt)if(T.layerUpdates.size>0){let it=Td(j.width,j.height,T.format,T.type);for(let ie of T.layerUpdates){let Nt=j.data.subarray(ie*it/j.data.BYTES_PER_ELEMENT,(ie+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,j.width,j.height,1,mt,Ct,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,Ct,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,mt,Ct,j.data);else if(T.isData3DTexture)ct?(yt&&e.texStorage3D(i.TEXTURE_3D,$t,U,j.width,j.height,j.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,Ct,j.data)):e.texImage3D(i.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,mt,Ct,j.data);else if(T.isFramebufferTexture){if(yt)if(ct)e.texStorage2D(i.TEXTURE_2D,$t,U,j.width,j.height);else{let it=j.width,ie=j.height;for(let Nt=0;Nt<$t;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,U,it,ie,0,mt,Ct,null),it>>=1,ie>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),d.add(T),it.onpaint=re=>{let sn=re.changedElements;for(let vi of d)sn.includes(vi.image)&&(vi.needsUpdate=!0)},it.requestPaint();return}let ie;try{ie=it.getElementImageDefaultSize(j)}catch(re){if(re.name!=="InvalidStateError")throw re;it.requestPaint();return}let Nt=Math.ceil(ie.width),St=Math.ceil(ie.height);if(Nt===0||St===0)return;(yt||L.__width!==Nt||L.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Nt,L.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ct&&yt){let it=Jt(nt[0]);e.texStorage2D(i.TEXTURE_2D,$t,U,it.width,it.height)}for(let it=0,ie=nt.length;it<ie;it++)J=nt[it],ct?bt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt,Ct,J):e.texImage2D(i.TEXTURE_2D,it,U,mt,Ct,J);T.generateMipmaps=!1}else if(ct){if(yt){let it=Jt(j);e.texStorage2D(i.TEXTURE_2D,$t,U,it.width,it.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ct,j)}else e.texImage2D(i.TEXTURE_2D,0,U,mt,Ct,j);S(T)&&T.mipmapsAutoUpdate===!0&&w(et),gt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function At(L,T,V){if(T.image.length!==6)return;let et=ve(L,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let ft=n.get(Q);if(Q.version!==ft.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let gt=xe.getPrimaries(xe.workingColorSpace),K=T.colorSpace===ds?null:xe.getPrimaries(T.colorSpace),j=T.colorSpace===ds||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,U=[];for(let St=0;St<6;St++)!mt&&!Ct?U[St]=_(T.image[St],!0,s.maxCubemapSize):U[St]=Ct?T.image[St].image:T.image[St],U[St]=Xt(T,U[St]);let J=U[0],nt=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),yt=E(T.internalFormat,nt,ct,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,$t=ft.__version===void 0||et===!0,it=Q.dataReady,ie=v(T,J);oe(i.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(yt=x(T.format===Wi,T.type),$t)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,J.width,J.height,0,nt,ct,null)}else if(mt){bt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,yt,J.width,J.height);for(let St=0;St<6;St++){Nt=U[St].mipmaps;for(let re=0;re<Nt.length;re++){let sn=Nt[re];T.format!==si?nt!==null?bt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,sn.width,sn.height,nt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,yt,sn.width,sn.height,0,sn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,sn.width,sn.height,nt,ct,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,yt,sn.width,sn.height,0,nt,ct,sn.data)}}}else{if(Nt=T.mipmaps,bt&&$t){Nt.length>0&&ie++;let St=Jt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,U[St].width,U[St].height,nt,ct,U[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,U[St].width,U[St].height,0,nt,ct,U[St].data);for(let re=0;re<Nt.length;re++){let vi=Nt[re].image[St].image;bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,vi.width,vi.height,nt,ct,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,yt,vi.width,vi.height,0,nt,ct,vi.data)}}else{bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,ct,U[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,nt,ct,U[St]);for(let re=0;re<Nt.length;re++){let sn=Nt[re];bt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,nt,ct,sn.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,yt,nt,ct,sn.image[St])}}}S(T)&&T.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ft.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function vt(L,T,V,et,Q,ft){let gt=r.convert(V.format,V.colorSpace),K=r.convert(V.type),j=E(V.internalFormat,gt,K,V.normalized,V.colorSpace),mt=n.get(T),Ct=n.get(V);if(Ct.__renderTarget=T,!mt.__hasExternalTextures){let U=Math.max(1,T.width>>ft),J=Math.max(1,T.height>>ft);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ft,j,U,J,T.depth,0,gt,K,null):e.texImage2D(Q,ft,j,U,J,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),dt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Ct.__webglTexture,0,Le(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Ct.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(L,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let et=T.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ft=x(T.stencilBuffer,Q),gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(T),ft,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,L)}else{let et=T.textures;for(let Q=0;Q<et.length;Q++){let ft=et[Q],gt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),j=E(ft.internalFormat,gt,K,ft.normalized,ft.colorSpace);dt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(T),j,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(L,T,V){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ft=et?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),et?Mt(T.depthTexture,0):ut(T.depthTexture,0);let gt=Q.__webglTexture,K=Le(T),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,mt=T.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)dt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,gt,0);else if(T.depthTexture.format===Wi)dt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(L){let T=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=et}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Ft(T.__webglFramebuffer[et],L,et);else L.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],L,0):Ft(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[et],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ft)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,T,V){let et=n.get(L);T!==void 0&&vt(et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ce(L)}function be(L){let T=L.texture,V=n.get(L),et=n.get(T);L.addEventListener("dispose",I),M(L);let Q=L.textures,ft=L.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=T.version,a.memory.textures++),ft){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let j=0;j<T.mipmaps.length;j++)V.__webglFramebuffer[K][j]=i.createFramebuffer()}else V.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[K]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,j=Q.length;K<j;K++){let mt=n.get(Q[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&dt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];V.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let mt=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),U=E(j.internalFormat,mt,Ct,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=Le(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,V.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),oe(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)vt(V.__webglFramebuffer[K][j],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else vt(V.__webglFramebuffer[K],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(T)?w(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,j=Q.length;K<j;K++){let mt=Q[K],Ct=n.get(mt),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ct.__webglTexture),oe(U,mt),vt(V.__webglFramebuffer,L,mt,i.COLOR_ATTACHMENT0+K,U,0),S(mt)&&w(U)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),oe(K,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)vt(V.__webglFramebuffer[j],L,T,i.COLOR_ATTACHMENT0,K,j);else vt(V.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,K,0);S(T)?w(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ce(L)}function H(L){let T=L.textures;for(let V=0,et=T.length;V<et;V++){let Q=T[V];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ft=R(L),gt=n.get(Q).__webglTexture;e.bindTexture(ft,gt),w(ft),e.unbindTexture()}}}let nn=[];function he(L){if(L.samples>0){if(dt(L)===!1){let T=L.textures,V=L.width,et=L.height,Q=i.COLOR_BUFFER_BIT,ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(L),K=T.length>1;if(K)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Ct=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,Q,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&nn.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Ct=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Le(L){return Math.min(s.maxSamples,L.samples)}function dt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Xt(L,T){let V=L.colorSpace,et=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==er&&V!==ds&&(xe.getTransfer(V)===Ae?(et!==si||Q!==qn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",V)),T}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Z,this.getTextureUnits=at,this.setTextureUnits=lt,this.setTexture2D=ut,this.setTexture2DArray=Rt,this.setTexture3D=zt,this.setTextureCube=Mt,this.rebindTextures=me,this.setupRenderTarget=be,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=dt,this.dispose=O}function O1(i,t){function e(n,s=ds){let r,a=xe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return i.BYTE;if(n===ad)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===hd)return i.RGB;if(n===si)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===pa)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Fo||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return r.COMPRESSED_R11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===qc||n===$c||n===Yc||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===ah||n===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Oo||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function H1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Sd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,S,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,w=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(e0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G1(i,t,e,n){let s={},r={};function a(_,S){let w=S.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,S){let w=s[_.id];w===void 0&&(p(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",g));let R=S.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=i.createBuffer(),w=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],w=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,x=w.length;E<x;E++){let v=w[E];if(Array.isArray(v))for(let M=0,b=v.length;M<b;M++)h(v[M],E,M,R);else h(v,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,w,R){if(f(_,S,w,R)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let v=0;for(let M=0;M<x.length;M++){let b=x[M],C=y(b,!0);d(b,_.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function d(_,S,w){typeof _=="number"||typeof _=="boolean"?S[w]=_:_.isMatrix3?(S[w]=_.elements[0],S[w+1]=_.elements[1],S[w+2]=_.elements[2],S[w+3]=0,S[w+4]=_.elements[3],S[w+5]=_.elements[4],S[w+6]=_.elements[5],S[w+7]=0,S[w+8]=_.elements[6],S[w+9]=_.elements[7],S[w+10]=_.elements[8],S[w+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-w),w):_.toArray(S,w)}function f(_,S,w,R){let E=_.value,x=S+"_"+w;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let v=R[x],M=!1;for(let b=0;b<E.length;b++)u(E[b],v,b)===!0&&(M=!0);return M}return u(E,R,x)}function u(_,S,w){if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:ArrayBuffer.isView(_)?S[w]=_.slice():S[w]=_.clone(),!0;{let R=S[w];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return S[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let S=_.uniforms,w=0,R=16;for(let x=0,v=S.length;x<v;x++){let M=Array.isArray(S[x])?S[x]:[S[x]];for(let b=0,C=M.length;b<C;b++){let I=M[b],P=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(S[x])||Array.isArray(I.value),O=w;for(let N=0,B=P.length;N<B;N++){let z=P[N],Z=y(z,D),at=w%R,lt=at%Z.boundary,Tt=at+lt;w+=lt,Tt!==0&&R-Tt<Z.storage&&(w+=R-Tt),N===0&&(O=w),w+=Z.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((w-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let E=w%R;return E>0&&(w+=R-E),_.__size=w,_.__cache={},this}function y(_,S){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}function W1(){return Xi===null&&(Xi=new Ai(V1,16,16,Ds,Sn),Xi.name="DFG_LUT",Xi.minFilter=ke,Xi.magFilter=ke,Xi.wrapS=ui,Xi.wrapT=ui,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,w_,E_,T_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,$_,Y_,Z_,J_,K_,j_,Q_,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,_v,vv,yv,Mv,bv,Sv,wv,Ev,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,kv,Hv,Gv,Vv,Wv,Xv,qv,$v,Yv,Zv,Jv,Kv,jv,Qv,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,_y,vy,yy,My,by,Sy,wy,Ey,Ty,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,Qt,Go,ph,Oy,Tm,By,Ud,wt,qi,dh,ky,qm,Am,qy,$y,$m,Ym,Yy,Zy,Jy,$i,oM,Zm,Jm,Km,jm,Qm,t0,Rm,Cm,Im,Pm,Lm,Fd,Od,Bd,Dd,ma,JM,KM,Um,e1,fh,o1,c1,u1,f1,m1,_1,kd,Hd,T1,I1,P1,L1,D1,Wm,ko,Nd,B1,z1,Gd,Vd,k1,e0,V1,Xi,gh,On=Ye(()=>{Ld();Ld();s_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r_=`#ifdef USE_ALPHAHASH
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
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h_=`#ifdef USE_AOMAP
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
#endif`,u_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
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
#endif`,f_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A_=`#define PI 3.141592653589793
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
} // validated`,R_=`vec3 transformedNormal = objectNormal;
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
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",N_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W_=`#ifdef USE_GRADIENTMAP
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
}`,X_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z_=`#ifdef USE_ANISOTROPY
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
#endif`,J_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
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
#endif`,ev=`uniform sampler2D dfgLUT;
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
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
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform float backgroundBlurriness;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,dy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,My=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:s_,alphahash_pars_fragment:r_,alphamap_fragment:a_,alphamap_pars_fragment:o_,alphatest_fragment:l_,alphatest_pars_fragment:c_,aomap_fragment:h_,aomap_pars_fragment:u_,batching_pars_vertex:d_,batching_vertex:f_,begin_vertex:p_,beginnormal_vertex:m_,bsdfs:g_,iridescence_fragment:x_,bumpmap_pars_fragment:__,clipping_planes_fragment:v_,clipping_planes_pars_fragment:y_,clipping_planes_pars_vertex:M_,clipping_planes_vertex:b_,color_fragment:S_,color_pars_fragment:w_,color_pars_vertex:E_,color_vertex:T_,common:A_,defaultnormal_vertex:R_,displacementmap_pars_vertex:C_,displacementmap_vertex:I_,emissivemap_fragment:P_,emissivemap_pars_fragment:L_,colorspace_fragment:D_,colorspace_pars_fragment:N_,envmap_fragment:U_,envmap_common_pars_fragment:F_,envmap_pars_fragment:O_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:Z_,envmap_vertex:z_,fog_vertex:k_,fog_pars_vertex:H_,fog_fragment:G_,fog_pars_fragment:V_,gradientmap_pars_fragment:W_,lightmap_pars_fragment:X_,lights_lambert_fragment:q_,lights_lambert_pars_fragment:$_,lights_pars_begin:Y_,lights_toon_fragment:J_,lights_toon_pars_fragment:K_,lights_phong_fragment:j_,lights_phong_pars_fragment:Q_,lights_physical_fragment:tv,lights_physical_pars_fragment:ev,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,lightprobes_pars_fragment:rv,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:hv,map_pars_fragment:uv,map_particle_fragment:dv,map_particle_pars_fragment:fv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:xv,morphnormal_vertex:_v,morphtarget_pars_vertex:vv,morphtarget_vertex:yv,normal_fragment_begin:Mv,normal_fragment_maps:bv,normal_pars_fragment:Sv,normal_pars_vertex:wv,normal_vertex:Ev,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:Iv,opaque_fragment:Pv,packing:Lv,premultiplied_alpha_fragment:Dv,project_vertex:Nv,dithering_fragment:Uv,dithering_pars_fragment:Fv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:kv,shadowmap_vertex:Hv,shadowmask_pars_fragment:Gv,skinbase_vertex:Vv,skinning_pars_vertex:Wv,skinning_vertex:Xv,skinnormal_vertex:qv,specularmap_fragment:$v,specularmap_pars_fragment:Yv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:Kv,transmission_pars_fragment:jv,uv_pars_fragment:Qv,uv_pars_vertex:ty,uv_vertex:ey,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:ay,cube_vert:oy,cube_frag:ly,depth_vert:cy,depth_frag:hy,distance_vert:uy,distance_frag:dy,equirect_vert:fy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:xy,meshbasic_frag:_y,meshlambert_vert:vy,meshlambert_frag:yy,meshmatcap_vert:My,meshmatcap_frag:by,meshnormal_vert:Sy,meshnormal_frag:wy,meshphong_vert:Ey,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ry,meshtoon_vert:Cy,meshtoon_frag:Iy,points_vert:Py,points_frag:Ly,shadow_vert:Dy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Fy},Go=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:lr});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===Ls&&(e.minFilter=ke),new ha(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ph=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ha(1,10,null),this._boxMesh=new qt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===us||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Oy=256,Tm=256,By=512,Ud=class{constructor(t){this._cubeMapGenerator=new ph(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zo(6/r),16),Oy),o=Math.min(2*a,Tm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mh(a,!1,!1),n.texture.minFilter=ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zy());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===us||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zo(s),Tm),By);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};wt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},qi={basic:{uniforms:Ln([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ln([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ln([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ln([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ln([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ln([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ln([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ln([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ln([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ln([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ln([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Ln([wt.common,wt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Ln([wt.lights,wt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};qi.physical={uniforms:Ln([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};dh={r:0,b:0,g:0},ky=new jt,qm=new Zt;qm.set(-1,0,0,0,1,0,0,0,1);Am=256,qy=3,$y=20,$m=256,Ym=16,Yy=3,Zy=new F,Jy=new ot,$i=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ph(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Jy));let g=new ha(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Am,zo(t))}_fromTexture(t,e){t.mapping===us||t.mapping===Ps?this._setSize(t.image.length===0?Am:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mh(t,!1,!1),n=Math.log2(t)-qy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ky(),this._integrationMaterial=jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ym);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};oM={[Ku]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[Io]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[ed]:"CUSTOM_TONE_MAPPING"};Zm=new gn,Jm=new ls(1,1),Km=new co(1),jm=new io,Qm=new ec,t0=new lo,Rm=[],Cm=[],Im=new Float32Array(16),Pm=new Float32Array(9),Lm=new Float32Array(4);Fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=RM(e.type)}},Od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=YM(e.type)}},Bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dd=/(\w+)(\])?(\[|\.)?/g;ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ZM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};JM=37297,KM=0;Um=new Zt;e1={[Ku]:"Linear",[ju]:"Reinhard",[Qu]:"Cineon",[td]:"ACESFilmic",[Io]:"AgX",[nd]:"Neutral",[ed]:"Custom"};fh=new F;o1=/^[ \t]*#include +<([\w\d./]+)>/gm;c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;u1={[Co]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};f1={[Ps]:"ENVMAP_MODE_REFRACTION"};m1={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[tm]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};_1=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hd(t),e.set(t,n)),n}},Hd=class{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}};T1=0;I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
}`,L1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],D1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Wm=new jt,ko=new F,Nd=new F;B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,y=typeof XRWebGLBinding<"u",g=new Gd,m={},_=e.getContextAttributes(),S=null,w=null,R=[],E=[],x=new st,v=null,M=null,b=new Fn;b.viewport=new Re;let C=new Fn;C.viewport=new Re;let I=[b,C],P=new Ec,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=R[$];return ut===void 0&&(ut=new ta,R[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=R[$];return ut===void 0&&(ut=new ta,R[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=R[$];return ut===void 0&&(ut=new ta,R[$]=ut),ut.getHandSpace()};function G($){let ut=E.indexOf($.inputSource);if(ut===-1)return;let Rt=R[ut];Rt!==void 0&&(Rt.update($.inputSource,$.frame,c||a),Rt.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let $=0;$<R.length;$++){let ut=E[$];ut!==null&&(E[$]=null,R[$].disconnect(ut))}D=null,O=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(S),u=null,f=null,d=null,s=null,w=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(x.width,x.height,!1),M!==null){let $=M.camera;$.fov=M.fov,$.zoom=M.zoom,$.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,zt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?Wi:Bi,zt=_.stencil?ur:Ri);let kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new ei(f.textureWidth,f.textureHeight,{format:si,type:qn,depthTexture:new ls(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new ei(u.framebufferWidth,u.framebufferHeight,{format:si,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B($){for(let ut=0;ut<$.removed.length;ut++){let Rt=$.removed[ut],zt=E.indexOf(Rt);zt>=0&&(E[zt]=null,R[zt].disconnect(Rt))}for(let ut=0;ut<$.added.length;ut++){let Rt=$.added[ut],zt=E.indexOf(Rt);if(zt===-1){for(let kt=0;kt<R.length;kt++)if(kt>=E.length){E.push(Rt),zt=kt;break}else if(E[kt]===null){E[kt]=Rt,zt=kt;break}if(zt===-1)break}let Mt=R[zt];Mt&&Mt.connect(Rt)}}function z($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,Rt=$.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),P.near=C.near=b.near=ut,P.far=C.far=b.far=Rt,(D!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,O=P.far),P.layers.mask=$.layers.mask|6,b.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let zt=$.parent,Mt=P.cameras;z(P,zt);for(let kt=0;kt<Mt.length;kt++)z(Mt[kt],zt);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&$.isPerspectiveCamera&&(M={camera:$,fov:$.fov,zoom:$.zoom}),Z($,P,zt)};function Z($,ut,Rt){Rt===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(Rt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=jr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return m[$]};let at=null;function lt($,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let Rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let zt=!1;Rt.length!==P.cameras.length&&(P.cameras.length=0,zt=!0);for(let Wt=0;Wt<Rt.length;Wt++){let oe=Rt[Wt],ve=null;if(u!==null)ve=u.getViewport(oe);else{let pt=d.getViewSubImage(f,oe);ve=pt.viewport,Wt===0&&(t.setRenderTargetTextures(w,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(w))}let tt=I[Wt];tt===void 0&&(tt=new Fn,tt.layers.enable(Wt),tt.viewport=new Re,I[Wt]=tt),tt.matrix.fromArray(oe.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(oe.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ve.x,ve.y,ve.width,ve.height),Wt===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),zt===!0&&P.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Wt=d.getDepthInformation(Rt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<Rt.length;Wt++){let oe=Rt[Wt].camera;if(oe){let ve=m[oe];ve||(ve=new ho,m[oe]=ve);let tt=d.getCameraImage(oe);ve.sourceTexture=tt}}}}for(let Rt=0;Rt<R.length;Rt++){let zt=E[Rt],Mt=R[Rt];zt!==null&&Mt!==void 0&&Mt.update(zt,ut,c||a)}at&&at($,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Tt=new Xm;Tt.setAnimationLoop(lt),this.setAnimationLoop=function($){at=$},this.dispose=function(){}}},k1=new jt,e0=new Zt;e0.set(-1,0,0,0,1,0,0,0,1);V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;gh=class{constructor(t={}){let{canvas:e=um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=u,g=new Set([Nc,Dc,Lc]),m=new Set([qn,Ri,fa,ur,Ic,Pc]),_=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,x=[],v=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,I=null,P=null,D=null,O=null;this._outputColorSpace=Ze;let G=0,N=0,B=null,z=-1,Z=null,at=new Re,lt=new Re,Tt=null,$=new ot(0),ut=0,Rt=e.width,zt=e.height,Mt=1,kt=null,Fe=null,Wt=new Re(0,0,Rt,zt),oe=new Re(0,0,Rt,zt),ve=!1,tt=new Gi,pt=new nc,ht=!1,At=!1,vt=new jt,ee=new F,Ft=new Re,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function be(){return B===null?Mt:1}let H=n;function nn(A,k){return e.getContext(A,k)}let he,Le,dt,qe,Xt,Jt,L,T,V,et,Q,ft,gt,K,j,mt,Ct,U,J,nt,ct,yt,bt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let k="webgl2";if(H=nn(k,A),H===null)throw nn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+A.message),A}function $t(){he=new eM(H),he.init(),ct=new O1(H,he),Le=new Wy(H,he,t,ct),dt=new U1(H,he),Le.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),P=H.createFramebuffer(),D=H.createFramebuffer(),O=H.createFramebuffer(),qe=new sM(H),Xt=new M1,Jt=new F1(H,he,dt,Xt,Le,ct,qe),L=new tM(b),T=new i_(H),yt=new Gy(H,T),V=new nM(H,T,qe,yt),et=new aM(H,V,T,yt,qe),U=new rM(H,Le,Jt),j=new Xy(Xt),Q=new y1(b,L,he,Le,yt,j),ft=new H1(b,Xt),gt=new S1,K=new C1(he),Ct=new Hy(b,L,dt,et,p,l),mt=new N1(b,et,Le),bt=new G1(H,qe,Le,dt),J=new Vy(H,he,qe),nt=new iM(H,he,qe),qe.programs=Q.programs,b.capabilities=Le,b.extensions=he,b.properties=Xt,b.renderLists=gt,b.shadowMap=mt,b.state=dt,b.info=qe}y!==qn&&(M=new lM(y,e.width,e.height,o,s,r));let it=new Vd(b,H);this.xr=it,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(A){A===void 0||A===Mt||(Mt=A,this.setSize(Rt,zt,!1))},this.getSize=function(A){return A.set(Rt,zt)},this.setSize=function(A,k,q=!0){if(it.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,zt=k,e.width=Math.floor(A*Mt),e.height=Math.floor(k*Mt),q===!0&&(e.style.width=A+"px",e.style.height=k+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Rt*Mt,zt*Mt).floor()},this.setDrawingBufferSize=function(A,k,q){Rt=A,zt=k,Mt=q,e.width=Math.floor(A*q),e.height=Math.floor(k*q),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(y===qn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(at)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,k,q,W){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,k,q,W),dt.viewport(at.copy(Wt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,k,q,W){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,k,q,W),dt.scissor(lt.copy(oe).multiplyScalar(be()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){dt.setScissorTest(ve=A)},this.setOpaqueSort=function(A){kt=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,q=!0){let W=0;if(A){let X=!1;if(B!==null){let xt=B.texture.format;X=g.has(xt)}if(X){let xt=B.texture.type,It=m.has(xt),_t=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ot=_t.r,Yt=_t.g,ge=_t.b;It?(_[0]=Ot,_[1]=Yt,_[2]=ge,_[3]=Et,H.clearBufferuiv(H.COLOR,0,_)):(S[0]=Ot,S[1]=Yt,S[2]=ge,S[3]=Et,H.clearBufferiv(H.COLOR,0,S))}else W|=H.COLOR_BUFFER_BIT}k&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),M!==null&&M.dispose(),Ct.dispose(),gt.dispose(),K.dispose(),Jt.dispose(),Xt.dispose(),L.dispose(),et.dispose(),V.dispose(),yt.dispose(),bt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ff),it.removeEventListener("sessionend",Of),qs.stop()};function ie(A){A.preventDefault(),no("WebGLRenderer: Context Lost."),C=!0}function Nt(){no("WebGLRenderer: Context Restored."),C=!1;let A=qe.autoReset,k=mt.enabled,q=mt.autoUpdate,W=mt.needsUpdate,X=mt.type;$t(),qe.autoReset=A,mt.enabled=k,mt.autoUpdate=q,mt.needsUpdate=W,mt.type=X}function St(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let k=A.target;k.removeEventListener("dispose",re),sn(k)}function sn(A){vi(A),Xt.remove(A)}function vi(A){let k=Xt.get(A).programs;k!==void 0&&(k.forEach(function(q){Q.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,q,W,X,xt){k===null&&(k=ce);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=Sg(A,k,q,W,X);dt.setMaterial(W,It);let Et=q.index,Ot=1;if(W.wireframe===!0){if(Et=V.getWireframeAttribute(q),Et===void 0)return;Ot=2}let Yt=q.drawRange,ge=q.attributes.position,Lt=Yt.start*Ot,ue=(Yt.start+Yt.count)*Ot;xt!==null&&(Lt=Math.max(Lt,xt.start*Ot),ue=Math.min(ue,(xt.start+xt.count)*Ot)),Et!==null?(Lt=Math.max(Lt,0),ue=Math.min(ue,Et.count)):ge!=null&&(Lt=Math.max(Lt,0),ue=Math.min(ue,ge.count));let $e=ue-Lt;if($e<0||$e===1/0)return;yt.setup(X,W,_t,q,Et);let Ue,De=J;if(Et!==null&&(Ue=T.get(Et),De=nt,De.setIndex(Ue)),X.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*be()),De.setMode(H.LINES)):De.setMode(H.TRIANGLES);else if(X.isLine){let Tn=W.linewidth;Tn===void 0&&(Tn=1),dt.setLineWidth(Tn*be()),X.isLineSegments?De.setMode(H.LINES):X.isLineLoop?De.setMode(H.LINE_LOOP):De.setMode(H.LINE_STRIP)}else X.isPoints?De.setMode(H.POINTS):X.isSprite&&De.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(he.get("WEBGL_multi_draw"))De.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Tn=X._multiDrawStarts,Pt=X._multiDrawCounts,Nn=X._multiDrawCount,Ee=Et?T.get(Et).bytesPerElement:1,$s=Xt.get(W).currentProgram.getUniforms();for(let An=0;An<Nn;An++)$s.setValue(H,"_gl_DrawID",An),De.render(Tn[An]/Ee,Pt[An])}else if(X.isInstancedMesh)De.renderInstances(Lt,$e,X.count);else if(q.isInstancedBufferGeometry){let Tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,Tn);De.renderInstances(Lt,$e,Pt)}else De.render(Lt,$e)};function Uf(A,k,q,W){I!==null&&A.isNodeMaterial&&I.setObject(W,A),ht===!0&&j.setState(A,q,!1),A.transparent===!0&&A.side===Pe&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,za(A,k,W),A.side=Cs,A.needsUpdate=!0,za(A,k,W),A.side=Pe):za(A,k,W)}this.compile=function(A,k,q=null){q===null&&(q=A),I!==null&&I.renderStart(A,k,q),E=K.get(q),E.init(k),v.push(E),q.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),A!==q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),At=this.localClippingEnabled,ht=j.init(this.clippingPlanes,At),ht===!0&&j.setGlobalState(this.clippingPlanes,k),I!==null&&mt.render(E.state.shadowsArray,q,k);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let It=0;It<xt.length;It++){let _t=xt[It];Uf(_t,q,k,X),W.add(_t)}else Uf(xt,q,k,X),W.add(xt)}),E=v.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(A,k,q=null){let W=this.compile(A,k,q);return new Promise(X=>{function xt(){if(W.forEach(function(It){let Et=Xt.get(It).currentProgram;(Et===void 0||Et.isReady())&&W.delete(It)}),W.size===0){X(A);return}setTimeout(xt,10)}he.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ru=null;function Mg(A){ru&&ru(A)}function Ff(){qs.stop()}function Of(){qs.start()}let qs=new Xm;qs.setAnimationLoop(Mg),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(A){ru=A,it.setAnimationLoop(A),A===null?qs.stop():qs.start()},it.addEventListener("sessionstart",Ff),it.addEventListener("sessionend",Of),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(A,k);let q=it.enabled===!0&&it.isPresenting===!0,W=M!==null&&(B===null||q)&&M.begin(b,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(k),k=it.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,k,B),E=K.get(A,v.length),E.init(k),E.state.textureUnits=Jt.getTextureUnits(),v.push(E),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pt.setFromArrayCamera(k):tt.setFromProjectionMatrix(vt,di,k.reversedDepth),At=this.localClippingEnabled,ht=j.init(this.clippingPlanes,At),R=gt.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=b.xr.getDepthSensingMesh();It!==null&&au(It,k,-1/0,b.sortObjects)}au(A,k,0,b.sortObjects),R.finish(),I!==null&&I.updateLights(E.state.lightsArray),b.sortObjects===!0&&R.sort(kt,Fe),me=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,me&&Ct.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&j.beginShadows();let X=E.state.shadowsArray;if(mt.render(X,A,k),ht===!0&&j.endShadows(),(W&&M.hasRenderPass())===!1){let It=R.opaque,_t=R.transmissive;if(E.setupLights(),k.isArrayCamera){let Et=k.cameras;if(_t.length>0)for(let Ot=0,Yt=Et.length;Ot<Yt;Ot++){let ge=Et[Ot];zf(It,_t,A,ge)}me&&Ct.render(A);for(let Ot=0,Yt=Et.length;Ot<Yt;Ot++){let ge=Et[Ot];Bf(R,A,ge,ge.viewport)}}else _t.length>0&&zf(It,_t,A,k),me&&Ct.render(A),Bf(R,A,k)}B!==null&&N===0&&(Jt.updateMultisampleRenderTarget(B),Jt.updateRenderTargetMipmap(B)),W&&M.end(b),A.isScene===!0&&A.onAfterRender(b,A,k),yt.resetDefaultState(),z=-1,Z=null,v.pop(),v.length>0?(E=v[v.length-1],Jt.setTextureUnits(E.state.textureUnits),ht===!0&&j.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,I!==null&&I.renderEnd()};function au(A,k,q,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let It=k.isArrayCamera?pt:tt;if(!A.frustumCulled||A.intersectsFrustum(It)){W&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let _t=et.update(A),Et=A.material;Et.visible&&R.push(A,_t,Et,q,Ft.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let It=k.isArrayCamera?pt:tt;if(!A.frustumCulled||A.intersectsFrustum(It)){let _t=et.update(A),Et=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ft.copy(_t.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Et)){let Ot=_t.groups;for(let Yt=0,ge=Ot.length;Yt<ge;Yt++){let Lt=Ot[Yt],ue=Et[Lt.materialIndex];ue&&ue.visible&&R.push(A,_t,ue,q,Ft.z,Lt,k)}}else Et.visible&&R.push(A,_t,Et,q,Ft.z,null,k)}}}let xt=A.children;for(let It=0,_t=xt.length;It<_t;It++)au(xt[It],k,q,W)}function Bf(A,k,q,W){let{opaque:X,transmissive:xt,transparent:It}=A;E.setupLightsView(q),ht===!0&&j.setGlobalState(b.clippingPlanes,q),W&&dt.viewport(at.copy(W)),X.length>0&&ol(X,k,q),xt.length>0&&ol(xt,k,q),It.length>0&&ol(It,k,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function zf(A,k,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Lt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new ei(1,1,{generateMipmaps:!0,type:Lt?Sn:qn,minFilter:Ls,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let xt=E.state.transmissionRenderTarget[W.id],It=W.viewport||at;xt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);let _t=b.getRenderTarget(),Et=b.getActiveCubeFace(),Ot=b.getActiveMipmapLevel();b.setRenderTarget(xt),b.getClearColor($),ut=b.getClearAlpha(),ut<1&&b.setClearColor(16777215,.5),b.clear(),me&&Ct.render(q);let Yt=b.toneMapping;b.toneMapping=Vi;let ge=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),ht===!0&&j.setGlobalState(b.clippingPlanes,W),ol(A,q,W),Jt.updateMultisampleRenderTarget(xt),Jt.updateRenderTargetMipmap(xt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ue=0,$e=k.length;ue<$e;ue++){let Ue=k[ue],{object:De,geometry:Tn,material:Pt,group:Nn}=Ue;if(Pt.side===Pe&&De.layers.test(W.layers)){let Ee=Pt.side;Pt.side=bn,Pt.needsUpdate=!0,kf(De,q,W,Tn,Pt,Nn),Pt.side=Ee,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Jt.updateMultisampleRenderTarget(xt),Jt.updateRenderTargetMipmap(xt))}b.setRenderTarget(_t,Et,Ot),b.setClearColor($,ut),ge!==void 0&&(W.viewport=ge),b.toneMapping=Yt}function ol(A,k,q){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,xt=A.length;X<xt;X++){let It=A[X],{object:_t,geometry:Et,group:Ot}=It,Yt=It.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),_t.layers.test(q.layers)&&kf(_t,k,q,Et,Yt,Ot)}}function kf(A,k,q,W,X,xt){I!==null&&X.isNodeMaterial&&I.setObject(A,X),A.onBeforeRender(b,k,q,W,X,xt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(b,k,q,W,A,xt),X.transparent===!0&&X.side===Pe&&X.forceSinglePass===!1?(X.side=bn,X.needsUpdate=!0,b.renderBufferDirect(q,k,W,X,A,xt),X.side=Cs,X.needsUpdate=!0,b.renderBufferDirect(q,k,W,X,A,xt),X.side=Pe):b.renderBufferDirect(q,k,W,X,A,xt),A.onAfterRender(b,k,q,W,X,xt)}function Hf(A){let k=0;for(let q of A)q.texture!==null&&k++;return k}function za(A,k,q){k.isScene!==!0&&(k=ce);let W=Xt.get(A),X=E.state.lights,xt=E.state.shadowsArray,It=X.state.version,_t=Q.getParameters(A,X.state,xt,k,q,E.state.lightProbeGridArray),Et=Q.getProgramCacheKey(_t),Ot=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=L.get(A.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",re),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let ge=Ot.get(Et);if(ge!==void 0){if(W.currentProgram===ge&&W.lightsStateVersion===It)return Vf(A,_t),ge}else _t.uniforms=Q.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,q,_t),A.onBeforeCompile(_t,b),ge=Q.acquireProgram(_t,Et),Ot.set(Et,ge),W.uniforms=_t.uniforms;let Lt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=j.uniform),Vf(A,_t),W.needsLights=Eg(A),W.lightsStateVersion=It,W.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Hf(E.state.lightProbeGridArray),W.currentProgram=ge,W.uniformsList=null,ge}function bg(A,k,q,W,X){let xt=Xt.get(A),It=xt.currentProgram.id+","+W+","+X,_t=xt.programVariants.get(It);return _t===void 0?(_t=za(A,k,q),xt.programVariants.set(It,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),_t}function Gf(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ma.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Vf(A,k){let q=Xt.get(A);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Sg(A,k,q,W,X){k.isScene!==!0&&(k=ce),Jt.resetTextureUnits();let xt=k.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,_t=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:xe.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=L.get(W.envMap||It,Et),Yt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!q.morphAttributes.position,ue=!!q.morphAttributes.normal,$e=!!q.morphAttributes.color,Ue=Vi;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ue=b.toneMapping);let De=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tn=De!==void 0?De.length:0,Pt=Xt.get(W),Nn=E.state.lights;if(ht===!0&&(At===!0||A!==Z)){let Oe=A===Z&&W.id===z;j.setState(W,A,Oe)}let Ee=!1,$s=!1;W.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Nn.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==Ot||W.fog===!0&&Pt.fog!==xt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==j.numPlanes||Pt.numIntersection!==j.numIntersection)||Pt.vertexAlphas!==Yt||Pt.vertexTangents!==ge||Pt.morphTargets!==Lt||Pt.morphNormals!==ue||Pt.morphColors!==$e||Pt.morphTargetsCount!==Tn||Pt.numLightProbeGrids!==Hf(E.state.lightProbeGridArray)?Ee=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==Ue)&&($s=!0):(Ee=!0,Pt.__version=W.version);let An=Pt.currentProgram;(Ee===!0||$s===!0)&&(An=$s===!0?bg(W,k,X,_t,Ue):za(W,k,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,An,Pt));let ll=!1,_s=!1,Ys=!1,ye=An.getUniforms(),mn=Pt.uniforms;if(dt.useProgram(An.program)&&(ll=!0,_s=!0,Ys=!0),W.id!==z&&(z=W.id,_s=!0),ll||Z!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(H,"projectionMatrix",A.projectionMatrix),ye.setValue(H,"viewMatrix",A.matrixWorldInverse);let hn=ye.map.cameraPosition;hn!==void 0&&hn.setValue(H,ee.setFromMatrixPosition(A.matrixWorld)),Le.logarithmicDepthBuffer&&ye.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ye.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,_s=!0,Ys=!0)}if(Pt.needsLights&&(Nn.state.sunShadowMap.length>0&&ye.setValue(H,"sunShadowMap",Nn.state.sunShadowMap,Jt),Nn.state.directionalShadowMap.length>0&&ye.setValue(H,"directionalShadowMap",Nn.state.directionalShadowMap,Jt),Nn.state.spotShadowMap.length>0&&ye.setValue(H,"spotShadowMap",Nn.state.spotShadowMap,Jt),Nn.state.pointShadowMap.length>0&&ye.setValue(H,"pointShadowMap",Nn.state.pointShadowMap,Jt)),X.isSkinnedMesh){ye.setOptional(H,X,"bindMatrix"),ye.setOptional(H,X,"bindMatrixInverse");let Oe=X.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ye.setValue(H,"boneTexture",Oe.boneTexture,Jt))}X.isBatchedMesh&&(ye.setOptional(H,X,"batchingTexture"),ye.setValue(H,"batchingTexture",X._matricesTexture,Jt),ye.setOptional(H,X,"batchingIdTexture"),ye.setValue(H,"batchingIdTexture",X._indirectTexture,Jt),ye.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&ye.setValue(H,"batchingColorTexture",X._colorsTexture,Jt));let yi=q.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&U.update(X,q,An),(_s||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,ye.setValue(H,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=W1()),_s){if(ye.setValue(H,"toneMappingExposure",b.toneMappingExposure),Pt.needsLights&&wg(mn,Ys),xt&&W.fog===!0&&ft.refreshFogUniforms(mn,xt),ft.refreshMaterialUniforms(mn,W,Mt,zt,E.state.transmissionRenderTarget[A.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Oe=w,hn=0;for(let Ui of E.state.lightProbeGridArray)Ui.texture!==null&&(Oe.textures[hn]=Ui.texture,Oe.min[hn]=Ui.boundingBox.min,Oe.max[hn]=Ui.boundingBox.max,Oe.resolution[hn]=Ui.resolution,Oe.intensity[hn]=Ui.intensity,hn++);for(let Ui in Oe)Oe[Ui].length=hn;mn.probesSH.value=Oe.textures,mn.probesMin.value=Oe.min,mn.probesMax.value=Oe.max,mn.probesResolution.value=Oe.resolution,mn.probesIntensity.value=Oe.intensity}ma.upload(H,Gf(Pt),mn,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ma.upload(H,Gf(Pt),mn,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ye.setValue(H,"center",X.center),ye.setValue(H,"modelViewMatrix",X.modelViewMatrix),ye.setValue(H,"normalMatrix",X.normalMatrix),ye.setValue(H,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Oe=W.uniformsGroups;for(let hn=0,Ui=Oe.length;hn<Ui;hn++){let Xf=Oe[hn];bt.update(Xf,An),bt.bind(Xf,An)}}return An}function wg(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Eg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,k,q){let W=Xt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=k,Xt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let q=Xt.get(A);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,q=0){B=A,G=k,N=q;let W=null,X=!1,xt=!1;if(A){let _t=Xt.get(A);if(_t.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(H.FRAMEBUFFER,_t.__webglFramebuffer),at.copy(A.viewport),lt.copy(A.scissor),Tt=A.scissorTest,dt.viewport(at),dt.scissor(lt),dt.setScissorTest(Tt),z=-1;return}else if(_t.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(_t.__hasExternalTextures)Jt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(_t.__boundDepthTexture!==Yt){if(Yt!==null&&Xt.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let Et=A.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let Ot=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?W=Ot[k][q]:W=Ot[k],X=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?W=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[q]:W=Ot,at.copy(A.viewport),lt.copy(A.scissor),Tt=A.scissorTest}else at.copy(Wt).multiplyScalar(Mt).round(),lt.copy(oe).multiplyScalar(Mt).round(),Tt=ve;if(q!==0&&(W=P),dt.bindFramebuffer(H.FRAMEBUFFER,W)&&dt.drawBuffers(A,W),dt.viewport(at),dt.scissor(lt),dt.setScissorTest(Tt),X){let _t=Xt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,q)}else if(xt){let _t=k;for(let Et=0;Et<A.textures.length;Et++){let Ot=Xt.get(A.textures[Et]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Et,Ot.__webglTexture,q,_t)}}else if(A!==null&&q!==0){let _t=Xt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,q)}z=-1};function Wf(A){let k=Xt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Le.textureFormatReadable(A.format),k.__typeReadable=Le.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,q,W,X,xt,It,_t=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ot=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Et);try{let Yt=A.textures[_t],ge=Yt.format,Lt=Yt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let ue=Wf(Yt);if(ue.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&q>=0&&q<=A.height-X&&H.readPixels(k,q,W,X,ct.convert(ge),ct.convert(Lt),xt)}finally{dt.bindFramebuffer(H.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,k,q,W,X,xt,It,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et)if(k>=0&&k<=A.width-W&&q>=0&&q<=A.height-X){let Ot=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Et);let Yt=A.textures[_t],ge=Yt.format,Lt=Yt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let ue=Wf(Yt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,$e),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(k,q,W,X,ct.convert(ge),ct.convert(Lt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(H.READ_FRAMEBUFFER,Ot);let Ue=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await fm(H,Ue,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,$e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer($e),H.deleteSync(Ue),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,q=0){let W=Math.pow(2,-q),X=Math.floor(A.image.width*W),xt=Math.floor(A.image.height*W),It=k!==null?k.x:0,_t=k!==null?k.y:0;Jt.setTexture2D(A,0),dt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,q,0,0,It,_t,X,xt),dt.unbindTexture()},this.copyTextureToTexture=function(A,k,q=null,W=null,X=0,xt=0){let It,_t,Et,Ot,Yt,ge,Lt,ue,$e,Ue=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(q!==null)It=q.max.x-q.min.x,_t=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,Yt=q.min.y,ge=q.isBox3?q.min.z:0;else{let ye=Math.pow(2,-X);It=Math.floor(A.width*ye),_t=Math.floor(A.height*ye),A.isDataArrayTexture?Et=Ue.depth:A.isData3DTexture?Et=Math.floor(Ue.depth*ye):Et=1,Ot=0,Yt=0,ge=0}W!==null?(Lt=W.x,ue=W.y,$e=W.z):(Lt=0,ue=0,$e=0);let De=ct.convert(k.format),Tn=ct.convert(k.type),Pt;k.isData3DTexture?(Jt.setTexture3D(k,0),Pt=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Jt.setTexture2DArray(k,0),Pt=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(k,0),Pt=H.TEXTURE_2D),dt.activeTexture(H.TEXTURE0),dt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),dt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),dt.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let Nn=dt.getParameter(H.UNPACK_ROW_LENGTH),Ee=dt.getParameter(H.UNPACK_IMAGE_HEIGHT),$s=dt.getParameter(H.UNPACK_SKIP_PIXELS),An=dt.getParameter(H.UNPACK_SKIP_ROWS),ll=dt.getParameter(H.UNPACK_SKIP_IMAGES);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Ue.width),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ue.height),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ot),dt.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,ge);let _s=A.isDataArrayTexture||A.isData3DTexture,Ys=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ye=Xt.get(A),mn=Xt.get(k),yi=Xt.get(ye.__renderTarget),Oe=Xt.get(mn.__renderTarget);dt.bindFramebuffer(H.READ_FRAMEBUFFER,yi.__webglFramebuffer),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let hn=0;hn<Et;hn++)_s&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,X,ge+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,xt,$e+hn)),H.blitFramebuffer(Ot,Yt,Ot+It,Yt+_t,Lt,ue,Lt+It,ue+_t,H.DEPTH_BUFFER_BIT,H.NEAREST);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Xt.has(A)){let ye=Xt.get(A),mn=Xt.get(k);dt.bindFramebuffer(H.READ_FRAMEBUFFER,D),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let yi=0;yi<Et;yi++)_s?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.__webglTexture,X,ge+yi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,X),Ys?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mn.__webglTexture,xt,$e+yi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mn.__webglTexture,xt),X!==0?H.blitFramebuffer(Ot,Yt,Ot+It,Yt+_t,Lt,ue,Lt+It,ue+_t,H.COLOR_BUFFER_BIT,H.NEAREST):Ys?H.copyTexSubImage3D(Pt,xt,Lt,ue,$e+yi,Ot,Yt,It,_t):H.copyTexSubImage2D(Pt,xt,Lt,ue,Ot,Yt,It,_t);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ys?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Pt,xt,Lt,ue,$e,It,_t,Et,De,Tn,Ue.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,xt,Lt,ue,$e,Ue.width,Ue.height,Et,De,Ue.data):H.texSubImage3D(Pt,xt,Lt,ue,$e,It,_t,Et,De,Tn,Ue):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xt,Lt,ue,It,_t,De,Tn,Ue.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xt,Lt,ue,Ue.width,Ue.height,De,Ue.data):H.texSubImage2D(H.TEXTURE_2D,xt,Lt,ue,It,_t,De,Tn,Ue);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Nn),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,$s),dt.pixelStorei(H.UNPACK_SKIP_ROWS,An),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,ll),xt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),dt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){G=0,N=0,B=null,dt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}});var vh,n0=Ye(()=>{On();vh=class extends To{constructor(t){super(t),this.type=Sn}parse(t){let a=function(v,M){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},d=function(v,M,b){M=M||1024;let I=v.pos,P=-1,D=0,O="",G=String.fromCharCode.apply(null,new Uint16Array(v.subarray(I,I+128)));for(;0>(P=G.indexOf(`
`))&&D<M&&I<v.byteLength;)O+=G,D+=G.length,I+=128,G=String.fromCharCode.apply(null,new Uint16Array(v.subarray(I,I+128)));return-1<P?(b!==!1&&(v.pos+=D+P+1),O+G.slice(0,P)):!1},f=function(v){let M=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,G;for((v.pos>=v.byteLength||!(O=d(v)))&&a(1,"no header found"),(G=O.match(M))||a(3,"bad initial token"),D.valid|=1,D.programtype=G[1],D.string+=O+`
`;O=d(v),O!==!1;){if(D.string+=O+`
`,O.charAt(0)==="#"){D.comments+=O+`
`;continue}if((G=O.match(b))&&(D.gamma=parseFloat(G[1])),(G=O.match(C))&&(D.exposure=parseFloat(G[1])),(G=O.match(I))&&(D.valid|=2,D.format=G[1]),(G=O.match(P))&&(D.valid|=4,D.height=parseInt(G[1],10),D.width=parseInt(G[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||a(3,"missing format specifier"),D.valid&4||a(3,"missing image size specifier"),D},u=function(v,M,b){let C=M;if(C<8||C>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);C!==(v[2]<<8|v[3])&&a(3,"wrong scanline width");let I=new Uint8Array(4*M*b);I.length||a(4,"unable to allocate buffer space");let P=0,D=0,O=4*C,G=new Uint8Array(4),N=new Uint8Array(O),B=b;for(;B>0&&D<v.byteLength;){D+4>v.byteLength&&a(1),G[0]=v[D++],G[1]=v[D++],G[2]=v[D++],G[3]=v[D++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=C)&&a(3,"bad rgbe scanline format");let z=0,Z;for(;z<O&&D<v.byteLength;){Z=v[D++];let lt=Z>128;if(lt&&(Z-=128),(Z===0||z+Z>O)&&a(3,"bad scanline data"),lt){let Tt=v[D++];for(let $=0;$<Z;$++)N[z++]=Tt}else N.set(v.subarray(D,D+Z),z),z+=Z,D+=Z}let at=C;for(let lt=0;lt<at;lt++){let Tt=0;I[P]=N[lt+Tt],Tt+=C,I[P+1]=N[lt+Tt],Tt+=C,I[P+2]=N[lt+Tt],Tt+=C,I[P+3]=N[lt+Tt],P+=4}B--}return I},p=function(v,M,b,C){let I=v[M+3],P=Math.pow(2,I-128)/255;b[C+0]=v[M+0]*P,b[C+1]=v[M+1]*P,b[C+2]=v[M+2]*P,b[C+3]=1},y=function(v,M,b,C){let I=v[M+3],P=Math.pow(2,I-128)/255;b[C+0]=mi.toHalfFloat(Math.min(v[M+0]*P,65504)),b[C+1]=mi.toHalfFloat(Math.min(v[M+1]*P,65504)),b[C+2]=mi.toHalfFloat(Math.min(v[M+2]*P,65504)),b[C+3]=mi.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let m=f(g),_=m.width,S=m.height,w=u(g.subarray(g.pos),_,S),R,E,x;switch(this.type){case _n:x=w.length/4;let v=new Float32Array(x*4);for(let b=0;b<x;b++)p(w,b*4,v,b*4);R=v,E=_n;break;case Sn:x=w.length/4;let M=new Uint16Array(x*4);for(let b=0;b<x;b++)y(w,b*4,M,b*4);R=M,E=Sn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:S,data:R,header:m.string,gamma:m.gamma,exposure:m.exposure,type:E,colorSpace:er,minFilter:ke,magFilter:ke,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}}});function i0(){try{let i=document.createElement("canvas").getContext("webgl2"),t=i.getExtension("WEBGL_debug_renderer_info"),e=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),matchMedia("(pointer: coarse)").matches||/swiftshader|basic render|llvmpipe|mali|adreno|powervr|videocore/i.test(e)||/intel/i.test(e)&&!/\barc\b/i.test(e)||/radeon\(tm\) (vega|graphics)|radeon graphics/i.test(e)?"low":"medium"}catch{return"low"}}var Wd,Dt,Xd,Ci=Ye(()=>{Wd={low:{key:"low",crowd:34,carLod:1,foeLod:1,maxRatio:1.1,touchRatio:2,haze:0,smoke:50,props:0},medium:{key:"medium",crowd:70,carLod:1,foeLod:1,maxRatio:1.5,touchRatio:2.5,haze:1,smoke:90,props:1},high:{key:"high",crowd:150,carLod:0,foeLod:1,maxRatio:2,touchRatio:3,haze:1,smoke:140,props:1}},Dt={...Wd.medium},Xd=i=>Object.assign(Dt,Wd[i]??Wd.medium)});async function yh(i){let t=await o0(i+".bin"),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={};for(let[r,a]of Object.entries(n.groups)){let o=s[r]=new le;o.scale1=a.scale,o.vc0=a.vc;let l=0;for(let[c,[h,d,f,u]]of Object.entries(a.a)){let p=new X1[u](t,4+e+h,d*f);if(c==="index"){o.setIndex(new Kt(p,1));continue}if(c.startsWith("uv")){let[y,g,m]=a.uv[l++],_=new Float32Array(d*2);for(let S=0;S<d;S++)_[S*2]=y+p[S*2]/65535*m,_[S*2+1]=g+p[S*2+1]/65535*m;o.setAttribute(c,new Kt(_,2))}else o.setAttribute(c,new Kt(p,f,c!=="mid"))}o.computeBoundingSphere()}return{H:n,G:s}}async function l0(i){let t=await o0(i+"_vc.bin"),e=new Float32Array(t,0,4),n=e[1],s=e[2];return{max:e[0],vis:new Uint8Array(t,16,n*s),w:n,n:s,vc:new Uint8Array(t,16+n*s)}}function Mh(i){i.uniforms.uVis=ai.uVis,i.fragmentShader=ne(ne(i.fragmentShader,"#include <common>",`#include <common>
`+qd),"#include <lights_fragment_end>",`#include <lights_fragment_end>
float sv=sunVis(${q1});reflectedLight.directDiffuse*=sv;reflectedLight.directSpecular*=sv;`)}function c0(i,t){let e=new Ai(new Uint8Array([...i.vis,...t.vis]),i.w,i.n*2,pa);return e.magFilter=e.minFilter=ke,e.unpackAlignment=1,e.needsUpdate=!0,e}function h0(i,t,e){let n=-e,s=Math.floor(n/96+.5),r=s?i.street:i.start,a=Math.max(0,Math.min(r.w-1.001,(t+13.75)*2)),o=Math.max(0,Math.min(r.n-1.001,(n-96*s+48)*2-.5)),l=Math.floor(a),c=Math.floor(o),h=o-c,d=f=>r.vis[f*r.w+l]/255;return d(c)+(d(c+1)-d(c))*h}function Y1(i,t,e,n,s,r){let a=Dt.key==="low",o=i.map?ri((i.src==="tex"?"w_"+i.map:t)+".webp",!0,!0):null,l=i.src==="tex"&&!a?ri("w_"+i.map+"_n.webp",!1,!0):null,c=new ot().setRGB(...i.tint),h={uMax:{value:e*Math.PI},uN:{value:l},uNk:{value:1.1*i.nk}};if(s)return Ii(new Se({color:c,map:o}),f=>{Object.assign(f.uniforms,h),f.vertexShader=ne(ne(f.vertexShader,"#include <common>",`#include <common>
attribute vec4 vc;varying vec3 vLc;`),"#include <uv_vertex>",`#include <uv_vertex>
vLc=vc.rgb;`),f.fragmentShader=ne(ne(f.fragmentShader,"#include <common>",`#include <common>
uniform float uMax;varying vec3 vLc;`),"reflectedLight.indirectDiffuse += vec3( 1.0 );",`${$1}reflectedLight.indirectDiffuse+=lmv*RECIPROCAL_PI;`)},"v"+!!o);let d={color:c,map:o,lightMap:n};return!(i.gloss>.45)||a?Ii(new Se(d),f=>{Object.assign(f.uniforms,h),f.fragmentShader=ne(ne(f.fragmentShader,"#include <common>",`#include <common>
uniform float uMax,uNk;uniform sampler2D uN;`),"reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;",`${s0}${l?r0+"lmv*=dk;":""}reflectedLight.indirectDiffuse+=lmv*RECIPROCAL_PI;`)},"b"+!!l+!!o):Ii(new an({...d,normalMap:l,normalScale:new st(.5,.5),roughness:r?.34:.62,envMapIntensity:r?.8:.55}),f=>{Object.assign(f.uniforms,h),f.vertexShader=ne(ne(f.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;`),"#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`);let u=Qt.envmap_physical_pars_fragment;r&&(u=ne(ne(u,"vec3 getIBLRadiance(",`varying vec3 vW;vec3 bx(vec3 d){vec3 a=(vec3(${r.map(p=>p.toFixed(2)).join(",")})-vW)/d,b=(vec3(${(-r[0]).toFixed(2)},0.,${(-r[2]).toFixed(2)})-vW)/d,m=max(a,b);return vW+d*min(min(m.x,m.y),m.z)-vec3(0.,.9,0.);}
vec3 getIBLRadiance(`),"reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );","reflectVec = normalize(bx(transformDirectionByInverseViewMatrix( reflectVec, viewMatrix )));")),f.fragmentShader=ne(ne(ne(f.fragmentShader,"#include <common>",`#include <common>
uniform float uMax,uNk;uniform sampler2D uN;`),"#include <envmap_physical_pars_fragment>",u),"#include <aomap_fragment>",`${s0}${r0}float occ=clamp(dot(lmv,vec3(.33))*${r?".9":".7"},0.,1.);reflectedLight.directDiffuse=vec3(0.);reflectedLight.directSpecular=vec3(0.);reflectedLight.indirectDiffuse=lmv*dk*RECIPROCAL_PI*diffuseColor.rgb;reflectedLight.indirectSpecular*=occ;`)},"g"+!!r)}function fr(i,t,e){if(!i.index)return i;let n=i.attributes.position,s=i.attributes.uv1??i.attributes.uv,r=i.attributes.mid,a=r&&i.attributes.normal,o=a?.itemSize,l=a?(a.array instanceof Int8Array?127:a.array instanceof Int16Array?32767:1)/1.5:1,c=i.index.array,h=t/e/(n.normalized?32767:1),d=n.data?0:n.itemSize,f=new Map,u=new Uint32Array(n.count),p=[],y=new Set;for(let m=0;m<n.count;m++){let _=m*d,S=`${Math.round(n.array[_]*h)},${Math.round(n.array[_+1]*h)},${Math.round(n.array[_+2]*h)}${s?","+Math.round(s.array[m*2]*24)+","+Math.round(s.array[m*2+1]*24):""}${r?","+r.array[m*r.itemSize]:""}${a?","+Math.round(a.array[m*o]/l)+Math.round(a.array[m*o+1]/l)+Math.round(a.array[m*o+2]/l):""}`,w=f.get(S);w===void 0&&f.set(S,w=m),u[m]=w}for(let m=0;m<c.length;m+=3){let _=u[c[m]],S=u[c[m+1]],w=u[c[m+2]];if(_===S||S===w||_===w)continue;let R=Math.min(_,S,w),E=R===_?_+","+S+","+w:R===S?S+","+w+","+_:w+","+_+","+S;y.has(E)||(y.add(E),p.push(_,S,w))}if(p.length>c.length*.85)return i;let g=new le;for(let m in i.attributes)g.setAttribute(m,i.attributes[m]);return g.setIndex(p),g.boundingSphere=i.boundingSphere,g}function J1(i,t){let e=i.attributes.position.array,n=i.attributes.position.itemSize,s=i.index.array,r=[],a=new F,o=new F,l=new F;for(let d=0;d<s.length;d+=3)a.fromArray(e,s[d]*n),o.fromArray(e,s[d+1]*n).sub(a),l.fromArray(e,s[d+2]*n).sub(a),r.push([o.cross(l).length(),d]);r.sort((d,f)=>f[0]-d[0]);let c=[];for(let[,d]of r.slice(0,Math.ceil(r.length*t)))c.push(s[d],s[d+1],s[d+2]);let h=new le;for(let d in i.attributes)h.setAttribute(d,i.attributes[d]);return h.setIndex(c),h.boundingSphere=i.boundingSphere,h}function Vo({H:i,G:t},e,n,s,r){let a={},o=[];n.channel=1;for(let[l,c]of Object.entries(t)){if(l.includes("@"))continue;let h=l.split(/[~#]/)[0],d=c.vc0!==void 0||!!c.attributes.vc,f=i.mats[h],u=c;if(c.vc0!==void 0){u=new le,u.setIndex(c.index);for(let _ in c.attributes)u.setAttribute(_,c.attributes[_]);u.boundingSphere=c.boundingSphere;let m=c.attributes.position.count;u.setAttribute("vc",new Kt(new Uint8Array(e.vc.buffer,e.vc.byteOffset+c.vc0*4,m*4),4,!0))}let p=a[h+d]??=h.includes("glass")?Z1():f.em?new Se({color:new ot().setRGB(...f.tint).multiplyScalar(a0[h]?a0[h](s):Math.min(6,f.em))}):Y1(f,h,e.max,n,d,h==="floor"?r:null),y=h==="yellow"||h==="paint";if(y&&(p.polygonOffset=!0,p.polygonOffsetFactor=p.polygonOffsetUnits=-2),!r&&Dt.key!=="high"&&/tyre|tool|cart|seat|hydrant/.test(h)&&(c.thinN??=fr(u,c.scale1,/seat/.test(h)?.06:.09),c.thinN!==u)){let m=new le;m.setIndex(c.thinN.index);for(let _ in u.attributes)m.setAttribute(_,u.attributes[_]);m.boundingSphere=u.boundingSphere,u=m}let g=u;if(!r&&u.index.count>2400&&!K1(l,t)&&(c.thinI??=fr(u,c.scale1,.2),c.thinI!==u&&c.thinI.index!==u.index)){g=new le,g.setIndex(c.thinI.index);for(let m in u.attributes)g.setAttribute(m,u.attributes[m]);g.boundingSphere=u.boundingSphere}o.push({g:u,t:g,m:p,s:c.scale1,small:/hydrant|iron/.test(h),far:l.endsWith("#far"),near:!!t[l+"#far"],o:["road","floor","pit","walk"].includes(h)?1:y?1.5:0})}return o}function Wo(i){let t=new ze;t.nr=[],t.fr=[],t.th=[],t.sm=[];for(let e of i){let n=new qt(e.g,e.m);n.scale.setScalar(e.s),n.renderOrder=e.o,t.add(n),e.t!==e.g&&t.th.push([n,e.g,e.t]),e.small&&t.sm.push(n),e.far?t.fr.push(n):e.near&&t.nr.push(n)}return t}var X1,o0,Ii,ne,ri,ai,qd,q1,s0,$1,r0,Z1,a0,K1,_a,Us=Ye(()=>{On();Ci();Yi();Qt.tonemapping_fragment=`#if defined( TONE_MAPPING )
vec3 tc=toneMapping(gl_FragColor.rgb);tc=pow(max(tc,0.),vec3(1.22))*1.10;float tl=dot(tc,vec3(.2126,.7152,.0722));gl_FragColor.rgb=clamp(mix(vec3(tl),tc,1.16),0.,1.);
#endif`;X1={int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array,uint8:Uint8Array},o0=i=>xi(()=>fetch("./assets/"+i).then(t=>{if(!t.ok)throw new Error(i);return t.arrayBuffer()})),Ii=(i,t,e)=>(i.onBeforeCompile=t,i.customProgramCacheKey=()=>e,i),ne=(i,t,e)=>{if(!i.includes(t))throw new Error("\u0448\u0435\u0439\u0434\u0435\u0440: "+t);return i.replace(t,e)};ri=(i,t=!1,e=!1)=>{let n=bh(i,t,e);return n.flipY=!1,n},ai={uRun:{value:0},uVis:{value:null},uLit:{value:0},uNeon:{value:0}},qd="uniform sampler2D uVis;float sunVis(vec3 w){float y=-w.z,k=floor(y/96.+.5),l=clamp((y-96.*k+48.)/96.,.003,.997);return texture2D(uVis,vec2((w.x+14.)/28.,(l+(abs(k)<.5?0.:1.))*.5)).r;}",q1="(cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz)";s0="vec3 lmv=texture2D(lightMap,vLightMapUv).rgb;lmv*=lmv*uMax;",$1="vec3 lmv=vLc*vLc*uMax;",r0="vec2 nn=texture2D(uN,vMapUv).xy*2.-1.;float dk=1.+uNk*dot(nn,vec2(.55,.7));";Z1=()=>Ii(new an({color:"#0b1014",roughness:.06,envMapIntensity:.9}),i=>{i.uniforms.uLit=ai.uLit,i.vertexShader=ne(ne(i.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;`),"#include <fog_vertex>",`#include <fog_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=ne(ne(i.fragmentShader,"#include <common>",`#include <common>
varying vec3 vW;uniform float uLit;`),"#include <emissivemap_fragment>",`vec2 wc=vec2((-vW.z-(vW.x>0.?2.:1.))/3.,(vW.y-.89)/3.),wi=floor(wc),wf=fract(wc);float wh=fract(sin(dot(wi+step(0.,vW.x)*17.,vec2(12.9898,78.233)))*43758.5453);float shop=step(wc.y,1.);
if(uLit>.02&&(shop>.5?wh<.8:wh<.42*uLit+.06)){vec3 wk=wh*7.-floor(wh*7.)<.75?vec3(1.,.66,.34):vec3(.72,.86,1.);totalEmissiveRadiance+=wk*uLit*(shop>.5?.5:.34)*(.45+.55*smoothstep(1.,.2,abs(wf.x-.5)*2.))*(.55+.45*wf.y);}`)},"glass"),a0={glow:i=>.5+i.night*5.5,neona:i=>.12+i.neon*3.2,neonb:i=>.12+i.neon*3.2};K1=(i,t)=>!!t[i+"#far"];_a=class{constructor(t,e,n,s){this.k={},this.t={value:0},this.o=new Ce;let r={value:new ot(...n.leafA)},a={value:new ot(...n.leafS)},o={value:s},l=new Se({map:ri("w_bark.webp",!0,!0),color:new ot(...n.leafA).multiplyScalar(.95).add(new ot(...n.leafS).multiplyScalar(.12))});for(let c of["ash","ash2","aspen"]){let h=e["leaf@"+c],d=e["bark@"+c];if(!h.far){let p=h.index.count,y=h.attributes.position,g=[],m=new Int16Array(y.array),_=h.far=new le;for(let S=0;S<p;S+=6)if(S/6%3===0){let w=[...new Set([0,1,2,3,4,5].map(E=>h.index.getX(S+E)))],R=[0,1,2].map(E=>w.reduce((x,v)=>x+y.array[v*4+E],0)/w.length);for(let E of w)for(let x of[0,1,2])m[E*4+x]=Math.max(-32767,Math.min(32767,R[x]+(y.array[E*4+x]-R[x])*1.6));for(let E=0;E<6;E++)g.push(h.index.getX(S+E))}for(let S in h.attributes)_.setAttribute(S,h.attributes[S]);_.setAttribute("position",new Kt(m,4,!0)),_.setIndex(g)}let f=Ii(new Se({map:ri(`w_leaf_${c.replace("2","")}.webp`,!0),color:c==="aspen"?new ot().setRGB(.34,.66,.5):"#fff",alphaTest:.42,side:Pe}),p=>{Object.assign(p.uniforms,{uL:o,uA:r,uS:a,uT:this.t}),p.vertexShader=ne(ne(p.vertexShader,"#include <common>",`#include <common>
varying vec3 vC;uniform vec3 uL,uA,uS;uniform float uT;`),"#include <begin_vertex>","vec3 transformed=position;transformed.x+=sin(uT*1.7+position.y*9.+instanceMatrix[3].z)*.0022;vec3 lc=position-vec3(0.,.62,0.);vec3 lp=normalize(mat3(instanceMatrix)*lc);float r=length(lc*vec3(1.35,1.5,1.35));float dl=clamp(dot(lp,uL)*.6+.45,0.,1.);float ins=smoothstep(.12,.62,r);vC=uA*(.5+.6*ins)*(.75+.4*lp.y)+uS*dl*dl*ins;"),p.fragmentShader=ne(ne(p.fragmentShader,"#include <common>",`#include <common>
varying vec3 vC;`),"#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vC;`)},"leaf"),u=(p,y,g)=>{let m=new Je(p,y,60);return m.frustumCulled=!1,m.renderOrder=-1,m.s=g,m.count=0,t.add(m),m};this.k[c]=[[u(h,f,h.scale1),u(d,l,d.scale1)],[u(h.far,f,h.scale1),u(d.far??=J1(d,.3),l,d.scale1)]]}}place(t,e,n,s){let r=t.position.z;if(this.z!==void 0&&Math.abs(this.z-r)<1.5&&this.d===e)return;this.z=r,this.d=e;let a={},o=this.o,l=Math.round(-r/96),c=Dt.key==="low"?125:190,h=Dt.key==="high"?34:Dt.key==="medium"?24:14;for(let d in this.k)a[d]=[0,0];for(let d=-2;d<=2;d++)for(let[f,u,p,y,g]of l+d?s:n){let m=-p-(l+d)*96,_=(m-r)*e;if(_<-12||_>c)continue;let S=_>h?1:0,w=a[f][S];if(!(w>59)){a[f][S]++,o.position.set(u,.1,m),o.rotation.y=y;for(let R of this.k[f][S])o.scale.setScalar(g*R.s),o.updateMatrix(),R.setMatrixAt(w,o.matrix)}}for(let d in this.k)for(let f of[0,1])for(let u of this.k[d][f])u.count=a[d][f],u.visible=u.count>0,u.instanceMatrix.needsUpdate=!0}}});async function Pi(i){return d0[i]??=Promise.all([0,1].map(async t=>{let e=ri(`${i}${t}_ao.webp`),n=await yh(`cars/${i}${t}`);return await e.ready,{...n,ao:e}})).then(t=>{let{len:e,w:n,wr:s,tw:r,axle:a,lampF:o,lampR:l}=t[0].H;return te.cars[i]={S:{len:e,w:n,wr:s,tw:r,axle:a,lampF:o,lampR:l},lods:t,shadow:ri(`${i}_shadow.webp`)}},t=>{throw d0[i]=null,t})}var $d,te,xi,bh,f0,u0,pr,Sh,p0,d0,m0,Yi=Ye(()=>{On();n0();Us();$d="./assets/",te={cars:{},sky:{},skies:{},tex:{}},xi=async(i,t=4)=>{for(let e=1;;e++)try{return await i()}catch(n){if(e>=t)throw n;await new Promise(s=>setTimeout(s,350*e))}},bh=(i,t=!0,e=!0)=>{let n=i+t;if(te.tex[n])return te.tex[n];let s=new gn;return s.ready=xi(()=>new ca().loadAsync($d+"tex/"+i)).then(r=>{s.image=r,s.needsUpdate=!0},()=>{}),t&&(s.colorSpace=Ze),e&&(s.wrapS=s.wrapT=Vn),s.anisotropy=8,te.tex[n]=s},f0=i=>xi(()=>new vh().loadAsync(`${$d}bake/${i}_env.hdr`)).then(t=>(t.mapping=hr,t)),u0=async(i,t)=>{let e=l0(`bake/${i}_${t}`),n=ri(`${i}_${t}_lm.webp`);return await n.ready,Object.assign(await e,{lm:n})},pr=i=>te.sky[i]??=Promise.all([f0(i),xi(()=>new ar().loadAsync(`${$d}sky/${i}.webp`)),u0("start",i),u0("street",i)]).then(([t,e,n,s])=>(e.colorSpace=Ze,e.wrapS=Vn,te.skies[i]={hdr:t,bg:e,start:n,street:s}),t=>{throw te.sky[i]=null,t}),Sh=()=>te.streetP??=Promise.all(["start","street"].map(i=>yh("bake/"+i))).then(async([i,t])=>{te.seg={start:i,street:t};let e=new Set;for(let{H:n}of[i,t])for(let[s,r]of Object.entries(n.mats))r.map&&(e.add([r.src==="tex"?"w_"+r.map:s,!0].join()),r.src==="tex"&&e.add(["w_"+r.map+"_n",!1].join()));await Promise.all([...e].map(n=>{let[s,r]=n.split(",");return ri(s+".webp",r==="true",!0).ready}))}),p0=()=>te.garageP??=Promise.all([yh("bake/garage"),f0("garage"),ri("garage_lm.webp").ready]).then(([i,t])=>{te.garage={...i,hdr:t,lm:ri("garage_lm.webp")}}),d0={};m0=["matiz","nexia","cobalt","gentra","malibu","burgut"]});function ya(i,t){let{data:e,width:n,height:s}=i.image,r=mi.fromHalfFloat,a=[0,0,0,0],o=[0,0,0,0];for(let l=1;l<s;l+=4){let c=(.5-(l+.5)/s)*Math.PI,h=Math.cos(c),d=c>0?a:o;for(let f=0;f<n;f+=4){let u=(l*n+f)*4;for(let p=0;p<3;p++)d[p]+=Math.min(12,r(e[u+p]))*h;d[3]+=h}}pn.s.value.setRGB(a[0]/a[3],a[1]/a[3],a[2]/a[3]).multiplyScalar(t),pn.g.value.setRGB(o[0]/o[3],o[1]/o[3],o[2]/o[3]).multiplyScalar(t)}function Ma(i){i.uniforms.uAs=pn.s,i.uniforms.uAg=pn.g,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAs,uAg;`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse+=diffuseColor.rgb*mix(uAg,uAs,inverseTransformDirection(normal,viewMatrix).y*.5+.5);
#include <aomap_fragment>`)}function va(i){if(!Eh()||i.fine||(i.roughness??1)<.2)delete i.fine;else{let{roughness:e,metalness:n,envMapIntensity:s,...r}=i,a=new cs(r);return a.onBeforeCompile=o=>{Ma(o),Mh(o)},a}let t=new an(i);return t.onBeforeCompile=Mh,t}var pn,Eh,Th,wh,ba=Ye(()=>{On();Ci();Us();pn={s:{value:new ot},g:{value:new ot}},Eh=()=>Dt.key!=="high";Th=(i,t)=>(i.onBeforeCompile=e=>{i.isMeshLambertMaterial&&Ma(e),Mh(e),t(e)},i),wh=class{constructor(t){this.scene=t,this.b=new Map,this.shared={},this.cull=[]}add(t,e,n,s){let r=!e.map&&!e.transparent&&!(e.emissiveIntensity&&e.emissive?.getHex())&&!e.isMeshBasicMaterial&&!e.normalMap,a=s.far?90:170,o=e.roughness??.9,l=r?`p${e.isMeshLambertMaterial?"L":o<.2?.1:o<.6?.5:.85}_${(e.metalness??0)>.25?.5:0}`:e.uuid,c=r?this.shared[l]??=e.isMeshLambertMaterial?va({color:"#fff",vertexColors:!0}):va({fine:1,vertexColors:!0,roughness:o<.2?.08:o<.6?.48:.85,metalness:(e.metalness??0)>.25?.5:0}):e;c!==e&&e.metalness>.25&&o<.2&&(c.metalness=.35);for(let h of n){let d=[l,Math.floor(h[2]/a)+":"+a,s.far??0,+!!s.cast,+!!s.recv,s.order??0].join("|"),f=this.b.get(d);f||this.b.set(d,f={m:c,plain:r,o:s,n:0,i:0,l:[],z0:1e9,z1:-1e9}),f.l.push([t,h,e]),f.n+=t.attributes.position.count,f.i+=t.index?t.index.count:t.attributes.position.count,f.z0=Math.min(f.z0,h[2]),f.z1=Math.max(f.z1,h[2])}}flush(){let t=new Ce,e=new jt,n=new Zt,s=new ot,r=new F;for(let a of this.b.values()){let o=new Float32Array(a.n*3),l=new Int8Array(a.n*4),c=a.plain||a.l.some(([m,_])=>_[5]||m.attributes.color),h=c?new Uint16Array(a.n*4):null,d=a.plain?null:new Float32Array(a.n*2),f=new(a.n>65535?Uint32Array:Uint16Array)(a.i),u=0,p=0;for(let[m,_,S]of a.l){t.position.set(_[0],_[1],_[2]),t.rotation.set(0,_[3]||0,0);let w=_[4]??1;Array.isArray(w)?t.scale.set(...w):t.scale.setScalar(w),t.updateMatrix(),e.copy(t.matrix),n.getNormalMatrix(e);let R=m.attributes,E=R.position.count;s.set(_[5]??"#fff"),a.plain&&s.multiply(S.color);for(let v=0;v<E;v++){if(r.fromBufferAttribute(R.position,v).applyMatrix4(e),o.set([r.x,r.y,r.z],(u+v)*3),r.fromBufferAttribute(R.normal,v).applyMatrix3(n).normalize(),l.set([r.x*127,r.y*127,r.z*127],(u+v)*4),h){let M=R.color;h.set([s.r*(M?M.getX(v):1)*65535,s.g*(M?M.getY(v):1)*65535,s.b*(M?M.getZ(v):1)*65535,65535],(u+v)*4)}d&&R.uv&&d.set([R.uv.getX(v),R.uv.getY(v)],(u+v)*2)}let x=m.index?m.index.count:E;for(let v=0;v<x;v++)f[p++]=u+(m.index?m.index.getX(v):v);u+=E}let y=new le;y.setAttribute("position",new Kt(o,3)),y.setAttribute("normal",new Kt(l,4,!0)),h&&(y.setAttribute("color",new Kt(h,4,!0)),a.m.vertexColors=!0),d&&y.setAttribute("uv",new Kt(d,2)),y.setIndex(new Kt(f,1)),y.computeBoundingSphere();let g=new qt(y,a.m);g.castShadow=!!a.o.cast,g.receiveShadow=!!a.o.recv,g.renderOrder=a.o.order??0,g.matrixAutoUpdate=!1,this.scene.add(g),a.o.far&&this.cull.push([g,a.z0,a.z1,a.o.far])}this.b.clear()}}});async function Ah(){if(Ke)return Ke;let i=await xi(()=>fetch(g0+"people.bin").then(a=>{if(!a.ok)throw new Error("people");return a.arrayBuffer()})),t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=new ar,r=[...new Set(Object.keys(e.clips).map(a=>a.slice(2)))];return e.names=r,e.buf=i,e.o=n,await Promise.all(e.ppl.map(async a=>{a.map=await xi(()=>s.loadAsync(`${g0}${a.id}.webp`)),a.map.colorSpace=Ze,a.map.flipY=!1,a.map.anisotropy=4,a.geo=a.lods.map(o=>{let l=new hs,c=(h,d,f,u,p=!0)=>new Kt(new h(i,n+d,f),u,p);return l.setAttribute("position",c(Int16Array,o.p,o.c*4,4)),l.setAttribute("normal",c(Int8Array,o.n,o.c*4,4)),l.setAttribute("uv",c(Uint16Array,o.uv,o.c*2,2)),l.setAttribute("aB",c(Uint8Array,o.b,o.c*4,4,!1)),l.setIndex(new Kt(new Uint16Array(i,n+o.i,o.t*3),1)),l.boundingSphere=new pi(new F,1e6),l})})),Ke=e}function Q1(i){let t=Ke.names,e=gr*3,n=t.length*qo,s=new Uint16Array(e*n*4),r=new jt,a=new jt,o=new Wn,l=new F,c=new F(1,1,1),h=new jt().makeScale(.01,.01,.01).multiply(new jt().fromArray(i.rootM)),d=i.inv.map(_=>new jt().fromArray(_).multiply(new jt().makeScale(250,250,250))),f=i.par.map(()=>new jt),u=mi.toHalfFloat,p=i.rest[0].map(Math.abs).indexOf(Math.max(...i.rest[0].map(Math.abs))),y=new Float32Array(Ke.buf,Ke.o+Ke.clips[i.sex+"_idle_neutral_01"].p,3)[p],g=i.rest[0][p]/y;t.forEach((_,S)=>{let w=Ke.clips[i.sex+"_"+_]??Ke.clips["m_"+_],R=new Int16Array(Ke.buf,Ke.o+w.q,mr*gr*4),E=new Float32Array(Ke.buf,Ke.o+w.p,mr*3);for(let x=0;x<=mr;x++){let v=x%mr;for(let M=0;M<gr;M++){let b=(v*gr+M)*4;if(o.set(R[b],R[b+1],R[b+2],R[b+3]).normalize(),M===0)for(let P=0;P<3;P++)l.setComponent(P,P===p?E[v*3+P]*g:i.rest[0][P]+(E[v*3+P]-E[P])*g*.6);else l.fromArray(i.rest[M]);a.compose(l,o,c),f[M].multiplyMatrices(i.par[M]<0?h:f[i.par[M]],a),r.multiplyMatrices(f[M],d[M]);let C=r.elements,I=((S*qo+x)*e+M*3)*4;for(let P=0;P<3;P++)for(let D=0;D<4;D++)s[I+P*4+D]=u(C[D*4+P])}}});let m=new Ai(s,e,n,si,Sn);return m.magFilter=m.minFilter=ke,m.needsUpdate=!0,m}function tb(i){let t=va({map:i.map,alphaTest:.42,roughness:.86,envMapIntensity:.85,side:Pe});i.bones??=Q1(i);let e=Ke.names.length*qo;return Th(t,n=>{n.uniforms.uB={value:i.bones},n.uniforms.uT=v0,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 aB,aA;attribute vec3 aC;varying vec3 vCl;uniform sampler2D uB;uniform float uT;
      mat3x4 bn(float b,float y){float x=b*3.+.5;return mat3x4(textureLod(uB,vec2(x/${gr*3}.,y),0.),textureLod(uB,vec2((x+1.)/${gr*3}.,y),0.),textureLod(uB,vec2((x+2.)/${gr*3}.,y),0.));}
      mat3x4 ps(float row,float ph){float y=(row+fract(uT*${(j1/mr).toFixed(4)}+ph)*${mr}.+.5)/${e}.;float w=aB.z/255.;mat3x4 m=bn(aB.x,y);return w>.98?m:m*w+bn(aB.y,y)*(1.-w);}`).replace("#include <beginnormal_vertex>","mat3x4 bM=ps(aA.x,aA.y); if(aA.w>.01) bM=bM*(1.-aA.w)+ps(aA.z,aA.y)*aA.w; vec3 objectNormal=normalize(vec4(normal,0.)*bM);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*bM; vCl=aC;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCl;`).replace("#include <map_fragment>",`#include <map_fragment>
if(vMapUv.x<.6667) diffuseColor.rgb*=vCl; diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.86);`)}),t.customProgramCacheKey=()=>"people",t}var g0,j1,mr,qo,gr,v0,Ke,Yd,Li,x0,Xo,eb,_0,Fs,Sa=Ye(()=>{On();Ci();Yi();ba();g0="./assets/people/",j1=15,mr=60,qo=mr+1,gr=23,v0={value:0},Ke=null;Yd={wait:["idle_neutral_01","idle_neutral_03","idle_look_around_01","gestic_talk_neutral_01","gestic_listen_neutral_01"],start:["cheer_01","wave_01","claphands_01","cheer_03"],run:["claphands_01","cheer_01","idle_look_around_01","wave_01","cheer_03"],win:["cheer_01","cheer_03","claphands_01","wave_01"],lose:["gestic_listen_sad_01","claphands_01","idle_neutral_03","gestic_listen_sad_01"]},Li=(...i)=>({wait:i,start:i,run:i,win:i,lose:i}),x0={fan:Yd,sit:{...Li("sit_chair_idle_neutral_01"),start:["sit_chair_idle_neutral_01","cheer_01"],win:["cheer_01","claphands_01","cheer_03"]},talk:{...Yd,wait:["gestic_talk_neutral_01","gestic_talk_excited_01"],run:["gestic_talk_excited_01","claphands_01"]},listen:{...Yd,wait:["gestic_listen_neutral_01","idle_neutral_01"],run:["idle_look_around_01","claphands_01"]},mech:{...Li("work_mid","crouch_gestic","idle_neutral_03"),win:["cheer_01","claphands_01"]},work:Li("work_mid"),crouch:Li("crouch_idle","crouch_gestic"),racer:{...Li("idle_neutral_03","cell_phone_talk_01","idle_look_around_01"),win:["claphands_01"]},judge:Li("idle_neutral_01","gestic_presentation_left_01","idle_look_around_01"),marshal:{...Li("idle_neutral_03","idle_look_around_01"),start:["wave_01"]},phone:Li("cell_phone_talk_01"),walk:Li("walk_neutral_01"),stroll:Li("walk_stroll_01"),stand:Li("idle_neutral_01","idle_neutral_03","idle_look_around_01")},Xo={mech:["Construction_Male_04","Gardener_Male_01"],work:["Gardener_Male_01","Construction_Male_04"],crouch:["Construction_Male_04"],judge:["Construction_Male_07"],marshal:["Construction_Male_07"],racer:["Male_Adult_08","Male_Adult_06","Male_Adult_10"]},eb=new Set(["Construction_Male_04","Construction_Male_07","Gardener_Male_01"]),Fs=class{constructor(t,e,n=3){if(this.group=new ze,this.room=!e,this.f=0,this.mood="wait",!Ke){this.list=[];return}let s=n,r=()=>(s=s*16807%2147483647)/2147483647,a=Ke.ppl.map((d,f)=>f).filter(d=>!eb.has(Ke.ppl[d].id)),o=d=>Ke.ppl.findIndex(f=>f.id===d),l=-1;this.list=t.map(d=>{let f=Xo[d.role]?o(Xo[d.role][Math.floor(r()*Xo[d.role].length)]):a[Math.floor(r()*a.length)];f===l&&!Xo[d.role]&&(f=a[(a.indexOf(f)+3)%a.length]),l=f;let u=.72+r()*.42,p=new ot().setHSL(r(),r()*.22,.5).multiplyScalar(2*u),y=Ke.ppl[f].id.includes("Child");return{...d,a:f,k:d.k??(y?.95+r()*.1:.94+r()*.12),ph:r(),c:Xo[d.role]?new ot(1,1,1):p,r0:d.ry,cur:0,old:0,bl:0,next:r()*6,rnd:r}});for(let d of this.list)d.cur=d.old=this.pick(d);let c={};for(let d of this.list)c[d.a]=(c[d.a]||0)+1;this.pool={};for(let[d,f]of Object.entries(c)){let u=Ke.ppl[d];u.cheap!==Eh()&&(u.mat?.dispose(),u.mat=tb(u),u.cheap=Eh()),this.pool[d]=[0,1].map(p=>{let y=new hs;for(let[S,w]of Object.entries(u.geo[p].attributes))y.setAttribute(S,w);y.setIndex(u.geo[p].index),y.boundingSphere=u.geo[p].boundingSphere;let g=new Xn(new Float32Array(f*4),4),m=new Xn(new Float32Array(f*3),3);y.setAttribute("aA",g),y.setAttribute("aC",m);let _=new Je(y,u.mat,f);return _.frustumCulled=!1,_.count=0,_.userData.keep=!0,_.receiveShadow=!1,this.group.add(_),{m:_,A:g,C:m}})}_0??=(()=>{let d=document.createElement("canvas");d.width=d.height=64;let f=d.getContext("2d"),u=f.createRadialGradient(32,32,2,32,32,32);return u.addColorStop(0,"rgba(0,0,0,.75)"),u.addColorStop(.5,"rgba(0,0,0,.35)"),u.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=u,f.fillRect(0,0,64,64),new In(d)})();let h=new Ne(.95,.95);h.rotateX(-Math.PI/2),this.blob=new Je(h,new Se({map:_0,transparent:!0,depthWrite:!1,opacity:e?.night>.6?.55:.8,polygonOffset:!0,polygonOffsetFactor:-8}),Math.max(1,this.list.length)),this.blob.frustumCulled=!1,this.blob.count=0,this.blob.renderOrder=2,this.group.add(this.blob),this.o=new Ce,this.fr=new Gi,this.pv=new jt,this.sph=new pi(new F,1.3)}sexOf(t){return Ke.ppl[t].sex}pick(t){let e=x0[t.role][this.mood]??x0[t.role].wait;return Ke.names.indexOf(e[Math.floor(t.rnd()*e.length)])}update(t,e,n,s,r){if(!this.list.length)return;if(v0.value=n,typeof s=="string"&&s!==this.mood){this.mood=s;for(let u of this.list)u.next=n+u.rnd()*(s==="start"||s==="win"?.7:1.6)}this.f++,t.updateMatrixWorld();let a=t.position.x,o=t.position.z,l=this.px===void 0||Math.abs(o-this.pz)+Math.abs(a-this.px)>3;this.px=a,this.pz=o;for(let u of this.list)u.bl>0&&(u.bl=Math.max(0,u.bl-r*3.2));if(this.f%3&&!l)return;this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let c=[];for(let u of this.list){let p=u.x-a,y=u.z-o,g=p*p+y*y;if(!(g>19e3||this.room&&g<5)){if(n>u.next){let m=this.pick(u);m!==u.cur&&(u.old=u.cur,u.cur=m,u.bl=1),u.next=n+4+u.rnd()*9}this.sph.center.set(u.x,u.y+.9,u.z),this.fr.intersectsSphere(this.sph)&&(u.d=g,c.push(u))}}c.length>Dt.crowd&&(c.sort((u,p)=>u.d-p.d),c.length=Dt.crowd);for(let u of Object.values(this.pool))u[0].m.count=u[1].m.count=0;let h=0,d=Dt.key==="high"?260:Dt.key==="medium"?60:30,f=this.o;for(let u of c){let p=this.pool[u.a][u.d<d?0:1],y=p.m.count++,g=u.r0;if(u.role==="fan"&&this.mood!=="wait"){let _=Math.atan2((u.x<0?2:-2)-u.x,e-2-u.z)-u.r0;_=Math.atan2(Math.sin(_),Math.cos(_)),g+=Ns.clamp(_,-1.05,1.05)}u.rr=(u.rr??g)+Math.atan2(Math.sin(g-(u.rr??g)),Math.cos(g-(u.rr??g)))*.16,f.position.set(u.x,u.y,u.z),f.rotation.y=u.rr,f.scale.setScalar(u.k),f.updateMatrix(),p.m.setMatrixAt(y,f.matrix),p.A.setXYZW(y,u.cur*qo,u.ph,u.old*qo,u.bl),p.C.setXYZ(y,u.c.r,u.c.g,u.c.b),u.d<1600&&(f.position.y+=.012,f.updateMatrix(),this.blob.setMatrixAt(h++,f.matrix))}this.blob.count=h,this.blob.instanceMatrix.needsUpdate=!0;for(let u of Object.values(this.pool))for(let p of u)p.m.count?p.m.instanceMatrix.needsUpdate=p.A.needsUpdate=p.C.needsUpdate=!0:p.m.visible=!1;for(let u of Object.values(this.pool))for(let p of u)p.m.visible=p.m.count>0;this.shown=c.length}dispose(){for(let t of Object.values(this.pool??{}))for(let e of t)e.m.dispose(),e.m.geometry.dispose();this.blob?.dispose()}}});function Zd(i,t){if(t<=i[0][0])return i[0][1]*oi(t/i[0][0],.3,1);for(let n=1;n<i.length;n++)if(t<=i[n][0]){let[s,r]=i[n-1],[a,o]=i[n];return r+(o-r)*(t-s)/(a-s)}let e=i[i.length-1];return Math.max(0,e[1]-(t-e[0])*5e-4)}function y0(i,t,e=.9,n=()=>.5){let s=new Os(i),r=new Ea(s,e,n),a=-1.2,o=null;for(;s.x<t&&a<60;)s.step(r.step(a>=0)),a+=Bs,!o&&s.kmh>=100&&(o=a);return{t:a,t100:o,v:s.kmh,car:s}}var wa,oi,Bs,nb,Os,Ea,Rh=Ye(()=>{wa=60/(2*Math.PI),oi=(i,t,e)=>i<t?t:i>e?e:i,Bs=1/1e3;nb=i=>{let t=oi((.72-i)/.5,0,1);return t*t*(3-2*t)},Os=class{constructor(t){this.s=t,this.reset()}reset(){this.w=this.s.idle/wa,this.ww=0,this.v=0,this.x=0,this.a=0,this.thr=0,this.clutch=1,this.boost=0,this.gear=0,this.lever=null,this.running=!0,this.crank=0,this.cut=0,this.temp=0,this.slip=0,this.spin=0,this.tq=0,this.damage={engine:0,gearbox:0,clutch:0},this.events=[]}get rpm(){return this.w*wa}get kmh(){return this.v*3.6}emit(t,e){this.events.push({type:t,...e})}drain(){let t=this.events;return this.events=[],t}ratio(t){return t>0?this.s.ratios[t-1]*this.s.final:0}rpmIn(t){return this.v/this.s.r*this.ratio(t)*wa}shift(t){if(t===this.gear&&!this.lever||t<0||t>this.s.ratios.length||this.lever&&this.lever.to===t)return!1;if(this.gear&&this.clutch<.5&&Math.abs(this.tq)>this.s.peak*.3)return this.damage.gearbox+=.015,this.emit("stuck"),!1;let e=this.gear;return this.gear=0,t===0?(this.lever=null,this.emit("neutral"),!0):(this.lever={from:e,to:t,t:this.s.shiftTime},!0)}engage(){let{from:t,to:e}=this.lever;this.lever=null;let n=this.rpmIn(e),s=Math.abs(n-this.rpm)<260;if(this.clutch<.55&&!s){this.damage.gearbox+=.05,this.emit("grind",{to:e});return}this.gear=e,this.emit("gear",{from:t,to:e,rpm:this.rpm,target:n})}step(t,e=Bs){let n=this.s;this.thr+=oi(t.throttle-this.thr,-e*14,e*9),this.clutch=oi(t.clutch,0,1),this.lever&&(this.lever.t-=e)<=0&&this.engage();let s=this.rpm,r=n.peak*(.1+.11*(s/n.redline)),a;if(this.running){let S=oi((s/n.redline-.22)/.33,0,1)*this.thr;this.boost+=(S-this.boost)*e*(S>this.boost?2.6:9),s>n.redline&&(this.cut=.05,this.emit("limit")),this.cut-=e;let w=this.cut>0?0:this.thr,R=n.peak*Zd(n.curve,s)*(1+n.turbo*this.boost),E=oi((n.idle+40-s)/220,0,1)*n.peak*.3;a=Math.max((R+r)*w,r*0+E+(s<n.idle+40?r:0))-r,s<n.idle*.45&&(this.running=!1,this.emit("stall",{gear:this.gear})),s>n.redline*1.07&&(this.damage.engine+=e*1.2*(s/n.redline-1.07)*10,this.emit("overrev"))}else this.boost=0,a=-Math.min(r*2.2,this.w*n.je/e),t.starter?this.gear&&this.clutch<.6?(this.crank=0,this.emit("blocked")):(this.crank+=e,a=((230+40*Math.sin(this.crank*38))/wa-this.w)*n.je/.03,this.crank>.65&&(this.running=!0,this.crank=0,this.w=n.idle*1.35/wa,this.emit("started"))):this.crank=0;let o=9.81,l=n.mass*this.a*n.cg/n.wb,c=oi(n.mass*o*n.split+(n.drive==="R"?l:-l),n.mass*o*.2,n.mass*o*.95),h=this.ww*n.r-this.v,d=Math.max(.8,.07*this.v),f=Math.abs(h)/d,u=f<1?f*(1.5-.5*f*f):.8+.2*Math.exp(-(f-1)*.55),p=Math.sign(h)*u*n.mu*c;this.spin=f>1.4&&Math.abs(h)>1.2?oi((f-1.2)/3,0,1):0;let y=this.ratio(this.gear),g=0;if(y){let S=n.jw/(y*y),w=p*n.r/(y*n.eff),R=this.w-this.ww*y,E=(R/e+a/n.je+w/S)/(1/n.je+1/S),x=1-.45*oi((this.temp-.75)/.5,0,1),v=n.clutch*nb(this.clutch)*x;g=oi(E,-v,v),this.slip=R*wa;let M=Math.abs(g*R);this.temp=Math.min(1.5,this.temp+M*e*(this.gentle?.3:1)/n.heat),this.temp>1&&(this.damage.clutch+=e*.12,this.emit("burn"))}else this.slip=0;this.temp=Math.max(0,this.temp-e*.02*(1+this.temp)),this.tq=g,this.w=Math.max(0,this.w+(a-g)/n.je*e),this.ww=Math.max(0,this.ww+(g*y*n.eff-p*n.r)/n.jw*e);let m=.6*n.cda*this.v*this.v+(this.v>.02?n.mass*o*.013:0),_=(p-m)/n.mass;t.brake&&(_-=Math.min(7.5,this.v/e),this.ww=Math.min(this.ww,this.v/n.r)),this.a+=(_-this.a)*e*18,this.v=Math.max(0,this.v+_*e),this.x+=this.v*e}},Ea=class{constructor(t,e,n=Math.random){this.car=t,this.k=e,this.t=0,this.phase="stage",this.rel=1,this.rnd=n,this.reaction=.2+(1-e)*.42+n()*.08,this.out={throttle:0,clutch:1,starter:!1,brake:!1},this.plan()}plan(){let{s:t}=this.car,e=(1-this.k)*(this.rnd()-.6)*.16;this.shiftAt=Math.min(t.shiftRpm*(1+e),t.redline*.995)}step(t,e=Bs){let{car:n,out:s}=this,r=n.s,a=this.k;if(this.phase==="stage"){!n.gear&&!n.lever&&n.shift(1);let o=r.launchRpm;s.clutch=1,s.throttle=oi((o-n.rpm)/600+.12,0,.8),t&&(this.reaction-=e)<=0&&(this.phase="launch",this.rel=.74)}else if(this.phase==="launch"){let o=r.launchRpm*.62;this.rel=Math.max(0,this.rel-e*(n.rpm>o?.5+a*.5:.04)),s.clutch=this.rel;let l=n.ww*r.r-n.v-Math.max(.8,.07*n.v)*(1.5+(1-a)*2);s.throttle=oi(1-l*.35,.25,1),this.rel<=0&&(this.phase="drive")}else if(this.phase==="drive"){let o=n.ww*r.r-n.v-Math.max(.8,.07*n.v)*(1.5+(1-a)*2);s.throttle=oi(1-o*.35,.3,1),s.clutch=0,n.gear<r.ratios.length&&n.rpm>this.shiftAt&&n.spin<.5&&(this.phase="shift",this.t=0,this.did=!1)}else if(this.phase==="shift"){this.t+=e;let o=.05+(1-a)*.22;s.throttle=0,s.clutch=Math.min(1,this.t/.06),this.t>o&&!this.did&&(this.did=!0,this.next=n.gear+1,n.shift(this.next)),this.did&&n.gear===this.next&&this.t>o+.03&&(this.phase="release",this.rel=.72)}else this.phase==="release"&&(this.rel-=e*(3+a*5),s.clutch=Math.max(0,this.rel),s.throttle=1,this.rel<=0&&(this.phase="drive",this.plan()));return s}}});function Ta(i,t={},e=0,n={}){let s=zs[i],r={...Ih(),...t},a=u=>jd[u].k[r[u]],o=u=>n[u]??1,l=s.peak*a("engine")*a("exhaust")*(.8+.2*o("engine")),c=s.redline+r.engine*170,h={...s,peak:l,redline:c,turbo:a("turbo"),mass:s.mass*a("weight")+75,curve:r.engine?s.curve.map(([u,p])=>[u*(1+r.engine*.025),p]):s.curve,clutch:s.peak*1.55*a("clutch")*(.7+.3*o("clutch")),shiftTime:a("gearbox")*(1+(1-o("gearbox"))*1.2),mu:s.mu*a("tires"),final:s.final*(1+e*.06),eff:.92};h.heat=3e4*(s.mass/850)*(1+r.clutch*.35);let d=0,f=0;for(let u=1500;u<=c;u+=50){let p=Ch(h,u)*u/7023.5;p>d&&(d=p,f=u)}h.hp=d,h.hpAt=f,h.nm=0;for(let u=1e3;u<=c;u+=100)h.nm=Math.max(h.nm,Ch(h,u));return h.shiftRpm=Math.min(c*.985,f*1.07),h.launchRpm=s.drive==="R"?3e3:2600+(s.cyl===3?700:0),h}function Ch(i,t){let e=Math.min(1,Math.max(0,(t/i.redline-.22)/.33));return i.peak*Zd(i.curve,t)*(1+i.turbo*e)}var Jd,ib,sb,rb,Kd,zs,jd,Qd,tf,Ih,ef,Bn,zn,Zi,Ji,M0,nf,$o,b0=Ye(()=>{Rh();Jd=[[800,.62],[1500,.78],[2500,.92],[3500,1],[4500,.98],[5500,.87],[6200,.74],[7e3,.5]],ib=[[800,.66],[1500,.84],[2500,.96],[3400,1],[4400,.97],[5200,.9],[6e3,.78],[6800,.5]],sb=[[800,.45],[1500,.72],[2e3,.96],[2500,1],[4500,1],[5300,.9],[6e3,.76],[6800,.5]],rb=[[800,.66],[1500,.8],[2500,.92],[4e3,1],[5200,.97],[6200,.87],[7e3,.72],[7800,.45]],Kd=[{id:"matiz",name:"Matiz",price:0,scale:1,cyl:3,peak:69,curve:ib,redline:6200,idle:850,je:.075,ratios:[3.82,2.21,1.42,1.03,.84],final:4.44,r:.27,mass:850,split:.6,drive:"F",cda:.7,jw:.9,wb:2.34,cg:.56,mu:.86},{id:"nexia",name:"Nexia",price:11e3,scale:1.8,cyl:4,peak:128,curve:Jd,redline:6400,idle:820,je:.11,ratios:[3.55,1.95,1.28,.97,.76],final:3.94,r:.285,mass:1050,split:.6,drive:"F",cda:.66,jw:1.1,wb:2.52,cg:.54,mu:.88},{id:"cobalt",name:"Cobalt",price:24e3,scale:2.8,cyl:4,peak:146,curve:Jd,redline:6600,idle:800,je:.12,ratios:[3.55,1.95,1.28,.97,.78],final:4.3,r:.3,mass:1125,split:.6,drive:"F",cda:.68,jw:1.25,wb:2.62,cg:.55,mu:.9},{id:"gentra",name:"Gentra",price:46e3,scale:4.2,cyl:4,peak:182,curve:Jd,redline:6800,idle:800,je:.13,ratios:[3.45,2.05,1.42,1.07,.85],final:4.1,r:.3,mass:1180,split:.6,drive:"F",cda:.65,jw:1.3,wb:2.6,cg:.53,mu:.94},{id:"malibu",name:"Malibu Turbo",price:98e3,scale:7,cyl:4,peak:353,curve:sb,redline:6500,idle:780,je:.17,ratios:[3.3,1.95,1.32,1,.8,.66],final:3.55,r:.33,mass:1480,split:.6,drive:"F",cda:.64,jw:1.7,wb:2.83,cg:.54,mu:1},{id:"burgut",name:"Burgut GT",price:215e3,scale:12,cyl:8,peak:560,curve:rb,redline:7300,idle:850,je:.22,ratios:[2.75,1.85,1.38,1.1,.88,.7],final:3.6,r:.34,mass:1520,split:.53,drive:"R",cda:.66,jw:2.2,wb:2.7,cg:.5,mu:1.12}],zs=Object.fromEntries(Kd.map(i=>[i.id,i])),jd={engine:{cost:[1500,3400,7200],k:[1,1.08,1.17,1.3]},exhaust:{cost:[900,2100,4400],k:[1,1.04,1.08,1.13]},turbo:{cost:[3200,6200,11e3],k:[0,.24,.45,.7]},clutch:{cost:[800,1900,4200],k:[1,1.4,1.95,2.8]},gearbox:{cost:[1100,2500,5200],k:[.17,.13,.095,.06]},tires:{cost:[900,2300,4900],k:[1,1.1,1.24,1.42]},weight:{cost:[1e3,2600,5600],k:[1,.95,.9,.84]}},Qd=Object.keys(jd),tf=(i,t,e)=>Math.round(jd[t].cost[e]*zs[i].scale/100)*100,Ih=()=>Object.fromEntries(Qd.map(i=>[i,0])),ef=3;Bn=(i,t,e,n,s,r,a,o=0)=>({id:i,car:t,dist:e,skill:n,prize:s,parts:r,color:a,tune:o}),zn=(i,t,e,n,s,r,a)=>({engine:i,exhaust:t,turbo:e,clutch:n,gearbox:s,tires:r,weight:a}),Zi=[{id:"l1",sky:"day",rivals:[Bn("sardor","matiz",201,.25,1500,zn(0,0,0,0,0,0,0),"#d9d9d2"),Bn("laylo","matiz",201,.5,2e3,zn(1,0,0,0,0,0,0),"#e58ab0"),Bn("bobur","matiz",402,.7,3500,zn(2,1,0,1,1,1,1),"#2d7d46")]},{id:"l2",sky:"sunset",rivals:[Bn("jasur","nexia",402,.4,4500,zn(0,0,0,0,0,0,0),"#f2f2ee"),Bn("nodira","nexia",402,.55,5500,zn(1,0,0,0,1,1,0),"#7c2f3b"),Bn("otabek","nexia",402,.75,8500,zn(2,2,0,1,1,1,1),"#17181c")]},{id:"l3",sky:"night",rivals:[Bn("timur","cobalt",402,.6,1e4,zn(1,1,0,0,1,1,1),"#e9e9e9"),Bn("kamila","cobalt",402,.75,12500,zn(2,1,0,1,2,2,1),"#2f6fd0"),Bn("sherzod","cobalt",402,.82,19e3,zn(2,2,1,2,2,2,2),"#e07b1a")]},{id:"l4",sky:"dawn",rivals:[Bn("aziz","gentra",402,.72,24e3,zn(1,2,1,1,1,2,1),"#c9ccd1"),Bn("malika","gentra",402,.8,32e3,zn(2,2,1,2,2,2,2),"#b3202c"),Bn("rustam","gentra",402,.86,52e3,zn(3,2,2,2,2,2,2),"#101114")]},{id:"l5",sky:"neon",rivals:[Bn("damir","malibu",402,.84,58e3,zn(2,1,1,1,2,2,2),"#f4f4f4"),Bn("zarina","malibu",402,.9,65e3,zn(3,2,1,2,3,3,2),"#6a3fc4"),Bn("burgut","burgut",402,.94,15e4,zn(1,1,0,1,2,2,1),"#0c0d10")]}],Ji=Zi.flatMap((i,t)=>i.rivals.map((e,n)=>({...e,league:t,boss:n===i.rivals.length-1}))),M0=1200,nf=(i,t,e)=>t?e?i.prize:Math.round(i.prize*.45/100)*100:Math.round(i.prize*.25/100)*100,$o=["#c8102e","#f2f2ee","#1c1d22","#1f5fbf","#f0b400","#2f8f5b","#e58ab0","#8a8f98"]});function Ph(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new le;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=S0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let y=0;y<a[h].length;++y)u.push(a[h][y][f]);let p=S0(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function S0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?_n:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Kt(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);o.setComponent(f+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ab,UT,sf=Ye(()=>{On();ab=new Float64Array(1),UT=new Int32Array(ab.buffer)});var w0,ob,lb,E0,cb,Lh,Dh,Nh,rf=Ye(()=>{On();Ci();w0=(i,t)=>{let e=document.createElement("canvas");return e.width=e.height=i,t(e.getContext("2d"),i),e},E0=()=>lb??=new In(w0(128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,.55)"),t.addColorStop(.4,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)})),cb=()=>ob??=new In(w0(128,i=>{for(let t=0;t<46;t++){let e=Math.random()*6.283,n=Math.random()**.7*34,s=64+Math.cos(e)*n,r=64+Math.sin(e)*n,a=10+Math.random()*18,o=i.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(255,255,255,.17)"),o.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=o,i.fillRect(0,0,128,128)}})),Lh=class{constructor(t=140){this.n=t,this.i=0,this.p=Array.from({length:t},()=>({life:0}));let e=this.g=new hs,n=new Ne(1,1);e.setIndex(n.index),e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv),this.a=new Xn(new Float32Array(t*4),4),this.b=new Xn(new Float32Array(t*4),4),this.r=new Xn(new Float32Array(t),1);for(let[s,r]of[["aP",this.a],["aC",this.b],["aR",this.r]])r.setUsage(xd),e.setAttribute(s,r);this.tint=new ot(1,1,1),this.group=new qt(e,new xn({transparent:!0,depthWrite:!1,uniforms:{t:{value:cb()},k:{value:this.tint}},vertexShader:"attribute vec4 aP,aC;attribute float aR;varying vec2 u;varying vec4 c;void main(){u=uv;c=aC;float s=sin(aR),q=cos(aR);vec4 v=viewMatrix*vec4(aP.xyz,1.);v.xy+=mat2(q,s,-s,q)*position.xy*aP.w;c.a*=smoothstep(.6,2.4,-v.z);gl_Position=projectionMatrix*v;}",fragmentShader:`uniform sampler2D t;uniform vec3 k;varying vec2 u;varying vec4 c;void main(){float a=texture2D(t,u).a*c.a;gl_FragColor=vec4(c.rgb*k*(.8+.35*u.y),a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.group.frustumCulled=!1,this.group.renderOrder=6,e.instanceCount=0,this.c=new ot}emit(t,e,n,s={}){let r=this.p[this.i++%Math.min(this.n,Dt.smoke)];this.c.set(s.c??"#d9dade"),Object.assign(r,{x:t,y:e,z:n,vx:(Math.random()-.5)*(s.w??.8),vy:s.vy??.25+Math.random()*.5,vz:s.vz??1,life:1,d:s.d??1.5,s:s.s??.5,g:s.g??3.6,a:s.a??.4,r:Math.random()*6.28,q:(Math.random()-.5)*1.2,cr:this.c.r,cg:this.c.g,cb:this.c.b})}update(t){let e=0;for(let n of this.p){if(n.life<=0||(n.life-=t/n.d,n.life<=0))continue;let s=Math.exp(-t*1.3);n.vx*=s,n.vz*=s,n.x+=(n.vx+.25)*t,n.y+=n.vy*t,n.z+=n.vz*t,n.r+=n.q*t;let r=n.s*(1+Math.sqrt(1-n.life)*n.g),a=Math.min(1,(1-n.life)*9);this.a.setXYZW(e,n.x,Math.max(n.y,r*.3),n.z,r),this.b.setXYZW(e,n.cr,n.cg,n.cb,n.a*n.life*a),this.r.setX(e++,n.r)}this.g.instanceCount=e,this.group.visible=e>0,e&&(this.a.needsUpdate=this.b.needsUpdate=this.r.needsUpdate=!0)}clear(){for(let t of this.p)t.life=0;this.g.instanceCount=0}},Dh=class{constructor(t=360){this.n=t,this.i=0,this.last={};let e=this.g=new le;this.P=new Kt(new Float32Array(t*12),3),this.A=new Kt(new Float32Array(t*16),4),e.setAttribute("position",this.P),e.setAttribute("color",this.A);let n=[];for(let s=0;s<t;s++)n.push(s*4,s*4+1,s*4+2,s*4,s*4+2,s*4+3);e.setIndex(n),this.group=new qt(e,new Se({color:"#070708",vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,side:Pe,forceSinglePass:!0})),this.group.frustumCulled=!1,this.group.renderOrder=1}mark(t,e,n,s,r){let a=this.last[t];if(r<.04){delete this.last[t];return}if(!a){this.last[t]={z:n,a:r};return}if(Math.abs(a.z-n)<.28)return;let o=this.i++%this.n,l=.009;[[e-s,a.z,a.a],[e+s,a.z,a.a],[e+s,n,r],[e-s,n,r]].forEach(([c,h,d],f)=>{this.P.setXYZ(o*4+f,c,l,h),this.A.setXYZW(o*4+f,1,1,1,d)}),this.P.needsUpdate=this.A.needsUpdate=!0,this.last[t]={z:n,a:r}}clear(){this.P.array.fill(0),this.A.array.fill(0),this.P.needsUpdate=this.A.needsUpdate=!0,this.last={},this.i=0}},Nh=class{constructor(t=46){let e=new hs,n=new Ne(.075,.05);e.setIndex(n.index),e.setAttribute("position",n.attributes.position);let s=new Float32Array(t*4);for(let r=0;r<t*4;r++)s[r]=Math.random();e.setAttribute("aS",new Xn(s,4)),e.instanceCount=t,this.u={t:{value:0},z:{value:0},k:{value:new ot}},this.group=new qt(e,new xn({side:Pe,uniforms:this.u,vertexShader:"attribute vec4 aS;uniform float t,z;varying float s;void main(){s=aS.w;float a=t*(1.5+aS.x*2.)+aS.w*6.;vec3 p=position;p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;p.xy=mat2(cos(a*.7),sin(a*.7),-sin(a*.7),cos(a*.7))*p.xy;vec3 o=vec3(mod(aS.x*22.+t*.7+sin(t+aS.w*9.)*.6,22.)-11.,mod(aS.y*5.-t*(.22+aS.z*.2),5.)+.05,z+12.-mod(aS.z*46.+z,46.));p*=smoothstep(1.2,3.5,distance(o,cameraPosition));gl_Position=projectionMatrix*viewMatrix*vec4(p+o,1.);}",fragmentShader:`uniform vec3 k;varying float s;void main(){gl_FragColor=vec4(mix(vec3(.22,.2,.05),vec3(.34,.19,.06),s)*k,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.group.frustumCulled=!1}update(t,e){this.u.t.value=t,this.u.z.value=e}}});function db(i,t,e){return e=hb((e-i)/(t-i),0,1),e*e*(3-2*e)}var hb,qT,of,T0,kn,je,af,Ie,ub,$n,li,we,Me,Yo,xr,A0,_r,lf=Ye(()=>{On();sf();Yi();Ci();ba();Us();Sa();rf();({clamp:hb,lerp:qT}=Ns),of={day:{sun:"#ffe0ba",sunI:4.2,sunDir:[.36,.56,.72],du:[-.62,.78],fog:"#b9c3cd",night:0,neon:0,bg:1.15,tint:"#ffffff",exp:1.6,hill:"#7d90a6",leafA:[.4,.5,.6],leafS:[1.75,1.55,1.15]},sunset:{sun:"#ffb070",sunI:4.4,sunDir:[.17,.27,-.95],du:[.5,-.87],fog:"#c9a08a",night:.35,neon:.2,bg:1,tint:"#fff2e8",exp:1.35,hill:"#7a6a7c",leafA:[.36,.36,.44],leafS:[1.9,1.15,.55]},dawn:{sun:"#ffd0a0",sunI:3.4,sunDir:[-.32,.36,.88],du:[-.62,-.78],fog:"#b4b8c4",night:.2,neon:.1,bg:1,tint:"#fff8f0",exp:1.45,hill:"#76839a",leafA:[.38,.44,.54],leafS:[1.6,1.25,.85]},night:{sun:"#ffc88c",sunI:2.4,sunDir:[.12,1,.2],du:[-.35,-.94],fog:"#0d121b",night:1,neon:.35,bg:.16,tint:"#8fb0ff",exp:1.5,hill:"#0a0e17",leafA:[.1,.1,.12],leafS:[.34,.27,.17]},neon:{sun:"#ffd8c0",sunI:2.2,sunDir:[.12,1,.2],du:[.25,-.97],fog:"#2a2036",night:1,neon:1,bg:.3,tint:"#c9b2ff",exp:1.45,hill:"#1a1628",leafA:[.17,.13,.22],leafS:[.32,.24,.26]}},T0={value:0},kn={me:1.95,foe:-1.95},je=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new In(s);return n&&(r.colorSpace=Ze),r.anisotropy=4,r},af=7,Ie=()=>(af=af*16807%2147483647)/2147483647,ub=i=>i[Math.floor(Ie()*i.length)],$n=(i,t={})=>va({color:i,roughness:.8,...t}),li=(i,t,e,n,s=0,r=0,a=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),a&&i.rotateZ(a),i.translate(t,e,n),i),we=(i,t,e,n,s,r,a=0)=>li(new Pn(i,t,e),n,s,r,0,a),Me=(i,t,e,n,s,r,a=10)=>li(new un(i,t,e,a),n,s,r),Yo=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=new ot(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new Kt(s,3)),i},xr=i=>Ph(i.map(t=>t.index?t.toNonIndexed():t)),A0=(i,t,e,n=512,s=128)=>je(n,s,r=>{r.fillStyle=t,r.fillRect(0,0,n,s),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle";let a=s*.56;do r.font=`800 ${a}px "Unbounded Variable", Arial`,a-=3;while(r.measureText(i).width>n*.86);r.fillText(i,n/2,s*.54)}),_r=class{constructor(t,e,n,s,r){af=11,this.key=e,this.dist=n,this.r=t;let a=this.S=of[e],o=this.scene=new os;o.fog=new nr(a.fog,a.night>.6?25:45,Dt.key==="low"?260:330),o.background=new ot(a.fog);let l=new $i(t);this.env=l.fromEquirectangular(r.hdr),l.dispose(),o.environment=this.env.texture,ya(r.hdr,1),this.amb=[pn.s.value.clone(),pn.g.value.clone()],this.far=new ze,o.add(this.far),this.sky(a,r),this.mountains(a);let c=this.sun=new or(a.sun,a.sunI);this.dir=new F(...a.sunDir).normalize(),this.down=this.dir.clone().negate(),o.add(c,c.target),this.segs(a,r),this.spots=[],this.batch=new wh(o),this.build(a,n,s),this.batch.flush(),this.cull=[...this.cull??[],...this.batch.cull],this.crowd=new Fs(this.spots,a),o.add(this.crowd.group),this.leaves=new Nh(Dt.haze?46:0),this.leaves.u.k.value.set(a.sun).multiplyScalar(a.night>.6?.12:1.5),o.add(this.leaves.group)}segs(t,e){this.L=e,this.vis=c0(e.start,e.street),ai.uLit.value=t.night;let n=Vo(te.seg.start,e.start,e.start.lm,t),s=Vo(te.seg.street,e.street,e.street.lm,t);this.startG=Wo(n),this.scene.add(this.startG),this.pool=Array.from({length:Dt.key==="high"?5:4},()=>{let r=Wo(s);return this.scene.add(r),r}),this.trees=new _a(this.scene,te.seg.street.G,t,this.dir),this.signs()}signs(){let t=[["DORIXONA","#1b6b3f"],["NON","#8a4a1c"],["CHOYXONA","#7a1f18"],["GULLAR","#5d3a78"],["OZIQ-OVQAT","#1c4f7c"],["KITOB","#2c5a5a"]],e=[[1,-35.5,0],[1,4,1],[1,34,2],[-1,-38.5,3],[-1,1,4],[-1,31,5]],n=new Ne(4.2,.62),s=this.S.night;this.signM=t.map(([a,o])=>new Se({map:A0(a,o,"#f6f1e4",512,76),color:new ot().setScalar(this.key==="day"?.9:s>.6?1.3:.75)}));let r=(a,o,l,c)=>{let h=new qt(n,this.signM[c]);h.position.set(o*11.38,4.02,-l),h.rotation.y=-o*Math.PI/2,a.add(h)};for(let a of this.pool)for(let[o,l,c]of e)r(a,o,l,c);r(this.startG,1,-29.5,4),r(this.startG,-1,-35,1)}place(t){let e=t.position.z,n=t.matrixWorld.elements,s=n[10]<-.25,r=Math.round(-e/96),a=this.pool.length,o=(h,d)=>{let f=-d*96;h.position.z=f;let u=Math.abs(e-f)<(Dt.key==="high"?66:0);for(let y of h.nr)y.visible=u;for(let y of h.fr)y.visible=!u;let p=Math.abs(e-f)>(Dt.key==="high"?125:85);for(let y of h.sm)y.visible=!p;for(let[y,g,m]of h.th)y.geometry=p?m:g},l=0,c=!1;for(let h=Math.abs(n[10])>.8?0:-1;h<=a;h++){let d=s?r-h:r+h;if(!d){c=!0;continue}l<a&&(this.pool[l].visible=!0,o(this.pool[l++],d))}for(;l<a;)this.pool[l++].visible=!1;this.startG.visible=c,c&&o(this.startG,0),this.trees.place(t,s?1:-1,te.seg.start.H.trees,te.seg.street.H.trees)}sunAt(t,e){return h0(this.L,t,e)}sky(t,e){let n=new xn({side:bn,depthWrite:!1,fog:!1,uniforms:{t:{value:e.bg},k:{value:new ot(t.tint).multiplyScalar(t.bg)},f:{value:new ot(t.fog)},du:{value:(Math.atan2(t.sunDir[2],t.sunDir[0])-Math.atan2(t.du[1],t.du[0]))/(Math.PI*2)*(t.night>.6?0:1)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;gl_Position.z*=.999999;}",fragmentShader:`uniform sampler2D t;uniform vec3 k,f;uniform float du;varying vec3 d;void main(){vec3 v=normalize(d);float u=atan(v.z,v.x)*.15915494+.5-du,y=asin(clamp(v.y,-1.,1.))*.31830989+.5;vec2 q=vec2(u,(y-.4375)/.5625);vec3 c=textureGrad(t,q,vec2(.0008,0.),vec2(0.,.0015)).rgb;c*=k*1.35;c=mix(c,f,smoothstep(.10,-.01,v.y)*.85);gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),s=new qt(new rr(850,32,20),n);s.renderOrder=3,s.frustumCulled=!1,this.far.add(s)}mountains(t){let s=new ot(t.fog),r=new ot(t.hill),a=new ot(t.night>.6?"#2a3348":"#e8edf2").lerp(s,.35),o=(p,y)=>{let g=0,m=1,_=5;for(let S=0;S<6;S++)g+=m*(1-Math.abs(Math.sin(p*_+y*(S+1)*1.7))),m*=.52,_*=2.13;return g/2};for(let[p,y,g,m,_]of[[165,.34,12,1.3,1],[80,.5,4,4.1,0]]){let S=[],w=[],R=[];for(let v=0;v<=220;v++){let M=v/220*6.2832,b=.55+.45*Math.sin(M*2-.6),C=g+p*o(M,m)*b;for(let I=0;I<=5;I++){let P=I/5;S.push(Math.cos(M)*(780+(1-P)*-60+26*o(M+P*.13,m+3)),-12+(C+12)*P,Math.sin(M)*(780+(1-P)*-60+26*o(M+P*.13,m+3)));let D=r.clone().multiplyScalar(.8+.4*o(M*1.3+P,m)).lerp(s,y+(1-P)*.4);_&&P>.5&&D.lerp(a,db(.55,.95,P+.25*(o(M*3+P,2)-.7))*.85),w.push(D.r,D.g,D.b)}}for(let v=0;v<220;v++)for(let M=0;M<5;M++){let b=v*6+M;R.push(b,b+1,b+7,b,b+7,b+6)}let E=new le;E.setAttribute("position",new _e(S,3)),E.setAttribute("color",new _e(w,3)),E.setIndex(R);let x=new qt(E,new Se({vertexColors:!0,side:Pe,fog:!1}));x.renderOrder=2,x.frustumCulled=!1,this.far.add(x)}let l=new ot(t.hill).lerp(s,.45),c=new Se({color:l,fog:!1}),h=[Me(4,6,90,0,45,0),Me(11,7,12,0,92,0),Me(3,4,40,0,118,0),Me(8,5,7,0,128,0),Me(.8,2.4,70,0,168,0)];for(let p of[0,2.09,4.19])h.push(li(new un(1.8,2.6,98,6),Math.cos(p)*14,44,Math.sin(p)*14,Math.sin(p)*-.26,0,Math.cos(p)*.26));let d=new qt(xr(h),c);d.position.set(120,-8,-600),d.renderOrder=2,this.far.add(d);let f=[];for(let p=0;p<90;p++){let y=p/90*6.283+Ie()*.05,g=14+Ie()*Ie()*46,m=430+Ie()*60;f.push(we(14+Ie()*30,g,14,Math.cos(y)*m,g/2-4,Math.sin(y)*m,-y+1.57))}let u=new qt(xr(f),new Se({color:new ot(t.hill).lerp(s,.62),fog:!1}));if(u.renderOrder=2,u.frustumCulled=!1,this.far.add(u),t.night>.3){let p=[],y=[];for(let _=0;_<520;_++){let S=Ie()*6.283;p.push(Math.cos(S)*424,1+Ie()*Ie()*30,Math.sin(S)*424);let w=new ot(ub(["#ffcf8f","#ffe6bd","#cfe0ff"])).multiplyScalar(t.night*(.4+Ie()));y.push(w.r,w.g,w.b)}p.push(120,195,-596),y.push(3,.3,.2);let g=new le;g.setAttribute("position",new _e(p,3)),g.setAttribute("color",new _e(y,3));let m=new oo(g,new ra({size:2.2,sizeAttenuation:!1,vertexColors:!0,fog:!1}));m.renderOrder=2,m.frustumCulled=!1,this.far.add(m)}}inst(t,e,n,s={}){if(!n.length)return[];if(!s.live)return this.batch.add(t,e,n,s);let r=s.chunk??90,a=new Map,o=new Ce,l=new ot,c=[];for(let h of n){let d=Math.floor(h[2]/r);(a.get(d)??a.set(d,[]).get(d)).push(h)}for(let h of a.values()){let d=new Je(t,e,h.length);if(h.forEach((f,u)=>{o.position.set(f[0],f[1],f[2]),o.rotation.set(0,f[3]||0,0);let p=f[4]??1;Array.isArray(p)?o.scale.set(...p):o.scale.setScalar(p),o.updateMatrix(),d.setMatrixAt(u,o.matrix),f[5]&&d.setColorAt(u,l.set(f[5]))}),d.castShadow=!!s.cast,d.receiveShadow=!!s.recv,d.renderOrder=s.order??0,d.computeBoundingSphere(),this.scene.add(d),c.push(d),s.far){let f=h.map(u=>u[2]);(this.cull??=[]).push([d,Math.min(...f),Math.max(...f),s.far])}}return c}mesh(t,e,n={}){let s=new qt(t,e);return s.castShadow=!!n.cast,s.receiveShadow=!!n.recv,s.renderOrder=n.order??0,this.scene.add(s),s}plane(t,e,n,s,r,a,o={}){let l=new Ne(t,e,1,Math.max(1,Math.round(e/60)));return l.rotateX(-Math.PI/2),l.translate(s,r,a),this.mesh(l,n,o)}build(t,e,n){let s=e+610,r=150,a=(v,M=r,b=r-s)=>{let C=[];for(let I=M;I>b;I-=v)C.push(I);return C},o=$n("#a3a8aa",{metalness:.55,roughness:.48}),l=(v,M,b,C,I,P={})=>this.plane(M,b,$n(P.c??"#fff",{map:v,transparent:!0,depthWrite:!1,roughness:P.r??.85,polygonOffset:!0,polygonOffsetFactor:-2,opacity:P.a??1}),C,.006+(P.y??0),I,{order:1.6}),c=je(128,1024,(v,M,b)=>{for(let C=0;C<60;C++){let I=20+Math.random()*88,P=200+Math.random()*820,D=3+Math.random()*14,O=v.createLinearGradient(0,b,0,b-P);O.addColorStop(0,`rgba(9,9,10,${.1+Math.random()*.16})`),O.addColorStop(1,"rgba(9,9,10,0)"),v.fillStyle=O,v.fillRect(I-D/2,b-P,D,P)}});for(let v of[kn.me,kn.foe])for(let M of[-.7,.7])l(c,.5,46,v+M,-21),l(c,.34,30,v+M*1.05,-46,{a:.6});let h=je(128,128,v=>{v.fillStyle="#3a3a3b",v.beginPath(),v.arc(64,64,62,0,7),v.fill(),v.strokeStyle="#19191a",v.lineWidth=5,v.stroke(),v.lineWidth=4;for(let M=-5;M<6;M++)for(let b of[1,-1])v.beginPath(),v.moveTo(64+M*14-50*b,14),v.lineTo(64+M*14+50*b,114),v.stroke()});for(let v=0;v*47<s-20;v++)l(h,.72,.72,v%2?-3.9:4.1,r-12-v*47,{r:.5,y:.001});let d=je(512,64,v=>{for(let M=0;M<2;M++)for(let b=0;b<16;b++)v.fillStyle=(b+M)%2?"#17171a":"#d9d7cf",v.fillRect(b*32,M*32,32,32);for(let M=0;M<700;M++)v.fillStyle=`rgba(40,40,42,${Math.random()*.4})`,v.fillRect(Math.random()*512,Math.random()*64,6*Math.random(),3)});l(d,10.4,1.3,0,-e,{y:.002});let f=je(8,8,v=>{v.fillStyle="#dcdad1",v.fillRect(0,0,8,8)});l(f,10.4,.16,0,-.12,{y:.002,a:.9});for(let v of[kn.me,kn.foe]){for(let b of[-1.35,1.35])l(f,.1,5.2,v+b,2.5,{y:.002,a:.8});let M=je(128,128,b=>{b.fillStyle="#d9d7cf",b.font="900 110px Arial",b.textAlign="center",b.textBaseline="middle",b.fillText(v>0?"2":"1",64,70)});l(M,1.1,1.8,v,-3.4,{y:.002,a:.8})}let u=new oa([[-.3,0],[-.3,.08],[-.13,.32],[-.09,.82],[.09,.82],[.13,.32],[.3,.08],[.3,0]].map(([v,M])=>new st(v,M))),p=new bo(u,{depth:1.98,bevelEnabled:!1});p.translate(0,0,-.99);let y=$n("#b3aea4",{map:ri("w_concrete_pavement.webp",!0,!0),roughness:.93}),g=a(2,15,-44);this.inst(p,y,g.flatMap(v=>[[-6.25,.02,v],[6.25,.02,v]]),{cast:!0,recv:!0});let m=n.boards.map(v=>v.replace(`-
`,"").replace(`
`," ")).concat("MATIZCHI"),_=[["#0c5f63","#f3ede0"],["#a92a1c","#f3ede0"],["#d79a1a","#1b1a17"],["#1d232b","#e6b04a"]],S=m.map((v,M)=>$n("#fff",{map:A0(v,..._[M%4]),roughness:.7})),w=new Ne(3.7,.5);m.forEach((v,M)=>{let b=[];for(let I=M;I<14;I+=m.length)b.push([-6.135,.54,12-I*4,Math.PI/2],[6.135,.54,12-I*4,-Math.PI/2]);let C=w.clone();C.rotateX(-.09),this.inst(C,S[M],b)});let R=new ws(.24,.1,6,11);R.rotateX(Math.PI/2),R.translate(0,.1,0);let E=[];for(let[v,M]of[[-46,-54],[-e+34,-e+20],[-e-6,-e-22]])for(let b=v;b>M;b-=.7)for(let C=0;C<4;C++)for(let I of[-1,1])E.push([I*6.62+Ie()*.04,C*.2,b,Ie(),1,Math.floor(-b/2.1)%2?"#c9c5bb":C%4===3?"#a32a20":"#1b1b1d"]);this.inst(R,$n("#fff",{roughness:.92}),Dt.props?E:E.filter((v,M)=>M%2),{far:75});let x=xr([Yo(new fo(.13,.5,12).translate(0,.28,0),"#d4501a"),Yo(Me(.09,.11,.1,0,.3,0,12),"#e4e0d6"),Yo(we(.34,.04,.34,0,.02,0),"#c2461a")]);this.inst(x,$n("#fff",{vertexColors:!0,roughness:.6}),[[-5.1,0,8],[-5.1,0,5],[-5.2,0,-e-3],[5.2,0,-e-3],[0,0,9],[0,0,11.5]],{far:90}),this.paddock(t,t.night,n,e);for(let v=100;v<e;v+=100)for(let M of[-6.7,6.7]){let b=new ze,C=je(128,96,D=>{D.fillStyle="#e9e6dc",D.fillRect(0,0,128,96),D.fillStyle="#a92a1c",D.fillRect(0,0,128,14),D.fillStyle="#1b1a17",D.font="800 48px Arial",D.textAlign="center",D.fillText(v,64,70)}),I=new qt(new Ne(1.1,.82),$n("#fff",{map:C}));I.position.y=1.95;let P=new qt(I.geometry,o);P.position.y=1.95,P.rotation.y=Math.PI,b.add(I,P,new qt(Me(.03,.03,1.6,0,.8,-.02),o)),b.position.set(M,.1,-v),this.scene.add(b)}}paddock(t,e,n,s){let r=this.scene,a=7,o=5.4,l=-13.2,c=M=>11-M*o,h=9.2,d=5,f=4,u=40,p=(M,b,C)=>{let I=[];for(let N of[-1,1]){for(let[B,z]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])I.push(Me(.035,.035,6.4,N*6.75+B,6.4/2,z,6));for(let B=.3;B<6.4;B+=.55)for(let z of[-.22,.22])I.push(li(new un(.018,.018,.7,5),N*6.75,B,z,0,0,(Math.round(B/.55)%2?1:-1)*.72));I.push(we(.9,.14,.9,N*6.75,.1,0))}for(let[N,B]of[[6.4,-.22],[6.4,.22],[6.4-.44,-.22],[6.4-.44,.22]])I.push(li(new un(.035,.035,13.9,6),0,N,B,0,0,Math.PI/2));for(let N=-6.4;N<6.5;N+=.55)for(let B of[-.22,.22])I.push(li(new un(.018,.018,.7,5),N,6.4-.22,B,0,0,(Math.round(N/.55)%2?1:-1)*.9));this.mesh(xr(I).translate(0,0,M),$n("#b7babb",{metalness:.7,roughness:.35}));let D=je(1024,128,N=>{N.fillStyle=C,N.fillRect(0,0,1024,128);for(let B=0;B<4;B++)for(let z=0;z<4;z++)N.fillStyle=(B+z)%2?"#151517":"#e4e1d8",N.fillRect(B*32,z*32,32,32),N.fillRect(896+B*32,z*32,32,32);N.fillStyle="#f2ece0",N.textAlign="center",N.textBaseline="middle",N.font='800 74px "Unbounded Variable", sans-serif',N.fillText(b,512,68)}),O=$n("#fff",{map:D,emissiveMap:D,emissive:"#fff",emissiveIntensity:.05+e*.5,roughness:.6});for(let N of[1,-1]){let B=new qt(new Ne(10.4,1.3),O);B.position.set(0,6.4+.05,M+N*.3),N<0&&(B.rotation.y=Math.PI),r.add(B)}let G=[];for(let N of[-4,-1.4,1.4,4])G.push(li(new un(.13,.1,.26,12),N,6.4-.66,M+.1,.5));this.mesh(xr(G),$n("#1b1d20",{emissive:"#ffe9c4",emissiveIntensity:e*.8}))};p(-s,n.finish,"#a92a1c"),p(-24,"MATIZCHI","#1d232b");let y=$n("#fff",{side:Pe,roughness:.8});Th(y,M=>{M.uniforms.uT=T0,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float fp=instanceMatrix[3].z*.7+instanceMatrix[3].x; transformed.z+=sin(uT*5.+position.x*3.2+fp)*.16*position.x; transformed.y+=sin(uT*3.1+position.x*2.+fp)*.05*position.x;`)});let g=new Ne(1.5,.95,10,3);g.translate(.78,0,0);let m=[];for(let[M,b]of[...[14,6,-4,-14,-44,-52].map(C=>[C,-1]),...[8,-40,-48].map(C=>[C,1]),...[12,4,-6,-14].flatMap(C=>[[-s+C,1],[-s+C,-1]])])m.push([b*7.35,0,M]);this.inst(xr([Me(.03,.045,5.6,0,2.8,0,8),li(new rr(.06,8,6),0,5.62,0)]),$n("#c9cccd",{metalness:.6,roughness:.35}),m),this.inst(g,y,m.map((M,b)=>[M[0],5.05,M[2],-.5-b%3*.2,1,["#1b7f93","#d8d4c8","#2c7a45","#a92a1c","#c98f22"][b%5]]),{live:1}),this.dark=t.night>.6,this.tree=new ze,this.bulbs=[];let _=[we(.12,2.75,.12,0,1.38,0),we(.7,.1,.5,0,.05,0)],S=[];for(let M=0;M<4;M++)for(let b of[-.24,.24]){_.push(we(.38,.38,.16,b,2.5-M*.4,.02));let C=new un(.155,.155,.16,16,1,!0,-Math.PI/2,Math.PI);S.push(li(C,b,2.5-M*.4,.17,Math.PI/2));let I=new qt(new rr(.125,16,10),$n("#2a2a2c",{emissive:M<3?"#ff8a00":"#00ff3c",emissiveIntensity:0,roughness:.25}));I.scale.z=.5,I.position.set(b,2.5-M*.4,.1),this.tree.add(I),(this.bulbs[M]??=[]).push(I)}let w=$n("#17191c",{roughness:.5,side:Pe}),R=new qt(xr([..._,...S]),w);R.castShadow=!0,this.tree.add(R),this.halo=new ir(new Ss({map:je(64,64,M=>{let b=M.createRadialGradient(32,32,0,32,32,32);b.addColorStop(0,"rgba(255,255,255,.7)"),b.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=b,M.fillRect(0,0,64,64)}),blending:Is,transparent:!0,depthWrite:!1,opacity:0})),this.halo.scale.setScalar(1.7),this.tree.add(this.halo),this.tree.position.set(0,0,-8.5),r.add(this.tree);let E=(M,b,C,I,P,D)=>this.spots.push({x:M,y:b,z:C,ry:I,role:P,...D}),x=-Math.PI/2,v=M=>M<0?Math.PI/2:-Math.PI/2;E(-5.2,0,-12,Math.PI*.1,"marshal"),E(7.15,.13,.6,-1.9,"judge"),E(-5.2,0,3.4,1.9,"judge"),E(-5,0,-s+5,.6,"marshal");for(let M=0;M<a;M++){let b=c(M);E(l-1.6+Ie(),.13,b+.9,2.2+Ie(),"mech"),M%2?(E(l+1.5,.13,b-.4,1.2,"talk"),E(l+2.35,.13,b+.1,-1.9,"listen")):E(l+1.2,.13,b,1.5,"racer")}for(let M=0;M<90;M++){let b=Math.floor(Ie()*d);E(h+b*1.05+.02,.42*(b+1)+.1,f-1-Ie()*(u-2),x+(Ie()-.5)*.3,Ie()<.55?"sit":"fan")}for(let M=0;M<46;M++){let b=Ie()<.7?-1:1,C=b<0?14-Ie()*56:14-Ie()*9;E(b*(7+Ie()*1.3),.13,C,v(b)+(Ie()-.5)*.6,"fan")}for(let M=0;M<64;M++){let b=Ie()<.5?-1:1;E(b*(7+Ie()*2.4),.13,-s+24-Ie()*44,v(b)+(Ie()-.5)*.5,"fan")}for(let M=0;M<26;M++){let b=Ie()<.5?-1:1,C=-52-Ie()*(s-90),I=v(b);E(b*8.4,.13,C,I,"talk"),E(b*8.4+.1,.13,C-.95,I+b*1.5,"listen")}}setLights(t){this.bulbs.forEach((e,n)=>e.forEach(s=>{s.material.emissiveIntensity=t===4?n===3?this.dark?.75:1.7:0:n<t?this.dark?1:1.9:0})),this.halo.material.opacity=t?.55:0,this.halo.material.color.set(t===4?"#3dff7a":"#ffa630"),this.halo.position.set(0,t===4?1.3:2.5-(t-1)*.4,.2)}update(t,e,n,s,r=.016){T0.value=n,ai.uVis.value=this.vis,ai.uRun.value=1,pn.s.value.copy(this.amb[0]),pn.g.value.copy(this.amb[1]),t.updateMatrixWorld(),this.place(t),this.trees.t.value=n,this.leaves.update(n,e),this.far.position.set(t.position.x,0,t.position.z);for(let[a,o,l,c]of this.cull??[])a.visible=t.position.z>o-c&&t.position.z<l+c;this.sun.target.position.set(0,0,e),this.sun.position.copy(this.dir).multiplyScalar(40).add(this.sun.target.position),this.crowd.update(t,e,n,s,r)}dispose(){this.crowd.dispose(),this.vis.dispose();for(let t of["start","street"])this.L[t].lm.dispose();this.scene.traverse(t=>{if(t.userData.keep)return;let e=[t.material].flat();t.geometry?.dispose?.();for(let n of e)if(n){for(let s of["map","emissiveMap","alphaMap"])n[s]?.isCanvasTexture&&n[s].dispose();n.dispose()}t.dispose?.()}),this.env.dispose()}}});var Uh,Zo,R0=Ye(()=>{On();Yi();ba();Us();Sa();Uh=[5,3.6,6],Zo=class{constructor(t){let{H:e,G:n,hdr:s,lm:r}=te.garage,a=this.scene=new os;a.background=new ot("#aebccb"),this.angle=.72,this.h=1.35,this.zoom=1;let o=new $i(t);this.env=o.fromEquirectangular(s),o.dispose(),a.environment=this.env.texture,ya(s,1.1),this.amb=[pn.s.value.clone(),pn.g.value.clone()],this.list=Vo({H:e,G:n},{max:e.max},r,{night:1,neon:0},Uh),a.add(Wo(this.list)),this.spot=new ze,a.add(this.spot),this.crowd=new Fs([{x:-2.35,y:0,z:4.72,ry:0,role:"work"},{x:3.55,y:0,z:2.5,ry:1.4,role:"judge"},{x:-3.95,y:0,z:-4.5,ry:.8,role:"talk"}],null,5),a.add(this.crowd.group)}show(t){this.spot.clear(),this.view=t,t.group.position.set(0,0,0),t.group.rotation.y=Math.PI,t.setLod(0),this.spot.add(t.group)}setColor(t){this.view?.setColor(t)}update(t,e,n){ai.uRun.value=0,pn.s.value.copy(this.amb[0]),pn.g.value.copy(this.amb[1]),this.crowd.update(t,0,e,"wait",n)}dispose(){this.crowd.dispose();for(let t of new Set(this.list.map(e=>e.m)))t.dispose();this.env.dispose()}}});function cf(i,t,e){Object.assign(i.uniforms,t,{uRun:ai.uRun,uVis:ai.uVis}),i.vertexShader=ne(ne(i.vertexShader,"#include <common>",`#include <common>
varying vec3 vW;`),"#include <fog_vertex>",`#include <fog_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vW=(modelMatrix*wq).xyz;`);let n=Qt.envmap_physical_pars_fragment;n=ne(n,"vec3 getIBLRadiance(",`uniform float uRun,uOff;uniform vec3 uCar;varying vec3 vW;${qd}
vec3 slide(vec3 d,float o){vec3 p=vW-uCar;p.y+=1.;float tx=((d.x>0.?11.5:-11.5)-p.x)/(abs(d.x)<1e-3?1e-3:d.x);vec3 h=p+d*min(tx,90.);h.z+=o;h.y-=1.;float up=smoothstep(8.,13.,h.y);return normalize(mix(normalize(h),d,up));}
vec3 getIBLRadiance(`),n=ne(n,"vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );",`vec4 envMapColor;float lod=roughnessToMip(roughness);if(uRun>.5){envMapColor=textureLod(envMap,envMapRotation*slide(reflectVec,uOff*14.-14.),lod);${e?"envMapColor=mix(envMapColor,textureLod(envMap,envMapRotation*slide(reflectVec,uOff*14.),lod),1.-uOff);":""}}else envMapColor=textureLod(envMap,envMapRotation*reflectVec,lod);`),i.fragmentShader=ne(ne(i.fragmentShader,"#include <envmap_physical_pars_fragment>",n),"#include <lights_fragment_end>",`#include <lights_fragment_end>
float sv=uRun>.5?sunVis(vW):1.;reflectedLight.directDiffuse*=sv;reflectedLight.directSpecular*=sv;
#ifdef USE_CLEARCOAT
clearcoatSpecularDirect*=sv;
#endif`)}function pb(i){let t=document.createElement("canvas");t.width=512,t.height=112;let e=t.getContext("2d");e.scale(2,2),e.fillStyle="#e9e9e4",e.fillRect(0,0,256,56),e.strokeStyle="#111",e.lineWidth=2.5,e.strokeRect(3,3,250,50),e.fillStyle="#111",e.font="bold 36px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,120,30,208),e.fillStyle="#1aa3dd",e.fillRect(232,8,16,13),e.fillStyle="#fff",e.fillRect(232,21,16,13),e.fillStyle="#2f9e44",e.fillRect(232,34,16,13);let n=new In(t);return n.colorSpace=Ze,n.anisotropy=8,n}var C0,fb,I0,D0,hf,P0,L0,Jo,Ki,Fh=Ye(()=>{On();Yi();Us();C0=(i,t,e)=>Math.min(e,Math.max(t,i)),fb={matiz:1.25,nexia:1.15,burgut:.7};I0=i=>{i.fragmentShader=ne(i.fragmentShader,"#include <aomap_fragment>",`#include <aomap_fragment>
float ao0=texture2D(aoMap,vAoMapUv).r;reflectedLight.directDiffuse*=smoothstep(.12,.6,ao0);reflectedLight.directSpecular*=smoothstep(.2,.7,ao0);`)};D0=jt,hf=new D0,P0=new D0,L0=new F,Jo=Math.PI,Ki=class{constructor(t,e,n="01 A 777 AA",s={}){let r=te.cars[t],a=r.lods[0].H,o=r.S;o.soft=fb[t]??1,this.id=t,this.S=o,this.H=a,this.C=r,this.plate=n,this.group=new ze,this.body=new ze,this.group.add(this.body),this.zc=o.len/2-.02,this.mats=[];let l=this.u={uCar:{value:new F},uOff:{value:0},uLamp:{value:0},uDirt:{value:.3}},c=g=>(this.mats.push(g),g);this.paint={color:new ot(e)};let h=g=>m=>{cf(m,l,!1),m.fragmentShader=ne(m.fragmentShader,"#include <opaque_fragment>",`float fr=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),4.);diffuseColor.a=clamp(diffuseColor.a+fr*${g}+dot(totalSpecular,vec3(.25)),0.,1.);
#include <opaque_fragment>`)},d=c(Ii(new an({color:"#0a0f0e",roughness:.03,transparent:!0,opacity:.45,depthWrite:!1}),h(".6"),"c-gl")),f=c(Ii(new an({color:"#dfe6ea",roughness:.03,transparent:!0,opacity:.1,depthWrite:!1}),h(".7"),"c-ln"));this.lensr=c(Ii(new an({color:"#5a0306",roughness:.05,transparent:!0,opacity:.74,emissive:"#ff0a04",emissiveIntensity:.03,depthWrite:!1}),h(".4"),"c-lr")),this.paints=[],this.lodK=s.lod??0,r.lite??=[1,2].map(g=>{let m=r.lods[1],_=g===1?{parts:.02,wheel:.018}:{paint:.05,parts:.05,wheel:.04,glass:.05},S={...m.G};for(let w in _)S[w]=fr(m.G[w],m.G[w].scale1,_[w]),S[w].scale1=m.G[w].scale1;return{H:m.H,G:S,ao:m.ao}}),this.lods=[r.lods[0],...r.lite].map(({H:g,G:m,ao:_},S)=>{_.channel=0;let w=c(new wo({color:e,metalness:.3,roughness:.42,clearcoat:1,clearcoatRoughness:.03,aoMap:_}));this.paints.push(w),Ii(w,I=>{cf(I,l,!0),I0(I),I.fragmentShader=ne(ne(ne(I.fragmentShader,"#include <common>",`#include <common>
uniform float uDirt;`),"#include <color_fragment>",`#include <color_fragment>
float dst=uDirt*(1.-smoothstep(.18,.62,vW.y))*.75;dst*=.65+.35*fract(sin(dot(floor(vec2(vW.z-uCar.z,vW.y)*90.),vec2(12.9898,78.233)))*43758.5453);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.145,.115),dst*.75);`),"#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=1.-dst*.8;material.roughness=mix(material.roughness,.95,dst);`)},"c-paint");let R=g.names.length,E=g.pal.map(I=>new Re(I[0],I[1],I[2],I[3])),x=g.pal.map(I=>I[4]),v=g.names.map(I=>I==="bulb"?1:I==="drl"?2:0),M=c(Ii(new an({aoMap:_,aoMapIntensity:.85,side:Pe}),I=>{cf(I,l,!1),I0(I),I.uniforms.pal={value:E},I.uniforms.met={value:x},I.uniforms.emi={value:v},I.vertexShader=ne(ne(I.vertexShader,"#include <common>",`#include <common>
attribute vec4 mid;uniform vec4 pal[${R}];uniform float met[${R}];uniform float emi[${R}];varying vec4 vP;varying vec2 vQ;`),"#include <uv_vertex>",`#include <uv_vertex>
int mi=int(mid.x+.5);vP=pal[mi];vQ=vec2(met[mi],emi[mi]);`),I.fragmentShader=ne(ne(ne(ne(ne(I.fragmentShader,"#include <common>",`#include <common>
varying vec4 vP;varying vec2 vQ;uniform float uLamp;`),"#include <color_fragment>","diffuseColor.rgb=vP.rgb;"),"#include <roughnessmap_fragment>","float roughnessFactor=vP.a;"),"#include <metalnessmap_fragment>","float metalnessFactor=vQ.x;"),"#include <emissivemap_fragment>","totalEmissiveRadiance=vQ.y>1.5?vec3(.9,.95,1.)*(.6+uLamp*3.):vQ.y>.5?vec3(1.,.93,.8)*(.05+uLamp*9.):vec3(0.);")},"c-parts"+R)),b=new ze;b.position.z=-this.zc,b.visible=S===this.lodK;for(let[I,P,D]of[["paint",w,-3],["parts",M,-3],["lens",f,5],["lensr",this.lensr,5],["glass",d,6]])if(m[I]){let O=new qt(m[I],P);O.scale.setScalar(m[I].scale1),O.renderOrder=D,b.add(O)}this.body.add(b);let C=["wheel","cal"].map(I=>{let P=new Je(m[I],M,4);return P.frustumCulled=!1,P.renderOrder=-2,P.visible=S===this.lodK,this.group.add(P),P});return{g:b,wh:C,sc:[m.wheel.scale1,m.cal.scale1]}});let u=this.pm=new an({map:pb(n),roughness:.5}),p=new Ne(.5,.11);a.plates.forEach(([g,m,_],S)=>{let w=new qt(p,u);w.position.set(g,m,_-this.zc),S||(w.rotation.y=Jo),this.body.add(w)});let y=this.blob=new qt(new Ne(o.w+1.19,o.len+1.18),new xn({uniforms:{t:{value:r.shadow}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;varying vec2 u;void main(){float a=1.-smoothstep(.0,.88,texture2D(t,vec2(u.x,1.-u.y)).r);gl_FragColor=vec4(0.,0.,0.,a*.93);}",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));y.rotation.x=-Jo/2,y.position.y=.012,y.renderOrder=1.8,this.group.add(y),this.w=a.wheels.map(([g,m,_],S)=>({x:g,y:m,z:_-this.zc,left:g<0,front:S<2,a:0,dy:0})),this.sp={pitch:[0,0],roll:[0,0],heave:[0,0]},this.setWheels()}castSun(t){let e=this.sm=new xn({uniforms:{uL:{value:t},k:{value:0},uY:{value:0}},vertexShader:"uniform vec3 uL;uniform float uY;void main(){vec4 p=modelMatrix*vec4(position,1.);p.xyz-=uL*((p.y-uY-.014)/uL.y);p.y=uY+.014;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"uniform float k;void main(){gl_FragColor=vec4(0.,0.,0.,k);}",transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:dd,stencilZPass:ud,side:Pe,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),n=this.cast=new ze,s=this.C.lods[1].G,r=(l,c,h,d,f)=>{let u=new qt(l,e);u.scale.setScalar(c),u.position.set(h,d,f),u.frustumCulled=!1,u.renderOrder=2,n.add(u)};for(let l of["paint","glass"])r(s[l].sil??=fr(s[l],s[l].scale1,.07),s[l].scale1,0,0,-this.zc);let a=this.S.wr,o=new un(a,a,this.S.tw,20).rotateZ(Jo/2);for(let l of this.w)r(o,1,l.x,l.y,l.z);this.group.add(n)}sunShade(t){this.cast&&(this.cast.visible=t>.04,this.sm.uniforms.k.value=t*.58)}setWheels(){for(let t of this.lods)if(t.g.visible){this.w.forEach((e,n)=>{hf.makeRotationY((e.left?Jo:0)+(e.front&&this.steer||0)).setPosition(e.x,e.y+e.dy,e.z),t.wh[0].setMatrixAt(n,P0.makeRotationX(e.left?e.a:-e.a).premultiply(hf).scale(L0.setScalar(t.sc[0]))),t.wh[1].setMatrixAt(n,P0.makeRotationX(e.front!==e.left?1.9:-1.9+Jo).premultiply(hf).scale(L0.setScalar(t.sc[1])))});for(let e of t.wh)e.instanceMatrix.needsUpdate=!0}}setLod(t){t!==this.lodK&&(this.lodK=t,this.lods.forEach((e,n)=>{e.g.visible=n===t;for(let s of e.wh)s.visible=n===t}),this.setWheels())}setColor(t){this.paint.color.set(t);for(let e of this.paints)e.color.set(t)}lights(t){this.u.uLamp.value=t?1:0,this.on=t}spring(t,e,n,s,r){let a=this.sp[t],o=Math.max(1,Math.ceil(r/.008));for(let l=0;l<o;l++){let c=r/o;a[1]+=((e-a[0])*n-a[1]*s)*c,a[0]+=a[1]*c}return a[0]}update(t,e,n,s=0){let r=t?t.a:0,a=this.S.soft,o=t?t.v:0,l=t&&t.lever?1:0;e=Math.min(e,.05);let c=this.spring("pitch",C0(r*.0066*a,-.05,.055),150,13,e),h=t?(t.tq||0)/(t.s.peak||100)*(1-(t.clutch||0)):0,d=this.spring("roll",C0(h*.011*a,-.02,.02),170,12,e),f=Math.min(1,o/25),u=(S,w)=>Math.sin(o*.35*S+n*S+w),p=this.spring("heave",-Math.abs(c)*.16-l*.004+f*.0045*(u(5.1,0)+u(8.3,2))*a,260,15,e),y=t&&t.running?Math.max(0,1-t.rpm/1500)*.0028+4e-4:0,g=t?(t.lugging||0)*.009:0;this.body.rotation.x=c+f*.0012*u(6.7,1),this.body.rotation.z=d+Math.sin(n*61)*y+Math.sin(n*40)*g,this.body.position.y=p,this.lensr.emissiveIntensity=s?1.2:this.on?.2:.03;let m=this.group.position;if(this.u.uCar.value.copy(m),this.u.uOff.value=(-m.z%14+14)%14/14,!t)return;let _=t.s.drive==="R";for(let S of this.w)S.a+=(S.front!==_?t.ww:o/t.s.r)*e,S.dy=f*.004*u(9+(S.front?0:2),(S.left?-1:1)+(S.front?0:1.6));this.setWheels()}dispose(){for(let t of this.mats)t.dispose();for(let t of this.lods)for(let e of t.wh)e.dispose();this.pm.map.dispose(),this.pm.dispose(),this.blob.material.dispose(),this.blob.geometry.dispose(),this.sm?.dispose()}}});function Di(){if(ae){ae.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ae=new i,ji=ae.createDynamicsCompressor(),ji.threshold.value=-16;let t=ae.createGain();t.gain.value=F0?.8:0,ji.connect(t).connect(ae.destination),ji.out=t,vr=ae.createBuffer(1,ae.sampleRate*1.5,ae.sampleRate);let e=vr.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Ca(i){F0=i,ji&&ji.out.gain.setTargetAtTime(i?.8:0,ae.currentTime,.03)}function jo(i){ae&&(i?ae.suspend():ae.resume())}function U0(i,t){let e=i+(t?"h":"s");if(uf[e])return uf[e];let n=ae.sampleRate,s=10,r=Math.round(n*120/O0),a=r*s,o=ae.createBuffer(1,a,n),l=o.getChannelData(0),c=i===8?[62,124,310]:i===3?[105,230,610]:[85,190,520];for(let d=0;d<s;d++)for(let f=0;f<i;f++){let u=i===8?f%2?.1:-.06:f%2?.012:0,p=Math.round((d+(f+u)/i)*r),y=(.85+Math.random()*.3)*(1-f%3*.08);for(let g=0;g<r*.7;g++){let m=g/n,_=Math.exp(-m*(t?95:130)),S=(p+g+a)%a;l[S]+=y*_*(Math.sin(6.283*c[0]*m)+.7*Math.sin(6.283*c[1]*m+.6)+(t?.55:.2)*Math.sin(6.283*c[2]*m)+(t?.5:.16)*(Math.random()*2-1)*Math.exp(-m*260))}}let h=0;for(let d of l)h=Math.max(h,Math.abs(d));for(let d=0;d<a;d++)l[d]/=h;return uf[e]=o}function ps(i,t,e,n,s="lowpass",r=2){if(!ae)return;let a=ae.currentTime,o=ae.createBufferSource(),l=ae.createBiquadFilter(),c=ae.createGain();o.buffer=vr,l.type=s,l.Q.value=r,l.frequency.setValueAtTime(i,a),l.frequency.exponentialRampToValueAtTime(t,a+e),c.gain.setValueAtTime(n,a),c.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l).connect(c).connect(ji),o.start(a,Math.random()),o.stop(a+e)}function Yn(i,t,e,n,s="sine",r=0){if(!ae)return;let a=ae.currentTime+r,o=ae.createOscillator(),l=ae.createGain();o.type=s,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(t,a+e),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l).connect(ji),o.start(a),o.stop(a+e)}var ae,ji,vr,F0,N0,O0,uf,Aa,Ra,Ko,He,B0=Ye(()=>{F0=!0,N0=new Set;O0=1500,uf={};Aa=(i,t)=>{let e=ae.createBufferSource();e.buffer=i,e.loop=!0;let n=ae.createGain();return n.gain.value=0,e.connect(n).connect(t),e.start(),{s:e,g:n}},Ra=class{constructor(t,e=1,n=0){if(!ae)return;this.vol=e,this.lp=ae.createBiquadFilter(),this.lp.type="lowpass";let s=ae.createStereoPanner?ae.createStereoPanner():ae.createGain();s.pan&&(s.pan.value=n),this.lp.connect(s).connect(ji),this.hard=Aa(U0(t,!0),this.lp),this.soft=Aa(U0(t,!1),this.lp),this.bp=ae.createBiquadFilter(),this.bp.type="bandpass",this.bp.frequency.value=1150,this.bp.Q.value=5,this.bp.connect(s),this.tire=Aa(vr,this.bp),this.hp=ae.createBiquadFilter(),this.hp.type="bandpass",this.hp.Q.value=9,this.hp.connect(s),this.turbo=Aa(vr,this.hp),this.wl=ae.createBiquadFilter(),this.wl.type="lowpass",this.wl.frequency.value=420,this.wl.connect(s),this.wind=Aa(vr,this.wl),this.out=s,N0.add(this)}update(t){if(!ae||!this.lp)return;let e=ae.currentTime,n=(l,c,h=.025)=>l.setTargetAtTime(c,e,h),s=this.vol,r=Math.max(.08,t.rpm/O0),a=t.rpm>40?1:0,o=t.cut>0?.1:t.thr;n(this.hard.s.playbackRate,r),n(this.soft.s.playbackRate,r),n(this.hard.g.gain,a*s*(.05+.5*o)*(t.running?1:.3)),n(this.soft.g.gain,a*s*(.42-.2*o)*(t.running?1:.5)),n(this.lp.frequency,500+2600*o+t.rpm*.45),n(this.tire.g.gain,s*t.spin*.5),n(this.bp.frequency,950+t.spin*350),n(this.turbo.g.gain,s*(t.s.turbo?t.boost*.5:0)),n(this.hp.frequency,2600+t.boost*3600),n(this.wind.g.gain,s*Math.min(.35,(t.v/60)**2*.5)),t.s.turbo&&this.b>.55&&t.thr<.3?(ps(5200,1400,.22,.18*s,"bandpass"),this.b=0):this.b=t.thr>.5?t.boost:this.b}stop(){if(this.lp){for(let t of[this.hard,this.soft,this.tire,this.turbo,this.wind])t.s.stop();this.out.disconnect(),N0.delete(this)}}};Ko=null,He={tick:()=>Yn(700,520,.05,.08,"triangle"),shift:()=>{ps(900,260,.07,.5),Yn(150,80,.07,.3)},grind:()=>{for(let i=0;i<7;i++)setTimeout(()=>{ps(2300+Math.random()*900,1400,.06,.5,"bandpass",7),Yn(170+Math.random()*60,120,.05,.22,"sawtooth")},i*45)},stall:()=>{Yn(75,28,.5,.6,"triangle"),ps(320,60,.45,.5)},crank:()=>{ps(700,420,.09,.3,"bandpass",4),Yn(210,165,.09,.12,"sawtooth")},lamp:()=>Yn(440,440,.18,.22,"square"),green:()=>Yn(880,880,.5,.24,"square"),cash:()=>{[660,880,1320].forEach((i,t)=>Yn(i,i,.16,.14,"triangle",t*.07))},wrench:()=>{for(let i=0;i<4;i++)setTimeout(()=>ps(3600,2600,.035,.3,"bandpass",8),i*70)},win:()=>[523,659,784,1047].forEach((i,t)=>Yn(i,i,.3,.17,"triangle",t*.12)),lose:()=>[392,330,262].forEach((i,t)=>Yn(i,i,.32,.15,"triangle",t*.16)),bad:()=>Yn(200,140,.2,.2,"square"),crash:i=>{ps(900,90,.12+.2*i,.35+.6*i),Yn(120,45,.18,.3*i+.1,"triangle"),i>.5&&setTimeout(()=>ps(3200,1800,.14,.25,"bandpass",5),60)},horn:()=>{Yn(420,420,.35,.1,"square"),Yn(520,520,.35,.08,"square")},squeal:i=>{if(ae){if(!Ko){if(i<.05)return;Ko=ae.createGain(),Ko.gain.value=0;let t=ae.createBiquadFilter();t.type="bandpass",t.frequency.value=1150,t.Q.value=9;let e=Aa(vr,t);e.g.gain.value=1,t.connect(Ko).connect(ji)}Ko.gain.setTargetAtTime(i>.05?i*.9:0,ae.currentTime,.05)}},pop:()=>{ps(1800,200,.12,.8)}}});function mf(i){if(i==="bus"){let u=[[],[]],p=(g,m,_,S,w,R,E,x)=>{let v=new Pn(m,_,S).toNonIndexed();v.translate(w,R,E);let M=new ot(x),b=v.attributes.position.count,C=new Float32Array(b*3);for(let I=0;I<b;I++)C.set([M.r,M.g,M.b],I*3);u[g].push([v.attributes.position.array,v.attributes.normal.array,C])};p(0,2.5,1.05,11.4,0,.85,0,"#fff"),p(0,2.5,.5,11.4,0,2.75,0,"#fff"),p(1,2.44,1.1,11.3,0,1.92,0,"#141b20");for(let g=-4;g<5;g++)for(let m of[-1,1])p(0,.06,1.1,.14,m*1.23,1.92,g*1.25,"#fff");p(1,2.3,.25,10.8,0,.32,0,"#17191a"),p(1,1.9,.3,.05,0,2.78,-5.72,"#f0a21c");for(let g of[-1,1])p(1,.4,.2,.05,g*.95,.75,-5.72,"#fff6da"),p(1,.22,.5,.05,g*1.05,1,5.72,"#a01612");for(let g of[-3.6,2.9])for(let m of[-1,1]){let _=new un(.48,.48,.3,14).toNonIndexed();_.rotateZ(df/2),_.translate(m*1.12,.48,g);let S=_.attributes.position.count,w=new Float32Array(S*3).fill(.02);u[1].push([_.attributes.position.array,_.attributes.normal.array,w])}let y=u.map(H0);return pf.bus=[y,y]}let t=te.cars[i],e=t.lods[1],n=e.G,s=t.S.len/2-.02,r=[[],[]],a=e.H.pal,o=new F,l=new F,c=new jt,h=new F,d=new Wn,f=(u,p,y,g,m)=>{let _=p.scale1,S=fr(p,_,y),w=S.attributes.position,R=S.attributes.normal,E=S.index,x=S.attributes.mid,v=E?E.count:w.count,M=new Float32Array(v*3),b=new Float32Array(v*3),C=new Float32Array(v*3);for(let I=0;I<v;I++){let P=E?E.getX(I):I;o.fromBufferAttribute(w,P).multiplyScalar(_),l.fromBufferAttribute(R,P),m?(o.applyMatrix4(m),l.transformDirection(m)):o.z-=s,o.toArray(M,I*3),l.toArray(b,I*3);let D=g??a[Math.round(x.getX(P))];C[I*3]=D[0],C[I*3+1]=D[1],C[I*3+2]=D[2]}r[u].push([M,b,C])};return f(0,n.paint,.06,[1,1,1]),f(1,n.parts,.09),n.glass&&f(1,n.glass,.09,[.012,.017,.02]),n.lensr&&f(1,n.lensr,.09,[.28,.01,.01]),n.lens&&f(1,n.lens,.09,[.7,.72,.74]),e.H.wheels.forEach(([u,p,y])=>{c.compose(h.set(u,p,y-s),d.setFromAxisAngle(new F(0,1,0),u<0?df:0),new F(1,1,1)),f(1,n.wheel,.08,null,c.clone())}),r.map(H0)}function H0(i){let t=new le;return["position","normal","color"].forEach((e,n)=>{let s=i.reduce((o,l)=>o+l[n].length,0),r=new Float32Array(s),a=0;for(let o of i)r.set(o[n],a),a+=o[n].length;t.setAttribute(e,new Kt(r,3))}),t}var mb,z0,df,Oh,Ia,gb,pf,k0,G0,xb,ff,_b,Bh,zh=Ye(()=>{On();Fh();Yi();Ci();Us();ba();mb=(i,t,e)=>Math.min(e,Math.max(t,i)),z0=i=>Math.atan2(Math.sin(i),Math.cos(i)),df=Math.PI,Oh=["#eceae4","#e9e7e1","#eceae4","#d8d8d6","#e4e2dc","#8f9498","#23262a","#7a1d1a","#1d3f6e","#5d6468","#b9b4a6"],Ia=["cobalt","nexia","matiz","gentra","cobalt","malibu","nexia","gentra"],gb=i=>{let t=new cs(i);return t.onBeforeCompile=Ma,t.customProgramCacheKey=()=>"city",t},pf={},k0=null,G0=()=>k0??=xi(()=>fetch("./assets/city/cars.bin").then(i=>{if(!i.ok)throw new Error("cars");return i.arrayBuffer()})).then(i=>{let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t;for(let[s,r]of Object.entries(e))pf[s]=r.map(a=>a.map(o=>{let l=new le,c=new Uint8Array(i,n+o.k,o.c*4),h=new Float32Array(o.c*3),d=new Int16Array(i,n+o.p,o.c*4),f=new Float32Array(o.c*3);for(let u=0;u<o.c;u++)for(let p=0;p<3;p++)h[u*3+p]=(c[u*4+p]/255)**2,f[u*3+p]=d[u*4+p]/5e3;return l.setAttribute("position",new Kt(f,3)),l.setAttribute("normal",new Kt(new Int8Array(i,n+o.m,o.c*4),4,!0)),l.setAttribute("color",new Kt(h,3)),l.setIndex(new Kt(new Uint16Array(i,n+o.i,o.n),1)),l}))},i=>{throw k0=null,i}),xb=i=>pf[i]??mf(i);ff=class{constructor(t,e){this.scene=t,this.cut=Dt.key==="low"?26:Dt.key==="medium"?42:75,this.paint=new an({metalness:.25,roughness:.36,envMapIntensity:.9}),this.rest=gb({vertexColors:!0}),this.m={};for(let[a,o]of Object.entries(e))this.m[a]=xb(a).map(([l,c])=>{let h=new Je(l,this.paint,o),d=new Je(c,this.rest,o);h.setColorAt(0,new ot);for(let f of[h,d])f.frustumCulled=!1,f.count=0,t.add(f);return{a:h,b:d,n:0}});let n=document.createElement("canvas");n.width=32,n.height=64;let s=n.getContext("2d");s.filter="blur(4px)",s.fillStyle="#000",s.fillRect(6,7,20,50);let r=Object.values(e).reduce((a,o)=>a+o,0);this.sh=new Je(new Ne(1,1).rotateX(-df/2),new Se({map:new In(n),transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),r),this.sh.frustumCulled=!1,this.sh.renderOrder=1.7,t.add(this.sh),this.o=new Ce,this.o.rotation.order="YXZ",this.k=new ot,this.ns=0}begin(){for(let t of Object.values(this.m).flat())t.n=0;this.ns=0}add(t,e,n,s,r,a,o,l,c,h=0){let d=this.m[t][h>this.cut?1:0],f=this.o;d.n>=d.a.instanceMatrix.count||(f.position.set(e,n,s),f.rotation.set(a,r,0),f.scale.set(1,1,1),f.updateMatrix(),d.a.setMatrixAt(d.n,f.matrix),d.b.setMatrixAt(d.n,f.matrix),d.a.setColorAt(d.n,this.k.set(o)),d.n++,f.position.y+=.02,f.scale.set(c*1.55,1,l*1.25),f.updateMatrix(),this.sh.setMatrixAt(this.ns++,f.matrix))}end(){for(let{a:t,b:e,n}of Object.values(this.m).flat())t.count=e.count=n,t.visible=e.visible=n>0,t.instanceMatrix.needsUpdate=e.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0;this.sh.count=this.ns,this.sh.instanceMatrix.needsUpdate=!0}dispose(){for(let{a:t,b:e}of Object.values(this.m).flat())this.scene.remove(t,e),t.dispose(),e.dispose();this.scene.remove(this.sh),this.sh.dispose(),this.sh.geometry.dispose(),this.sh.material.map.dispose(),this.sh.material.dispose(),this.paint.dispose(),this.rest.dispose()}},_b={len:11.4,w:2.5},Bh=class{constructor(t,e,n){this.c=t;let s=Dt.key==="low",r=s?24:Dt.key==="medium"?40:60,a=s?14:Dt.key==="medium"?26:40;this.R=s?230:Dt.key==="medium"?300:380;let o=t.J;this.roads=[...e.map(h=>({p:h,main:1,one:1,st:[]})),...o.rd.filter(([h,,d])=>h[0][3]>=3&&d.every(f=>f[0]>9)).map(([h,d,f])=>({p:new n(h),main:0,one:d,st:f}))],this.l=[],this.parked=[];for(let h=0;h<r+a;h++){let d=h<r?h%11===5:!1,f=d?"bus":Ia[(h*3+(h>>3))%Ia.length],u=d?_b:te.cars[f].S;this.l.push({i:h,id:f,col:d?["#3f9a4c","#e9ebe6"][h%2]:Oh[(h*7+(h>>2))%Oh.length],x:0,z:0,y:0,th:0,r:h<r?h%2:-1,cross:h>=r,lane:d?0:(h>>1)%2,s:0,sp:9,want:d?9.5:11+h*7%6,half:u.len/2,len:u.len,w:u.w,o:{},dead:!0,stuck:0,fake:{a:0,v:0,ww:0,rpm:900,running:!0,s:{r:u.wr??.3,drive:"F",peak:100}}})}let l={bus:Math.ceil(r/11)+1};for(let h of this.l)h.id!=="bus"&&(l[h.id]=(l[h.id]||0)+1);this.pk=o.park.map(([h,d,f,u])=>{let p=Ia[u%Ia.length],y=te.cars[p].S;for(let g of[-1.4,0,1.4])t.dot(h-Math.sin(f)*g,d-Math.cos(f)*g,.8,0,1.4);return{x:h,z:d,th:f,id:p,col:Oh[(u>>3)%Oh.length],len:y.len,w:y.w}});let c=this.pkMax=s?26:Dt.key==="medium"?50:90;for(let h of new Set(Ia))l[h]=(l[h]||0)+c;this.fleet=new ff(t.scene,l),this.pool={};for(let h of new Set(Ia)){this.pool[h]=[];for(let d=0;d<(s?1:2);d++){let f=new Ki(h,"#fff","01 "+"ABDHKS"[(d*2+h.length)%6]+" "+(137+h.charCodeAt(0)*5+d*53)+" BA",{lod:s?2:1});f.group.visible=!1,t.scene.add(f.group),this.pool[h].push({v:f,e:null})}}this.new=!0}spawn(t,e,n,s){let r=this.R;for(let a=0;a<8;a++){let o=t.r;if(t.cross){let f=this.nearRd;if(!f.length)return!1;o=f[Math.floor(Math.random()*f.length)]}let l=this.roads[o];if(!l)return!1;let c;if(t.cross)c=Math.random()*(l.p.len-20)+8;else{let f=s?1:Math.random()<.55?-1:1;c=n[o]+(s?(Math.random()*2-.75)*r*.8:f*r*(.8+Math.random()*.2))}if(c<6||c>l.p.len-25)continue;let h=l.p.at(c,t.o),d=Math.hypot(h.x-e.x,h.z-e.z);if(!(d>r||d<(s?16:r*.5))&&!this.l.some(f=>f!==t&&!f.dead&&f.r===o&&(f.lane===t.lane||!l.one||h.w<4.6)&&Math.abs(f.s-c)<7+f.half+t.half))return t.r=o,t.s=c,t.sp=t.want*.7,t.dead=!1,t.th=void 0,t.stuck=0,t.hit=0,!0}return!1}update(t,e,n,s){let r=[0,1].map(u=>this.roads[u].p.near(e.x,e.z)[0]),a=this.R;(this.new||n>(this.nt??0))&&(this.nt=n+1,this.nearRd=this.roads.map((u,p)=>p).filter(u=>u>1&&this.roads[u].p.p.some((p,y)=>y%5===0&&Math.hypot(p[0]-e.x,p[1]-e.z)<a*.8)));let o=this.l,l=0,c=this.new;this.new=!1;for(let u of o){if(!u.dead){let p=Math.hypot(u.x-e.x,u.z-e.z),y=this.roads[u.r];(u.x!==0&&p>a+40||u.s>y.p.len-u.half-4||u.stuck>14&&p>45)&&(u.dead=!0)}u.dead&&(c||l<3)&&(l++,this.spawn(u,e,r,c))}let h=new Map;for(let u of o)u.dead||(h.get(u.r)??h.set(u.r,[]).get(u.r)).push(u);let d=Math.sin(e.th),f=Math.cos(e.th);for(let u of o){if(u.dead)continue;let p=this.roads[u.r],y=p.p,g=u.cross?u.want*.85:u.want,m=!1,_=u.o.w??9,S=u.s+u.half,w=p.one?u.lane:0,R=B=>p.one?p.main?(w?-1:1)*Math.max(0,B-(u.id==="bus"?2.1:2.25)):B>6.5?w?B-5.6:B-2.25:B>=4.6?w?2-B:B-2:0:B*.5;for(let B of h.get(u.r))if(B!==u&&(B.lane===u.lane||!p.one||_<4.6)&&B.s>u.s){let z=B.s-B.half-S-2.2;z<60&&(g=Math.min(g,Math.max(0,B.sp+z*.5)))}let E=y.at(u.s,u.o),x=R(E.w),v=e.x-E.x,M=e.z-E.z,b=v*E.dx+M*E.dz,C=-v*E.dz+M*E.dx-x;if(Math.abs(e.y-E.y)<2&&b>0&&b<45&&Math.abs(C)<1.95){let B=-d*E.dx-f*E.dz,z=b-u.half-4.6+1.6*(1-Math.abs(B));g=Math.min(g,Math.max(0,e.vel*B+z*.5)),z<3&&u.sp<1&&Math.random()<t*.25&&(this.honk=!0)}if(u.x){for(let B of o)if(B!==u&&!B.dead&&B.r!==u.r&&B.th!==void 0&&Math.abs(B.y-E.y)<2){let z=B.x-u.x,Z=B.z-u.z;if(Math.abs(z)+Math.abs(Z)>22)continue;let at=z*E.dx+Z*E.dz,lt=Math.abs(-z*E.dz+Z*E.dx),Tt=Math.abs(Math.cos(B.th-u.th)),$=.9+Tt*.95+(1-Tt)*B.half,ut=Tt*B.half+(1-Tt)*1;if(at>0&&lt<$&&at-u.half-ut<9&&at<16&&at-ut>u.half*.3){if(u.stuck>9&&u.i>B.i)continue;g=Math.min(g,Math.max(0,(at-u.half-ut-1.6)*.8))}}}if(p.main){for(let B of this.c.J.sig)if(B[3]===u.r&&this.c.light(B,n)>0){let z=B[4]-S-2;z>-1&&z<60&&(g=Math.min(g,Math.max(0,z*.55)),m=!0)}if(s){for(let B of s)if(B.k===u.r){let z=B.s-3.4-S;z>-1.5&&z<45&&(B.busy||B.wait&&!B.sig&&z>7&&B.open)&&(g=Math.min(g,Math.max(0,z*.55)),m=!0)}}}else for(let[B,z,Z,at]of p.st){let lt=B-S;if(lt<-1.5||lt>50)continue;let Tt=!at||this.c.light([(this.sigAt(z,Z)??[u.x])[0],0,0,-1],n)===0;if(Tt&&lt<14)for(let $ of h.get(z)??[]){let ut=Z-$.s;if(ut>-8&&ut<9+$.sp*2.4&&($.sp>.6||ut<7)){Tt=!1;break}}if(Tt&&lt<14){let $=Z-r[z];Math.abs(e.y-E.y)<2&&$>-8&&$<8+Math.abs(e.vel)*2.4&&this.roads[z].p.near(e.x,e.z)[1]<7&&(Tt=!1)}Tt||(g=Math.min(g,Math.max(0,lt*.5)),m=!0)}let I=y.at(u.s+11,this.q1??={}),P=Math.abs(z0(Math.atan2(I.dx,I.dz)-Math.atan2(E.dx,E.dz)));g=Math.min(g,17/(1+P*3.2)),u.hit>0&&(u.hit-=t,g=0);let D=mb((g-u.sp)*2,-8,2.2);u.sp=Math.max(0,u.sp+D*t),u.s+=u.sp*t,u.stuck=u.sp<.3&&!m?u.stuck+t:0,y.at(u.s,E);let O=y.at(u.s+2.5,this.q??={}),G=R(E.w);u.of=u.of===void 0||u.th===void 0?G:u.of+(G-u.of)*Math.min(1,t*1.5),u.x=E.x-E.dz*u.of,u.z=E.z+E.dx*u.of,u.y=E.y||(this.roads[u.r].main,0);let N=Math.atan2(-E.dx,-E.dz);u.th=u.th===void 0?N:u.th+z0(N-u.th)*(1-Math.exp(-t*(u.id==="bus"?2.5:5))),u.pt=Math.atan2(O.y-E.y,2.5),u.a=D,u.fx=-Math.sin(u.th),u.fz=-Math.cos(u.th),u.v=u.sp}}draw(t,e,n){let s=t.position,r=t.getWorldDirection(this.d??=new F),a=this.fleet,o=Dt.key==="low"?14:24,l=[];a.begin();for(let c of this.l){if(c.dead||c.th===void 0)continue;let h=c.x-s.x,d=c.z-s.z;c.D=Math.hypot(h,d),c.see=h*r.x+d*r.z>-8,c.see&&l.push(c)}l.sort((c,h)=>c.D-h.D);for(let c of Object.values(this.pool))for(let h of c)h.k=h.e,h.e=null;for(let c of l)if(c.vw=null,c.D<o&&this.pool[c.id]){let h=this.pool[c.id],d=h.find(f=>f.k===c&&!f.e)??h.find(f=>!f.e&&!l.some(u=>u===f.k&&u.D<o))??h.find(f=>!f.e);d&&(d.e=c,c.vw=d)}for(let c of l){let h=c.vw;if(!h){a.add(c.id,c.x,c.y,c.z,c.th,c.pt,c.col,c.len,c.w,c.D);continue}let d=h.v,f=d.group;h.k!==c&&d.setColor(c.col),f.visible=!0,f.position.set(c.x,c.y,c.z),f.rotation.set(c.pt,c.th,0,"YXZ"),c.fake.v=c.sp,c.fake.ww=c.sp/d.S.wr,c.fake.a=c.a,d.update(c.fake,e,n,c.a<-1||c.sp<.2?1:0)}for(let c of Object.values(this.pool))for(let h of c)h.e||(h.v.group.visible=!1);if(n>(this.pt??0)){this.pt=n+.4;let c=[];for(let h of this.pk){let d=Math.hypot(h.x-s.x,h.z-s.z);d<170&&c.push([d,h])}c.sort((h,d)=>h[0]-d[0]),this.pv=c.slice(0,this.pkMax).map(h=>h[1])}for(let c of this.pv??[])(c.x-s.x)*r.x+(c.z-s.z)*r.z>-8&&a.add(c.id,c.x,.1,c.z,c.th,0,c.col,c.len,c.w,Math.hypot(c.x-s.x,c.z-s.z));a.end()}warm(t){let e=[],n=Object.values(this.pool).flat();for(let s of n)e.push(s.v.group.visible),s.v.group.visible=!0;t(),n.forEach((s,r)=>{s.v.group.visible=e[r]})}sigAt(t,e){return this.c.J.sig.find(n=>n[3]===t&&Math.abs(n[4]-e)<45)??null}dispose(){this.fleet.dispose();for(let t of Object.values(this.pool))for(let{v:e}of t)this.c.scene.remove(e.group),e.dispose()}}});function yb(i){let t=5+i,e=()=>(t=t*16807%2147483647)/2147483647;return je(1024,1024,n=>{n.scale(2,2),n.fillStyle="#fff",n.fillRect(0,0,512,512);for(let s=0;s<900;s++)n.fillStyle=`rgba(90,80,70,${e()*.07})`,n.fillRect(e()*512,e()*512,4+e()*40,2+e()*14);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*128,o=r*128,l=e(),c=(h,d,f,u)=>{n.fillStyle="#e9e6df",n.fillRect(a+h-5,o+d-5,f+10,u+10);let p=n.createLinearGradient(0,o+d,0,o+d+u);p.addColorStop(0,"#5d7384"),p.addColorStop(.5,"#2b3a45"),p.addColorStop(1,"#1c262d"),n.fillStyle=p,n.fillRect(a+h,o+d,f,u),e()<.5&&(n.fillStyle="rgba(225,215,195,.5)",n.fillRect(a+h,o+d,f*(.2+e()*.35),u)),n.fillStyle="#e9e6df",n.fillRect(a+h+f*.5-2,o+d,4,u),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(a+h-5,o+d+u+5,f+10,5)};if(i===0)c(38,40,52,48);else if(i===1){if(n.fillStyle="rgba(60,52,44,.35)",n.fillRect(a,o+126,128,2),n.fillRect(a+126,o,2,128),s===1||s===2){c(14,26,100,52),n.fillStyle=l<.5?"#d9d2c4":"#c9bda8",n.fillRect(a+6,o+80,116,36),n.fillStyle="rgba(0,0,0,.3)",n.fillRect(a+6,o+116,116,6);for(let h=0;h<9;h++)n.fillStyle="rgba(0,0,0,.13)",n.fillRect(a+12+h*13,o+82,3,32)}else c(30,34,68,56);l>.72&&(n.fillStyle="#eceae4",n.fillRect(a+96,o+92,24,17),n.fillStyle="#8f9090",n.fillRect(a+100,o+95,12,11))}else if(i===3){if(n.fillStyle="rgba(60,52,44,.4)",n.fillRect(a,o+126,128,2.5),n.fillRect(a+126,o,2.5,128),n.fillStyle="rgba(70,60,50,.12)",n.fillRect(a+6+l*40,o+90,5+l*8,38),c(26,32,76,58),n.fillStyle="#e9e6df",n.fillRect(a+80,o+32,3,58),l<.4){n.fillStyle="rgba(60,66,70,.55)";for(let h=0;h<8;h++)n.fillRect(a+28+h*10,o+32,1.5,58);n.fillRect(a+26,o+60,76,1.5)}l>.55&&(n.fillStyle="rgba(0,0,0,.3)",n.fillRect(a+102,o+113,24,4),n.fillStyle="#eceae4",n.fillRect(a+101,o+94,24,19),n.fillStyle="#9a9c9c",n.beginPath(),n.arc(a+110,o+103.5,7,0,7),n.fill(),n.fillStyle="rgba(80,60,50,.25)",n.fillRect(a+112,o+114,2,14))}else{let h=n.createLinearGradient(a,o,a+128,o+128);h.addColorStop(0,"#8fb0c4"),h.addColorStop(.5,"#4c6b80"),h.addColorStop(1,"#2f4657"),n.fillStyle=h,n.fillRect(a,o,128,128),n.fillStyle="#d5d9da",n.fillRect(a,o+98,128,30),n.fillRect(a,o,5,128),n.fillStyle="rgba(20,30,36,.5)",n.fillRect(a+64,o,2,98),l<.3&&(n.fillStyle="rgba(240,235,220,.35)",n.fillRect(a+6,o,57,40+l*120))}}})}var vb,gf,V0,xf,_f,W0,on,Mb,bb,Hh,Sb,wb,Eb,Tb,Ab,Rb,Cb,ks,Ib,kh,Pb,Lb,X0=Ye(()=>{On();sf();Yi();Ci();ba();Us();Sa();zh();lf();({clamp:vb}=Ns),gf=Math.PI,V0=null,xf=i=>xi(()=>fetch(`./assets/city/${i}.bin`).then(t=>{if(!t.ok)throw new Error("city");return t.arrayBuffer()})),_f=i=>{let t=new DataView(i).getUint32(0,!0);return{b:i,o:4+t,J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t)))}},W0=()=>V0??=Promise.all([xf("qodiriy"),xf("houses"),xf("street"),Sh(),pr("day"),Ah(),G0(),...["matiz","nexia","cobalt","gentra","malibu"].map(i=>Pi(i))]).then(([i,t,e])=>({..._f(i),own:_f(t),str:_f(e)}),i=>{throw V0=null,i}),on=i=>{let t=new cs(i);return t.onBeforeCompile=Ma,t.customProgramCacheKey=()=>"city",t};Mb=()=>{let i=91,t=()=>(i=i*16807%2147483647)/2147483647,e=je(1024,1024,n=>{n.fillStyle="#fff",n.fillRect(0,0,1024,1024);for(let s=0;s<1024;s+=32)for(let r=s/32%2?-32:0;r<1024;r+=64)n.fillStyle=`rgba(120,95,65,${.02+t()*.1})`,n.fillRect(r,s,63,31),n.fillStyle="rgba(110,90,70,.22)",n.fillRect(r,s+31,64,1),n.fillRect(r+63,s,1,32);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=s*256,o=(3-r)*256,l=r===3?124:r===2?150:112,c=a+128-l/2,h=o+(r===2?58:46),d=o+(r===3?254:r===2?208:196),f=l/2,u=r===1,p=g=>{n.beginPath(),n.moveTo(c-g,d+g),u?(n.lineTo(c-g,h+f*.8),n.ellipse(a+128,h+f*.8,f+g,f*.8+g,0,Math.PI,2*Math.PI)):(n.lineTo(c-g,h-g),n.lineTo(c+l+g,h-g)),n.lineTo(c+l+g,d+g),n.closePath()};n.fillStyle="rgba(70,50,35,.35)",p(17),n.fill(),n.fillStyle="#fffdf6",p(14),n.fill(),n.fillStyle="#5a4a3e",p(3),n.fill(),n.save(),p(-3),n.clip();let y=n.createLinearGradient(0,h,0,d);y.addColorStop(0,"#6f8796"),y.addColorStop(.45,"#33434f"),y.addColorStop(1,"#1b242b"),n.fillStyle=y,n.fillRect(a,o,256,256),t()<.6&&(n.fillStyle=`rgba(${t()<.5?"232,222,200":"200,190,180"},.5)`,n.fillRect(c,h,l*(.2+t()*.3),220)),n.fillStyle="rgba(215,232,240,.12)",n.beginPath(),n.moveTo(c+l*.5,h),n.lineTo(c+l,h),n.lineTo(c+l*.5,d),n.lineTo(c,d),n.fill(),n.fillStyle="#5a4a3e",n.fillRect(a+126,o,5,256),n.fillRect(c,h+(u?48:40),l,4),n.restore(),r<3&&(n.fillStyle="rgba(60,45,30,.4)",n.fillRect(c-20,d+22,l+40,6),n.fillStyle="#fffaf0",n.fillRect(c-20,d+10,l+40,12)),r===0&&s===2&&(n.fillStyle="rgba(0,0,0,.3)",n.fillRect(a+204,o+236,44,6),n.fillStyle="#efece6",n.fillRect(a+202,o+202,44,34),n.fillStyle="#8f9292",n.beginPath(),n.arc(a+219,o+219,13,0,7),n.fill())}});return e.wrapS=e.wrapT=Vn,e.repeat.set(1/1024,1/1024),e.anisotropy=8,e},bb=()=>{let i=je(1024,256,t=>{let e=21,n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<4;s++){let r=s*256;t.fillStyle=["#d8d2c6","#3a4146","#c9c4ba","#5b3d2a"][s],t.fillRect(r,0,256,256);let a=(o,l,c,h)=>{let d=t.createLinearGradient(0,c,0,c+h);d.addColorStop(0,"#33434c"),d.addColorStop(.35,"#6b6350"),d.addColorStop(1,"#2a2f32"),t.fillStyle=d,t.fillRect(r+o,c,l,h);for(let f=0;f<4;f++)for(let u=0;u<l/11;u++){t.fillStyle=`hsl(${n()*360},${25+n()*40}%,${28+n()*34}%)`;let p=10+n()*14;t.fillRect(r+o+3+u*11,c+h*(.36+f*.17)-p,8,p)}t.fillStyle="rgba(205,225,235,.17)",t.beginPath(),t.moveTo(r+o+l*.15,c),t.lineTo(r+o+l*.45,c),t.lineTo(r+o+l*.2,c+h),t.lineTo(r+o,c+h),t.lineTo(r+o,c+h*.4),t.fill()};a(12,142,26,190),t.fillStyle="rgba(30,30,30,.7)",t.fillRect(r+82,26,4,190),a(172,70,26,222),t.fillStyle="#d9dcdc",t.fillRect(r+170,24,4,226),t.fillRect(r+240,24,4,226),t.fillRect(r+180,120,4,40),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(r,0,256,12),s%2&&(t.fillStyle="#c23321",t.fillRect(r+24,40,54,22),t.fillStyle="#fff",t.font="700 16px Arial",t.fillText("-20%",r+30,57))}});return i.wrapS=i.wrapT=Vn,i.repeat.set(1/1024,1/256),i.anisotropy=8,i},Hh=(i,t,e)=>(i.wrapS=i.wrapT=Vn,i.repeat.set(t/256,e/256),i.anisotropy=8,i),Sb=()=>Hh(je(512,512,i=>{let t=33,e=()=>(t=t*16807%2147483647)/2147483647;i.fillStyle="#b9aea6",i.fillRect(0,0,512,512);for(let n=0;n<32;n++)for(let s=-1;s<16;s++){let r=205+e()*50;i.fillStyle=`rgb(${r},${r-e()*14},${r-e()*18})`,i.fillRect(s*32+n%2*16,n*16,30,14)}}),.8,.8),wb=()=>Hh(je(128,128,i=>{i.clearRect(0,0,128,128),i.strokeStyle=i.fillStyle="#fff",i.fillRect(0,0,128,12),i.fillRect(0,116,128,12),i.fillRect(0,0,8,128),i.lineWidth=8,i.beginPath(),i.arc(64,64,34,0,7),i.moveTo(8,12),i.lineTo(128,116),i.moveTo(128,12),i.lineTo(8,116),i.stroke()}),1,1),Eb=()=>Hh(je(512,128,i=>{i.fillStyle="#5d5e60",i.fillRect(0,0,512,128);let t=9,e=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<240;n++)i.fillStyle=`rgba(${e()<.5?"20,20,20":"190,185,175"},${e()*.16})`,i.fillRect(e()*512,e()*128,6+e()*50,3+e()*12);i.strokeStyle="#d9b93a",i.lineWidth=17,i.lineJoin="miter";for(let n of[150,200,250])i.beginPath(),i.moveTo(n,6),i.lineTo(n+42,64),i.lineTo(n,122),i.stroke()}),.5,1),Tb=()=>Hh(je(256,256,i=>{let t=5,e=()=>(t=t*16807%2147483647)/2147483647;i.fillStyle="#8f8a80",i.fillRect(0,0,256,256);for(let n=0;n<4;n++)for(let s=0;s<4;s++){let r=226+e()*26;i.fillStyle=`rgb(${r},${r},${r-6})`,i.fillRect(n*64+1.5,s*64+1.5,61,61)}}),1,1),Ab=i=>je(512,256,(t,e,n)=>{let[s,r,a,o]=[["#0d4fa8","#19b3d8","MATIZCHI","Poyga boshlandi"],["#7a1230","#e2483a","NON 24/7","Har kuni issiq"],["#0b6b4a","#9ccf3a","TOSHKENT","Ko'chani asrang"],["#3a1d7a","#d04fa0","KONSERT","Shanba, 19:00"]][i],l=t.createLinearGradient(0,0,e,n);l.addColorStop(0,s),l.addColorStop(1,r),t.fillStyle=l,t.fillRect(0,0,e,n),t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.arc(e*.85,n*.2,110,0,7),t.fill(),t.fillStyle="#fff",t.textAlign="center",t.font='800 62px "Unbounded Variable", Arial',t.fillText(a,e/2,n*.5,e*.9),t.font='600 34px "Onest Variable", Arial',t.fillText(o,e/2,n*.74)}),Rb=()=>{let i=77,t=()=>(i=i*16807%2147483647)/2147483647,e=je(512,512,n=>{n.fillStyle="#6c6c6e",n.fillRect(0,0,512,512);for(let r=0;r<26;r++){let a=t()*512,o=t()*512,l=40+t()*110,c=t()<.5?"20,20,22":"170,168,160";for(let h of[-512,0,512])for(let d of[-512,0,512]){let f=n.createRadialGradient(a+h,o+d,0,a+h,o+d,l);f.addColorStop(0,`rgba(${c},.05)`),f.addColorStop(1,`rgba(${c},0)`),n.fillStyle=f,n.fillRect(0,0,512,512)}}let s=n.getImageData(0,0,512,512);for(let r=0;r<s.data.length;r+=4){let a=(t()-.5)*46+(t()<.02?34:0);s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}n.putImageData(s,0,0)});return e.wrapS=e.wrapT=Vn,e.repeat.set(1/256,1/256),e.anisotropy=8,e},Cb=(i,t)=>new Se({map:je(1024,128,(e,n,s)=>{e.fillStyle=t,e.fillRect(0,0,n,s),e.fillStyle="#f6f1e4",e.textAlign="center",e.textBaseline="middle";let r=78;do e.font=`800 ${r}px "Unbounded Variable", Arial`,r-=3;while(e.measureText(i).width>n*.92);e.fillText(i,n/2,s*.54)}),color:"#d8d8d8"}),ks=class{constructor(t){this.s=t,this.m=new Map}k(t,e){return(t+4096)*8192+e+4096}add(t,e,n,s,r){let a=this.s;for(let o=Math.floor(Math.min(e,s)/a);o<=Math.floor(Math.max(e,s)/a);o++)for(let l=Math.floor(Math.min(n,r)/a);l<=Math.floor(Math.max(n,r)/a);l++){let c=this.k(o,l),h=this.m.get(c);h?h.push(t):this.m.set(c,[t])}}at(t,e){return this.m.get(this.k(Math.floor(t/this.s),Math.floor(e/this.s)))??Ib}},Ib=[],kh=class i{constructor(t,e){let n=this.S=of.day,s=te.skies.day,r=this.scene=new os,a=this.J=e.J;this.key="day",this.far_=Dt.key==="low"?330:Dt.key==="medium"?430:620,r.fog=new nr(n.fog,70,this.far_+40),r.background=new ot(n.fog);let o=new $i(t);this.env=o.fromEquirectangular(s.hdr),o.dispose(),r.environment=this.env.texture,ya(s.hdr,1),this.amb=[pn.s.value.clone(),pn.g.value.clone()],this.far=new ze,r.add(this.far),_r.prototype.sky.call(this,n,s),_r.prototype.mountains.call(this,n),this.far.remove(this.far.children[3]),this.dir=new F(...n.sunDir).normalize(),this.down=this.dir.clone().negate();let l=new or(n.sun,n.sunI);l.position.copy(this.dir).multiplyScalar(100),r.add(l),this.meshes(e),this.props(),this.time=0}meshes({b:t,o:e,J:n,own:s,str:r}){let a=t,o=e,l=n,c=(m,_)=>{let S=bh("w_"+m+".webp").clone();S.repeat.set(_/256,_/256);let w=te.tex["w_"+m+".webptrue"];return w.ready.then(()=>{S.image=w.image,S.needsUpdate=!0}),S},h=m=>{let _=yb(m);return _.wrapS=_.wrapT=Vn,_.repeat.set(1/1024,1/1024),_.anisotropy=8,_},d=je(64,64,m=>{m.clearRect(0,0,64,64),m.fillStyle="#fff",m.fillRect(0,0,64,9),m.fillRect(0,55,64,6);for(let _=0;_<4;_++)m.fillRect(_*16+5,0,5,64)});d.wrapS=d.wrapT=Vn,d.repeat.set(1/256,1.52/256);let f=1.275,u={vertexColors:!0,color:new ot().setRGB(f,f,f)},p=m=>({polygonOffset:!0,polygonOffsetFactor:m,polygonOffsetUnits:m}),y=this.M={road:on({...u,map:Rb()}),walk:on({...u,map:c("pavement_03",1)}),grass:on({...u,map:c("leafy_grass",1)}),yard:on({...u,map:c("concrete_floor_worn_001",1)}),conc:on({...u,map:c("plastered_wall_02",1)}),tile:new Se({color:"#8d8b85",map:c("plastered_wall_02",1)}),wall0:on({...u,map:h(0)}),wall1:on({...u,map:h(1)}),wall2:on({...u,map:h(2)}),wall3:on({...u,map:h(3)}),shop:on({...u,map:bb(),side:Pe}),glass:new an({vertexColors:!0,color:"#7f9aa8",roughness:.12,metalness:.55,envMapIntensity:1}),rail:on({...u,map:d,alphaTest:.4}),brick:on({...u,map:Sb()}),latt:on({...u,map:wb(),alphaTest:.4,side:Pe}),chev:on({...u,map:Eb()}),tilew:on({...u,map:Tb()}),rail2:on({...u,map:d,alphaTest:.4,side:Pe}),home:on({...u,map:Mb()}),water:new an({color:"#16302e",roughness:.12,envMapIntensity:1.1}),lamp:new Se({color:new ot(5,4.5,3.6)}),paint:on({...u,...p(-1)}),shadeR:new Se({color:"#070a12",transparent:!0,opacity:.56,depthWrite:!1,...p(-2)})};y.shadeW=y.shadeR,this.chunks=[];let g={road:this.roadT=new ks(6),shadeR:this.shadeT=new ks(6)};g.shadeW=this.shadeT;for(let{b:m,o:_,J:S}of[{b:a,o,J:l},s,r])for(let[w,R,E,x,v,M,b,C,I,P]of S.m){let D=new le,O=new Int16Array(m,_+M,x*4),G=x>65535?new Uint32Array(m,_+P,v):new Uint16Array(m,_+P,v);D.setAttribute("position",new Kt(O,4)),D.setAttribute("normal",new Kt(new Int8Array(m,_+b,x*4),4,!0)),D.setAttribute("uv",new Kt(new Uint16Array(m,_+C,x*2),2)),D.setAttribute("color",new Kt(new Uint8Array(m,_+I,x*4),4,!0)),D.setIndex(new Kt(G,1)),D.computeBoundingSphere();let N=new qt(D,y[w]);if(N.position.set(R,0,E),N.scale.setScalar(.01),N.matrixAutoUpdate=!1,N.updateMatrix(),N.renderOrder={paint:1,shadeR:1.4,shadeW:1.4,wall0:-1,wall1:-1,wall2:-1,wall3:-1}[w]??0,this.scene.add(N),this.chunks.push([N,R,E,w==="paint"?150:w==="rail"?170:w==="rail2"?240:0]),g[w])for(let B=0;B<v;B+=3){let z=[0,1,2].flatMap(Z=>{let at=G[B+Z]*4;return[O[at]*.01+R,O[at+2]*.01+E]});w==="road"&&Math.max(...[0,1,2].map(Z=>Math.abs(O[G[B+Z]*4+1])))>1||g[w].add(z,Math.min(z[0],z[2],z[4]),Math.min(z[1],z[3],z[5]),Math.max(z[0],z[2],z[4]),Math.max(z[1],z[3],z[5]))}}this.str=r.J,this.segs=new ks(8);for(let[m,_,S]of[[a,o,n.seg],[r.b,r.o,r.J.seg]]){let w=new Float32Array(m,_+S[0],S[1]*6);for(let R=0;R<S[1];R++){let E=w.subarray(R*6,R*6+6);this.segs.add(E,E[0],E[1],E[2],E[3])}}this.ribs=new ks(10);for(let m of n.rib)for(let _=0;_<m.length-1;_++){let S=m[_],w=m[_+1],R=Math.max(S[3],w[3])+.4;this.ribs.add([S,w],Math.min(S[0],w[0])-R,Math.min(S[1],w[1])-R,Math.max(S[0],w[0])+R,Math.max(S[1],w[1])+R)}this.dots=new ks(4)}dot(t,e,n,s=0,r=5){this.dots.add([t,e,n,s,r],t-n-1.4,e-n-1.4,t+n+1.4,e+n+1.4)}inst(t,e,n,s=260){let r=new Map,a=new Ce;for(let o of n){let l=Math.floor(o[0]/160)+","+Math.floor(o[2]/160);(r.get(l)??r.set(l,[]).get(l)).push(o)}for(let[o,l]of r){let c=new Je(t,e,l.length),[h,d]=o.split(",").map(Number);l.forEach((f,u)=>{a.position.set(f[0],f[1],f[2]),a.rotation.y=f[3]||0,a.scale.setScalar(f[4]??1),a.updateMatrix(),c.setMatrixAt(u,a.matrix)}),c.computeBoundingSphere(),this.scene.add(c),this.chunks.push([c,(h+.5)*160,(d+.5)*160,s])}}props(){let t=this.J,e=M=>Ph(M.map(b=>b.index?b.toNonIndexed():b)),n=on({vertexColors:!0}),s=(M,b)=>Yo(M,b);this.inst(e([s(Me(.07,.12,8.6,0,4.3,0,6),"#aeb4b4"),s(Me(.15,.17,1.9,0,.95,0,6),"#587891"),s(we(2.6,.09,.09,1.2,8.6,0),"#aeb4b4"),s(we(.7,.1,.24,2.5,8.56,0),"#d9d6cc")]),n,t.lamps.map(([M,b,C,I])=>[M,b,C,I]),230);for(let[M,b,C]of t.lamps)this.dot(M,C,.13,b-.5,b+6);let r=[s(Me(.09,.13,9,0,4.5,0,8),"#b4b9b8"),s(Me(.17,.2,1.8,0,.9,0,8),"#587891"),s(Me(.32,.2,.4,0,2.6,0,8),"#8a6a3a"),s(Me(.12,.4,.5,0,2.95,0,8),"#c2456a")];for(let M of[-1,1]){r.push(s(li(new Pn(2.2,.08,.08),M*1.05,8.95,0,0,0,M*.14),"#b4b9b8"),s(we(.65,.1,.24,M*2.2,9.06,0),"#d9d6cc"));let b=new ws(.5,.035,4,14);b.translate(M*.55,6.6,0),r.push(s(b,"#c9b46a"))}this.inst(e(r),n,this.str.curl,260);for(let[M,b,C]of this.str.curl)this.dot(M,C,.17,b-.5,b+6);let a=e([s(we(.5,5.4,.5,0,2.7,-.2),"#565b60"),s(we(6.4,3.4,.34,0,6.6,-.2),"#23272b")]);this.inst(a,n,this.str.scr.map(([M,b,C])=>[M,0,b,C]),300);let o={};for(let[M,b,C,I]of this.str.scr){let P=new qt(new Ne(6,3),o[I]??=new Se({map:Ab(I),color:"#f2f2f2"}));P.position.set(M,6.6,b),P.rotation.y=C,this.scene.add(P),this.chunks.push([P,M,b,300]),this.dot(M,b,.4)}this.inst(e([s(we(5.4,.12,1.9,0,2.55,0),"#2d6f73"),s(we(5.2,1.9,.06,0,1.35,-.85),"#a9c3c8"),s(we(.09,2.5,.09,-2.55,1.25,-.8),"#4b5355"),s(we(.09,2.5,.09,2.55,1.25,-.8),"#4b5355"),s(we(3.6,.1,.45,0,.5,-.45),"#8a5a34"),s(we(.1,.5,.4,-1.5,.25,-.45),"#4b5355"),s(we(.1,.5,.4,1.5,.25,-.45),"#4b5355"),s(Me(.04,.04,2.8,3.3,1.4,.3,6),"#7d8688"),s(we(.55,.55,.05,3.3,2.7,.3),"#1f5fbf")]),n,t.stops.map(([M,b,C])=>[M,.14,b,C]),220);for(let[M,b,C]of t.stops)for(let I of[-2.5,-1.2,0,1.2,2.5])this.dot(M+Math.cos(C)*I-Math.sin(C)*.8,b-Math.sin(C)*I-Math.cos(C)*.8,.4);let l=e([s(we(.25,1.1,6,-1.7,.55,0),"#b9b2a4"),s(we(.25,1.1,6,1.7,.55,0),"#b9b2a4"),s(we(3.6,1.1,.25,0,.55,-3),"#b9b2a4"),s(we(4,.16,6.8,0,3,0),"#41585c"),...[-1.7,1.7].flatMap(M=>[-2.9,2.9].map(b=>s(Me(.08,.08,2.9,M,1.5,b,6),"#5d6668"))),s(we(3.1,.02,5.7,0,.03,0),"#0c0e10"),...[0,1,2,3].map(M=>s(we(3.1,.05,.34,0,.05,2.6-M*.4),["#8f8a80","#6b675f","#48453f","#2b2926"][M]))]);this.inst(l,n,t.metro.map(([M,b,C])=>[M,.14,b,C]),260);for(let[M,b,C]of t.metro)for(let I of[-2.4,-.8,.8,2.4])this.dot(M+Math.sin(C)*I,b+Math.cos(C)*I,1.75);let c=je(128,128,M=>{M.fillStyle="#fff",M.fillRect(0,0,128,128),M.fillStyle="#0b4ea2",M.beginPath(),M.arc(64,64,56,0,7),M.fill(),M.fillStyle="#fff",M.font="900 84px Arial",M.textAlign="center",M.textBaseline="middle",M.fillText("M",64,69)});this.inst(we(1.2,1.2,.2,0,4.2,0),new Se({map:c,color:"#ddd"}),t.metro.filter(M=>M[3]).map(([M,b,C])=>[M,.14,b,C]),300);let h=t.pil.map(([M,b,C])=>s(Me(.75,.85,C,M,C/2,b,10),"#a8a39a"));h.length&&this.scene.add(new qt(e(h),n));for(let[M,b,C]of t.pil)this.dot(M,b,.85,0,C);let d=e([s(Me(.06,.08,3.4,0,1.7,0,6),"#6d7678"),s(we(.36,1.05,.22,0,3.6,0),"#15191a")]);this.inst(d,n,t.sig.map(([M,b,C])=>[M,.1,b,C]),220);for(let[M,b]of t.sig)this.dot(M,b,.12);this.lights=[0,1,2].map(M=>{let b=new Je(new uo(.13,12),new Se,t.sig.length),C=new Ce;return t.sig.forEach(([I,P,D],O)=>{C.position.set(I+Math.sin(D)*.12,4.03-M*.33,P+Math.cos(D)*.12),C.rotation.y=D,C.updateMatrix(),b.setMatrixAt(O,C.matrix),b.setColorAt(O,new ot("#222"))}),b.frustumCulled=!1,this.scene.add(b),b}),this.sigSt=[];let f=new Ne(1,1),u={};for(let[M,b,C,I,P,D,O]of[...t.signs,...this.str.signs]){let G=new qt(f,u[D]??=Cb(D,O));G.position.set(M,b,C),G.rotation.y=I,G.scale.set(P,P/8,1),this.scene.add(G),this.chunks.push([G,M,C,220])}let p=[];for(let M of t.fb)for(let b=0;b<M.length-1;b++){let[C,I]=M[b],[P,D]=M[b+1],O=Math.hypot(P-C,D-I),G=Math.atan2(P-C,D-I),N=(B,z,Z,at,lt,Tt)=>{let $=new Pn(B,z,Z);return $.translate(at,lt,Tt),$.rotateY(G),$.translate((C+P)/2,0,(I+D)/2),$};p.push(s(N(3.2,.5,O,0,6,0),"#b7b1a5"),s(N(3.4,.14,O,0,8.9,0),"#2d6f73"));for(let B of[-1,1]){p.push(s(N(.07,.1,O,B*1.55,7.35,0),"#dfe3e2"),s(N(.05,.9,O,B*1.55,6.75,0),"#8fb3b8"));for(let z=-O/2+1;z<O/2;z+=5)p.push(s(N(.1,2.7,.1,B*1.55,7.6,z),"#5d6668"));for(let z of[-1,1])p.push(s(N(.6,6,.6,B*1.1,3,z*(O/2-.8)),"#a8a39a"))}for(let B of[-1,1])for(let z=0;z<20;z++)p.push(s(N(.5,.3,2.4,1.8+z*.5,5.8-z*.3,B*(O/2-1.4)),"#a8a39a"))}p.length&&this.scene.add(new qt(e(p),n));let y=[];for(let[M,b,C,I]of t.br){let P=Math.hypot(C-M,I-b),D=Math.atan2(C-M,I-b),O=Math.max(1,Math.round(P/2.2));for(let G=0;G<O;G++){let N=(G+.5)/O;y.push([M+(C-M)*N,0,b+(I-b)*N,D,1,G])}}this.inst(e([s(we(.6,.35,2,0,.17,0),"#c9c4b8"),s(we(.3,.6,2,0,.6,0),"#b8321f")]),n,y,260);let g=[Me(4,6,90,0,45,0),Me(11,7,12,0,98,0),Me(3,4,70,0,135,0),Me(9,5,8,0,172,0),Me(8,9,7,0,220,0),Me(2.4,3,60,0,200,0),Me(.7,2,145,0,302,0)];for(let M of[0,2.09,4.19])g.push(li(new un(1.8,2.8,100,6),Math.cos(M)*14,45,Math.sin(M)*14,Math.sin(M)*-.26,0,Math.cos(M)*.26));let m=new qt(e(g),new Se({color:new ot(this.S.hill).lerp(new ot(this.S.fog),.35),fog:!1}));this.tower=m,m.renderOrder=2,this.scene.add(m);let _=t.land.wheel;if(_){let b=[],C=this.wheel=new ze;for(let O of[-1,1]){let G=new ws(24,.28,6,48);G.translate(0,0,O),b.push(s(G,"#e8e6df"));for(let N=0;N<12;N++){let B=new Pn(.16,24,.16);B.translate(0,24/2,O),B.rotateZ(N*gf/6),b.push(s(B,"#cfd6d8"))}}let I=new qt(e(b),n);C.add(I),this.rim=I,this.cab=[];let P=e([s(we(1.7,1.7,1.8,0,-1.3,0),"#d8543a"),s(we(1.75,.7,1.85,0,-1.1,0),"#cfe3ea")]);for(let O=0;O<18;O++){let G=new qt(P,n);C.add(G),this.cab.push(G)}let D=[];for(let O of[-1,1])for(let G of[-2.4,2.4]){let N=new Pn(.7,29,.7);N.translate(0,-29/2,0),N.rotateZ(O*.3),N.translate(0,0,G),D.push(s(N,"#e8e6df"))}C.add(new qt(e(D),n)),C.position.set(_[0],24+3.5,_[1]),this.scene.add(C)}let S=t.land.mono;S&&this.scene.add(new qt(e([s(Me(5.6,6,.5,S[0],.35,S[1],28),"#8f8a80"),s(Me(4,4.3,.5,S[0],.8,S[1],28),"#a39d92"),s(li(new Pn(2.4,1.6,2.4),S[0],1.8,S[1],0,.5),"#2a2a2c")]),n)),S&&this.dot(S[0],S[1],5),this.tr=new _a(this.scene,te.seg.street.G,this.S,this.dir);let w=Dt.key==="low"?[14,70,230]:Dt.key==="medium"?[30,160,260]:[60,300,300],R=["ash","ash2","aspen"];this.nT=w,this.treeC=new ks(24),this.kk=R.map(M=>this.tr.k[M].map((b,C)=>b.map(I=>{let P=new Je(I.geometry,I.material,w[C]);return P.s=I.s,P.frustumCulled=!1,P.renderOrder=-1,P.count=0,this.scene.remove(I),this.scene.add(P),P})));for(let M of t.trees)this.treeC.add(M,M[0],M[1],M[0],M[1]),this.dot(M[0],M[1],.24);let E=[];for(let[M,b]of[[3.4,1.5],[4.7,1.7],[5.9,1.2]]){let C=new So(b,0);C.scale(1,.85,1),C.translate(M*7%1-.5,M,M*13%1-.5),E.push(s(C,M>5?"#5c7534":"#42592a"))}E.push(s(Me(.12,.2,3,0,1.5,0,4),"#5a4a38")),this.farT=new Je(e(E),n,w[2]),this.farT.frustumCulled=!1,this.farT.count=0,this.scene.add(this.farT);let x=[s(Me(.1,.15,1.4,0,.7,0,5),"#54412f")];for(let M=0;M<6;M++){let b=1+M*1.02,C=1.35*(1-M*.135),I=new un(C*.28,C,1.6,9,2),P=I.attributes.position;for(let D=0;D<P.count;D++){let O=Math.sin(D*12.9+M*7.1)*.5;P.setXYZ(D,P.getX(D)*(1+O*.34),P.getY(D)+O*.3,P.getZ(D)*(1-O*.3))}I.computeVertexNormals(),I.rotateY(M*1.3),I.translate(0,b+.4,0),x.push(s(I,["#22362a","#2a4030","#263c2c"][M%3]))}x.push(s(Me(.02,.3,1.1,0,7.2,0,6),"#2d4433"));let v=(M,b)=>{let C=new Je(M,n,b);return C.frustumCulled=!1,C.count=0,this.scene.add(C),C};this.conT=v(e(x),420),this.limeT=v(Me(.92,1.12,1.15,0,.57,0,9),260),this.limeR=R.map(M=>{let b=this.tr.k[M][0][1],C=b.geometry.attributes.position,I=0,P=0,D=0,O=[];for(let G of[0,1]){for(let N=0;N<C.count;N++){let B=C.getY(N)*b.s;if(B<.5||B>1.4)continue;let z=C.getX(N)*b.s,Z=C.getZ(N)*b.s;G?O.push(Math.hypot(z-P,Z-D)):(I++,P+=z,D+=Z)}G||(P/=I||1,D/=I||1)}return O.sort((G,N)=>G-N),I?[O[Math.floor(I*.85)]*1.06,P,D]:[.2,0,0]}),this.limeT.material=on({color:"#cfccc2"})}placeTrees(t){let e=t.position,n=this.fw;if(this.tp&&Math.hypot(this.tp.x-e.x,this.tp.z-e.z)<2.5&&this.tp.dx*n.x+this.tp.dz*n.z>.995)return;this.tp={x:e.x,z:e.z,dx:n.x,dz:n.z};let s=this.far_*.8,r=[],a=24,o=this.oo??=new Ce;for(let p=Math.floor((e.x-s)/a);p<=Math.floor((e.x+s)/a);p++)for(let y=Math.floor((e.z-s)/a);y<=Math.floor((e.z+s)/a);y++){let g=this.treeC.m.get(this.treeC.k(p,y));if(g)for(let m of g){let _=m[0]-e.x,S=m[1]-e.z,w=Math.hypot(_,S),R=_*n.x+S*n.z;w<s&&(w<9||R>w*.55)&&r.push([w,m])}}r.sort((p,y)=>p[0]-y[0]);let l=Dt.key==="low"?12:Dt.key==="medium"?22:30,c=Dt.key==="low"?48:Dt.key==="medium"?85:170,h=[[0,0],[0,0],[0,0]],d=0,f=0,u=0;for(let[p,[y,g,m,_]]of r){if(m===3){f<420&&(o.position.set(y,.05,g),o.rotation.y=y*3.1+g,o.scale.setScalar(_),o.updateMatrix(),this.conT.setMatrixAt(f++,o.matrix));continue}if(u<260&&p<150){let R=this.limeR[m];o.position.set(y,.1,g),o.rotation.y=y*3.1+g,o.scale.set(R[0]*_,_,R[0]*_),o.updateMatrix(),o.matrix.elements[12]+=(Math.cos(o.rotation.y)*R[1]+Math.sin(o.rotation.y)*R[2])*_,o.matrix.elements[14]+=(Math.cos(o.rotation.y)*R[2]-Math.sin(o.rotation.y)*R[1])*_,this.limeT.setMatrixAt(u++,o.matrix)}let S=p<l?0:p<c?1:2;if(S<2&&h[m][S]>=this.nT[S]&&S++,S<2&&h[m][S]>=this.nT[S]&&(S=2),o.position.set(y,.1,g),o.rotation.y=y*3.1+g,S===2){if(d>=this.nT[2])continue;o.scale.setScalar(_),o.updateMatrix(),this.farT.setMatrixAt(d++,o.matrix);continue}let w=h[m][S]++;for(let R of this.kk[m][S])o.scale.setScalar(_*Lb*R.s),o.updateMatrix(),R.setMatrixAt(w,o.matrix)}this.conT.count=f,this.limeT.count=u,this.conT.instanceMatrix.needsUpdate=this.limeT.instanceMatrix.needsUpdate=!0,this.farT.count=d,this.farT.instanceMatrix.needsUpdate=!0,this.kk.forEach((p,y)=>p.forEach((g,m)=>g.forEach(_=>{_.count=h[y][m],_.visible=_.count>0,_.instanceMatrix.needsUpdate=!0})))}house(t,e){let n=null,s=60;for(let r of this.J.adr){let a=Math.hypot(r[0]-t,r[1]-e)-r[2];a<s&&(s=a,n=r)}return n&&{no:n[3],st:n[4],id:n[5],d:s}}light(t,e){let n=(e+Math.round(t[0]/350)*9)%44,s=n<22?0:n<25?1:2,r=n<26?2:n<39?0:n<42?1:2;return t[3]>=0?s:r}update(t,e){ai.uRun.value=0,pn.s.value.copy(this.amb[0]),pn.g.value.copy(this.amb[1]),t.updateMatrixWorld();let n=t.position,s=this.fw??=new F;t.getWorldDirection(s),s.y=0,s.normalize();for(let[a,o,l,c]of this.chunks){let h=o-n.x,d=l-n.z;a.visible=Math.hypot(h,d)<(c||this.far_)+113&&h*s.x+d*s.z>-125}this.placeTrees(t),this.tr.t.value=e,this.far.position.set(n.x,0,n.z);{let a=1100-n.x,o=-2668-n.z,l=Math.hypot(a,o),c=1e3/l;this.tower.position.set(n.x+a*c,n.y*(1-c),n.z+o*c),this.tower.scale.setScalar(c)}if(this.wheel){let a=e*.05;this.rim.rotation.z=a,this.cab.forEach((o,l)=>o.position.set(Math.cos(a+l*gf/9)*24,Math.sin(a+l*gf/9)*24,0))}let r=!1;if(this.J.sig.forEach((a,o)=>{let l=this.light(a,e);this.sigSt[o]!==l&&(this.sigSt[o]=l,r=!0,[2,1,0].forEach((c,h)=>this.lights[h].setColorAt(o,Pb.set(c===l?["#2bff7a","#ffb52b","#ff3a24"][c]:"#1c1f20").multiplyScalar(c===l?1.7:1))))}),r)for(let a of this.lights)a.instanceColor.needsUpdate=!0}static tri(t,e,n){for(let s of t){let r=(s[2]-s[0])*(n-s[1])-(s[3]-s[1])*(e-s[0]),a=(s[4]-s[2])*(n-s[3])-(s[5]-s[3])*(e-s[2]),o=(s[0]-s[4])*(n-s[5])-(s[1]-s[5])*(e-s[4]);if(r>=0&&a>=0&&o>=0||r<=0&&a<=0&&o<=0)return!0}return!1}ground(t,e,n){let s=-99,r=!1,a=99;for(let[o,l]of this.ribs.at(t,e)){let c=l[0]-o[0],h=l[1]-o[1],d=c*c+h*h,f=((t-o[0])*c+(e-o[1])*h)/d;if(f<-.02||f>1.02||Math.abs((t-o[0])*h-(e-o[1])*c)/Math.sqrt(d)>o[3]+.35)continue;let p=o[2]+(l[2]-o[2])*vb(f,0,1);o[4]&&(r=!0),p<=n+.7&&p>s&&(s=p),p<a&&(a=p)}if(!r){let o=i.tri(this.roadT.at(t,e),t,e)||s>-.3&&s<.3?0:.14;o<=n+.7&&o>s&&(s=o)}return s>-50?s:a<50?a:0}sunAt(t,e,n){return n<-1?0:n>1.5?1:i.tri(this.shadeT.at(t,e),t,e)?0:1}dispose(){this.scene.traverse(t=>{t.geometry?.dispose?.();for(let e of[t.material].flat())if(e){for(let n of["map"])e[n]&&(e[n].isCanvasTexture||!Object.values(te.tex).includes(e[n]))&&e[n].dispose();e.dispose()}t.dispose?.()}),this.env.dispose()}},Pb=new ot,Lb=1});var q0,Db,Gh,$0=Ye(()=>{Sa();Ci();q0={m:1.05,f:1.27},Db={m:.71,f:.85},Gh=class extends Fs{constructor(t){let e=t.J,n=Dt.key==="low"?34:Dt.key==="medium"?70:130,s=[],r=11,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<n;o++)s.push({x:0,y:.14,z:0,ry:0,role:o%3?"walk":"stroll",w:1});for(let o=0;o<Math.round(n*.22);o++)s.push({x:0,y:.14,z:0,ry:0,role:"walk",zb:1,w:1});for(let[o,l,c]of e.stops)for(let h=0,d=2+Math.floor(a()*4);h<d;h++){let f=-2+a()*5.4,u=h?.5+a()*.7:-.42;s.push({x:o+Math.cos(c)*(h?f:-1+a()*2)+Math.sin(c)*u,y:.14,z:l-Math.sin(c)*(h?f:0)+Math.cos(c)*u,ry:c+(h?(a()-.5)*1.6:0),role:h?["phone","stand","stand","listen"][Math.floor(a()*4)]:"sit"})}for(let o of e.walk)if(a()<.5){let l=o[Math.floor(a()*o.length)],c=a()*6.28;s.push({x:l[0],y:.14,z:l[1],ry:c,role:"talk"},{x:l[0]+Math.sin(c)*1.05,y:.14,z:l[1]+Math.cos(c)*1.05,ry:c+Math.PI,role:"listen"})}super(s,t.S,5),this.c=t,this.R=Dt.key==="low"?75:Dt.key==="medium"?105:130,this.paths=e.walk.map(o=>{let l=[0];for(let c=1;c<o.length;c++)l.push(l[c-1]+Math.hypot(o[c][0]-o[c-1][0],o[c][1]-o[c-1][1]));return{p:o,s:l,L:l[l.length-1]}}),this.near=[],this.nt=0,this.zeb=e.zeb.map(o=>({k:o[0],s:o[1],x:o[2],z:o[3],dx:o[4],dz:o[5],w:o[6],sig:e.sig.find(l=>l[3]===o[0]&&Math.abs(l[4]-o[1])<30),n:0,busy:0})),this.first=!0;for(let o of this.list)o.w&&(o.x=1e5,o.out=!0,o.sex=this.sexOf(o.a))}spot(t,e,n){let s=1;for(;s<t.s.length-1&&t.s[s]<e;)s++;let r=t.p[s-1],a=t.p[s],o=t.s[s]-t.s[s-1]||1,l=(e-t.s[s-1])/o;return n.dx=(a[0]-r[0])/o,n.dz=(a[1]-r[1])/o,n.x=r[0]+(a[0]-r[0])*l,n.z=r[1]+(a[1]-r[1])*l,n}walk(t,e,n,s){if(!this.list.length)return;let r=this.R,a=this.o2??={};(this.first||n>this.nt)&&(this.nt=n+.6,this.near=this.paths.filter(l=>{for(let c=0;c<l.p.length;c+=4)if(Math.hypot(l.p[c][0]-e.x,l.p[c][1]-e.z)<r)return!0;return!1}),this.nz=this.zeb.filter(l=>Math.hypot(l.x-e.x,l.z-e.z)<r+30));for(let l of this.zeb)l.busy=l.wait=0,l.open=n-(l.t0??-99)>24;let o=0;for(let l of this.list){if(!l.w)continue;let c=l.out||Math.hypot(l.x-e.x,l.z-e.z)>r+22;if(l.zb){if(c){l.z0?.n&&l.z0.n--;let u=(this.nz??[]).filter(p=>p.n<5)[Math.floor(l.rnd()*9)%Math.max(1,this.nz?.length??1)];if(l.z0=null,!u){l.out=!0,l.x=1e5;continue}u.n++,l.z0=u,l.out=!1,l.side=l.rnd()<.5?1:-1,l.q=l.side*(u.w+.9+l.rnd()*.8),l.lane=(l.rnd()-.5)*2.8,l.st=0,l.hold=n+l.rnd()*7,this.role(l,"stand",n)}let d=l.z0,f=q0[l.sex]*1.12;if(l.st===0){if(n>l.hold){d.wait++;let u=d.sig&&this.c.light(d.sig,n)===2&&this.c.light(d.sig,n+d.w*2/f)===2,p=d.t0??-99,y=d.sig?u:n-p<3||n-p>28;if(y)for(let g of s){let m=(d.x-g.x)*g.fx+(d.z-g.z)*g.fz;if(Math.abs((d.x-g.x)*g.fz-(d.z-g.z)*g.fx)<9&&m>-4&&m<6+g.v*2.6&&g.v>.8){y=!1;break}}y&&(!d.sig&&n-p>28&&(d.t0=n),l.st=1,this.role(l,"walk",n))}}else d.busy++,l.q-=l.side*f*t,l.q*-l.side>d.w+1.4&&(l.side=-l.side,l.st=0,l.hold=n+5+l.rnd()*14,this.role(l,"stand",n));l.x=d.x-d.dz*l.q+d.dx*l.lane,l.z=d.z+d.dx*l.q+d.dz*l.lane,l.r0=Math.atan2(d.dz*l.side,-d.dx*l.side),l.y=Math.abs(l.q)>d.w+.1?.14:.02,this.dodge(l,e,t);continue}if(c){if(!this.near.length||!this.first&&o>3){l.x=1e5,l.out=!0;continue}o++;let d=this.near[Math.floor(l.rnd()*this.near.length)];l.p=d,l.s=l.rnd()*d.L,l.dir=l.rnd()<.5?1:-1,l.o=(l.rnd()-.5)*1.5,this.spot(d,l.s,a);let f=Math.hypot(a.x-e.x,a.z-e.z);if(f>r+15||!this.first&&f<r*.55){l.x=1e5,l.out=!0;continue}l.out=!1,l.ox=l.oz=0,l.rr=void 0}l.s+=l.dir*(l.role==="walk"?q0:Db)[l.sex]*t,(l.s<.1||l.s>l.p.L-.1)&&(l.dir=-l.dir,l.s=Math.min(l.p.L-.1,Math.max(.1,l.s))),this.spot(l.p,l.s,a);let h=l.o+l.dir*.55;l.x=a.x-a.dz*h,l.z=a.z+a.dx*h,l.r0=Math.atan2(a.dx*l.dir,a.dz*l.dir),this.dodge(l,e,t)}this.first=!1}role(t,e,n){t.role!==e&&(t.role=e,t.next=0)}dodge(t,e,n){let s=Math.abs(e.vel),r=t.x+(t.ox||0)-e.x,a=t.z+(t.oz||0)-e.z,o=-Math.sin(e.th)*Math.sign(e.vel||1),l=-Math.cos(e.th)*Math.sign(e.vel||1),c=r*o+a*l,h=-r*l+a*o;if(c>-2.6&&c<2.6+s*.75&&Math.abs(h)<1.75){let d=(h>=0?1:-1)*Math.min(1.8-Math.abs(h),n*(3+s*.55));t.ox=(t.ox||0)-l*d,t.oz=(t.oz||0)+o*d,s>3&&(this.scared=!0)}else if(t.ox||t.oz){let d=Math.exp(-n*.35);t.ox*=d,t.oz*=d}t.x+=t.ox||0,t.z+=t.oz||0}draw(t,e,n){this.f=2,this.update(t,0,e,null,n)}}});var Zn,Qo,Nb,vf,Vh,Ub,Fb,Ob,Wh,Y0=Ye(()=>{On();Rh();Fh();Ci();zh();$0();Zn=(i,t,e)=>Math.min(e,Math.max(t,i)),Qo=(i,t,e)=>i+(t-i)*e,Nb=i=>Math.atan2(Math.sin(i),Math.cos(i)),vf=9.81,Vh=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<t.length;e++)this.s.push(this.s[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.len=this.s[t.length-1]}at(t,e={}){t=Zn(t,0,this.len-.01);let n=0,s=this.s.length-1;for(;s-n>1;){let c=n+s>>1;this.s[c]<=t?n=c:s=c}let r=this.p[n],a=this.p[s],o=this.s[s]-this.s[n]||1,l=(t-this.s[n])/o;return e.dx=(a[0]-r[0])/o,e.dz=(a[1]-r[1])/o,e.x=Qo(r[0],a[0],l),e.z=Qo(r[1],a[1],l),e.y=Qo(r[2],a[2],l),e.w=Qo(r[3],a[3],l),e}near(t,e){let n=0,s=1e9;for(let r=0;r<this.p.length-1;r++){let a=this.p[r],o=this.p[r+1],l=o[0]-a[0],c=o[1]-a[1],h=l*l+c*c||1,d=Zn(((t-a[0])*l+(e-a[1])*c)/h,0,1),f=Math.hypot(t-a[0]-l*d,e-a[1]-c*d);f<s&&(s=f,n=this.s[r]+Math.sqrt(h)*d)}return[n,s]}},Ub=(i,t)=>(i?-1:1)*(t-2.25),Fb=[1.3,0,-1.3],Ob=[4.8,3.2,1.6,0,-1.6,-3.2,-4.8],Wh=class{constructor(t,e,n,s,r){this.c=t,this.car=new Os(e),this.car.gentle=!0,this.view=new Ki(n,s,r,{lod:Dt.carLod}),this.view.castSun(t.down),t.scene.add(this.view.group),this.paths=t.J.paths.map(a=>new Vh(a)),this.traffic=new Bh(t,this.paths,Vh),this.people=new Gh(t),t.scene.add(this.people.group),this.st=0,this.lat=0,this.rv=0,this.pitch=this.roll=0,this.dist=0,this.k={p:new F,l:new F,th:0},this.ev=[],this.inp={throttle:0,clutch:1,starter:!1,brake:!1},this.put(1,1560)}put(t,e){let n=this.paths[t].at(e),s=Ub(0,n.w);this.x=n.x-n.dz*s,this.z=n.z+n.dx*s,this.y=n.y,this.th=Math.atan2(-n.dx,-n.dz),this.car.reset(),this.lat=this.rv=this.st=this.r=0,this.rev=!1,this.want=0,this.k.cut=!0}respawn(){let t=this.paths.map(n=>n.near(this.x,this.z)),e=t[0][1]<t[1][1]?0:1;this.put(e,Zn(t[e][0],20,this.paths[e].len-40))}get vel(){return this.rv>0?-this.rv:this.car.v}gearbox(t,e){let n=this.car,s=this.inp,r=n.s;if(s.starter=!n.running,s.throttle=t,!n.running){s.clutch=1;return}if(n.lever){s.clutch=1,s.throttle=0;return}if(this.want){s.clutch=Math.min(1,s.clutch+e*16),s.throttle=0,s.clutch>.8&&(n.shift(this.want),this.want=0);return}if(!n.gear){this.want=1;return}this.gf=(this.gf??t)+(t-(this.gf??t))*(1-Math.exp(-e*1.6)),this.cool=(this.cool??0)-e;let a=Qo(r.idle+1500,r.shiftRpm,Zn(this.gf*1.15-.1,0,1)),o=r.ratios.length;n.v<5&&n.gear===1?(s.clutch=t>.05?n.rpm>1500?Math.max(0,Math.min(s.clutch,.75)-e*.8):Math.min(1,s.clutch+e*.6):1,t>.05&&(s.throttle=Math.max(t,.35))):s.clutch=Math.max(0,Math.min(s.clutch,.74)-e*7),s.clutch<.1&&(this.cool<0||n.rpm>r.shiftRpm||n.rpm<r.idle+300)&&(n.gear<o&&n.rpm>a&&n.spin<.4?this.want=n.gear+1:n.gear>1&&n.rpmIn(n.gear-1)<a*.72&&n.rpm<(this.gf>.85?r.shiftRpm*.55:r.idle+750)&&(this.want=n.gear-1),this.want&&(this.cool=.9))}step(t,e,n){let s=this.car,r=s.s,a=e.gas,o=e.brake;this.rv>0||o>.1&&s.v<.4&&a<.1?(this.rv=a>.1?this.rv-t*9:o>.1?Math.min(7,this.rv+t*3):this.rv-t*3.5,this.rv<=0&&(this.rv=0),s.v=0,s.ww=0,s.gear&&(s.gear=0),s.lever=null,this.want=0,this.inp.throttle=o*.35,this.inp.clutch=1,this.inp.brake=!0,this.inp.starter=!s.running,this.rev=this.rv>0):(this.rev=!1,this.gearbox(a,t),this.inp.brake=o>.1&&o>Math.random()*.9);for(let N=0,B=Math.round(t/Bs);N<B;N++)s.step(this.inp);for(let N of s.drain())this.ev.push(N.type);e.hand&&s.v>.1&&(s.v=Math.max(0,s.v-4.5*t),s.ww=Math.min(s.ww,s.v/r.r));let l=this.vel,c=Math.abs(l),h=.58/(1+(c/11)**1.55),d=e.steer?3.4:5;this.st+=Zn(e.steer-this.st,-d*t,d*t);let f=-this.st*h,u=r.mu*vf*(e.hand?.55:1),p=l*Math.tan(f)/r.wb,y=u*1.02/Math.max(3,c);this.squeal=c>6?Zn((Math.abs(p)/y-.93)*4,0,1):0,p=Zn(p,-y,y),e.hand&&c>5&&(p*=1.75),this.r=(this.r??0)+(p-(this.r??0))*(1-Math.exp(-t*11));let g=this.r*t;this.th+=g;let m=l,_=this.lat,S=m*Math.cos(g)-_*Math.sin(g),w=_*Math.cos(g)+m*Math.sin(g);this.lat=w-Zn(w,-u*(e.hand?.75:1.25)*t,u*(e.hand?.75:1.25)*t),this.setV(S+(l>0?1:-1)*Math.abs(g)*Math.abs(l)*.5*Math.abs(g)),Math.abs(this.lat)>1.6&&(this.squeal=Math.max(this.squeal,Zn(Math.abs(this.lat)/4,0,1))),this.move(t),this.hits(t,n);let R=Math.sin(this.th),E=Math.cos(this.th),x=r.wb/2,v=.65,M=this.c,b=(N,B)=>M.ground(this.x-R*N+E*B,this.z-E*N-R*B,this.y),C=b(x,-v),I=b(x,v),P=b(-x,-v),D=b(-x,v),O=(C+I+P+D)/4,G=1-Math.exp(-t*16);O<this.y-.35?(this.vy=(this.vy??0)-vf*t,this.y=Math.max(O,this.y+this.vy*t)):(this.vy=0,this.y+=(O-this.y)*G),this.pitch+=(Math.atan2((C+I-P-D)/2,r.wb)-this.pitch)*G,this.roll+=(Math.atan2((I+D-C-P)/2,v*2)-this.roll)*G,s.v=Math.max(0,s.v-(this.rv?0:Math.sin(this.pitch)*vf*t*(s.v>.3?1:0))),this.dist+=c*t}setV(t){if(this.rv>0)this.rv=Zn(-t,.01,9);else{let e=Math.max(0,t);e<this.car.v&&(this.car.ww=Math.min(this.car.ww,e/this.car.s.r*1.4+1)),this.car.v=e}}move(t){let e=this.vel,n=Math.sin(this.th),s=Math.cos(this.th);this.x+=(-n*e+s*this.lat)*t,this.z+=(-s*e-n*this.lat)*t}push(t,e,n,s,r,a,o=1){this.x+=n*r,this.z+=s*r;let l=Math.sin(this.th),c=Math.cos(this.th),h=this.vel,d=-l*h+c*this.lat,f=-c*h-l*this.lat,u=d*n+f*s;if(u>=0)return;let p=-u;d-=n*u*1.18*o,f-=s*u*1.18*o;let y=1-Math.min(.5,p*.02);d*=y,f*=y;let g=-d*l-f*c;this.lat=(d*c-f*l)*.6;let m=-l,_=-c,S=m*s-_*n;this.r=(this.r??0)-S*a*Math.min(1.6,p*.16)*.55,this.rv>0?g>0?this.rv=0:this.setV(g):this.setV(g),p>1.2&&(this.crash=Math.max(this.crash??0,p))}hits(t,e){let n=Math.sin(this.th),s=Math.cos(this.th),r=this.view.S,a=r.w/2-.04,o=r.len/2-a,l=this.y;for(let c of[o,0,-o]){let h=this.x-n*c,d=this.z-s*c,f=this.c;for(let u of f.segs.at(h,d)){if(u[4]>l+1.1||u[5]<l+.25)continue;let p=u[2]-u[0],y=u[3]-u[1],g=Zn(((h-u[0])*p+(d-u[1])*y)/(p*p+y*y||1),0,1),m=h-u[0]-p*g,_=d-u[1]-y*g,S=Math.hypot(m,_);if(S<a&&S>1e-4){this.push(h,d,m/S,_/S,a-S,c/o);return}}for(let u of f.dots.at(h,d)){if(u[3]>l+1||u[4]<l+.2)continue;let p=h-u[0],y=d-u[1],g=Math.hypot(p,y);if(g<a+u[2]&&g>1e-4){this.push(h,d,p/g,y/g,a+u[2]-g,c/o);return}}for(let u of this.traffic.l){if(u.dead||u.x===void 0||Math.abs(u.y-l)>1.6||u.th===void 0||Math.abs(u.x-h)+Math.abs(u.z-d)>12)continue;let p=Math.sin(u.th),y=Math.cos(u.th);for(let g of u.id==="bus"?Ob:Fb){let m=h-u.x+p*g,_=d-u.z+y*g,S=Math.hypot(m,_),w=a+.8;if(S<w&&S>1e-4){Math.hypot(this.vel,this.lat)>1&&(u.hit=2.5,u.sp*=.3),this.push(h,d,m/S,_/S,w-S,c/o,.7);return}}}}}frame(t,e){let n=this.view,s=n.group;s.position.set(this.x,this.y,this.z),s.rotation.set(this.pitch,this.th,this.roll,"YXZ"),n.steer=-this.st*.5/(1+this.car.v/30);let r=this.car.ww;this.rv&&(this.car.ww=-this.rv/this.car.s.r),n.update(this.car,t,e,this.inp.brake&&!this.rev?1:0),this.car.ww=r,n.body.rotation.z+=Zn(-(this.r??0)*this.vel*.006,-.055,.055)*-1,n.sm&&(n.sm.uniforms.uY.value=this.y),this.sun=(this.sun??1)+(this.c.sunAt(this.x,this.z,this.y)-(this.sun??1))*(1-Math.exp(-t*9)),n.sunShade(Math.abs(this.pitch)>.02?0:this.sun),this.traffic.update(t,this,e,this.people.zeb),this.people.walk(t,this,e,[...this.traffic.l.filter(a=>!a.dead&&a.fx!==void 0),{x:this.x,z:this.z,fx:-Math.sin(this.th),fz:-Math.cos(this.th),v:Math.abs(this.vel)}])}camera(t,e,n,s){let r=this.k,a=Math.abs(this.vel),o=this.view.S.len,l=S=>Math.sin(S),c=this.th+Zn(this.lat*-.03,-.3,.3);r.th=r.cut?this.th:r.th+Nb(c-r.th)*(1-Math.exp(-e*(4+a*.12))),r.y=r.cut?this.y:r.y+(this.y-r.y)*(1-Math.exp(-e*9));let h=r.th;if(n==="hood"){let S=o*.02,w=this.th;return t.position.set(this.x-Math.sin(w)*S,this.y+1.2,this.z-Math.cos(w)*S),t.lookAt(this.x-Math.sin(w)*30,this.y+1+Math.sin(this.pitch)*30,this.z-Math.cos(w)*30),r.cut=!1,64+Math.min(14,a*.3)}let d=n==="far",f=(d?o+5.4:o/2+4.3+Math.min(1.4,a*.04))+(this.y<-2?-.6:0),u=d?3.9:2,p=f,y=l(h),g=Math.cos(h);for(let S=1.5;S<f;S+=.5){let w=this.x+y*S,R=this.z+g*S;for(let E of this.c.segs.at(w,R)){if(E[4]>this.y+1.8||E[5]<this.y+1.7)continue;let x=E[2]-E[0],v=E[3]-E[1],M=Zn(((w-E[0])*x+(R-E[1])*v)/(x*x+v*v||1),0,1);if(Math.hypot(w-E[0]-x*M,R-E[1]-v*M)<.45){p=Math.min(p,Math.max(2.4,S-.5)),S=f;break}}}r.d=r.cut?p:r.d+(p-r.d)*(1-Math.exp(-e*(p<r.d?14:3))),r.cut=!1;let m=this.y<-3?3.4:u;t.position.set(this.x+y*r.d,r.y+Math.min(m,u),this.z+g*r.d);let _=5+a*.12;return t.lookAt(this.x-Math.sin(h)*_,r.y+.95,this.z-Math.cos(h)*_),(d?50:54)+Math.min(14,a*.32)+(s?18:0)}npc(t,e,n){this.traffic.draw(t,e,n),this.people.draw(t,n,e)}dispose(){this.traffic.dispose(),this.c.scene.remove(this.people.group),this.people.dispose(),this.c.scene.remove(this.view.group),this.view.dispose()}}});var Bb,zb,kb,yr,Mr,yf,Xh,Y,Mf,Z0,_i,Hs,J0=Ye(()=>{Bb={title:["Matizchi","\u041C\u0430\u0442\u0438\u0437\u0447\u0438","Matizchi"],tagline:["Matizdan Burgut GT gacha. Mexanika, debriyaj va bitta to\u02BBg\u02BBri yo\u02BBl.","\u041E\u0442 \u041C\u0430\u0442\u0438\u0437\u0430 \u0434\u043E \u0411\u0443\u0440\u0433\u0443\u0442\u0430. \u041C\u0435\u0445\u0430\u043D\u0438\u043A\u0430, \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u043E\u0434\u043D\u0430 \u043F\u0440\u044F\u043C\u0430\u044F.","From a Matiz to the Burgut GT. Manual gearbox, real clutch, one straight road."],play:["Boshlash","\u041D\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u044C\u0435\u0440\u0443","Start career"],cont:["Davom etish","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Continue"],school:["Haydash maktabi","\u0410\u0432\u0442\u043E\u0448\u043A\u043E\u043B\u0430","Driving school"],schoolAgain:["Haydash maktabini takrorlash","\u041F\u0440\u043E\u0439\u0442\u0438 \u0430\u0432\u0442\u043E\u0448\u043A\u043E\u043B\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437","Repeat driving school"],career:["Karyera","\u041A\u0430\u0440\u044C\u0435\u0440\u0430","Career"],parts:["Qismlar","\u0417\u0430\u043F\u0447\u0430\u0441\u0442\u0438","Parts"],cars:["Mashinalar","\u041C\u0430\u0448\u0438\u043D\u044B","Cars"],tune:["Sozlash","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430","Tuning"],city:["Shahar: Qodiriy ko\u02BBchasi","\u0413\u043E\u0440\u043E\u0434: \u0443\u043B\u0438\u0446\u0430 \u041A\u0430\u0434\u044B\u0440\u0438","City: Qodiriy street"],cityD:["Erkin sayr, haqiqiy xarita bo\u02BByicha","\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0435\u0437\u0434\u0430 \u043F\u043E \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0439 \u043A\u0430\u0440\u0442\u0435","Free drive on the real map"],brk:["Tormoz","\u0422\u043E\u0440\u043C\u043E\u0437","Brake"],cityKeys:["W gaz \xB7 S tormoz va orqaga \xB7 A/D rul \xB7 Space qo\u02BBl tormozi \xB7 R yo\u02BBlga qaytish \xB7 C kamera","W \u0433\u0430\u0437 \xB7 S \u0442\u043E\u0440\u043C\u043E\u0437 \u0438 \u043D\u0430\u0437\u0430\u0434 \xB7 A/D \u0440\u0443\u043B\u044C \xB7 \u041F\u0440\u043E\u0431\u0435\u043B \u0440\u0443\u0447\u043D\u0438\u043A \xB7 R \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443 \xB7 C \u043A\u0430\u043C\u0435\u0440\u0430","W gas \xB7 S brake and reverse \xB7 A/D steer \xB7 Space handbrake \xB7 R back to the road \xB7 C camera"],cityTouch:["O\u02BBngda gaz va tormoz, chapda rul. Tormozni bosib tursang, orqaga yuradi.","\u0421\u043F\u0440\u0430\u0432\u0430 \u0433\u0430\u0437 \u0438 \u0442\u043E\u0440\u043C\u043E\u0437, \u0441\u043B\u0435\u0432\u0430 \u0440\u0443\u043B\u044C. \u0414\u0435\u0440\u0436\u0438 \u0442\u043E\u0440\u043C\u043E\u0437 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u0438 \u043C\u0430\u0448\u0438\u043D\u0430 \u043F\u043E\u0435\u0434\u0435\u0442 \u043D\u0430\u0437\u0430\u0434.","Gas and brake on the right, steering on the left. Hold the brake when stopped to reverse."],p_labzak:["Labzak yo\u02BBl o\u02BBtkazgichi","\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u0430 \u041B\u0430\u0431\u0437\u0430\u043A","Labzak overpass"],p_anhor:["Anhor ko\u02BBprigi","\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0410\u043D\u0445\u043E\u0440","Anhor bridge"],p_temur:["Amir Temur tunneli","\u0422\u0443\u043D\u043D\u0435\u043B\u044C \u043F\u043E\u0434 \u0410\u043C\u0438\u0440\u0430 \u0422\u0435\u043C\u0443\u0440\u0430","Amir Temur underpass"],p_must:["Hamid Olimjon maydoni","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0425\u0430\u043C\u0438\u0434\u0430 \u0410\u043B\u0438\u043C\u0434\u0436\u0430\u043D\u0430","Hamid Olimjon square"],p_sebzor:["Sebzor","\u0421\u0435\u0431\u0437\u0430\u0440","Sebzor"],p_abay:["Abay ko\u02BBchasi","\u0423\u043B\u0438\u0446\u0430 \u0410\u0431\u0430\u044F","Abay street"],p_salar:["Salar","\u0421\u0430\u043B\u0430\u0440","Salar"],p_rash:["Sharof Rashidov ko\u02BBchasi","\u0423\u043B\u0438\u0446\u0430 \u0428\u0430\u0440\u0430\u0444\u0430 \u0420\u0430\u0448\u0438\u0434\u043E\u0432\u0430","Sharof Rashidov street"],nearHouse:["Yaqin uy","\u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0434\u043E\u043C","Nearest building"],house:["uy","\u0434\u043E\u043C","no."],noNumber:["raqamsiz","\u0431\u0435\u0437 \u043D\u043E\u043C\u0435\u0440\u0430","no number"],code:["Uy kodi","\u041A\u043E\u0434 \u0434\u043E\u043C\u0430","Building code"],osm:["Xarita: \xA9 OpenStreetMap ishtirokchilari","\u041A\u0430\u0440\u0442\u0430: \xA9 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 OpenStreetMap","Map: \xA9 OpenStreetMap contributors"],settings:["Sozlamalar","\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438","Settings"],back:["Orqaga","\u041D\u0430\u0437\u0430\u0434","Back"],l1:["Hovli","\u0414\u0432\u043E\u0440","The yard"],l2:["Halqa yo\u02BBli","\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u0430\u044F","Ring road"],l3:["Tungi shahar","\u041D\u043E\u0447\u043D\u043E\u0439 \u0433\u043E\u0440\u043E\u0434","Night city"],l4:["Tong ligasi","\u041B\u0438\u0433\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430","Dawn league"],l5:["Afsonalar","\u041B\u0435\u0433\u0435\u043D\u0434\u044B","Legends"],beaten:["Yengildi","\u041F\u043E\u0431\u0435\u0436\u0434\u0451\u043D","Beaten"],locked:["Avval oldingisini yeng","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0431\u0435\u0434\u0438 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E","Beat the previous one first"],race:["Poygaga","\u041D\u0430 \u0441\u0442\u0430\u0440\u0442","To the start"],again:["Yana","\u0415\u0449\u0451 \u0440\u0430\u0437","Again"],replay:["Qayta poyga","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","Replay"],next:["Keyingi raqib","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A","Next rival"],garage:["Garaj","\u0412 \u0433\u0430\u0440\u0430\u0436","Garage"],boss:["Liga boshlig\u02BBi","\u0411\u043E\u0441\u0441 \u043B\u0438\u0433\u0438","League boss"],prize:["Sovrin","\u041F\u0440\u0438\u0437","Prize"],dist:["Masofa","\u0414\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044F","Distance"],hisTime:["Raqib vaqti","\u0412\u0440\u0435\u043C\u044F \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430","Rival time"],yourTime:["Sening mashinang","\u0422\u0432\u043E\u044F \u043C\u0430\u0448\u0438\u043D\u0430 \u043C\u043E\u0436\u0435\u0442","Your car can do"],m:["m","\u043C","m"],s:["s","\u0441","s"],hp:["o.k.","\u043B.\u0441.","hp"],kg:["kg","\u043A\u0433","kg"],nm:["Nm","\u041D\u043C","Nm"],kmh:["km/soat","\u043A\u043C/\u0447","km/h"],mln:["mln so\u02BBm","\u043C\u043B\u043D \u0441\u0443\u043C","M so\u02BBm"],k:["ming so\u02BBm","\u0442\u044B\u0441. \u0441\u0443\u043C","K so\u02BBm"],rpm:["ayl/daq","\u043E\u0431/\u043C\u0438\u043D","rpm"],power:["Quvvat","\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C","Power"],torque:["Moment","\u041C\u043E\u043C\u0435\u043D\u0442","Torque"],weight_:["Vazn","\u0412\u0435\u0441","Weight"],quarter:["402 m","402 \u043C","402 m"],engine:["Dvigatel","\u0414\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C","Engine"],exhaust:["Chiqarish","\u0412\u044B\u0445\u043B\u043E\u043F","Exhaust"],turbo:["Turbo","\u0422\u0443\u0440\u0431\u0438\u043D\u0430","Turbo"],clutch:["Debriyaj","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Clutch"],gearbox:["Uzatma qutisi","\u041A\u043E\u0440\u043E\u0431\u043A\u0430","Gearbox"],tires:["Shinalar","\u0428\u0438\u043D\u044B","Tyres"],weight:["Yengillatish","\u041E\u0431\u043B\u0435\u0433\u0447\u0435\u043D\u0438\u0435","Weight cut"],engine_d:["Ko\u02BBproq moment va yuqoriroq aylanish","\u0411\u043E\u043B\u044C\u0448\u0435 \u0442\u044F\u0433\u0438 \u0438 \u0432\u044B\u0448\u0435 \u043F\u0440\u0435\u0434\u0435\u043B \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432","More torque, higher rev limit"],exhaust_d:["Dvigatel erkinroq nafas oladi","\u041C\u043E\u0442\u043E\u0440 \u043B\u0435\u0433\u0447\u0435 \u0434\u044B\u0448\u0438\u0442","The engine breathes easier"],turbo_d:["Katta quvvat, lekin past aylanishda kechikadi","\u041C\u043D\u043E\u0433\u043E \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438, \u043D\u043E \u043D\u0430 \u043D\u0438\u0437\u043A\u0438\u0445 \u043E\u0431\u043E\u0440\u043E\u0442\u0430\u0445 \u0441\u043F\u0438\u0442","Big power, but it lags at low revs"],clutch_d:["Kuchli motorni ushlaydi, sekinroq qiziydi","\u0414\u0435\u0440\u0436\u0438\u0442 \u043C\u043E\u0449\u043D\u044B\u0439 \u043C\u043E\u0442\u043E\u0440 \u0438 \u043C\u0435\u043D\u044C\u0448\u0435 \u0433\u0440\u0435\u0435\u0442\u0441\u044F","Holds a strong engine, heats up less"],gearbox_d:["Richag tezroq yuradi","\u0420\u044B\u0447\u0430\u0433 \u0445\u043E\u0434\u0438\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435","The lever moves faster"],tires_d:["Startda kamroq sirpanadi","\u041C\u0435\u043D\u044C\u0448\u0435 \u0431\u0443\u043A\u0441\u0443\u0435\u0442 \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435","Less wheelspin off the line"],weight_d:["Ortiqcha hammasi olib tashlanadi","\u0412\u0441\u0451 \u043B\u0438\u0448\u043D\u0435\u0435 \u0434\u043E\u043B\u043E\u0439","Everything extra goes"],max:["Maksimum","\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C","Maxed"],buy:["Olish","\u041A\u0443\u043F\u0438\u0442\u044C","Buy"],sit:["Tanlash","\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u044C","Drive this"],yours:["Hozirgi","\u0422\u0435\u043A\u0443\u0449\u0430\u044F","Current"],owned:["Seniki","\u0422\u0432\u043E\u044F","Owned"],noCash:["Pul yetmaydi","\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0434\u0435\u043D\u0435\u0433","Not enough money"],slipWarn:["Debriyaj bu motorni ushlay olmaydi, sirpanadi. Kuchlirog\u02BBini qo\u02BBy.","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0430\u043A\u043E\u0439 \u043C\u043E\u0442\u043E\u0440 \u0438 \u0431\u0443\u0434\u0435\u0442 \u0431\u0443\u043A\u0441\u043E\u0432\u0430\u0442\u044C. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0443\u0441\u0438\u043B\u0435\u043D\u043D\u043E\u0435.","The clutch cannot hold this engine and will slip. Fit a stronger one."],final:["Bosh uzatma","\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043F\u0430\u0440\u0430","Final drive"],short:["Tezroq razgon","\u0420\u0435\u0437\u0447\u0435 \u0440\u0430\u0437\u0433\u043E\u043D","Quicker launch"],long:["Uzunroq uzatmalar","\u0414\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438","Longer gears"],color:["Rang","\u0426\u0432\u0435\u0442","Colour"],repair:["Ta\u02BCmirlash","\u041F\u043E\u0447\u0438\u043D\u0438\u0442\u044C","Repair"],health:["Holati","\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435","Condition"],fine:["Hammasi joyida","\u0412\u0441\u0451 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E","All good"],dyno:["Dinamometr","\u0414\u0438\u043D\u043E\u0441\u0442\u0435\u043D\u0434","Dyno"],gfx:["Grafika","\u0413\u0440\u0430\u0444\u0438\u043A\u0430","Graphics"],low:["Past","\u041D\u0438\u0437\u043A\u0430\u044F","Low"],medium:["O\u02BBrta","\u0421\u0440\u0435\u0434\u043D\u044F\u044F","Medium"],high:["Yuqori","\u0412\u044B\u0441\u043E\u043A\u0430\u044F","High"],gfxNote:["O\u02BByin sekin ishlasa, pastroq darajani tanlang","\u0415\u0441\u043B\u0438 \u0438\u0433\u0440\u0430 \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442, \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043D\u0438\u0436\u0435","If the game runs slowly, pick a lower level"],loading:["Yuklanmoqda","\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430","Loading"],sound:["Ovoz","\u0417\u0432\u0443\u043A","Sound"],lang:["Til","\u042F\u0437\u044B\u043A","Language"],pedal:["Debriyajni boshqarish","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435\u043C","Clutch control"],manual:["O\u02BBzim bosaman","\u0412\u044B\u0436\u0438\u043C\u0430\u044E \u0441\u0430\u043C","I press it"],auto:["Avtomatik","\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438","Automatic"],autoNote:["Avtomatikda sovrin 30% kam","\u0421 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043F\u0440\u0438\u0437 \u043D\u0430 30% \u043C\u0435\u043D\u044C\u0448\u0435","Automatic clutch pays 30% less"],on:["Yoqilgan","\u0412\u043A\u043B\u044E\u0447\u0451\u043D","On"],off:["O\u02BBchiq","\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D","Off"],reset:["Karyerani noldan boshlash","\u041D\u0430\u0447\u0430\u0442\u044C \u043A\u0430\u0440\u044C\u0435\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E","Reset career"],sure:["Rostdanmi? Hammasi o\u02BBchadi","\u0422\u043E\u0447\u043D\u043E? \u0412\u0441\u0451 \u0443\u0434\u0430\u043B\u0438\u0442\u0441\u044F","Sure? Everything is erased"],pause:["Pauza","\u041F\u0430\u0443\u0437\u0430","Paused"],resume:["Davom etish","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume"],restart:["Qaytadan","\u0417\u0430\u043D\u043E\u0432\u043E","Restart"],quit:["Garajga","\u0412 \u0433\u0430\u0440\u0430\u0436","To garage"],gas:["Gaz","\u0413\u0430\u0437","Gas"],cl:["Debriyaj","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Clutch"],ignite:["Kalit","\u0417\u0430\u0432\u0435\u0441\u0442\u0438","Start"],temp:["Debriyaj harorati","\u041D\u0430\u0433\u0440\u0435\u0432 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u044F","Clutch heat"],n:["N","N","N"],stage:["Debriyajni bos va 1-uzatmani qo\u02BBsh","\u0412\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0432\u043A\u043B\u044E\u0447\u0438 \u043F\u0435\u0440\u0432\u0443\u044E","Press the clutch and select 1st"],stageAuto:["1-uzatmani qo\u02BBsh","\u0412\u043A\u043B\u044E\u0447\u0438 \u043F\u0435\u0440\u0432\u0443\u044E \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0443","Select 1st gear"],ready:["Aylanishni ushla","\u0414\u0435\u0440\u0436\u0438 \u043E\u0431\u043E\u0440\u043E\u0442\u044B","Hold the revs"],go:["Ketdik!","\u041F\u043E\u0435\u0445\u0430\u043B\u0438!","Go!"],perfect:["A\u02BClo o\u02BBtish!","\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E!","Perfect shift!"],good:["Yaxshi","\u0425\u043E\u0440\u043E\u0448\u043E","Good"],early:["Erta","\u0420\u0430\u043D\u043E","Too early"],late:["Kech","\u041F\u043E\u0437\u0434\u043D\u043E","Too late"],grind:["Qarsilladi! Debriyajni to\u02BBliq bos","\u0425\u0440\u0443\u0441\u0442! \u0412\u044B\u0436\u0438\u043C\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0434\u043E \u043A\u043E\u043D\u0446\u0430","Crunch! Press the clutch fully"],stuck:["Richag qisilgan: debriyajni bos","\u0420\u044B\u0447\u0430\u0433 \u0437\u0430\u0436\u0430\u0442: \u0432\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Lever is jammed: press the clutch"],stall:["O\u02BBchib qoldi!","\u0417\u0430\u0433\u043B\u043E\u0445!","Stalled!"],stallHelp:["Debriyajni bosib turib, kalitni ushla","\u0412\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0434\u0435\u0440\u0436\u0438 \xAB\u0417\u0430\u0432\u0435\u0441\u0442\u0438\xBB","Hold the clutch and the Start button"],blocked:["Uzatma qo\u02BBshilgan: debriyajni bos","\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430: \u0432\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Car is in gear: press the clutch"],burn:["Debriyaj kuyyapti!","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0433\u043E\u0440\u0438\u0442!","Clutch is burning!"],overrev:["Motor zo\u02BBriqdi!","\u041C\u043E\u0442\u043E\u0440 \u043F\u0435\u0440\u0435\u043A\u0440\u0443\u0442\u0438\u043B\u043E!","Over-revved!"],started:["Yurdi!","\u0417\u0430\u0432\u0451\u043B\u0441\u044F!","Running!"],falseStart:["Erta qo\u02BBzg\u02BBalding! Qaytadan","\u0424\u0430\u043B\u044C\u0441\u0442\u0430\u0440\u0442! \u0415\u0449\u0451 \u0440\u0430\u0437","False start! Try again"],falseStart2:["Yana erta start. Mag\u02BBlubiyat","\u0412\u0442\u043E\u0440\u043E\u0439 \u0444\u0430\u043B\u044C\u0441\u0442\u0430\u0440\u0442. \u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435","Second false start. You lose"],rpmHint:["Aylanish kam: gaz qo\u02BBsh","\u041C\u0430\u043B\u043E \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432: \u0434\u043E\u0431\u0430\u0432\u044C \u0433\u0430\u0437","Low revs: add gas"],win:["G\u02BBalaba!","\u041F\u043E\u0431\u0435\u0434\u0430!","You win!"],lose:["Mag\u02BBlubiyat","\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435","You lost"],time:["Vaqt","\u0412\u0440\u0435\u043C\u044F","Time"],react:["Reaksiya","\u0420\u0435\u0430\u043A\u0446\u0438\u044F","Reaction"],trap:["Finish tezligi","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043D\u0430 \u0444\u0438\u043D\u0438\u0448\u0435","Finish speed"],shifts:["A\u02BClo o\u02BBtishlar","\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439","Perfect shifts"],earned:["Topding","\u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043B","Earned"],best:["Rekord","\u0420\u0435\u043A\u043E\u0440\u0434","Best"],gap:["Farq","\u0420\u0430\u0437\u043D\u0438\u0446\u0430","Gap"],leagueUp:["Liga o\u02BBtildi","\u041B\u0438\u0433\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430","League complete"],champion:["Sen shahar afsonasisan. Karyera tugadi!","\u0422\u044B \u043B\u0435\u0433\u0435\u043D\u0434\u0430 \u0433\u043E\u0440\u043E\u0434\u0430. \u041A\u0430\u0440\u044C\u0435\u0440\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430!","You are the city legend. Career complete!"],you:["Sen","\u0422\u044B","You"],tipStall:["O\u02BBchmasligi uchun gazni 3000 atrofida ushla va debriyajni sekin qo\u02BByib yubor.","\u0427\u0442\u043E\u0431\u044B \u043D\u0435 \u0433\u043B\u043E\u0445\u043D\u0443\u0442\u044C, \u0434\u0435\u0440\u0436\u0438 \u043E\u043A\u043E\u043B\u043E 3000 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432 \u0438 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u043B\u0430\u0432\u043D\u043E.","To avoid stalling, hold about 3000 rpm and ease the clutch out."],tipShift:["Strelka yashil zonaga kirganda uzatmani almashtir.","\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u0437\u0435\u043B\u0451\u043D\u0443\u044E \u0437\u043E\u043D\u0443.","Shift when the needle enters the green zone."],tipPower:["Haydash zo\u02BBr, mashina kuchsiz. Qism ol.","\u0415\u0434\u0435\u0448\u044C \u0445\u043E\u0440\u043E\u0448\u043E, \u043D\u043E \u043C\u0430\u0448\u0438\u043D\u0430 \u0441\u043B\u0430\u0431\u0435\u0435. \u041A\u0443\u043F\u0438 \u0437\u0430\u043F\u0447\u0430\u0441\u0442\u0438.","Good driving, but the car is slower. Buy parts."],tipHeat:["Debriyaj qizib ketdi. Uni yarim holatda uzoq ushlama.","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u043E\u0441\u044C. \u041D\u0435 \u0434\u0435\u0440\u0436\u0438 \u043F\u0435\u0434\u0430\u043B\u044C \u043D\u0430\u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443.","The clutch overheated. Do not ride it half-pressed."],s1:["Debriyajni bosib tur","\u0412\u044B\u0436\u043C\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0434\u0435\u0440\u0436\u0438","Press and hold the clutch"],s1d:["Motor g\u02BBildirakdan ajraladi. Shusiz uzatma qo\u02BBshilmaydi.","\u041C\u043E\u0442\u043E\u0440 \u043E\u0442\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0441\u044F \u043E\u0442 \u043A\u043E\u043B\u0451\u0441. \u0411\u0435\u0437 \u044D\u0442\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0441\u044F.","It separates the engine from the wheels. No gear goes in without it."],s2:["1-uzatmani qo\u02BBsh","\u0412\u043A\u043B\u044E\u0447\u0438 \u043F\u0435\u0440\u0432\u0443\u044E","Select 1st gear"],s2d:["Debriyajni hali qo\u02BByib yuborma.","\u0421\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0439.","Keep the clutch pressed."],s3:["Gaz ber: 2500\u20134500","\u0414\u0430\u0439 \u0433\u0430\u0437: 2500\u20134500 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432","Rev to 2500\u20134500"],s3d:["Aylanish past bo\u02BBlsa, motor startda o\u02BBchadi.","\u0415\u0441\u043B\u0438 \u043E\u0431\u043E\u0440\u043E\u0442\u043E\u0432 \u043C\u0430\u043B\u043E, \u043C\u043E\u0442\u043E\u0440 \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435 \u0437\u0430\u0433\u043B\u043E\u0445\u043D\u0435\u0442.","With low revs the engine stalls at launch."],s4:["Gazni ushlab, debriyajni qo\u02BByib yubor","\u0414\u0435\u0440\u0436\u0438 \u0433\u0430\u0437 \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435","Keep the gas, release the clutch"],s4d:["Mashina qo\u02BBzg\u02BBaladi.","\u041C\u0430\u0448\u0438\u043D\u0430 \u0442\u0440\u043E\u043D\u0435\u0442\u0441\u044F.","The car moves off."],s5:["Yashil zonani kut","\u0420\u0430\u0437\u0433\u043E\u043D\u044F\u0439\u0441\u044F \u0434\u043E \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u0437\u043E\u043D\u044B","Accelerate to the green zone"],s5d:["Taxometrdagi yashil zona: almashtirish payti.","\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u0437\u043E\u043D\u0430 \u043D\u0430 \u0442\u0430\u0445\u043E\u043C\u0435\u0442\u0440\u0435: \u043F\u043E\u0440\u0430 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C\u0441\u044F.","The green zone on the tachometer means shift now."],s6:["Gazni qo\u02BBy, debriyaj, 2, debriyajni qo\u02BBy, gaz","\u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0433\u0430\u0437, \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0432\u0442\u043E\u0440\u0430\u044F, \u043E\u0442\u043F\u0443\u0441\u0442\u0438 \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0433\u0430\u0437","Off gas, clutch in, 2nd, clutch out, gas"],s6d:["Shoshma, tartib muhim.","\u041D\u0435 \u0441\u043F\u0435\u0448\u0438, \u0432\u0430\u0436\u0435\u043D \u043F\u043E\u0440\u044F\u0434\u043E\u043A.","Take your time, the order matters."],s7:["Endi o\u02BBzing: 3-uzatmagacha","\u0422\u0435\u043F\u0435\u0440\u044C \u0441\u0430\u043C: \u0434\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439","Now on your own: up to 3rd"],s7d:["Xuddi shu harakatlar.","\u0422\u0435 \u0436\u0435 \u0441\u0430\u043C\u044B\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F.","Exactly the same moves."],s8:["Tayyorsan!","\u0422\u044B \u0433\u043E\u0442\u043E\u0432!","You are ready!"],s8d:["Hovlida Sardor kutyapti.","\u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0443\u0436\u0435 \u0436\u0434\u0451\u0442 \u0421\u0430\u0440\u0434\u043E\u0440.","Sardor is waiting in the yard."],skip:["O\u02BBtkazib yuborish","\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"],toCareer:["Karyeraga","\u041A \u043A\u0430\u0440\u044C\u0435\u0440\u0435","To career"],keys:["W gaz \xB7 Space debriyaj \xB7 E/Q uzatma \xB7 R kalit \xB7 C kamera","W \u0433\u0430\u0437 \xB7 \u041F\u0440\u043E\u0431\u0435\u043B \u0441\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \xB7 E/Q \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \xB7 R \u0437\u0430\u0432\u0435\u0441\u0442\u0438 \xB7 C \u043A\u0430\u043C\u0435\u0440\u0430","W gas \xB7 Space clutch \xB7 E/Q gears \xB7 R start \xB7 C camera"],rotate:["Telefonni yonboshlat","\u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0431\u043E\u043A\u043E\u043C","Turn your phone sideways"],touchHelp:["Pedalni sekin qo\u02BByib yuborish uchun barmog\u02BBingni tepaga sur. Uzatmani bosib yoki surib tanla.","\u0427\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0435\u0434\u0430\u043B\u044C \u043F\u043B\u0430\u0432\u043D\u043E, \u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u0435\u0446 \u0432\u0432\u0435\u0440\u0445. \u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0443 \u0432\u044B\u0431\u0438\u0440\u0430\u0439 \u043A\u0430\u0441\u0430\u043D\u0438\u0435\u043C \u0438\u043B\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435\u043C.","Slide your finger up to ease off a pedal. Tap or drag to pick a gear."],noGl:["Bu qurilma 3D grafikani qo\u02BBllamaydi.","\u042D\u0442\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0443.","This device does not support 3D graphics."],boards:[[`TEZCODE
GAMES`,`OSH
MARKAZI`,`SHINA
SERVIS`],[`TEZCODE
GAMES`,`\u0426\u0415\u041D\u0422\u0420
\u041F\u041B\u041E\u0412\u0410`,`\u0428\u0418\u041D\u041E-
\u041C\u041E\u041D\u0422\u0410\u0416`],[`TEZCODE
GAMES`,`PLOV
CENTER`,`TYRE
SERVICE`]],finish:["MARRA","\u0424\u0418\u041D\u0418\u0428","FINISH"]},zb={sardor:["Sardor","\u0421\u0430\u0440\u0434\u043E\u0440","Sardor"],laylo:["Laylo","\u041B\u0430\u0439\u043B\u043E","Laylo"],bobur:["Bobur aka","\u0411\u043E\u0431\u0443\u0440-\u0430\u043A\u0430","Bobur aka"],jasur:["Jasur","\u0416\u0430\u0441\u0443\u0440","Jasur"],nodira:["Nodira","\u041D\u043E\u0434\u0438\u0440\u0430","Nodira"],otabek:["Otabek","\u041E\u0442\u0430\u0431\u0435\u043A","Otabek"],timur:["Timur","\u0422\u0438\u043C\u0443\u0440","Timur"],kamila:["Kamila","\u041A\u0430\u043C\u0438\u043B\u0430","Kamila"],sherzod:["Sherzod","\u0428\u0435\u0440\u0437\u043E\u0434","Sherzod"],aziz:["Aziz","\u0410\u0437\u0438\u0437","Aziz"],malika:["Malika","\u041C\u0430\u043B\u0438\u043A\u0430","Malika"],rustam:["Rustam usta","\u0423\u0441\u0442\u0430 \u0420\u0443\u0441\u0442\u0430\u043C","Usta Rustam"],damir:["Damir","\u0414\u0430\u043C\u0438\u0440","Damir"],zarina:["Zarina","\u0417\u0430\u0440\u0438\u043D\u0430","Zarina"],burgut:["Burgut","\u0411\u0443\u0440\u0433\u0443\u0442","Burgut"]},kb={sardor:["Guvohnomani kecha oldim. Yutqazsang, uyat bo\u02BBladi.","\u042F \u043F\u0440\u0430\u0432\u0430 \u0432\u0447\u0435\u0440\u0430 \u043F\u043E\u043B\u0443\u0447\u0438\u043B. \u041F\u0440\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u043C\u043D\u0435 \u0431\u0443\u0434\u0435\u0442 \u0441\u0442\u044B\u0434\u043D\u043E.","I got my licence yesterday. Losing to me would hurt."],laylo:["Bozorga ham shunaqa haydayman.","\u042F \u0442\u0430\u043A \u043D\u0430 \u0431\u0430\u0437\u0430\u0440 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0435\u0437\u0436\u0443.","This is how I drive to the bazaar."],bobur:["Hovlida mendan tez Matiz yo\u02BBq, uka.","\u0411\u044B\u0441\u0442\u0440\u0435\u0435 \u043C\u043E\u0435\u0433\u043E \u041C\u0430\u0442\u0438\u0437\u0430 \u0432\u043E \u0434\u0432\u043E\u0440\u0435 \u043D\u0435\u0442, \u0431\u0440\u0430\u0442\u0438\u0448\u043A\u0430.","No Matiz in this yard beats mine, little brother."],jasur:["Matizda keldingmi? Mayli, kutib turaman.","\u0422\u044B \u043D\u0430 \u041C\u0430\u0442\u0438\u0437\u0435? \u041B\u0430\u0434\u043D\u043E, \u043D\u0430 \u0444\u0438\u043D\u0438\u0448\u0435 \u043F\u043E\u0434\u043E\u0436\u0434\u0443.","You came in a Matiz? Fine, I will wait at the finish."],nodira:["Startni uxlab qolma, asosiysi shu.","\u0413\u043B\u0430\u0432\u043D\u043E\u0435, \u0441\u0442\u0430\u0440\u0442 \u043D\u0435 \u043F\u0440\u043E\u0441\u043F\u0438.","Just do not sleep through the start."],otabek:["Halqa yo\u02BBlida hamma meni taniydi.","\u041D\u0430 \u043A\u043E\u043B\u044C\u0446\u0435\u0432\u043E\u0439 \u043C\u0435\u043D\u044F \u0432\u0441\u0435 \u0437\u043D\u0430\u044E\u0442.","Everyone on the ring road knows me."],timur:["Kunduzi taksiman, kechasi poygachi.","\u0414\u043D\u0451\u043C \u044F \u0442\u0430\u043A\u0441\u0438, \u043D\u043E\u0447\u044C\u044E \u0433\u043E\u043D\u0449\u0438\u043A.","Taxi by day, racer by night."],kamila:["Uzatmani men almashtiraman, sen tomosha qil.","\u0421\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442\u0441\u044F \u043F\u043E-\u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u043C\u0443.","Watch how shifting is really done."],sherzod:["Turbo hushtagini eshitasanmi? Bu oxirgi ovoz.","\u0421\u043B\u044B\u0448\u0438\u0448\u044C \u0441\u0432\u0438\u0441\u0442 \u0442\u0443\u0440\u0431\u0438\u043D\u044B? \u0417\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u0439.","Hear that turbo whistle? Remember it."],aziz:["Tongda yo\u02BBl bo\u02BBsh. Bahona ham yo\u02BBq.","\u041D\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0435 \u0434\u043E\u0440\u043E\u0433\u0430 \u043F\u0443\u0441\u0442\u0430\u044F. \u041E\u0442\u0433\u043E\u0432\u043E\u0440\u043E\u043A \u043D\u0435\u0442.","The road is empty at dawn. No excuses."],malika:["Motorni o\u02BBzim yig\u02BBdim. Har bir boltini.","\u042D\u0442\u043E\u0442 \u043C\u043E\u0442\u043E\u0440 \u044F \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u0441\u0430\u043C\u0430. \u0414\u043E \u0431\u043E\u043B\u0442\u0430.","I built this engine myself. Every bolt."],rustam:["Shogirdlarimni yengding. Endi ustani yengib ko\u02BBr.","\u0423\u0447\u0435\u043D\u0438\u043A\u043E\u0432 \u0442\u044B \u043E\u0431\u043E\u0448\u0451\u043B. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043C\u0430\u0441\u0442\u0435\u0440\u0430.","You beat my students. Now try the master."],damir:["Bu yerda pul emas, soniyaning yuzdan biri gapiradi.","\u0417\u0434\u0435\u0441\u044C \u0440\u0435\u0448\u0430\u044E\u0442 \u043D\u0435 \u0434\u0435\u043D\u044C\u0433\u0438, \u0430 \u0441\u043E\u0442\u044B\u0435 \u0434\u043E\u043B\u0438.","Money does not matter here. Hundredths do."],zarina:["Uch yil yutqazmadim. Bugun ham boshlamayman.","\u0422\u0440\u0438 \u0433\u043E\u0434\u0430 \u0431\u0435\u0437 \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0439. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043D\u0435 \u043D\u0430\u0447\u043D\u0443.","Three years unbeaten. Not starting today."],burgut:["Matizdan boshlagan bola senmisan? Qani, uchamiz.","\u042D\u0442\u043E \u0442\u044B \u043D\u0430\u0447\u0438\u043D\u0430\u043B \u0441 \u041C\u0430\u0442\u0438\u0437\u0430? \u041D\u0443, \u043F\u043E\u043B\u0435\u0442\u0435\u043B\u0438.","You are the kid who started with a Matiz? Let us fly."]},yr=["uz","ru","en"],Mr=0,yf=i=>{Mr=Math.max(0,yr.indexOf(i)),document.documentElement.lang=yr[Mr]},Xh=()=>yr[Mr],Y=i=>Bb[i]?.[Mr]??i,Mf=i=>zb[i][Mr],Z0=i=>kb[i][Mr],_i=(i,t=2)=>i.toFixed(t).replace(".",Mr===2?".":","),Hs=i=>i>=1e3?_i(Math.floor(i/10)/100,i>=1e5||i%1e3<10?0:i%100<10?1:2)+" "+Y("mln"):i+" "+Y("k")});var vS={};function Tr(){wn=innerWidth,Mn=innerHeight,bf=Math.min(wn/100,Mn/56.25),document.documentElement.style.setProperty("--u",bf+"px"),cn.setPixelRatio(Vs),cn.setSize(wn,Mn,!1),Bt.aspect=wn/Mn,Bt.updateProjectionMatrix();let i=Ut("#tach"),t=Math.min(devicePixelRatio||1,3);i.width=i.height=Math.round(21*bf*t)}function Ni(i=rt.cur,t=rt.cars[i]?.color??$o[1]){if(K0=i+t,!te.cars[i]){Pi(i).then(()=>{K0===i+t&&Ni(i,t)},()=>{});return}if(tn.view?.id===i&&tn.view.col===t&&tn.view.gfx===Dt.key)return;tn.view?.dispose();let e=new Ki(i,t,Pf);e.col=t,e.gfx=Dt.key,tn.show(e)}function Ge(){yn.hidden=de!=="race"&&de!=="city",yn.classList.toggle("city",de==="city");let i=Ut(".body")?.scrollTop,t=Ge.tab;Ge.tab=de+xs,de==="title"?gs.innerHTML=`<div class="title"><h1>${Y("title")}</h1><p>${Y("tagline")}</p><div class="row">${en(rt.school?"garage":"school",Y(rt.school?"cont":"play"),"go")}</div></div>${Vb()}`:de==="garage"?(gs.innerHTML=Wb(),t===Ge.tab&&i?Ut(".body").scrollTop=i:xs==="career"&&Ut(".step.now")?.scrollIntoView({block:"center"})):de==="rival"?gs.innerHTML=Kb():(de==="race"||de==="city")&&(gs.innerHTML="")}function Wb(){let i=br??rt.cur,t=rt.cars[i]??{},e=Ta(i,t.parts,t.tune,t.health),n=["career","parts","cars","tune"].map(s=>`<button data-act="tab" data-arg="${s}" class="${xs===s?"on":""}">${Y(s)}</button>`).join("");return`<div class="top"><h2>${zs[i].name}</h2><span class="cash">${Hs(rt.cash)}</span></div>
  <div class="stats"><div><b>${Math.round(e.hp)} ${Y("hp")}</b><span>${Y("power")}</span></div><div><b>${Math.round(e.mass-75)} ${Y("kg")}</b><span>${Y("weight_")}</span></div><div><b>${_i(al(i,t.parts,t.tune,t.health))} ${Y("s")}</b><span>${Y("quarter")}</span></div></div>
  <div class="panel"><div class="tabs">${n}<button class="gear ${xs==="settings"?"on":""}" data-act="tab" data-arg="settings" aria-label="${Y("settings")}"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M10 2h4l.6 2.700 2 .8L19 4l2 2-1.500 2.400.8 2L23 11v3l-2.700.6-.8 2L21 19l-2 2-2.400-1.500-2 .8L14 23h-4l-.6-2.700-2-.8L5 21l-2-2 1.500-2.400-.8-2L1 14v-3l2.700-.6.8-2L3 6l2-2 2.400 1.500 2-.8zM12 8.500a4 4 0 100 8 4 4 0 000-8z"/></svg></button></div><div class="body">${{career:Xb,parts:qb,cars:$b,tune:Yb,settings:Jb}[xs]()}</div></div>`}function Xb(){let i=su();return`<button class="step city" data-act="city"><i class="sw" style="background:var(--sun)"></i><span><b>${Y("city")}</b><small>${Y("cityD")}</small></span></button>`+Zi.map((t,e)=>`<div class="lg">${e+1}. ${Y(t.id)}<small>${t.rivals.filter(n=>rt.beaten.includes(n.id)).length} / ${t.rivals.length}</small></div>`+Ji.filter(n=>n.league===e).map(n=>{let s=rt.beaten.includes(n.id),r=Lf(n),a=Ji.indexOf(n);return`<button class="step ${s?"won":n===i?"now":"lock"}" style="margin-left:${a%3*1.1}rem;width:calc(100% - ${a%3*1.1}rem)" ${r?`data-act="rival" data-arg="${n.id}"`:"disabled"}><i class="sw" style="background:${n.color}"></i><span><b>${Mf(n.id)}</b><small>${zs[n.car].name}, ${n.dist} ${Y("m")}${n.boss?" \xB7 "+Y("boss"):""}</small></span><em>${s?Y("beaten"):Hs(n.prize)}</em></button>`}).join("")).join("")+`<div style="margin-top:1.200rem">${en("school",Y("schoolAgain"))}</div>`}function qb(){let i=Kn(),t=iu(),e=i.parts.turbo?t.nm:t.peak;return(t.clutch<e*1.03?`<div class="warn">${Y("slipWarn")}</div>`:"")+Qd.map(n=>{let s=i.parts[n],r=s<3&&tf(rt.cur,n,s);return`<div class="part"><b>${Y(n)}<span class="pips">${[1,2,3].map(a=>`<i class="${a<=s?"f":""}"></i>`).join("")}</span></b><small>${Y(n+"_d")}</small>${r?en("part",Hs(r),r<=rt.cash?"dark":"",n,r>rt.cash):en("",Y("max"),"","",!0)}</div>`}).join("")}function $b(){return Kd.map(i=>{let t=rt.cars[i.id],e=Ta(i.id,t?.parts,t?.tune,t?.health);return`<div class="car"><button data-act="look" data-arg="${i.id}" style="text-align:left"><b>${i.name}</b><small>${Math.round(e.hp)} ${Y("hp")}, ${Math.round(e.nm)} ${Y("nm")}, ${Math.round(e.mass-75)} ${Y("kg")}, ${_i(al(i.id,t?.parts,t?.tune,t?.health),1)} ${Y("s")}</small></button>${i.id===rt.cur?en("",Y("yours"),"","",!0):t?en("sit",Y("sit"),"dark",i.id):en("buycar",Hs(i.price),i.price<=rt.cash?"go":"",i.id,i.price>rt.cash)}</div>`}).join("")}function cg(){let i=Kn().health;return Math.ceil((3-i.engine-i.gearbox-i.clutch)*900*zs[rt.cur].scale/100)*100}function Yb(){let i=Kn(),t=cg();return`<div class="f"><label>${Y("dyno")}</label>${Zb(iu())}</div>
  <div class="f"><label>${Y("final")}</label><div class="seg">${Array.from({length:ef*2+1},(e,n)=>ef-n).map(e=>`<button data-act="final" data-arg="${e}" class="${i.tune===e?"on":""}">${e>0?"+"+e:e<0?"\u2212"+-e:0}</button>`).join("")}</div><div class="ends"><span>${Y("short")}</span><span>${Y("long")}</span></div></div>
  <div class="f"><label>${Y("health")}</label><div class="hl">${["engine","gearbox","clutch"].map(e=>`<div>${Y(e)}<div class="bar"><i class="${i.health[e]<.7?"low":""}" style="width:${i.health[e]*100}%"></i></div></div>`).join("")}</div>${t?en("repair",`${Y("repair")}: ${Hs(t)}`,"dark","",t>rt.cash):`<p class="note">${Y("fine")}</p>`}</div>
  <div class="f"><label>${Y("color")}</label><div class="cols">${$o.map(e=>`<button data-act="color" data-arg="${e}" class="${i.color===e?"on":""}" style="background:${e}" aria-label="${e}"></button>`).join("")}</div></div>`}function Zb(i){let n=c=>34+c/8e3*352,s=[],r=[],a=Math.max(i.hp,1)*1.15,o=i.nm*1.15,l=c=>166-c*144;for(let c=1e3;c<=i.redline;c+=100){let h=Ch(i,c);r.push(`${n(c).toFixed(1)},${l(h/o).toFixed(1)}`),s.push(`${n(c).toFixed(1)},${l(h*c/7023.5/a).toFixed(1)}`)}return`<svg class="dyno" viewBox="0 0 420 190">${[1,2,3,4,5,6,7].map(c=>`<line x1="${n(c*1e3)}" x2="${n(c*1e3)}" y1="22" y2="166" stroke="#e2d8c2"/><text x="${n(c*1e3)}" y="182" text-anchor="middle">${c}000</text>`).join("")}<polyline points="${r}" fill="none" stroke="#0a7c7c" stroke-width="3"/><polyline points="${s}" fill="none" stroke="#d8321f" stroke-width="3"/><text x="34" y="15" style="fill:#d8321f">${Y("power")}: ${Math.round(i.hp)} ${Y("hp")}</text><text x="386" y="15" text-anchor="end" style="fill:#0a7c7c">${Y("torque")}: ${Math.round(i.nm)} ${Y("nm")}</text></svg>`}function Kb(){let i=La,t=hg(i),e=al(i.car,i.parts,i.tune,void 0,i.dist,i.skill),n=!rt.beaten.includes(i.id);return`<div class="top"><h2>${zs[i.car].name}</h2></div><div class="stats"><div><b>${Math.round(t.hp)} ${Y("hp")}</b><span>${Y("power")}</span></div><div><b>${Math.round(t.mass-75)} ${Y("kg")}</b><span>${Y("weight_")}</span></div></div>
  <div class="panel"><div class="rival"><h2>${Mf(i.id)}</h2>${i.boss?`<p>${Y("boss")}: ${Y(Zi[i.league].id)}</p>`:""}<q>${Z0(i.id)}</q><table class="tab"><tr><td>${Y("dist")}</td><td>${i.dist} ${Y("m")}</td></tr><tr><td>${Y("hisTime")}</td><td>\u2248 ${_i(e,1)} ${Y("s")}</td></tr><tr><td>${Y("yourTime")}</td><td>\u2248 ${_i(Gb(i.dist),1)} ${Y("s")}</td></tr><tr><td>${Y("prize")}</td><td>${Hs(nf(i,!0,n))}</td></tr></table><div class="foot">${en("garage",Y("back"))}${en("start",Y("race"),"go")}</div></div></div>`}function ug(i){if(!(!i||i.disabled||!i.dataset.act||!i.isConnected)){try{Di(),Ca(rt.sound),He.tick()}catch{}Ws[i.dataset.act]?.(i.dataset.arg),(de==="race"||de==="city")&&i.blur()}}function Df(i,t){let e=null,n=0,s=r=>ln(1-(n-r.clientY)/(i.offsetHeight*.75),0,1);i.addEventListener("pointerdown",r=>{r.preventDefault(),Di(),r.pointerType!=="mouse"&&yn.classList.add("touch"),e=r.pointerId,n=r.clientY,i.setPointerCapture(e),t(1)}),i.addEventListener("pointermove",r=>{r.pointerId===e&&t(s(r))});for(let r of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(r,a=>{a.pointerId===e&&(e=null,t(0))})}function pg(i){let t=Xs.getBoundingClientRect(),e=(i.clientX-t.left)/t.width*70,n=(i.clientY-t.top)/t.height*68,s=ln(Math.round((e-12)/23),0,2),r=n<27?s*2+1:n>41?s*2+2:0;r>fe.me.s.ratios.length&&(r=0),r!==Af&&(Af=r,tl(r))}function tl(i){let t=fe;!t||t.over||t.phase==="fin"||i>t.me.s.ratios.length||(rt.auto?i!==t.me.gear&&(t.pending=i):t.me.shift(i))}function tS(i){let t=fe,e=t.me,n=Math.max(Qb()?1:0,Ht.gasT);Ht.gas+=ln(n-Ht.gas,-i*12,i*(Ht.gasT?14:5));let s=Ht.gas;if(rt.auto){let r=Ht.clutch;t.pending!==null&&t.pending!==void 0?(s=0,r=Math.min(1,r+i*16),r>.7&&!e.lever&&(e.gear===t.pending?t.pending=null:e.running&&(e.shift(t.pending),t.pending||(t.pending=null)))):e.running?e.gear&&e.v<5?(t.phase==="run"||t.school>=3)&&Ht.gas>.15?r=e.rpm>1700?Math.max(0,Math.min(r,.75)-i*.62):Math.min(1,r+i*.5):e.v<2.5&&(r=Math.min(1,r+i*9)):e.gear&&e.rpmIn(e.gear)<e.s.idle?r=1:r=Math.max(0,Math.min(r,.74)-i*7):r=1,Ht.clutch=r}else{let r=Math.max(jb()?1:0,Ht.clutchT);if(r>=Ht.clutch)Ht.clutch=Math.min(r,Ht.clutch+i*18);else{let a=e.v<4&&e.gear>0&&!Ht.clutchT,o=Ht.clutch>.72?12:a?.95:7;Ht.clutch=Math.max(r,Ht.clutch-i*o)}}t.input.throttle=s,t.input.clutch=Ht.clutch,t.input.starter=Ht.key||jn.has("KeyR")}function Zh(i){let t=Zi[i?i.league:0].sky;if(!te.raceReady||!te.skies[t]||!te.cars[rt.cur]||i&&!te.cars[i.car]){if(qh)return;qh=!0;let l=Ut(".go");l&&(l.textContent=Y("loading")+"\u2026"),Promise.all([te.race,pr(t),Pi(rt.cur),i&&Pi(i.car)]).then(()=>{qh=!1,de!=="race"&&Zh(i)},()=>{qh=!1,Ge()});return}Di(),Ca(rt.sound),tu();let e=i?i.league:0,n=i?i.dist:402,s=Zi[e].sky+n+Xh();s!==nl&&(Te?.scene.remove(En.group,Fa.group),Te?.dispose(),Te=new _r(cn,Zi[e].sky,n,{boards:Y("boards"),finish:Y("finish")},te.skies[Zi[e].sky]),nl=s,Te.scene.add(En.group,Fa.group),En.tint.set(Te.S.sun).lerp(new ot("#fff"),.5).multiplyScalar(Te.S.night>.6?.16:1)),En.clear(),Fa.clear();let r=new Os(iu()),a=fe={r:i,dist:n,me:r,phase:"stage",t:0,clock:0,input:{throttle:0,clutch:0,starter:!1,brake:!1},shifts:[],fouls:0,over:!1,foeT:null,myT:null,react:null,school:i?null:0,heatWarn:0,burned:!1,stalls:0,pending:null,intro:0};r.gentle=rt.auto,a.view=new Ki(rt.cur,Kn().color,Pf,{lod:Dt.carLod}),Te.scene.add(a.view.group),a.snd=new Ra(r.s.cyl,1,.15),i&&(a.foe=new Os(hg(i)),a.ai=new Ea(a.foe,i.skill),a.foeView=new Ki(i.car,i.color,"01 "+"BCDFGHK"[Ji.indexOf(i)%7]+" "+(100+Ji.indexOf(i)*57)+" TZ",{lod:Dt.foeLod}),Te.scene.add(a.foeView.group),a.foeSnd=new Ra(a.foe.s.cyl,.34,-.6));for(let l of[a.view,a.foeView])l&&(l.castSun(Te.down),Te.S.night>.25&&eS(l));Te.setLights(0),yn.classList.remove("end"),de="race",Ve=!1,Ba(),Ht.clutch=Ht.gas=0,nu(!0),Ut("#pc b").textContent=Y("cl"),Ut("#pg b").textContent=Y("gas"),Ut("#key span").textContent=Y("ignite"),Ut("#heat span").textContent=Y("temp"),Ut("#rot").textContent=Y("rotate"),Ut("#tl").textContent=n+" "+Y("m"),document.querySelector("#track .foe").hidden=!i,Ut("#pc").style.display=rt.auto?"none":"",yn.classList.toggle("autoc",rt.auto),Ut("#msg").className="",matchMedia("(pointer:coarse)").matches&&yn.classList.add("touch"),a.loading=!0,yn.classList.add("wait"),Ut("#wait").textContent=Y("loading")+"\u2026",a.view.group.position.set(kn.me,0,a.view.S.len/2),a.foeView?.group.position.set(kn.foe,0,a.foeView.S.len/2);let o=()=>{if(fe===a){try{_S()}catch{}a.loading=!1,yn.classList.remove("wait"),rl=performance.now()}};Promise.race([cn.compileAsync(Te.scene,Bt),new Promise(l=>setTimeout(l,12e3))]).then(o,o),Ge(),Rf(),Gn.start({rival:i?.id??"school"})}function eS(i){if(!wf){let t=document.createElement("canvas");t.width=128,t.height=256;let e=t.getContext("2d");e.filter="blur(7px)";for(let n of[40,88]){let s=e.createRadialGradient(n,235,4,n,150,150);s.addColorStop(0,"rgba(255,240,205,.75)"),s.addColorStop(.5,"rgba(255,235,195,.22)"),s.addColorStop(1,"rgba(255,230,190,0)"),e.fillStyle=s,e.beginPath(),e.moveTo(n-9,250),e.lineTo(n-50,0),e.lineTo(n+50,0),e.lineTo(n+9,250),e.fill()}wf=new In(t)}{let t=new qt(new Ne(5.2,13),new Se({map:wf,transparent:!0,blending:Is,depthWrite:!1,opacity:.5*Te.S.night}));t.rotation.x=-Math.PI/2,t.position.set(0,.035,-i.S.len/2-6.3),t.renderOrder=3,i.group.add(t)}i.lights(!0),i.flares=[];for(let[t,e,n]of[[-1,"#fff0d0",1.5],[1,"#ff3018",.7]])for(let s of[-1,1]){let r=new ir(new Ss({map:E0(),color:e,blending:Is,transparent:!0,depthWrite:!1,opacity:.5*Te.S.night}));r.scale.setScalar(n);{let a=t<0?i.S.lampF:i.S.lampR;r.position.set(s*a[0],a[1],t*(i.S.len/2-.02))}r.userData={k:t,o:.55*Te.S.night},r.renderOrder=5,i.body.add(r),i.flares.push(r)}}function tu(){if(fe){fe.snd?.stop(),fe.foeSnd?.stop();for(let i of[fe.view,fe.foeView])i&&(Te.scene.remove(i.group),i.dispose());fe=null,Ve=!1,Ut("#coach").className="off",Ut("#rot").className=""}}function el(i){i===Ve||!fe||(Ve=i,Ba(),jo(i),i?Gn.pause():Gn.resume(),gs.innerHTML=i?`<div class="modal"><div><h2>${Y("pause")}</h2>${en("resume",Y("resume"),"go")}${en("restart",Y("restart"))}${en(fe.r?"garage":"skip",Y(fe.r?"quit":"skip"))}<p class="note">${Y(Er?"touchHelp":"keys")}</p></div></div>`:"")}function ci(i,t="",e="",n=1.3){let s=Ut("#msg");if(s.textContent=Y(i),e){let r=document.createElement("small");r.textContent=e.length<12&&Y(e)!==e?Y(e):Y(e),s.append(r)}s.className="on "+t,eu=n}function Rf(){let i=fe,t=Ut("#coach"),e="",n="";i.school!==null?(e=Y("s"+(i.school+1)),n=Y("s"+(i.school+1)+"d")):i.phase==="stage"&&!i.me.gear?e=Y(rt.auto?"stageAuto":"stage"):(i.phase==="tree"||i.phase==="stage"&&i.me.gear)&&(e=Y("ready")),i.me&&!i.me.running&&!i.over&&(e=Y("stall"),n=Y("stallHelp"));let s=e+n;i.ck!==s&&(i.ck=s,t.className=e?"":"off",t.firstElementChild.textContent=e,t.lastElementChild.textContent=n)}function nS(i,t){let e=i.me;for(let n of e.drain())n.type==="gear"?(He.shift(),n.from&&n.to>n.from&&(i.pendingShift={from:n.from,to:n.to,rpm:i.preRpm})):n.type==="neutral"?He.shift():n.type==="grind"?(He.grind(),ci("grind","bad"),i.shifts.push(0),navigator.vibrate?.(120)):n.type==="stuck"?(He.bad(),ci("stuck","bad")):n.type==="stall"?(He.stall(),i.stalls++,ci("stall","bad","stallHelp",2.2),navigator.vibrate?.(200),i.school!==null&&i.school>1&&i.school<7&&(i.school=1)):n.type==="started"?ci("started","good"):n.type==="blocked"&&eu<=0?(He.bad(),ci("blocked","bad")):n.type==="burn"?(i.burned=!0,vn>i.heatWarn&&(i.heatWarn=vn+3,ci("burn","bad"))):n.type==="overrev"&&vn>(i.orWarn||0)&&(i.orWarn=vn+2,ci("overrev","bad"));if(Ht.clutch>.3&&!i.wasC&&(i.wasC=!0,i.preRpm=e.rpm,i.cT=0),i.wasC&&(i.cT+=t),Ht.clutch<.3){if(i.wasC&&i.pendingShift&&e.running){let n=i.pendingShift.rpm/e.s.shiftRpm,s=n>.93&&n<=1.045&&i.cT<1?2:n<.82?0:1;i.shifts.push(s),ci(s===2?"perfect":n<.93?"early":n>1.045?"late":"good",s===2?"good":"sun",`${_i(i.cT)} ${Y("s")}`,.9),s===2&&He.green()}i.pendingShift=null,i.wasC=!1}!e.running&&Ht.key+jn.has("KeyR")&&vn>(i.ckT||0)&&Ht.clutch>.6&&(i.ckT=vn+.11,He.crank())}function iS(i,t){if(i.over)return;let e=i.me,n=e.rpm>e.s.shiftRpm*.93,s=i.school,r=[rt.auto||Ht.clutch>.9,e.gear===1,e.rpm>2500&&e.rpm<4600,e.v>4&&Ht.clutch<.2,n,e.gear===2&&Ht.clutch<.3,e.gear===3&&Ht.clutch<.3][s];if(s===7){(i.end=(i.end||0)+t)>2.2&&sS();return}if(e.x>i.dist){i.school=7;return}e.running&&(i.hold=r?(i.hold||0)+t:0,i.hold>[.35,.05,.5,.1,.02,.1,.1][s]&&(i.school++,i.hold=0,He.lamp()))}function sS(){fe.over=!0,yn.classList.add("end"),rt.school=!0,Hn(),Gn.gameOver({}),gs.innerHTML=`<div class="res"><h2 class="win">${Y("s8")}</h2><p style="margin-top:.6rem">${Y("s8d")}</p><div class="foot">${en("school",Y("again"))}${en("garage",Y("toCareer"),"go")}</div></div>`}function rS(i,t){let e=i.me;tS(t),(i.phase==="fin"||i.school===7)&&(i.input.throttle=0,i.input.clutch=1,i.input.brake=!0);for(let n=0,s=Math.round(t/Bs);n<s;n++){if(e.step(i.input),i.foe){let r=i.foe.x>i.dist?{throttle:0,clutch:1,brake:i.foe.x>i.dist+40}:i.ai.step(i.phase==="run"||i.phase==="fin");i.foe.step(r)}i.phase==="run"&&(i.clock+=Bs,i.react===null&&e.x>.15&&(i.react=i.clock),i.foe&&i.foeT===null&&i.foe.x>=i.dist&&(i.foeT=i.clock),i.myT===null&&e.x>=i.dist&&(i.myT=i.clock,i.trap=e.kmh))}if(i.foe?.drain(),i.t+=t,nS(i,t),i.school!==null){i.clock=0,iS(i,t),Rf();return}if(i.phase==="stage")e.gear===1&&e.running&&e.v<.1&&(rt.auto||Ht.clutch>.5)?(i.phase="tree",i.t=0,i.lamp=0,i.wait=2.5+Math.random()*.8):e.x>.4&&Q0(i);else if(i.phase==="tree"){let n=Math.min(3,Math.floor(i.t/.75));n!==i.lamp&&(i.lamp=n,Te.setLights(n),n&&He.lamp()),e.x>.4?Q0(i):i.t>i.wait&&(i.phase="run",i.clock=0,Te.setLights(4),He.green(),ci("go","good","",.8))}else if(i.phase==="run")if(i.myT!==null){i.phase="fin",i.t=0;let n=i.foeT===null;ci(n?"win":"lose",n?"good":"bad","",2),n?He.win():He.lose()}else i.foeT!==null&&i.clock>i.foeT+25&&(i.phase="fin",i.t=0,ci("lose","bad"));else i.phase==="fin"&&i.t>2.1&&!i.over&&aS(i);Rf()}function Q0(i){if(He.bad(),i.fouls++){ci("falseStart2","bad","",2),i.phase="fin",i.t=0,i.dq=!0;return}ci("falseStart","bad","",2),i.phase="stage",i.me.reset(),Ht.clutch=0,i.foe.reset(),i.ai=new Ea(i.foe,i.r.skill),Te.setLights(0)}function aS(i){i.over=!0,yn.classList.add("end");let t=i.r,e=!i.dq&&i.myT!==null&&(i.foeT===null||i.myT<i.foeT),n=!rt.beaten.includes(t.id),s=i.shifts.filter(p=>p===2).length,r=al(rt.cur,Kn().parts,Kn().tune,Kn().health,t.dist,.8),a=i.dq?0:nf(t,e,n)*(1+(e?s*.03:0))*(rt.auto?.7:1);a=Math.round(a/50)*50,rt.cash+=a;let o=Kn().health;for(let p of["engine","gearbox","clutch"])o[p]=Math.max(.3,o[p]-Math.min(.35,i.me.damage[p]));e&&n&&rt.beaten.push(t.id);let l=rt.cur+t.dist;i.myT&&!i.dq&&(!rt.best[l]||i.myT<rt.best[l])&&(rt.best[l]=+i.myT.toFixed(3)),Hn();let c=rt.beaten.length===Ji.length;Gn.gameOver(e?{score:rt.beaten.length}:{}),a&&setTimeout(He.cash,300);let h=i.stalls?"tipStall":i.burned?"tipHeat":!e&&i.shifts.length&&s<i.shifts.length/2?"tipShift":!e&&!i.dq&&i.myT<r+.6?"tipPower":"",d=i.myT!==null&&i.foeT!==null?_i(Math.abs(i.myT-i.foeT)):null,f=(p,y)=>`<tr><td>${p}</td><td>${y}</td></tr>`,u=su();gs.innerHTML=`<div class="res"><h2 class="${e?"win":"lose"}">${Y(e?"win":"lose")}</h2>${e&&n&&t.boss?`<p><b>${c?Y("champion"):`${Y("leagueUp")}: ${Y(Zi[t.league].id)}`}</b></p>`:""}<table class="tab" style="margin-top:.8rem">${i.myT?f(Y("time"),_i(i.myT,3)+" "+Y("s")):""}${d?f(Y("gap"),d+" "+Y("s")):""}${i.myT?f(Y("react"),_i(i.react??0,3)+" "+Y("s"))+f(Y("trap"),Math.round(i.trap)+" "+Y("kmh"))+f(Y("shifts"),`${s} / ${i.shifts.length}`)+f(Y("best"),_i(rt.best[l],3)+" "+Y("s")):""}${f(Y("earned"),Hs(a))}</table>${h?`<div class="tip">${Y(h)}</div>`:""}<div class="foot">${en("garage",Y("garage"))}${en("restart",Y("again"),e&&n&&u?"":"go")}${e&&u&&Lf(u)?en("next",Y("next"),n?"go":""):""}</div></div>`}function mg(i){let t=tg.canvas,e=t.width/2,n=tg,s=Math.ceil((i.s.redline+500)/1e3)*1e3,r=l=>Math.PI*(.75+1.5*(l/s));Ef+=(i.rpm-Ef)*.5,n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e*2,e*2),n.translate(e,e),n.fillStyle="#f7f1e2",n.beginPath(),n.arc(0,0,e*.97,0,7),n.fill(),n.lineWidth=e*.05,n.strokeStyle="#1b1a17",n.stroke();let a=(l,c,h,d=.1,f=.84)=>{n.beginPath(),n.arc(0,0,e*f,r(l),r(c)),n.lineWidth=e*d,n.strokeStyle=h,n.stroke()};a(i.s.redline*.99,s,"#d8321f"),a(i.s.shiftRpm*.93,Math.min(i.s.shiftRpm*1.045,i.s.redline*.99),"#19a05f"),i.v<3&&a(2500,4e3,"#f5b51b",.05,.79),n.fillStyle="#1b1a17",n.strokeStyle="#1b1a17",n.textAlign="center",n.textBaseline="middle";for(let l=0;l<=s;l+=500){let c=r(l),h=l%1e3===0,d=Math.cos(c),f=Math.sin(c);n.lineWidth=e*(h?.028:.014),n.beginPath(),n.moveTo(d*e*.89,f*e*.89),n.lineTo(d*e*(h?.77:.82),f*e*(h?.77:.82)),n.stroke(),h&&(n.font=`700 ${e*.145}px "Unbounded Variable"`,n.fillText(l/1e3,d*e*.63,f*e*.63))}n.font=`800 ${e*.3}px "Unbounded Variable"`,n.fillText(Math.round(i.kmh),0,e*.5),n.font=`600 ${e*.1}px "Golos Text Variable"`,n.fillText(Y("kmh"),0,e*.72);let o=r(Math.min(Ef,s));n.save(),n.rotate(o),n.fillStyle="#d8321f",n.beginPath(),n.moveTo(-e*.16,-e*.028),n.lineTo(e*.8,-e*.01),n.lineTo(e*.8,e*.01),n.lineTo(-e*.16,e*.028),n.fill(),n.restore(),n.fillStyle="#1b1a17",n.beginPath(),n.arc(0,0,e*.19,0,7),n.fill(),n.fillStyle=i.lever?"#f5b51b":"#fff",n.font=`800 ${e*.22}px "Unbounded Variable"`,n.fillText(i.sign??(i.gear||"N"),0,e*.012)}function nu(i){if(i){let a=fe.me.s.ratios.length,o=a>4?3:2;Xs.innerHTML=`<svg viewBox="0 0 70 68"><rect x="0" y="0" width="70" height="68" rx="7" fill="#10181ab8"/><g stroke="#8c9699" stroke-width="5" stroke-linecap="round"><path d="M12 34H58"/>${[0,1,2].slice(0,o).map(l=>`<path d="M${12+l*23} 12V${l*2+2<=a?56:34}"/>`).join("")}</g><circle class="knob" r="10" fill="#d8321f" stroke="#fff" stroke-width="1.5"/>${Array.from({length:a},(l,c)=>{let[h,d]=j0(c+1);return`<text x="${h}" y="${d}">${c+1}</text>`}).join("")}</svg>`}let t=fe.me,e=t.lever?t.lever.to:t.gear,n=Xs.querySelector(".knob"),[s,r]=j0(e);(nu.g!==e||i)&&(nu.g=e,n.setAttribute("cx",s),n.setAttribute("cy",r))}function oS(i){let t=i.me;mg(t),nu(),Ut("#pc").style.setProperty("--p",Ht.clutch),Ut("#pg").style.setProperty("--p",Ht.gas),document.querySelector("#track .me").style.left=ln(t.x/i.dist,0,1)*100+"%",i.foe&&(document.querySelector("#track .foe").style.left=ln(i.foe.x/i.dist,0,1)*100+"%"),Ut("#clock").textContent=i.school!==null?"":_i(i.myT??i.clock,2);let e=Ut("#heat i");e.style.width=ln(t.temp,0,1)*100+"%",e.style.background=t.temp>.75?"#ff4b33":"",il.hidden=t.running||i.over,Ut("#rot").className=i.intro<4.2&&!i.over?"on":""}function eg(i,t,e,n,s){let r=-t.x,a=s.S,o=a.len,l=t.s.drive==="R",c=r+(l?a.axle[1]:a.axle[0]),h=a.w/2-a.tw,d=e>0?"m":"f";for(let u of[-1,1])t.spin>.12&&Math.random()<n*46*t.spin&&En.emit(e+u*h,.16,c+.3,{vz:1.8+t.v*.3,a:.2+.42*t.spin,s:.42,d:1.9,g:4.2,w:1.5}),Fa.mark(d+u,e+u*h,c,a.tw*.42,t.v>.3?Math.min(.75,t.spin*1.1):0);t.temp>.8&&Math.random()<n*22&&En.emit(e,.3,r+1,{c:"#77777c",a:.5,s:.35});let f=[e+a.w*.28,.3,r+o+.05];if(t.running&&t.v<6&&Math.random()<n*9&&En.emit(...f,{a:.1+.12*t.thr,s:.14,vz:1.4,d:.9,w:.3}),t.lever&&!s.wasL)for(let u=0;u<4;u++)En.emit(...f,{c:"#5b5b60",a:.34,s:.16,vz:1.2+t.v*.55+u*.5,d:.7,w:.5});s.wasL=!!t.lever,Dt.haze&&t.v>14&&Math.random()<n*t.v*.32&&En.emit(e+(Math.random()<.5?-1:1)*(a.w/2+.1),.06,r+o,{c:"#a89a80",a:.1+t.v*.0022,s:.4,vz:t.v*.35,d:1.3,g:5,w:1.6})}function cS(i,t,e,n,s,r,a){let o=lS[Kh],l=e+r/2,c=kn.me,h=50,d=!1,f=14,u=.17,p=n.spin*.018+(s/70)**2*.022;if(Yh=!1,i.intro<4.2&&(i.intro+=t*(Ht.gas>.1||Ht.clutch>.3||n.gear||i.phase!=="stage"?5:1)),i.phase==="fin")if(u=0,p=0,i.finA=(i.finA??0)+t,!(i.myT!==null&&i.finA>.12))Dn.copy(pe.p),Gs.set(c,.7,l),f=30;else if(i.finA<1.25)Dn.set(5,.85,-i.dist-13),Gs.set(c*.6,.75,l),d=pe.key!=="line",pe.key="line",h=ln(1500/(Math.abs(l-Dn.z)+20),26,58),f=40;else{d=pe.key!=="orbit",pe.key="orbit";let w=i.finA-1.25,R=a?-.22-Math.min(w*.05,.4):-2.62+Math.min(w,14)*.012,E=a?5.5:7;Dn.set(ln(c-Math.sin(R)*E,-4.9,5.2),a?.85+Math.min(1,w*.1):1.9,l-Math.cos(R)*E),Gs.set(c,.62,l),h=40,f=22}else if(i.intro<4.2&&o!=="x"){let _=ig(ln(i.intro/2.6,0,1)),S=ig(ln((i.intro-2.6)/1.6,0,1));d=i.intro<=t*6&&pe.key!=="intro",pe.key="intro";let w=i.foe?-3.9+_*8.4:4.6;if(Dn.set(w,.75+_*.75,e-4.6+_*1.2),Gs.set(i.foe?-1.6+_*3:c,.72,e+1.2),h=40+S*10,sg(Pa,ng,o==="cine"?"chase":o,e,l,n,s,r),S>0){let R=Math.atan2(Dn.x-c,Dn.z-l),E=Math.atan2(Pa.x-c,Pa.z-l),x=Math.hypot(Dn.x-c,Dn.z-l),v=Math.hypot(Pa.x-c,Pa.z-l),M=E-R;M>0&&(M-=6.2832),M<-6.2832&&(M+=6.2832),Math.abs(M)>Math.PI&&(M+=M<0?6.2832:-6.2832);let b=R+M*S,C=x+(v-x)*S;Dn.set(ln(c+Math.sin(b)*C,-5,5.2),Dn.y+(Pa.y-Dn.y)*S,l+Math.cos(b)*C),Gs.lerp(ng,S)}u=.17*S,f=30}else{let _=pe.key;pe.key=o,h=sg(Dn,Gs,o,e,l,n,s,r),Yh=o==="hood",o==="cine"?(d=pe.shot!==pe.was,pe.was=pe.shot,u=.06,f=30,p*=.6):o==="side"?(u=.08,f=9):o==="hood"&&(f=60),_!==o&&_!=="intro"&&(d=!0)}let y=e-(pe.z??e),g=pe.key==="line"||pe.key==="cine"&&pe.fixed;pe.z=e,Math.abs(y)>6&&(d=!0),g||(pe.p.z+=y),pe.l.z+=y,d||Ve?(pe.p.copy(Dn),pe.l.copy(Gs)):(pe.p.lerp(Dn,1-Math.exp(-t*f)),pe.l.lerp(Gs,1-Math.exp(-t*(f+6)))),g&&pe.p.copy(Dn),pe.vy=d?u:(pe.vy??u)+(u-(pe.vy??u))*(1-Math.exp(-t*8)),fg=pe.vy;let m=(_,S)=>Math.sin(vn*_)*.6+Math.sin(vn*S+1.7)*.4;return Bt.position.copy(pe.p),Ve||(Bt.position.x+=m(47,71)*p,Bt.position.y=Math.max(.25,Bt.position.y+m(59,83)*p)),Bt.lookAt(pe.l),Yh&&(Bt.rotation.z+=i.view.body.rotation.z),pe.f=d?h:(pe.f??h)+(h-(pe.f??h))*(1-Math.exp(-t*9))}function sg(i,t,e,n,s,r,a,o){let l=kn.me,c=Math.min(16,a*.26),h=Math.min(1,a/45);if(pe.fixed=!1,e==="hood")return i.set(l,1.12+fe.view.body.rotation.x*1.6,n+o*.2),t.set(l*.8,.9+fe.view.body.rotation.x*12,n-30),62+c;if(e==="far")return i.set(l+.35,3.4,n+o+7.4+r.a*.05),t.set(l-1.35,.75,n-9),50+c;if(e==="side")return i.set(5.35,1,s-1.9-h*.7),t.set(l-1.1,.72,s-.5+h*.3),66+c*.4;if(e==="cine"){let d=Math.floor((r.x+12)/58),f=d%4;if(pe.shot=d,r.x<14)return i.set(l+2.5,.55,n+o+2.3),t.set(l-.9,.85,n-4),52+c;if(f===0||f===2){pe.fixed=!0;let u=f?-1:1,p=-(d*58-12+40);return i.set(u*5.2,f?2.6:.7,p),t.set(l*.8,.7,s),ln(1150/(Math.abs(s-p)+14),22,62)}return f===1?(i.set(l+1.9,.5,n+o+2.1),t.set(l-.7,.8,n-6),56+c):(i.set(.05,1.25,n-5.4),t.set(l-.5,.7,n+3),46+c*.6)}return i.set(l+.4,1.85-h*.25,n+o+4.5-h*.7+r.a*.06),t.set(l-1.3,.78,n-9),50+c}function xg(){if($h)return;if(!te.cars[rt.cur]){Pi(rt.cur).then(xg,()=>{});return}$h=!0;let i=Ut(".step.city b");i&&(i.textContent=Y("loading")+"\u2026"),W0().then(t=>{if($h=!1,de==="race"||de==="city")return;Di(),Ca(rt.sound),(!ms||rg!==Dt.key)&&(ms?.dispose(),ms=new kh(cn,t),rg=Dt.key),tu();let e=new Wh(ms,iu(),rt.cur,Kn().color,Pf),n=Qe={d:e,c:ms,cam:0,t:0,loading:!0,gas:0,br:0,snd:new Ra(e.car.s.cyl,1,0),place:""};de="city";{let r=ms.J.adr.find(a=>String(a[5])===new URLSearchParams(location.search).get("dom"));if(r){let a=e.paths.map(l=>l.near(r[0],r[1])),o=a[0][1]<a[1][1]?0:1;e.put(o,ln(a[o][0]-150,20,e.paths[o].len-40))}}Ve=!1,Ba(),En.clear(),Fa.clear(),ms.scene.add(En.group),En.tint.set("#fff"),yn.classList.remove("end"),yn.classList.add("wait"),Ut("#wait").textContent=Y("loading")+"\u2026",Ut("#pg b").textContent=Y("gas"),Ut("#pb b").textContent=Y("brk"),Ut("#msg").className="",Ut("#coach").className="off",Ut("#rot").textContent=Y("rotate"),Er&&yn.classList.add("touch"),Ge(),fS(n);let s=()=>{Qe===n&&(e.traffic.warm(()=>{for(let r of n.c.chunks)r[0].visible=Math.hypot(r[1]-e.x,r[2]-e.z)<700;cn.render(n.c.scene,Bt)}),n.loading=!1,yn.classList.remove("wait"),rl=performance.now(),n.tip=9,Ut("#coach").className="",Ut("#coach").firstElementChild.textContent=Y("city"),Ut("#coach").lastElementChild.textContent=Y(Er?"cityTouch":"cityKeys"))};e.frame(.016,0),e.camera(Bt,.016,"chase"),ms.update(Bt,0),e.npc(Bt,.016,0),Promise.race([cn.compileAsync(ms.scene,Bt),new Promise(r=>setTimeout(r,12e3))]).then(s,s),Gn.start({rival:"city"})},()=>{$h=!1,Ge()})}function uS(){Qe&&(Qe.snd.stop(),He.squeal(0),Qe.d.dispose(),Qe.c.scene.remove(En.group),nl="",Te?.scene.remove(En.group,Fa.group),Qe=null,Ve=!1,yn.classList.remove("city"),Ut("#rot").className="",Ut("#coach").className="off")}function sl(i){!Qe||i===Ve||(Ve=i,Ba(),jo(i),i?Gn.pause():Gn.resume(),gs.innerHTML=i?`<div class="modal"><div><h2>${Y("pause")}</h2>${en("cityResume",Y("resume"),"go")}${en("garage",Y("quit"))}<p class="note">${Y(Er?"cityTouch":"cityKeys")}</p>${dS()}<p class="note">${Y("osm")}</p></div></div>`:"")}function dS(){let i=Qe.c.house(Qe.d.x,Qe.d.z);return i?`<p class="note house">${Y("nearHouse")}: <b>${i.no?Y("house")+" "+ag(i.no):Y("noNumber")}</b>${i.st?", "+ag(i.st):""}<br>${Y("code")}: ${i.id}</p>`:""}function fS(i){let t=document.createElement("canvas"),e=.5,n=-2600,s=-1250;t.width=5e3*e,t.height=3100*e;let r=t.getContext("2d");r.lineCap=r.lineJoin="round";for(let[o,l]of[[30,"#0d1214"],[20,"#f2ead8"]])for(let c of i.d.paths)r.lineWidth=o*e,r.strokeStyle=l,r.beginPath(),c.p.forEach((h,d)=>d?r.lineTo((h[0]-n)*e,(h[1]-s)*e):r.moveTo((h[0]-n)*e,(h[1]-s)*e)),r.stroke();_g={c:t,k:e,x0:n,z0:s};let a=Ut("#map");a.width=a.height=220}function mS(i){let t=i.d,e=t.car;e.sign=t.rev?"R":void 0;let n=e.v;t.rv&&(e.v=t.rv),mg(e),e.v=n,Ut("#pg").style.setProperty("--p",i.gas),Ut("#pb").style.setProperty("--p",i.br);let s=Ut("#map").getContext("2d"),r=_g;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,220,220),s.save(),s.beginPath(),s.arc(110,110,106,0,7),s.fillStyle="#26332fe0",s.fill(),s.clip(),s.translate(110,130),s.rotate(t.th),s.scale(1.3,1.3),s.drawImage(r.c,-(t.x-r.x0)*r.k,-(t.z-r.z0)*r.k),s.fillStyle="#7fd0ff";for(let l of t.traffic.l)l.dead||s.fillRect((l.x-t.x)*r.k-2,(l.z-t.z)*r.k-2,4,4);s.restore(),s.fillStyle="#d8321f",s.strokeStyle="#fff",s.lineWidth=2.5,s.beginPath(),s.moveTo(110,117),s.lineTo(120,142),s.lineTo(110,136),s.lineTo(100,142),s.closePath(),s.fill(),s.stroke();let a=pS.find(l=>Math.hypot(l[1]-t.x,l[2]-t.z)<l[3]),o=a?Y(a[0]):"Abdulla Qodiriy ko\u02BBchasi";o!==i.place&&(i.place=o,Ut("#place").textContent=o),Ut("#rot").className=i.t<5?"on":""}function gS(i,t){let e=i.d;if(!Ve){let r=(...c)=>c.some(h=>jn.has(h)),a=Math.max(r("KeyW","ArrowUp")?1:0,Ht.gasT),o=Math.max(r("KeyS","ArrowDown")?1:0,Ht.brT||0);i.gas+=ln(a-i.gas,-t*9,t*5),i.br+=ln(o-i.br,-t*12,t*9);let l={gas:i.gas,brake:i.br,steer:(r("KeyD","ArrowRight")||Ht.sr?1:0)-(r("KeyA","ArrowLeft")||Ht.sl?1:0),hand:r("Space")};for(i.bot&&i.bot(l,e),wr=Math.min(wr+t,.1);wr>=.004;)e.step(.004,l,i.t),wr-=.004;i.t+=t,e.frame(t,i.t);for(let c of e.ev)c==="gear"&&He.shift();if(e.ev.length=0,i.snd.update(e.car),e.crash>1.2&&i.t>(i.cr??0)&&(i.cr=i.t+.35,i.hits=(i.hits??0)+1,He.crash(ln(e.crash/14,.15,1)),e.crash>5&&navigator.vibrate?.(Math.min(160,e.crash*12))),e.crash=0,He.squeal(e.squeal),e.traffic.honk&&(e.traffic.honk=!1,i.t>(i.hk??0)&&(i.hk=i.t+4,He.horn())),e.squeal>.3&&Math.random()<t*40)for(let c of[-1,1]){let h=Math.sin(e.th),d=Math.cos(e.th);En.emit(e.x+h*1.2+d*c*.65,e.y+.15,e.z+d*1.2-h*c*.65,{vz:d*1.5,a:.22*e.squeal,s:.4,d:1.2})}En.update(t),i.tip>0&&(i.tip-=t*(Math.abs(e.vel)>3?2:1))<=0&&(Ut("#coach").className="off"),mS(i)}let n=hS[i.cam],s=e.camera(Bt,Ve?0:t,n,wn<Mn);Bt.setViewOffset(wn,Mn,0,(wn<Mn?.1:n==="hood"?0:.1)*Mn,wn,Mn),Math.abs(Bt.fov-s)>.02&&(Bt.fov=s),Jn&&(Bt.clearViewOffset(),Bt.position.set(...Jn.p),Bt.lookAt(...Jn.l),Bt.fov=Jn.f),Bt.updateProjectionMatrix(),e.npc(Bt,Ve?0:t,i.t),e.view.group.visible=n!=="hood"||!!Jn,i.c.update(Bt,i.t),cn.toneMappingExposure=i.c.S.exp,cn.render(i.c.scene,Bt)}function xS(i){let t=de==="garage"?xs:de,e=og[t]??og.title,n=tn,s=n.view?.S.len??4,r=wn<Mn;n.k!==t&&(n.k=t,n.to=1,n.hold=0,n.sway=0);let a=1-Math.exp(-i*2.6);if(Oa===null&&!(n.hold>vn)){n.sway=(n.sway??0)+i;let p=e[0]+Math.sin(n.sway*.16)*.5-n.angle;p=Math.atan2(Math.sin(p),Math.cos(p)),n.angle+=p*a,n.h+=(e[1]-n.h)*a,n.zoom+=(e[2]-n.zoom)*a}let o=(3.1+s*.72)*n.zoom*(r?1.45:1.1),l=n.angle,c=r?0:de==="title"?-.2:.235,h=r?de==="title"?.12:.2:-.02;n.vx=(n.vx??c)+(c-(n.vx??c))*a*1.5,n.vy=(n.vy??h)+(h-(n.vy??h))*a*1.5;let d=Math.sin(l)*o,f=-Math.cos(l)*o,u=Math.min(1,(Uh[0]-.4)/Math.abs(d),(Uh[2]-.4)/Math.abs(f));Bt.fov=ln(2*Math.atan(Math.tan((r?31:19)*Math.PI/180)*(1+(1-u)*.75)/u)*180/Math.PI,20,r?88:70),Bt.setViewOffset(wn,Mn,wn*n.vx,Mn*n.vy,wn,Mn),Bt.position.set(-d*u,n.h,-f*u),Bt.lookAt(0,e[3],0),Bt.updateProjectionMatrix()}function _S(){Te.scene.traverse(i=>{for(let t of[i.material].flat())if(t)for(let e of["map","lightMap","normalMap","aoMap","emissiveMap"])t[e]?.image&&cn.initTexture(t[e])}),Te.update(Bt,-1,vn,"wait"),cn.render(Te.scene,Bt)}function vg(i){requestAnimationFrame(vg);let t=Math.max(0,Math.min(.1,(i-rl)/1e3));if(rl=i,vn+=t,de==="race"&&fe?.loading||de==="city"&&(!Qe||Qe.loading))return;if(de==="race"&&fe){let n=fe;if(!Ve){for(wr+=t;wr>=.004;)if(rS(n,.004),wr-=.004,!fe)return;eu-=t,eu<=0&&Ut("#msg").classList.remove("on"),n.view.group.position.set(kn.me,0,n.view.S.len/2-n.me.x),n.me.lugging=n.me.gear&&Ht.clutch<.3&&n.me.rpm<1300&&n.me.running?1:0,n.view.update(n.me,t,vn,n.phase==="fin"&&n.me.v>.3?1:0),n.snd.update(n.me),eg(n,n.me,kn.me,t,n.view),n.foe&&(n.foeView.group.position.set(kn.foe,0,n.foeView.S.len/2-n.foe.x),n.foeView.update(n.foe,t,vn,n.foe.x>n.dist+40&&n.foe.v>.3?1:0),n.foeSnd.vol=.4/(1+Math.abs(n.foe.x-n.me.x)*.06),n.foeSnd.update(n.foe),eg(n,n.foe,kn.foe,t,n.foeView)),En.update(t),oS(n)}let s=-n.me.x,r=n.me,a=r.v,o=n.view.S.len,l=n.myT!==null&&(n.foeT===null||n.myT<n.foeT)&&!n.dq;n.view.sunShade(Te.S.night>.6?0:Te.sunAt(kn.me,s)),n.foeView&&n.foeView.sunShade(Te.S.night>.6?0:Te.sunAt(kn.foe,-n.foe.x));let c=cS(n,Ve?0:t,s,r,a,o,l),h=wn<Mn;Bt.setViewOffset(wn,Mn,n.over&&!h?wn*.2:0,(fg+(h?n.over?.22:.1:0))*Mn,wn,Mn);let d=c+(wn<Mn?24:0);Math.abs(Bt.fov-d)>.02&&(Bt.fov=d,Bt.updateProjectionMatrix()),Jn&&(Bt.clearViewOffset(),Bt.position.set(...Jn.p),Bt.lookAt(...Jn.l),Bt.fov=Jn.f,Bt.updateProjectionMatrix()),n.view.body.visible=!Yh;for(let u of[n.view,n.foeView])if(u?.flares)for(let p of u.flares){let y=(Bt.position.z-(u.group.position.z+p.position.z))*p.userData.k,g=Math.hypot(Bt.position.x-u.group.position.x,y)||1;p.material.opacity=p.userData.o*ln(y/g,0,1)**2}if(n.foeView){let u=Math.abs(Bt.position.z-n.foeView.group.position.z),p=Dt.carLod,y=Dt.key==="high"?24:13;n.foeView.setLod(u<9?p:u>y?2:u>11&&n.foeView.lodK!==2||u<y-2&&n.foeView.lodK===2?1:n.foeView.lodK)}let f=n.phase==="fin"?l?"win":"lose":n.phase==="run"?n.clock<3.5?"start":"run":"wait";Te.update(Bt,s-1,vn,f,t),cn.toneMappingExposure=Te.S.exp,cn.render(Te.scene,Bt)}else de==="city"?gS(Qe,t):(xS(t),Jn&&(Bt.clearViewOffset(),Bt.position.set(...Jn.p),Bt.lookAt(...Jn.l),Bt.fov=Jn.f,Bt.updateProjectionMatrix()),tn.update(Bt,vn,t),cn.toneMappingExposure=1.75,cn.render(tn.scene,Bt));if(document.hidden||window.__g?.noAdapt||vn<5){Da=0;return}if(Sr+=(t-Sr)*.04,Sr<.0192){Da=Math.max(0,Da-t);return}if((Da+=t)<2)return;Da=0;let e=Er?Na()*.62:Math.min(Na(),Math.max(Na()*.62,.93));if(Jh.length===2&&Sr>Jh[0]*.93){Vs=Na(),Cf=!0,Tr();return}!Cf&&Vs>e+.01&&(Jh.push(Sr),Vs=Math.max(e,Vs*.88),Sr=.0167,Tr())}var Ut,ln,gs,yn,Gn,If,rt,fe,Qe,Ve,lg,Hn,Hb,Er,cn,Bt,Na,Vs,wn,Mn,bf,tn,En,Fa,de,xs,Te,nl,vn,Ua,br,Kh,Kn,iu,Sf,al,Gb,Pf,K0,su,Lf,en,Vb,Jb,La,hg,Ws,jh,dg,Tf,Oa,fg,Yh,jn,Ht,jb,Qb,Ba,il,Xs,Qh,Af,j0,qh,wf,eu,Jn,tg,Ef,lS,pe,gg,Pa,ng,ig,ms,rg,$h,hS,ag,_g,pS,og,Jh,Cf,rl,wr,Da,Sr,Dn,Gs,yg=Ye(()=>{On();Rh();b0();lf();R0();rf();Ci();Yi();Fh();B0();X0();Y0();zh();J0();Ut=i=>document.querySelector(i),ln=(i,t,e)=>Math.min(e,Math.max(t,i)),gs=Ut("#ui"),yn=Ut("#hud"),Gn=window.TezcodeSdk.createGameSdk({storageKey:"matizchi.progress",onSaveRequest:()=>Hn(),onStateChange:i=>{i==="paused"&&fe&&!fe.over&&!Ve&&el(!0),i==="paused"&&Qe&&!Ve&&sl(!0)}}),If=()=>({cash:M0,cur:"matiz",cars:{matiz:{parts:Ih(),tune:0,color:$o[0],health:{engine:1,gearbox:1,clutch:1}}},beaten:[],best:{},sound:!0,auto:!1,school:!1,lang:null,shellLang:null,gfx:null}),rt=If(),fe=null,Qe=null,Ve=!1,lg=()=>{let i=Gn.loadProgress({schemaVersion:1});i.ok&&i.data?.cars?.[i.data.cur]&&(rt={...If(),...i.data})},Hn=()=>Gn.saveProgress(rt,1);lg();Hb=()=>{let i=Gn.platformLanguage;if(rt.lang&&rt.shellLang===i)return rt.lang;let t=i??new URLSearchParams(location.search).get("lang")??navigator.language.split("-")[0];return yr.includes(t)?t:"uz"};yf(Hb());Er=matchMedia("(pointer:coarse)").matches;rt.gfx??=i0();Xd(rt.gfx);try{cn=new gh({canvas:Ut("#gl"),antialias:/[?&]debug\b.*[?&]aa=1/.test(location.search)||Er||rt.gfx==="high",stencil:!0,powerPreference:"high-performance"})}catch{throw gs.innerHTML=`<div class="title"><h1>Matizchi</h1><p>${Y("noGl")}</p></div>`,Gn.ready(),new Error("no webgl")}cn.toneMapping=Io;Bt=new Fn(50,16/9,.1,1200),Na=()=>Math.min(devicePixelRatio||1,Er?Dt.touchRatio:Dt.maxRatio),Vs=Na(),wn=0,Mn=0,bf=10;addEventListener("resize",Tr);addEventListener("orientationchange",()=>{for(let i of[120,500])setTimeout(Tr,i)});Tr();Ut("#gl").addEventListener("webglcontextlost",i=>{i.preventDefault();let t="matizchi.lost",e=()=>{try{if(Date.now()-(sessionStorage.getItem(t)||0)<3e4)return;sessionStorage.setItem(t,Date.now())}catch{return}location.reload()};document.hidden?document.addEventListener("visibilitychange",e,{once:!0}):e()});tn=new Zo(cn),En=new Lh,Fa=new Dh,de="title",xs="career",Te=null,nl="",vn=0,Ua=!1,br=null,Kh=0,Kn=()=>rt.cars[rt.cur],iu=(i=rt.cur)=>Ta(i,rt.cars[i]?.parts,rt.cars[i]?.tune,rt.cars[i]?.health),Sf=new Map,al=(i,t,e,n,s=402,r=.8)=>{let a=JSON.stringify([i,t,e,n,s,r]);return Sf.has(a)||Sf.set(a,y0(Ta(i,t,e,n),s,r).t),Sf.get(a)},Gb=i=>{let t=Kn();return al(rt.cur,t.parts,t.tune,t.health,i)},Pf="01 A 777 AA",K0="";su=()=>Ji.find(i=>!rt.beaten.includes(i.id));te.race.then(()=>pr(Zi[su()?.league??0].sky)).then(async()=>{for(let i of m0)await Pi(i)}).catch(()=>{});Lf=i=>{let t=Ji.indexOf(i);return t===0||rt.beaten.includes(Ji[t-1].id)},en=(i,t,e="",n="",s=!1)=>`<button class="btn ${e}" data-act="${i}" data-arg="${n}" ${s?"disabled":""}>${t}</button>`,Vb=()=>`<div class="langs">${yr.map(i=>`<button data-act="lang" data-arg="${i}" class="${i===Xh()?"on":""}">${i.toUpperCase()}</button>`).join("")}</div>`;Jb=()=>`<div class="f"><label>${Y("pedal")}</label><div class="seg"><button data-act="auto" data-arg="" class="${rt.auto?"":"on"}">${Y("manual")}</button><button data-act="auto" data-arg="1" class="${rt.auto?"on":""}">${Y("auto")}</button></div><p class="note">${Y("autoNote")}</p></div>
  <div class="f"><label>${Y("gfx")}</label><div class="seg">${["low","medium","high"].map(i=>`<button data-act="gfx" data-arg="${i}" class="${rt.gfx===i?"on":""}">${Y(i)}</button>`).join("")}</div><p class="note">${Y("gfxNote")}</p></div>
  <div class="f"><label>${Y("sound")}</label><div class="seg"><button data-act="sound" data-arg="1" class="${rt.sound?"on":""}">${Y("on")}</button><button data-act="sound" data-arg="" class="${rt.sound?"":"on"}">${Y("off")}</button></div></div>
  <div class="f"><label>${Y("lang")}</label><div class="seg">${yr.map(i=>`<button data-act="lang" data-arg="${i}" class="${i===Xh()?"on":""}">${{uz:"O\u02BBzbekcha",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",en:"English"}[i]}</button>`).join("")}</div></div>
  <div class="f">${en("reset",Y(Ua?"sure":"reset"),Ua?"go":"")}</div>`,La=null,hg=i=>Ta(i.car,i.parts,i.tune);Ws={garage(){uS(),tu(),br=null,de="garage",Ni(),Ge()},tab(i){xs=i,Ua=!1,br&&(br=null,Ni()),Ge()},lang(i){yf(i),rt.lang=i,rt.shellLang=Gn.platformLanguage,nl="",Hn(),Ge()},sound(i){rt.sound=!!i,Ca(rt.sound),Hn(),Ge()},gfx(i){rt.gfx=i,Xd(i),nl="",Vs=Na(),Jh=[],Cf=!1,Da=0,Sr=.016;{let t=tn;t.view?.dispose(),t.dispose(),tn=new Zo(cn)}Ni(),Tr(),Hn(),Ge()},auto(i){rt.auto=!!i,Hn(),Ge()},reset(){if(!Ua){Ua=!0,Ge();return}let i={lang:rt.lang,shellLang:rt.shellLang,sound:rt.sound,gfx:rt.gfx};rt={...If(),...i},Ua=!1,Hn(),xs="career",de="title",Ni(),Ge()},part(i){let t=Kn(),e=tf(rt.cur,i,t.parts[i]);t.parts[i]>2||e>rt.cash||(rt.cash-=e,t.parts[i]++,i==="clutch"&&(t.health.clutch=1),He.wrench(),Hn(),Ge())},look(i){br=i,Ni(i),Ge()},sit(i){rt.cur=i,br=null,Hn(),Ni(),Ge()},buycar(i){let t=zs[i];rt.cars[i]||t.price>rt.cash||(rt.cash-=t.price,rt.cars[i]={parts:Ih(),tune:0,color:$o[1],health:{engine:1,gearbox:1,clutch:1}},rt.cur=i,br=null,He.cash(),Hn(),Ni(),Ge())},final(i){Kn().tune=+i,Hn(),Ge()},color(i){Kn().color=i,tn.setColor(i),tn.view&&(tn.view.col=i),Hn(),Ge()},repair(){let i=cg();i>rt.cash||(rt.cash-=i,Kn().health={engine:1,gearbox:1,clutch:1},He.wrench(),Hn(),Ge())},rival(i){La=Ji.find(t=>t.id===i),Lf(La)&&(de="rival",Ni(La.car,La.color),Ge())},start(){Zh(La)},city(){xg()},respawn(){Qe&&!Ve&&Qe.d.respawn()},cityResume(){sl(!1)},school(){Zh(null)},pause(){if(de==="city")return sl(!Ve);de==="race"&&!fe.over&&el(!Ve)},resume(){el(!1)},restart(){el(!1),Zh(fe.r)},next(){tu(),Ws.rival(su().id)},cam(){if(de==="city"){Qe.cam=(Qe.cam+1)%3;return}Kh=(Kh+1)%5},skip(){rt.school=!0,Hn(),xs="career",Ws.garage()}};jh=new Map,dg=-1e4;document.addEventListener("pointerdown",i=>{if(i.pointerType==="mouse")return;let t=i.target.closest?.("[data-act]");t&&jh.set(i.pointerId,{b:t,x:i.clientX,y:i.clientY})});document.addEventListener("pointerup",i=>{let t=jh.get(i.pointerId);t&&(jh.delete(i.pointerId),!(Math.hypot(i.clientX-t.x,i.clientY-t.y)>24)&&(dg=performance.now(),ug(t.b)))});document.addEventListener("pointercancel",i=>jh.delete(i.pointerId));document.addEventListener("touchend",()=>{try{Di()}catch{}},{passive:!0});document.addEventListener("click",i=>{i.detail&&performance.now()-dg<700||ug(i.target.closest("[data-act]"))});for(let i of["gesturestart","dblclick"])document.addEventListener(i,t=>t.preventDefault());Tf=0,Oa=null,fg=0,Yh=!1;Ut("#gl").addEventListener("pointerdown",i=>{Oa=i.clientX,Tf=i.clientY});addEventListener("pointermove",i=>{Oa!==null&&de!=="race"&&de!=="city"&&(tn.angle+=(i.clientX-Oa)*.008,Oa=i.clientX,tn.h=ln(tn.h+(i.clientY-Tf)*.008,.35,3),Tf=i.clientY,tn.hold=vn+6)});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{Oa=null});Ut("#gl").addEventListener("wheel",i=>{de!=="race"&&de!=="city"&&(tn.zoom=ln(tn.zoom*(1+i.deltaY*8e-4),.62,1.15),tn.hold=vn+6)},{passive:!0});jn=new Set,Ht={clutchT:0,gasT:0,clutch:0,gas:0,key:!1},jb=()=>jn.has("Space")||jn.has("KeyS")||jn.has("ShiftLeft")||jn.has("ShiftRight"),Qb=()=>jn.has("KeyW")||jn.has("ArrowUp");addEventListener("keydown",i=>{if(de==="city"){if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat)return;if(i.code==="Escape")return sl(!Ve);if(Ve)return;yn.classList.remove("touch"),jn.add(i.code),Di(),i.code==="KeyC"&&Ws.cam(),i.code==="KeyR"&&Ws.respawn();return}if(de!=="race"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat))return;if(i.code==="Escape")return Ws.pause();if(Ve||fe.over)return;yn.classList.remove("touch"),jn.add(i.code),Di();let t=fe.pending??fe.me.lever?.to??fe.me.gear,e=/^(?:Digit|Numpad)(\d)$/.exec(i.code);e?tl(+e[1]):i.code==="KeyE"||i.code==="ArrowRight"?tl(t+1):i.code==="KeyQ"||i.code==="ArrowLeft"?tl(Math.max(0,t-1)):i.code==="KeyN"?tl(0):i.code==="KeyC"&&Ws.cam()});addEventListener("keyup",i=>jn.delete(i.code));Ba=()=>{jn.clear(),Ht.clutchT=Ht.gasT=Ht.brT=0,Ht.sl=Ht.sr=0,Ht.key=!1};addEventListener("blur",Ba);Df(Ut("#pc"),i=>{Ht.clutchT=i});Df(Ut("#pg"),i=>{Ht.gasT=i});Df(Ut("#pb"),i=>{Ht.brT=i});for(let i of["sl","sr"]){let t=Ut("#"+i);t.addEventListener("pointerdown",e=>{e.preventDefault(),Di(),e.pointerType!=="mouse"&&yn.classList.add("touch"),Ht[i]=1,t.setPointerCapture(e.pointerId)});for(let e of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(e,()=>{Ht[i]=0})}il=Ut("#key");il.addEventListener("pointerdown",i=>{i.preventDefault(),Di(),Ht.key=!0,il.setPointerCapture(i.pointerId)});for(let i of["pointerup","pointercancel","lostpointercapture"])il.addEventListener(i,()=>{Ht.key=!1});Xs=Ut("#gate"),Qh=null,Af=null,j0=i=>i?[12+23*(i-1>>1),i%2?12:56]:[35,34];Xs.addEventListener("pointerdown",i=>{!fe||fe.over||Ve||(i.preventDefault(),Di(),Qh=i.pointerId,Af=null,Xs.setPointerCapture(Qh),pg(i))});Xs.addEventListener("pointermove",i=>{i.pointerId===Qh&&pg(i)});for(let i of["pointerup","pointercancel"])Xs.addEventListener(i,()=>{Qh=null});for(let i of[Ut("#pc"),Ut("#pg"),il,Xs])i.addEventListener("touchstart",t=>t.preventDefault(),{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());qh=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(Ba(),Qe?sl(!0):fe&&!fe.over?el(!0):jo(!0)):Ve||jo(!1)});eu=0,Jn=null;tg=Ut("#tach").getContext("2d"),Ef=0;lS=["chase","cine","side","hood","far"],pe={p:new F,l:new F,key:"",shot:-1},gg=F,Pa=new gg,ng=new gg,ig=i=>i*i*(3-2*i);ms=null,rg="",$h=!1,hS=["chase","far","hood"];ag=i=>String(i).replace(/[<>&"]/g,""),_g=null;pS=[["p_labzak",-545,-268,240],["p_anhor",-130,-190,85],["p_rash",110,-135,90],["p_temur",878,-8,200],["p_must",1835,482,170],["p_sebzor",-1985,-830,170],["p_abay",-1375,-380,110],["p_salar",2100,1230,90]];og={title:[.72,1.25,1,.6],career:[.62,1.3,1,.6],parts:[1,.9,.9,.55],cars:[.8,1.15,1.02,.6],tune:[2.45,1.35,.94,.62],settings:[.5,1.7,1.06,.6],rival:[-.6,1,.94,.6]};Jh=[],Cf=!1,rl=performance.now(),wr=0,Da=0,Sr=.0167,Dn=new F,Gs=new F;Ni();Ge();Ca(rt.sound);Gn.autoPause(document);addEventListener("storage",()=>{fe||(lg(),de==="garage"&&(Ni(),Ge()))});document.fonts?.load('800 20px "Unbounded Variable"',"\u0424\u0424").catch(()=>{});document.fonts?.load('800 20px "Unbounded Variable"',"FM").catch(()=>{});requestAnimationFrame(i=>{rl=i,vg(i),Gn.ready()});/[?&]debug\b/.test(location.search)&&(window.__g={get ready(){return!!te.raceReady},cam:i=>{Jn=i},get S(){return rt},set S(i){rt=i},get race(){return fe},acts:Ws,inp:Ht,keys:jn,renderer:cn,get ratio(){return Vs},set ratio(i){Vs=i,Tr()},get mode(){return de},camMode:i=>{Kh=i},get world(){return Te},get town(){return Qe},rawCar:async i=>(await Pi(i),mf(i)),get garage(){return tn}})});Yi();Sa();var yS=document.querySelector("#load i"),MS=0,Nf=[Pi("matiz"),Ah(),p0(),document.fonts.load('800 20px "Unbounded Variable"',"F\u0424")];for(let i of Nf)i.then(()=>{yS.style.width=++MS/Nf.length*100+"%"},()=>{});var bS=async()=>{try{await Promise.all(Nf)}catch(i){let t=document.querySelector("#load span");throw t.innerHTML='Yuklanmadi. / \u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u043E\u0441\u044C. / Failed to load. <button onclick="location.reload()">\u21BB</button>',window.TezcodeSdk?.createGameSdk({storageKey:"matizchi.progress"}).ready(),i}te.race=Promise.all([Sh(),pr("day")]).then(()=>{te.raceReady=!0}),te.race.catch(()=>{}),await Promise.resolve().then(()=>(yg(),vS)),document.querySelector("#load").remove()};bS();})();
