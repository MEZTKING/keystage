/* Keystage ML bundle: TensorFlow.js 4.22.0 (core, converter, webgl, cpu, wasm; Apache-2.0, Google LLC) + @spotify/basic-pitch 1.0.1 (Apache-2.0). See LICENSES. */
(()=>{var o3=Object.create;var Kh=Object.defineProperty;var n3=Object.getOwnPropertyDescriptor;var s3=Object.getOwnPropertyNames;var a3=Object.getPrototypeOf,i3=Object.prototype.hasOwnProperty;var ar=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Ot=(r,t)=>{for(var e in t)Kh(r,e,{get:t[e],enumerable:!0})},p3=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of s3(t))!i3.call(r,n)&&n!==e&&Kh(r,n,{get:()=>t[n],enumerable:!(o=n3(t,n))||o.enumerable});return r};var fm=(r,t,e)=>(e=r!=null?o3(a3(r)):{},p3(t||!r||!r.__esModule?Kh(e,"default",{value:r,enumerable:!0}):e,r));var jI=ar((yJ,qI)=>{qI.exports=se;var Lr=null;try{Lr=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function se(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}se.prototype.__isLong__;Object.defineProperty(se.prototype,"__isLong__",{value:!0});function Sr(r){return(r&&r.__isLong__)===!0}se.isLong=Sr;var BI={},LI={};function op(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=LI[r],o)?o:(e=ae(r,(r|0)<0?-1:0,!0),n&&(LI[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=BI[r],o)?o:(e=ae(r,r<0?-1:0,!1),n&&(BI[r]=e),e))}se.fromInt=op;function Vr(r,t){if(isNaN(r))return t?rp:Gr;if(t){if(r<0)return rp;if(r>=WI)return KI}else{if(r<=-GI)return Cr;if(r+1>=GI)return HI}return r<0?Vr(-r,t).neg():ae(r%Cu|0,r/Cu|0,t)}se.fromNumber=Vr;function ae(r,t,e){return new se(r,t,e)}se.fromBits=ae;var bm=Math.pow;function ng(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Gr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return ng(r.substring(1),t,e).neg();for(var n=Vr(bm(e,8)),s=Gr,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+i),e);if(i<8){var u=Vr(bm(e,i));s=s.mul(u).add(Vr(p))}else s=s.mul(n),s=s.add(Vr(p))}return s.unsigned=t,s}se.fromString=ng;function uo(r,t){return typeof r=="number"?Vr(r,t):typeof r=="string"?ng(r,t):ae(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}se.fromValue=uo;var VI=65536,G3=1<<24,Cu=VI*VI,WI=Cu*Cu,GI=WI/2,zI=op(G3),Gr=op(0);se.ZERO=Gr;var rp=op(0,!0);se.UZERO=rp;var wu=op(1);se.ONE=wu;var UI=op(1,!0);se.UONE=UI;var og=op(-1);se.NEG_ONE=og;var HI=ae(-1,2147483647,!1);se.MAX_VALUE=HI;var KI=ae(-1,-1,!0);se.MAX_UNSIGNED_VALUE=KI;var Cr=ae(0,-2147483648,!1);se.MIN_VALUE=Cr;var ot=se.prototype;ot.toInt=function(){return this.unsigned?this.low>>>0:this.low};ot.toNumber=function(){return this.unsigned?(this.high>>>0)*Cu+(this.low>>>0):this.high*Cu+(this.low>>>0)};ot.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Cr)){var e=Vr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Vr(bm(t,6),this.unsigned),a=this,i="";;){var p=a.div(s),u=a.sub(p.mul(s)).toInt()>>>0,c=u.toString(t);if(a=p,a.isZero())return c+i;for(;c.length<6;)c="0"+c;i=""+c+i}};ot.getHighBits=function(){return this.high};ot.getHighBitsUnsigned=function(){return this.high>>>0};ot.getLowBits=function(){return this.low};ot.getLowBitsUnsigned=function(){return this.low>>>0};ot.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Cr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};ot.isZero=function(){return this.high===0&&this.low===0};ot.eqz=ot.isZero;ot.isNegative=function(){return!this.unsigned&&this.high<0};ot.isPositive=function(){return this.unsigned||this.high>=0};ot.isOdd=function(){return(this.low&1)===1};ot.isEven=function(){return(this.low&1)===0};ot.equals=function(t){return Sr(t)||(t=uo(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};ot.eq=ot.equals;ot.notEquals=function(t){return!this.eq(t)};ot.neq=ot.notEquals;ot.ne=ot.notEquals;ot.lessThan=function(t){return this.comp(t)<0};ot.lt=ot.lessThan;ot.lessThanOrEqual=function(t){return this.comp(t)<=0};ot.lte=ot.lessThanOrEqual;ot.le=ot.lessThanOrEqual;ot.greaterThan=function(t){return this.comp(t)>0};ot.gt=ot.greaterThan;ot.greaterThanOrEqual=function(t){return this.comp(t)>=0};ot.gte=ot.greaterThanOrEqual;ot.ge=ot.greaterThanOrEqual;ot.compare=function(t){if(Sr(t)||(t=uo(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};ot.comp=ot.compare;ot.negate=function(){return!this.unsigned&&this.eq(Cr)?Cr:this.not().add(wu)};ot.neg=ot.negate;ot.add=function(t){Sr(t)||(t=uo(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,p=t.low>>>16,u=t.low&65535,c=0,l=0,m=0,f=0;return f+=s+u,m+=f>>>16,f&=65535,m+=n+p,l+=m>>>16,m&=65535,l+=o+i,c+=l>>>16,l&=65535,c+=e+a,c&=65535,ae(m<<16|f,c<<16|l,this.unsigned)};ot.subtract=function(t){return Sr(t)||(t=uo(t)),this.add(t.neg())};ot.sub=ot.subtract;ot.multiply=function(t){if(this.isZero())return Gr;if(Sr(t)||(t=uo(t)),Lr){var e=Lr.mul(this.low,this.high,t.low,t.high);return ae(e,Lr.get_high(),this.unsigned)}if(t.isZero())return Gr;if(this.eq(Cr))return t.isOdd()?Cr:Gr;if(t.eq(Cr))return this.isOdd()?Cr:Gr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(zI)&&t.lt(zI))return Vr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,p=t.high&65535,u=t.low>>>16,c=t.low&65535,l=0,m=0,f=0,d=0;return d+=a*c,f+=d>>>16,d&=65535,f+=s*c,m+=f>>>16,f&=65535,f+=a*u,m+=f>>>16,f&=65535,m+=n*c,l+=m>>>16,m&=65535,m+=s*u,l+=m>>>16,m&=65535,m+=a*p,l+=m>>>16,m&=65535,l+=o*c+n*u+s*p+a*i,l&=65535,ae(f<<16|d,l<<16|m,this.unsigned)};ot.mul=ot.multiply;ot.divide=function(t){if(Sr(t)||(t=uo(t)),t.isZero())throw Error("division by zero");if(Lr){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Lr.div_u:Lr.div_s)(this.low,this.high,t.low,t.high);return ae(e,Lr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?rp:Gr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return rp;if(t.gt(this.shru(1)))return UI;s=rp}else{if(this.eq(Cr)){if(t.eq(wu)||t.eq(og))return Cr;if(t.eq(Cr))return wu;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(Gr)?t.isNegative()?wu:og:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Cr))return this.unsigned?rp:Gr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Gr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),p=i<=48?1:bm(2,i-48),u=Vr(o),c=u.mul(t);c.isNegative()||c.gt(n);)o-=p,u=Vr(o,this.unsigned),c=u.mul(t);u.isZero()&&(u=wu),s=s.add(u),n=n.sub(c)}return s};ot.div=ot.divide;ot.modulo=function(t){if(Sr(t)||(t=uo(t)),Lr){var e=(this.unsigned?Lr.rem_u:Lr.rem_s)(this.low,this.high,t.low,t.high);return ae(e,Lr.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};ot.mod=ot.modulo;ot.rem=ot.modulo;ot.not=function(){return ae(~this.low,~this.high,this.unsigned)};ot.and=function(t){return Sr(t)||(t=uo(t)),ae(this.low&t.low,this.high&t.high,this.unsigned)};ot.or=function(t){return Sr(t)||(t=uo(t)),ae(this.low|t.low,this.high|t.high,this.unsigned)};ot.xor=function(t){return Sr(t)||(t=uo(t)),ae(this.low^t.low,this.high^t.high,this.unsigned)};ot.shiftLeft=function(t){return Sr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?ae(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):ae(0,this.low<<t-32,this.unsigned)};ot.shl=ot.shiftLeft;ot.shiftRight=function(t){return Sr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?ae(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):ae(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};ot.shr=ot.shiftRight;ot.shiftRightUnsigned=function(t){if(Sr(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return ae(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?ae(e,0,this.unsigned):ae(e>>>t-32,0,this.unsigned)};ot.shru=ot.shiftRightUnsigned;ot.shr_u=ot.shiftRightUnsigned;ot.toSigned=function(){return this.unsigned?ae(this.low,this.high,!1):this};ot.toUnsigned=function(){return this.unsigned?this:ae(this.low,this.high,!0)};ot.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};ot.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};ot.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};se.fromBytes=function(t,e,o){return o?se.fromBytesLE(t,e):se.fromBytesBE(t,e)};se.fromBytesLE=function(t,e){return new se(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};se.fromBytesBE=function(t,e){return new se(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var ww=ar((Iw,tx)=>{(function(r,t,e){function o(i){var p=this,u=a();p.next=function(){var c=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=c-(p.c=c|0)},p.c=1,p.s0=u(" "),p.s1=u(" "),p.s2=u(" "),p.s0-=u(i),p.s0<0&&(p.s0+=1),p.s1-=u(i),p.s1<0&&(p.s1+=1),p.s2-=u(i),p.s2<0&&(p.s2+=1),u=null}function n(i,p){return p.c=i.c,p.s0=i.s0,p.s1=i.s1,p.s2=i.s2,p}function s(i,p){var u=new o(i),c=p&&p.state,l=u.next;return l.int32=function(){return u.next()*4294967296|0},l.double=function(){return l()+(l()*2097152|0)*11102230246251565e-32},l.quick=l,c&&(typeof c=="object"&&n(c,u),l.state=function(){return n(u,{})}),l}function a(){var i=4022871197,p=function(u){u=String(u);for(var c=0;c<u.length;c++){i+=u.charCodeAt(c);var l=.02519603282416938*i;i=l>>>0,l-=i,l*=i,i=l>>>0,l-=i,i+=l*4294967296}return(i>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(Iw,typeof tx=="object"&&tx,typeof define=="function"&&define)});var Sw=ar((Cw,ex)=>{(function(r,t,e){function o(a){var i=this,p="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var c=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^c^c>>>8},a===(a|0)?i.x=a:p+=a;for(var u=0;u<p.length+64;u++)i.x^=p.charCodeAt(u)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(typeof u=="object"&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(Cw,typeof ex=="object"&&ex,typeof define=="function"&&define)});var Nw=ar((vw,rx)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(c^c<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:p+=a;for(var u=0;u<p.length+64;u++)i.x^=p.charCodeAt(u)|0,u==p.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(typeof u=="object"&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(vw,typeof rx=="object"&&rx,typeof define=="function"&&define)});var kw=ar((Tw,ox)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var u=i.x,c=i.i,l,m,f;return l=u[c],l^=l>>>7,m=l^l<<24,l=u[c+1&7],m^=l^l>>>10,l=u[c+3&7],m^=l^l>>>3,l=u[c+4&7],m^=l^l<<7,l=u[c+7&7],l=l^l<<13,m^=l^l<<9,u[c]=m,i.i=c+1&7,m};function p(u,c){var l,m,f=[];if(c===(c|0))m=f[0]=c;else for(c=""+c,l=0;l<c.length;++l)f[l&7]=f[l&7]<<15^c.charCodeAt(l)+f[l+1&7]<<13;for(;f.length<8;)f.push(0);for(l=0;l<8&&f[l]===0;++l);for(l==8?m=f[7]=-1:m=f[l],u.x=f,u.i=0,l=256;l>0;--l)u.next()}p(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(u.x&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(Tw,typeof ox=="object"&&ox,typeof define=="function"&&define)});var $w=ar((Ew,nx)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var u=i.w,c=i.X,l=i.i,m,f;return i.w=u=u+1640531527|0,f=c[l+34&127],m=c[l=l+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=c[l]=f^m,i.i=l,f+(u^u>>>16)|0};function p(u,c){var l,m,f,d,h,g=[],x=128;for(c===(c|0)?(m=c,c=null):(c=c+"\0",m=0,x=Math.max(x,c.length)),f=0,d=-32;d<x;++d)c&&(m^=c.charCodeAt((d+32)%c.length)),d===0&&(h=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(h=h+1640531527|0,l=g[d&127]^=m+h,f=l==0?f+1:0);for(f>=128&&(g[(c&&c.length||0)&127]=-1),f=127,d=512;d>0;--d)m=g[f+34&127],l=g[f=f+1&127],m^=m<<13,l^=l<<17,m^=m>>>15,l^=l>>>12,g[f]=m^l;u.w=h,u.X=g,u.i=f}p(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(u.X&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(Ew,typeof nx=="object"&&nx,typeof define=="function"&&define)});var _w=ar((Aw,sx)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.b,l=i.c,m=i.d,f=i.a;return c=c<<25^c>>>7^l,l=l-m|0,m=m<<24^m>>>8^f,f=f-c|0,i.b=c=c<<20^c>>>12^l,i.c=l=l-m|0,i.d=m<<16^l>>>16^f,i.a=f-c|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):p+=a;for(var u=0;u<p.length+20;u++)i.b^=p.charCodeAt(u)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var p=new o(a),u=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var l=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(l+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,u&&(typeof u=="object"&&n(u,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(Aw,typeof sx=="object"&&sx,typeof define=="function"&&define)});var Dw=ar(()=>{});var Fw=ar((Rw,Rm)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),p=e.pow(2,s),u=p*2,c=o-1,l;function m(I,w,T){var $=[];w=w==!0?{entropy:!0}:w||{};var A=g(h(w.entropy?[I,b(t)]:I??x(),3),$),D=new f($),R=function(){for(var O=D.g(n),P=i,B=0;O<p;)O=(O+B)*o,P*=o,B=D.g(1);for(;O>=u;)O/=2,P/=2,B>>>=1;return(O+B)/P};return R.int32=function(){return D.g(4)|0},R.quick=function(){return D.g(4)/4294967296},R.double=R,g(b(D.S),t),(w.pass||T||function(O,P,B,L){return L&&(L.S&&d(L,D),O.state=function(){return d(D,{})}),B?(e[a]=O,P):O})(R,A,"global"in w?w.global:this==e,w.state)}function f(I){var w,T=I.length,$=this,A=0,D=$.i=$.j=0,R=$.S=[];for(T||(I=[T++]);A<o;)R[A]=A++;for(A=0;A<o;A++)R[A]=R[D=c&D+I[A%T]+(w=R[A])],R[D]=w;($.g=function(O){for(var P,B=0,L=$.i,G=$.j,V=$.S;O--;)P=V[L=c&L+1],B=B*o+V[c&(V[L]=V[G=c&G+P])+(V[G]=P)];return $.i=L,$.j=G,B})(o)}function d(I,w){return w.i=I.i,w.j=I.j,w.S=I.S.slice(),w}function h(I,w){var T=[],$=typeof I,A;if(w&&$=="object")for(A in I)try{T.push(h(I[A],w-1))}catch{}return T.length?T:$=="string"?I:I+"\0"}function g(I,w){for(var T=I+"",$,A=0;A<T.length;)w[c&A]=c&($^=w[c&A]*19)+T.charCodeAt(A++);return b(w)}function x(){try{var I;return l&&(I=l.randomBytes)?I=I(o):(I=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(I)),b(I)}catch{var w=r.navigator,T=w&&w.plugins;return[+new Date,r,T,r.screen,b(t)]}}function b(I){return String.fromCharCode.apply(0,I)}if(g(e.random(),t),typeof Rm=="object"&&Rm.exports){Rm.exports=m;try{l=Dw()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:Rw,[],Math)});var ax=ar((Odt,Ow)=>{var HV=ww(),KV=Sw(),qV=Nw(),jV=kw(),XV=$w(),YV=_w(),Ep=Fw();Ep.alea=HV;Ep.xor128=KV;Ep.xorwow=qV;Ep.xorshift7=jV;Ep.xor4096=XV;Ep.tychei=YV;Ow.exports=Ep});var l0=ar(()=>{});var m0=ar(()=>{});var UF=ar(()=>{});var HF=ar(()=>{});var KF=ar((Mh,hI)=>{var dI=(()=>{var r=typeof document<"u"&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<"u"&&(r=r||__filename),(function(t){t=t||{};var e=typeof t<"u"?t:{},o,n;e.ready=new Promise(function(z,J){o=z,n=J});var s;typeof process<"u"&&process.listeners&&(s={uncaughtException:process.listeners("uncaughtException"),unhandledRejection:process.listeners("unhandledRejection")});var a=Object.assign({},e),i=[],p="./this.program",u=(z,J)=>{throw J},c=typeof window=="object",l=typeof importScripts=="function",m=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",f="";function d(z){return e.locateFile?e.locateFile(z,f):f+z}var h,g,x,b;function I(z){if(z instanceof wI)return;A("exiting due to exception: "+z)}if(m){var w=UF(),T=HF();l?f=T.dirname(f)+"/":f=__dirname+"/",h=(z,J)=>(z=ja(z)?new URL(z):T.normalize(z),w.readFileSync(z,J?void 0:"utf8")),x=z=>{var J=h(z,!0);return J.buffer||(J=new Uint8Array(J)),J},g=(z,J,bt)=>{z=ja(z)?new URL(z):T.normalize(z),w.readFile(z,function(Ut,de){Ut?bt(Ut):J(de.buffer)})},process.argv.length>1&&(p=process.argv[1].replace(/\\/g,"/")),i=process.argv.slice(2),process.on("uncaughtException",function(z){if(!(z instanceof wI))throw z}),process.on("unhandledRejection",function(z){throw z}),u=(z,J)=>{if(Ht())throw process.exitCode=z,J;I(J),process.exit(z)},e.inspect=function(){return"[Emscripten Module object]"}}else(c||l)&&(l?f=self.location.href:typeof document<"u"&&document.currentScript&&(f=document.currentScript.src),r&&(f=r),f.indexOf("blob:")!==0?f=f.substr(0,f.replace(/[?#].*/,"").lastIndexOf("/")+1):f="",h=z=>{var J=new XMLHttpRequest;return J.open("GET",z,!1),J.send(null),J.responseText},l&&(x=z=>{var J=new XMLHttpRequest;return J.open("GET",z,!1),J.responseType="arraybuffer",J.send(null),new Uint8Array(J.response)}),g=(z,J,bt)=>{var Ut=new XMLHttpRequest;Ut.open("GET",z,!0),Ut.responseType="arraybuffer",Ut.onload=()=>{if(Ut.status==200||Ut.status==0&&Ut.response){J(Ut.response);return}bt()},Ut.onerror=bt,Ut.send(null)},b=z=>document.title=z);var $=e.print||console.log.bind(console),A=e.printErr||console.warn.bind(console);Object.assign(e,a),a=null,e.arguments&&(i=e.arguments),e.thisProgram&&(p=e.thisProgram),e.quit&&(u=e.quit);var D=4,R;e.wasmBinary&&(R=e.wasmBinary);var O=e.noExitRuntime||!0;typeof WebAssembly!="object"&&br("no native wasm support detected");var P,B=!1,L;function G(z,J){z||br(J)}var V=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0;function U(z,J,bt){J>>>=0;for(var Ut=J+bt,de=J;z[de]&&!(de>=Ut);)++de;if(de-J>16&&z.buffer&&V)return V.decode(z.subarray(J,de));for(var he="";J<de;){var Bt=z[J++];if(!(Bt&128)){he+=String.fromCharCode(Bt);continue}var Ft=z[J++]&63;if((Bt&224)==192){he+=String.fromCharCode((Bt&31)<<6|Ft);continue}var $e=z[J++]&63;if((Bt&240)==224?Bt=(Bt&15)<<12|Ft<<6|$e:Bt=(Bt&7)<<18|Ft<<12|$e<<6|z[J++]&63,Bt<65536)he+=String.fromCharCode(Bt);else{var Jr=Bt-65536;he+=String.fromCharCode(55296|Jr>>10,56320|Jr&1023)}}return he}function K(z,J){return z>>>=0,z?U(tt,z,J):""}function W(z,J,bt,Ut){if(bt>>>=0,!(Ut>0))return 0;for(var de=bt,he=bt+Ut-1,Bt=0;Bt<z.length;++Bt){var Ft=z.charCodeAt(Bt);if(Ft>=55296&&Ft<=57343){var $e=z.charCodeAt(++Bt);Ft=65536+((Ft&1023)<<10)|$e&1023}if(Ft<=127){if(bt>=he)break;J[bt++>>>0]=Ft}else if(Ft<=2047){if(bt+1>=he)break;J[bt++>>>0]=192|Ft>>6,J[bt++>>>0]=128|Ft&63}else if(Ft<=65535){if(bt+2>=he)break;J[bt++>>>0]=224|Ft>>12,J[bt++>>>0]=128|Ft>>6&63,J[bt++>>>0]=128|Ft&63}else{if(bt+3>=he)break;J[bt++>>>0]=240|Ft>>18,J[bt++>>>0]=128|Ft>>12&63,J[bt++>>>0]=128|Ft>>6&63,J[bt++>>>0]=128|Ft&63}}return J[bt>>>0]=0,bt-de}function q(z,J,bt){return W(z,tt,J,bt)}var X,Q,tt,Y,rt,et,nt,mt,xt;function gt(z){X=z,e.HEAP8=Q=new Int8Array(z),e.HEAP16=Y=new Int16Array(z),e.HEAP32=et=new Int32Array(z),e.HEAPU8=tt=new Uint8Array(z),e.HEAPU16=rt=new Uint16Array(z),e.HEAPU32=nt=new Uint32Array(z),e.HEAPF32=mt=new Float32Array(z),e.HEAPF64=xt=new Float64Array(z)}var kt=e.INITIAL_MEMORY||16777216,Et,Wt=[],qt=[],oe=[],jt=!1;function Ht(){return O}function ne(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Ne(e.preRun.shift());Wh(Wt)}function Qt(){jt=!0,Wh(qt)}function Qr(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)rr(e.postRun.shift());Wh(oe)}function Ne(z){Wt.unshift(z)}function ko(z){qt.unshift(z)}function rr(z){oe.unshift(z)}var or=0,nr=null,sr=null;function Eo(z){or++,e.monitorRunDependencies&&e.monitorRunDependencies(or)}function $o(z){if(or--,e.monitorRunDependencies&&e.monitorRunDependencies(or),or==0&&(nr!==null&&(clearInterval(nr),nr=null),sr)){var J=sr;sr=null,J()}}function br(z){e.onAbort&&e.onAbort(z),z="Aborted("+z+")",A(z),B=!0,L=1,z+=". Build with -sASSERTIONS for more info.";var J=new WebAssembly.RuntimeError(z);throw n(J),J}var $i="data:application/octet-stream;base64,";function cu(z){return z.startsWith($i)}function ja(z){return z.startsWith("file://")}var Ue;Ue="tfjs-backend-wasm.wasm",cu(Ue)||(Ue=d(Ue));function Ai(z){try{if(z==Ue&&R)return new Uint8Array(R);if(x)return x(z);throw"both async and sync fetching of the wasm failed"}catch(J){br(J)}}function Gh(){if(!R&&(c||l)){if(typeof fetch=="function"&&!ja(Ue))return fetch(Ue,{credentials:"same-origin"}).then(function(z){if(!z.ok)throw"failed to load wasm binary file at '"+Ue+"'";return z.arrayBuffer()}).catch(function(){return Ai(Ue)});if(g)return new Promise(function(z,J){g(Ue,function(bt){z(new Uint8Array(bt))},J)})}return Promise.resolve().then(function(){return Ai(Ue)})}function zh(){var z={env:NI,wasi_snapshot_preview1:NI};function J(Bt,Ft){var $e=Bt.exports;e.asm=$e,P=e.asm.memory,gt(P.buffer),Et=e.asm.__indirect_function_table,ko(e.asm.__wasm_call_ctors),$o("wasm-instantiate")}Eo("wasm-instantiate");function bt(Bt){J(Bt.instance)}function Ut(Bt){return Gh().then(function(Ft){return WebAssembly.instantiate(Ft,z)}).then(function(Ft){return Ft}).then(Bt,function(Ft){A("failed to asynchronously prepare wasm: "+Ft),br(Ft)})}function de(){return!R&&typeof WebAssembly.instantiateStreaming=="function"&&!cu(Ue)&&!ja(Ue)&&!m&&typeof fetch=="function"?fetch(Ue,{credentials:"same-origin"}).then(function(Bt){var Ft=WebAssembly.instantiateStreaming(Bt,z);return Ft.then(bt,function($e){return A("wasm streaming compile failed: "+$e),A("falling back to ArrayBuffer instantiation"),Ut(bt)})}):Ut(bt)}if(e.instantiateWasm)try{var he=e.instantiateWasm(z,J);return he}catch(Bt){A("Module.instantiateWasm callback failed with error: "+Bt),n(Bt)}return de().catch(n),{}}var nJ,sJ;function wI(z){this.name="ExitStatus",this.message="Program terminated with exit("+z+")",this.status=z}function Wh(z){for(;z.length>0;)z.shift()(e)}function rO(){br("")}function CI(){return 4294901760}function oO(){return CI()}function nO(z,J,bt){tt.copyWithin(z>>>0,J>>>0,J+bt>>>0)}function sO(z){try{return P.grow(z-X.byteLength+65535>>>16),gt(P.buffer),1}catch{}}function aO(z){var J=tt.length;z=z>>>0;var bt=CI();if(z>bt)return!1;let Ut=($e,Jr)=>$e+(Jr-$e%Jr)%Jr;for(var de=1;de<=4;de*=2){var he=J*(1+.2/de);he=Math.min(he,z+100663296);var Bt=Math.min(bt,Ut(Math.max(z,he),65536)),Ft=sO(Bt);if(Ft)return!0}return!1}var SI={varargs:void 0,get:function(){SI.varargs+=4;var z=et[SI.varargs-4>>>2];return z},getStr:function(z){var J=K(z);return J}};function iO(z){return 52}function pO(z,J,bt,Ut,de){return 70}var uO=[null,[],[]];function cO(z,J){var bt=uO[z];J===0||J===10?((z===1?$:A)(U(bt,0)),bt.length=0):bt.push(J)}function lO(z,J,bt,Ut){for(var de=0,he=0;he<bt;he++){var Bt=nt[J>>>2],Ft=nt[J+4>>>2];J+=8;for(var $e=0;$e<Ft;$e++)cO(z,tt[Bt+$e>>>0]);de+=Ft}return nt[Ut>>>2]=de,0}function vI(z){var J=e["_"+z];return J}function mO(z,J){Q.set(z,J>>>0)}function fO(z,J,bt,Ut,de){var he={string:Ir=>{var lu=0;if(Ir!=null&&Ir!==0){var AI=(Ir.length<<2)+1;lu=Uh(AI),q(Ir,lu,AI)}return lu},array:Ir=>{var lu=Uh(Ir.length);return mO(Ir,lu),lu}};function Bt(Ir){return J==="string"?K(Ir):J==="boolean"?!!Ir:Ir}var Ft=vI(z),$e=[],Jr=0;if(Ut)for(var _i=0;_i<Ut.length;_i++){var $I=he[bt[_i]];$I?(Jr===0&&(Jr=TI()),$e[_i]=$I(Ut[_i])):$e[_i]=Ut[_i]}var Hh=Ft.apply(null,$e);function r3(Ir){return Jr!==0&&kI(Jr),Bt(Ir)}return Hh=r3(Hh),Hh}function dO(z,J,bt,Ut){bt=bt||[];var de=bt.every(Bt=>Bt==="number"||Bt==="boolean"),he=J!=="string";return he&&de&&!Ut?vI(z):function(){return fO(z,J,bt,arguments,Ut)}}var NI={abort:rO,emscripten_get_heap_max:oO,emscripten_memcpy_big:nO,emscripten_resize_heap:aO,fd_close:iO,fd_seek:pO,fd_write:lO},aJ=zh(),hO=e.___wasm_call_ctors=function(){return(hO=e.___wasm_call_ctors=e.asm.__wasm_call_ctors).apply(null,arguments)},gO=e._init=function(){return(gO=e._init=e.asm.init).apply(null,arguments)},xO=e._init_with_threads_count=function(){return(xO=e._init_with_threads_count=e.asm.init_with_threads_count).apply(null,arguments)},yO=e._get_threads_count=function(){return(yO=e._get_threads_count=e.asm.get_threads_count).apply(null,arguments)},bO=e._register_tensor=function(){return(bO=e._register_tensor=e.asm.register_tensor).apply(null,arguments)},IO=e._dispose_data=function(){return(IO=e._dispose_data=e.asm.dispose_data).apply(null,arguments)},wO=e._dispose=function(){return(wO=e._dispose=e.asm.dispose).apply(null,arguments)},CO=e._Abs=function(){return(CO=e._Abs=e.asm.Abs).apply(null,arguments)},SO=e._Acos=function(){return(SO=e._Acos=e.asm.Acos).apply(null,arguments)},vO=e._Acosh=function(){return(vO=e._Acosh=e.asm.Acosh).apply(null,arguments)},NO=e._Add=function(){return(NO=e._Add=e.asm.Add).apply(null,arguments)},TO=e._AddN=function(){return(TO=e._AddN=e.asm.AddN).apply(null,arguments)},kO=e._All=function(){return(kO=e._All=e.asm.All).apply(null,arguments)},EO=e._Any=function(){return(EO=e._Any=e.asm.Any).apply(null,arguments)},$O=e._ArgMax=function(){return($O=e._ArgMax=e.asm.ArgMax).apply(null,arguments)},AO=e._ArgMin=function(){return(AO=e._ArgMin=e.asm.ArgMin).apply(null,arguments)},_O=e._Asin=function(){return(_O=e._Asin=e.asm.Asin).apply(null,arguments)},DO=e._Asinh=function(){return(DO=e._Asinh=e.asm.Asinh).apply(null,arguments)},RO=e._Atan=function(){return(RO=e._Atan=e.asm.Atan).apply(null,arguments)},FO=e._Atan2=function(){return(FO=e._Atan2=e.asm.Atan2).apply(null,arguments)},OO=e._Atanh=function(){return(OO=e._Atanh=e.asm.Atanh).apply(null,arguments)},PO=e._AvgPool=function(){return(PO=e._AvgPool=e.asm.AvgPool).apply(null,arguments)},MO=e._AvgPool3D=function(){return(MO=e._AvgPool3D=e.asm.AvgPool3D).apply(null,arguments)},BO=e._AvgPool3DGrad=function(){return(BO=e._AvgPool3DGrad=e.asm.AvgPool3DGrad).apply(null,arguments)},LO=e._AvgPoolGrad=function(){return(LO=e._AvgPoolGrad=e.asm.AvgPoolGrad).apply(null,arguments)},VO=e._BatchMatMul=function(){return(VO=e._BatchMatMul=e.asm.BatchMatMul).apply(null,arguments)},GO=e._Bincount=function(){return(GO=e._Bincount=e.asm.Bincount).apply(null,arguments)},zO=e._BitwiseAnd=function(){return(zO=e._BitwiseAnd=e.asm.BitwiseAnd).apply(null,arguments)},WO=e._Ceil=function(){return(WO=e._Ceil=e.asm.Ceil).apply(null,arguments)},UO=e._ClipByValue=function(){return(UO=e._ClipByValue=e.asm.ClipByValue).apply(null,arguments)},HO=e._Conv2D=function(){return(HO=e._Conv2D=e.asm.Conv2D).apply(null,arguments)},KO=e._Conv2DBackpropInput=function(){return(KO=e._Conv2DBackpropInput=e.asm.Conv2DBackpropInput).apply(null,arguments)},qO=e._Conv3D=function(){return(qO=e._Conv3D=e.asm.Conv3D).apply(null,arguments)},jO=e._Conv3DBackpropFilterV2=function(){return(jO=e._Conv3DBackpropFilterV2=e.asm.Conv3DBackpropFilterV2).apply(null,arguments)},XO=e._Conv3DBackpropInputV2=function(){return(XO=e._Conv3DBackpropInputV2=e.asm.Conv3DBackpropInputV2).apply(null,arguments)},YO=e._Cos=function(){return(YO=e._Cos=e.asm.Cos).apply(null,arguments)},ZO=e._Cosh=function(){return(ZO=e._Cosh=e.asm.Cosh).apply(null,arguments)},QO=e._CropAndResize=function(){return(QO=e._CropAndResize=e.asm.CropAndResize).apply(null,arguments)},JO=e._Cumprod=function(){return(JO=e._Cumprod=e.asm.Cumprod).apply(null,arguments)},tP=e._Cumsum=function(){return(tP=e._Cumsum=e.asm.Cumsum).apply(null,arguments)},eP=e._DenseBincount=function(){return(eP=e._DenseBincount=e.asm.DenseBincount).apply(null,arguments)},rP=e._DepthToSpace=function(){return(rP=e._DepthToSpace=e.asm.DepthToSpace).apply(null,arguments)},oP=e._DepthwiseConv2dNative=function(){return(oP=e._DepthwiseConv2dNative=e.asm.DepthwiseConv2dNative).apply(null,arguments)},nP=e._Diag=function(){return(nP=e._Diag=e.asm.Diag).apply(null,arguments)},sP=e._Dilation2D=function(){return(sP=e._Dilation2D=e.asm.Dilation2D).apply(null,arguments)},aP=e._Dilation2DBackpropFilter=function(){return(aP=e._Dilation2DBackpropFilter=e.asm.Dilation2DBackpropFilter).apply(null,arguments)},iP=e._Dilation2DBackpropInput=function(){return(iP=e._Dilation2DBackpropInput=e.asm.Dilation2DBackpropInput).apply(null,arguments)},pP=e._Elu=function(){return(pP=e._Elu=e.asm.Elu).apply(null,arguments)},uP=e._EluGrad=function(){return(uP=e._EluGrad=e.asm.EluGrad).apply(null,arguments)},cP=e._Equal=function(){return(cP=e._Equal=e.asm.Equal).apply(null,arguments)},lP=e._Erf=function(){return(lP=e._Erf=e.asm.Erf).apply(null,arguments)},mP=e._Exp=function(){return(mP=e._Exp=e.asm.Exp).apply(null,arguments)},fP=e._Expm1=function(){return(fP=e._Expm1=e.asm.Expm1).apply(null,arguments)},dP=e._FlipLeftRight=function(){return(dP=e._FlipLeftRight=e.asm.FlipLeftRight).apply(null,arguments)},hP=e._Floor=function(){return(hP=e._Floor=e.asm.Floor).apply(null,arguments)},gP=e._FloorDiv=function(){return(gP=e._FloorDiv=e.asm.FloorDiv).apply(null,arguments)},xP=e._FusedBatchNorm=function(){return(xP=e._FusedBatchNorm=e.asm.FusedBatchNorm).apply(null,arguments)},yP=e._FusedConv2D=function(){return(yP=e._FusedConv2D=e.asm.FusedConv2D).apply(null,arguments)},bP=e._FusedDepthwiseConv2D=function(){return(bP=e._FusedDepthwiseConv2D=e.asm.FusedDepthwiseConv2D).apply(null,arguments)},IP=e._Gather=function(){return(IP=e._Gather=e.asm.Gather).apply(null,arguments)},wP=e._GatherNd=function(){return(wP=e._GatherNd=e.asm.GatherNd).apply(null,arguments)},CP=e._Greater=function(){return(CP=e._Greater=e.asm.Greater).apply(null,arguments)},SP=e._GreaterEqual=function(){return(SP=e._GreaterEqual=e.asm.GreaterEqual).apply(null,arguments)},vP=e._IsFinite=function(){return(vP=e._IsFinite=e.asm.IsFinite).apply(null,arguments)},NP=e._IsInf=function(){return(NP=e._IsInf=e.asm.IsInf).apply(null,arguments)},TP=e._IsNan=function(){return(TP=e._IsNan=e.asm.IsNan).apply(null,arguments)},kP=e._LRN=function(){return(kP=e._LRN=e.asm.LRN).apply(null,arguments)},EP=e._LRNGrad=function(){return(EP=e._LRNGrad=e.asm.LRNGrad).apply(null,arguments)},$P=e._LeakyRelu=function(){return($P=e._LeakyRelu=e.asm.LeakyRelu).apply(null,arguments)},AP=e._Less=function(){return(AP=e._Less=e.asm.Less).apply(null,arguments)},_P=e._LessEqual=function(){return(_P=e._LessEqual=e.asm.LessEqual).apply(null,arguments)},DP=e._LinSpace=function(){return(DP=e._LinSpace=e.asm.LinSpace).apply(null,arguments)},RP=e._Log=function(){return(RP=e._Log=e.asm.Log).apply(null,arguments)},FP=e._Log1p=function(){return(FP=e._Log1p=e.asm.Log1p).apply(null,arguments)},OP=e._LogicalAnd=function(){return(OP=e._LogicalAnd=e.asm.LogicalAnd).apply(null,arguments)},PP=e._LogicalNot=function(){return(PP=e._LogicalNot=e.asm.LogicalNot).apply(null,arguments)},MP=e._LogicalOr=function(){return(MP=e._LogicalOr=e.asm.LogicalOr).apply(null,arguments)},BP=e._LogicalXor=function(){return(BP=e._LogicalXor=e.asm.LogicalXor).apply(null,arguments)},LP=e._Max=function(){return(LP=e._Max=e.asm.Max).apply(null,arguments)},VP=e._MaxPool=function(){return(VP=e._MaxPool=e.asm.MaxPool).apply(null,arguments)},GP=e._MaxPool3D=function(){return(GP=e._MaxPool3D=e.asm.MaxPool3D).apply(null,arguments)},zP=e._MaxPool3DGrad=function(){return(zP=e._MaxPool3DGrad=e.asm.MaxPool3DGrad).apply(null,arguments)},WP=e._MaxPoolGrad=function(){return(WP=e._MaxPoolGrad=e.asm.MaxPoolGrad).apply(null,arguments)},UP=e._MaxPoolWithArgmax=function(){return(UP=e._MaxPoolWithArgmax=e.asm.MaxPoolWithArgmax).apply(null,arguments)},HP=e._Maximum=function(){return(HP=e._Maximum=e.asm.Maximum).apply(null,arguments)},KP=e._Mean=function(){return(KP=e._Mean=e.asm.Mean).apply(null,arguments)},qP=e._Min=function(){return(qP=e._Min=e.asm.Min).apply(null,arguments)},jP=e._Minimum=function(){return(jP=e._Minimum=e.asm.Minimum).apply(null,arguments)},XP=e._MirrorPad=function(){return(XP=e._MirrorPad=e.asm.MirrorPad).apply(null,arguments)},YP=e._Mod=function(){return(YP=e._Mod=e.asm.Mod).apply(null,arguments)},ZP=e._Multinomial=function(){return(ZP=e._Multinomial=e.asm.Multinomial).apply(null,arguments)},QP=e._Multiply=function(){return(QP=e._Multiply=e.asm.Multiply).apply(null,arguments)},JP=e._Neg=function(){return(JP=e._Neg=e.asm.Neg).apply(null,arguments)},tM=e._NonMaxSuppressionV3=function(){return(tM=e._NonMaxSuppressionV3=e.asm.NonMaxSuppressionV3).apply(null,arguments)},eM=e._NonMaxSuppressionV4=function(){return(eM=e._NonMaxSuppressionV4=e.asm.NonMaxSuppressionV4).apply(null,arguments)},rM=e._NonMaxSuppressionV5=function(){return(rM=e._NonMaxSuppressionV5=e.asm.NonMaxSuppressionV5).apply(null,arguments)},oM=e._NotEqual=function(){return(oM=e._NotEqual=e.asm.NotEqual).apply(null,arguments)},nM=e._OneHot=function(){return(nM=e._OneHot=e.asm.OneHot).apply(null,arguments)},sM=e._PadV2=function(){return(sM=e._PadV2=e.asm.PadV2).apply(null,arguments)},aM=e._Pow=function(){return(aM=e._Pow=e.asm.Pow).apply(null,arguments)},iM=e._Prelu=function(){return(iM=e._Prelu=e.asm.Prelu).apply(null,arguments)},pM=e._Prod=function(){return(pM=e._Prod=e.asm.Prod).apply(null,arguments)},uM=e._RealDiv=function(){return(uM=e._RealDiv=e.asm.RealDiv).apply(null,arguments)},cM=e._Reciprocal=function(){return(cM=e._Reciprocal=e.asm.Reciprocal).apply(null,arguments)},lM=e._Relu=function(){return(lM=e._Relu=e.asm.Relu).apply(null,arguments)},mM=e._Relu6=function(){return(mM=e._Relu6=e.asm.Relu6).apply(null,arguments)},fM=e._ResizeBilinear=function(){return(fM=e._ResizeBilinear=e.asm.ResizeBilinear).apply(null,arguments)},dM=e._ResizeBilinearGrad=function(){return(dM=e._ResizeBilinearGrad=e.asm.ResizeBilinearGrad).apply(null,arguments)},hM=e._ResizeNearestNeighbor=function(){return(hM=e._ResizeNearestNeighbor=e.asm.ResizeNearestNeighbor).apply(null,arguments)},gM=e._ResizeNearestNeighborGrad=function(){return(gM=e._ResizeNearestNeighborGrad=e.asm.ResizeNearestNeighborGrad).apply(null,arguments)},xM=e._Reverse=function(){return(xM=e._Reverse=e.asm.Reverse).apply(null,arguments)},yM=e._RotateWithOffset=function(){return(yM=e._RotateWithOffset=e.asm.RotateWithOffset).apply(null,arguments)},bM=e._Round=function(){return(bM=e._Round=e.asm.Round).apply(null,arguments)},IM=e._Rsqrt=function(){return(IM=e._Rsqrt=e.asm.Rsqrt).apply(null,arguments)},wM=e._ScatterNd=function(){return(wM=e._ScatterNd=e.asm.ScatterNd).apply(null,arguments)},CM=e._SearchSorted=function(){return(CM=e._SearchSorted=e.asm.SearchSorted).apply(null,arguments)},SM=e._SelectV2=function(){return(SM=e._SelectV2=e.asm.SelectV2).apply(null,arguments)},vM=e._Selu=function(){return(vM=e._Selu=e.asm.Selu).apply(null,arguments)},NM=e._Sigmoid=function(){return(NM=e._Sigmoid=e.asm.Sigmoid).apply(null,arguments)},TM=e._Sign=function(){return(TM=e._Sign=e.asm.Sign).apply(null,arguments)},kM=e._Sin=function(){return(kM=e._Sin=e.asm.Sin).apply(null,arguments)},EM=e._Sinh=function(){return(EM=e._Sinh=e.asm.Sinh).apply(null,arguments)},$M=e._Softmax=function(){return($M=e._Softmax=e.asm.Softmax).apply(null,arguments)},AM=e._Softplus=function(){return(AM=e._Softplus=e.asm.Softplus).apply(null,arguments)},_M=e._SparseFillEmptyRows=function(){return(_M=e._SparseFillEmptyRows=e.asm.SparseFillEmptyRows).apply(null,arguments)},DM=e._SparseReshape=function(){return(DM=e._SparseReshape=e.asm.SparseReshape).apply(null,arguments)},RM=e._SparseSegmentReduction=function(){return(RM=e._SparseSegmentReduction=e.asm.SparseSegmentReduction).apply(null,arguments)},FM=e._SparseToDense=function(){return(FM=e._SparseToDense=e.asm.SparseToDense).apply(null,arguments)},OM=e._Sqrt=function(){return(OM=e._Sqrt=e.asm.Sqrt).apply(null,arguments)},PM=e._Square=function(){return(PM=e._Square=e.asm.Square).apply(null,arguments)},MM=e._SquaredDifference=function(){return(MM=e._SquaredDifference=e.asm.SquaredDifference).apply(null,arguments)},BM=e._Step=function(){return(BM=e._Step=e.asm.Step).apply(null,arguments)},LM=e._StridedSlice=function(){return(LM=e._StridedSlice=e.asm.StridedSlice).apply(null,arguments)},VM=e._Sub=function(){return(VM=e._Sub=e.asm.Sub).apply(null,arguments)},GM=e._Sum=function(){return(GM=e._Sum=e.asm.Sum).apply(null,arguments)},zM=e._Tan=function(){return(zM=e._Tan=e.asm.Tan).apply(null,arguments)},WM=e._Tanh=function(){return(WM=e._Tanh=e.asm.Tanh).apply(null,arguments)},UM=e._TensorScatterUpdate=function(){return(UM=e._TensorScatterUpdate=e.asm.TensorScatterUpdate).apply(null,arguments)},HM=e._Tile=function(){return(HM=e._Tile=e.asm.Tile).apply(null,arguments)},KM=e._TopK=function(){return(KM=e._TopK=e.asm.TopK).apply(null,arguments)},qM=e._Transform=function(){return(qM=e._Transform=e.asm.Transform).apply(null,arguments)},jM=e._Transpose=function(){return(jM=e._Transpose=e.asm.Transpose).apply(null,arguments)},XM=e.__FusedMatMul=function(){return(XM=e.__FusedMatMul=e.asm._FusedMatMul).apply(null,arguments)},YM=e._malloc=function(){return(YM=e._malloc=e.asm.malloc).apply(null,arguments)},ZM=e._free=function(){return(ZM=e._free=e.asm.free).apply(null,arguments)},QM=e.___errno_location=function(){return(QM=e.___errno_location=e.asm.__errno_location).apply(null,arguments)},TI=e.stackSave=function(){return(TI=e.stackSave=e.asm.stackSave).apply(null,arguments)},kI=e.stackRestore=function(){return(kI=e.stackRestore=e.asm.stackRestore).apply(null,arguments)},Uh=e.stackAlloc=function(){return(Uh=e.stackAlloc=e.asm.stackAlloc).apply(null,arguments)},JM=e.dynCall_iijjiiii=function(){return(JM=e.dynCall_iijjiiii=e.asm.dynCall_iijjiiii).apply(null,arguments)},t3=e.dynCall_jiji=function(){return(t3=e.dynCall_jiji=e.asm.dynCall_jiji).apply(null,arguments)};e.cwrap=dO;var cm;sr=function z(){cm||EI(),cm||(sr=z)};function EI(z){if(z=z||i,or>0||(ne(),or>0))return;function J(){cm||(cm=!0,e.calledRun=!0,!B&&(Qt(),o(e),e.onRuntimeInitialized&&e.onRuntimeInitialized(),Qr()))}e.setStatus?(e.setStatus("Running..."),setTimeout(function(){setTimeout(function(){e.setStatus("")},1),J()},1)):J()}if(e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.pop()();EI();var lm;s&&(lm={uncaughtException:process.listeners("uncaughtException").filter(function(z){return!s.uncaughtException.indexOf(z)>-1}),unhandledRejection:process.listeners("unhandledRejection").filter(function(z){return!s.unhandledRejection.indexOf(z)>-1})});var mm;if(typeof t<"u")mm=t;else if(typeof WasmBackendModuleThreadedSimd<"u")mm=WasmBackendModuleThreadedSimd;else throw new Error("Could not find wasm module in post.js");if(lm){var e3=mm._dispose;mm._dispose=function(){e3(),lm.uncaughtException.forEach(function(z){process.removeListener("uncaughtException",z)}),lm.unhandledRejection.forEach(function(z){process.removeListener("unhandledRejection",z)})}}return t.ready})})();typeof Mh=="object"&&typeof hI=="object"?hI.exports=dI:typeof define=="function"&&define.amd?define([],function(){return dI}):typeof Mh=="object"&&(Mh.WasmBackendModule=dI)});var Eh={};Ot(Eh,{Abs:()=>Fs,Acos:()=>Ro,Acosh:()=>Fo,AdadeltaOptimizer:()=>di,AdagradOptimizer:()=>hi,AdamOptimizer:()=>gi,AdamaxOptimizer:()=>xi,Add:()=>eo,AddN:()=>Oo,All:()=>Os,Any:()=>Ps,ArgMax:()=>Ms,ArgMin:()=>Bs,Asin:()=>Po,Asinh:()=>Mo,Atan:()=>Bo,Atan2:()=>Vo,Atanh:()=>Lo,AvgPool:()=>Go,AvgPool3D:()=>Ls,AvgPool3DGrad:()=>Pi,AvgPoolGrad:()=>Oi,BatchMatMul:()=>zo,BatchToSpaceND:()=>Vs,Bincount:()=>Wo,BitwiseAnd:()=>Uo,BroadcastArgs:()=>Gs,BroadcastTo:()=>A3,Cast:()=>ro,Ceil:()=>Ho,ClipByValue:()=>oo,Complex:()=>Mi,ComplexAbs:()=>Bi,Concat:()=>zs,Conv2D:()=>Ko,Conv2DBackpropFilter:()=>Li,Conv2DBackpropInput:()=>qo,Conv3D:()=>jo,Conv3DBackpropFilterV2:()=>Za,Conv3DBackpropInputV2:()=>Xo,Cos:()=>Ws,Cosh:()=>Yo,CropAndResize:()=>Jo,Cumprod:()=>Zo,Cumsum:()=>Qo,DataStorage:()=>Ao,DenseBincount:()=>Us,DepthToSpace:()=>tn,DepthwiseConv2dNative:()=>en,DepthwiseConv2dNativeBackpropFilter:()=>Vi,DepthwiseConv2dNativeBackpropInput:()=>Gi,Diag:()=>Hs,Dilation2D:()=>rn,Dilation2DBackpropFilter:()=>Wi,Dilation2DBackpropInput:()=>zi,Draw:()=>xu,ENV:()=>gm,Einsum:()=>Ui,Elu:()=>Ks,EluGrad:()=>Qa,Environment:()=>gu,Equal:()=>nn,Erf:()=>qs,Exp:()=>js,ExpandDims:()=>Xs,Expm1:()=>sn,FFT:()=>yu,Fill:()=>Ys,FlipLeftRight:()=>an,Floor:()=>pn,FloorDiv:()=>un,FromPixels:()=>bu,FusedBatchNorm:()=>cn,FusedConv2D:()=>io,FusedDepthwiseConv2D:()=>po,GatherNd:()=>ln,GatherV2:()=>Zs,Greater:()=>mn,GreaterEqual:()=>fn,IFFT:()=>Hi,Identity:()=>no,Imag:()=>Ki,IsFinite:()=>dn,IsInf:()=>hn,IsNan:()=>gn,KernelBackend:()=>Pr,LRN:()=>Js,LRNGrad:()=>Ja,LeakyRelu:()=>xn,Less:()=>yn,LessEqual:()=>bn,LinSpace:()=>In,Log:()=>Qs,Log1p:()=>wn,LogSoftmax:()=>_3,LogicalAnd:()=>Cn,LogicalNot:()=>Sn,LogicalOr:()=>vn,LogicalXor:()=>eg,LowerBound:()=>D3,MatrixBandPart:()=>R3,Max:()=>ta,MaxPool:()=>Tn,MaxPool3D:()=>ea,MaxPool3DGrad:()=>ji,MaxPoolGrad:()=>qi,MaxPoolWithArgmax:()=>ra,Maximum:()=>Nn,Mean:()=>kn,Min:()=>oa,Minimum:()=>En,MirrorPad:()=>$n,Mod:()=>na,MomentumOptimizer:()=>yi,Multinomial:()=>An,Multiply:()=>_n,Neg:()=>ti,NonMaxSuppressionV3:()=>Rn,NonMaxSuppressionV4:()=>Fn,NonMaxSuppressionV5:()=>On,NotEqual:()=>Dn,OP_SCOPE_SUFFIX:()=>km,OneHot:()=>Pn,OnesLike:()=>sa,Optimizer:()=>We,OptimizerConstructors:()=>Ou,Pack:()=>aa,PadV2:()=>Mn,Pool:()=>F3,Pow:()=>ia,Prelu:()=>Bn,Prod:()=>Ln,RMSPropOptimizer:()=>bi,RaggedGather:()=>Xi,RaggedRange:()=>Yi,RaggedTensorToTensor:()=>Zi,Range:()=>pa,Rank:()=>Sm,Real:()=>Qi,RealDiv:()=>on,Reciprocal:()=>Vn,Reduction:()=>ie,Relu:()=>Gn,Relu6:()=>Un,Reshape:()=>ua,ResizeBilinear:()=>Wn,ResizeBilinearGrad:()=>ri,ResizeNearestNeighbor:()=>zn,ResizeNearestNeighborGrad:()=>ei,Reverse:()=>Hn,RotateWithOffset:()=>ls,Round:()=>Kn,Rsqrt:()=>qn,SGDOptimizer:()=>Ts,ScatterNd:()=>jn,SearchSorted:()=>Yn,Select:()=>ca,Selu:()=>Zn,Sigmoid:()=>ts,Sign:()=>Jn,Sin:()=>ma,Sinh:()=>Qn,Slice:()=>la,Softmax:()=>os,Softplus:()=>es,SpaceToBatchND:()=>da,SparseFillEmptyRows:()=>ga,SparseReshape:()=>ns,SparseSegmentMean:()=>xa,SparseSegmentSum:()=>ya,SparseToDense:()=>ss,SplitV:()=>ha,Sqrt:()=>rs,Square:()=>Ji,SquaredDifference:()=>as,StaticRegexReplace:()=>oi,Step:()=>so,StridedSlice:()=>is,StringNGrams:()=>ba,StringSplit:()=>Ia,StringToHashBucketFast:()=>wa,Sub:()=>Ca,Sum:()=>fa,Tan:()=>Sa,Tanh:()=>ps,Tensor:()=>Lt,TensorBuffer:()=>Pt,TensorScatterUpdate:()=>Xn,Tile:()=>Mr,TopK:()=>us,Transform:()=>cs,Transpose:()=>Br,Unique:()=>va,Unpack:()=>Na,UnsortedSegmentSum:()=>tp,UpperBound:()=>O3,Variable:()=>fs,ZerosLike:()=>Ta,_FusedMatMul:()=>ao,abs:()=>be,acos:()=>Ic,acosh:()=>wc,add:()=>pt,addN:()=>xg,all:()=>Cc,any:()=>Sc,argMax:()=>vc,argMin:()=>Nc,asin:()=>Tc,asinh:()=>kc,atan:()=>Ec,atan2:()=>$c,atanh:()=>Ac,avgPool:()=>up,avgPool3d:()=>wg,backend:()=>Rx,backend_util:()=>S,basicLSTMCell:()=>Cg,batchNorm:()=>mo,batchNorm2d:()=>Sg,batchNorm3d:()=>vg,batchNorm4d:()=>Ng,batchToSpaceND:()=>cp,bincount:()=>Rc,bitwiseAnd:()=>Tg,booleanMaskAsync:()=>Lw,broadcastArgs:()=>kg,broadcastTo:()=>fo,broadcast_util:()=>pr,browser:()=>ry,buffer:()=>at,cast:()=>yt,ceil:()=>Fc,clipByValue:()=>Oc,clone:()=>ir,complex:()=>qe,concat:()=>Kt,concat1d:()=>Pc,concat2d:()=>Eg,concat3d:()=>$g,concat4d:()=>Ag,conv1d:()=>Mc,conv2d:()=>go,conv2dTranspose:()=>Bc,conv3d:()=>_g,conv3dTranspose:()=>Dg,copyRegisteredKernels:()=>V3,cos:()=>Lc,cosh:()=>Vc,cosineWindow:()=>$u,cumprod:()=>Gc,cumsum:()=>zc,customGrad:()=>ze,denseBincount:()=>Rg,deprecationWarn:()=>_x,depthToSpace:()=>Wc,depthwiseConv2d:()=>Ea,device_util:()=>Va,diag:()=>Fg,dilation2d:()=>Uc,disableDeprecationWarnings:()=>tz,dispose:()=>pe,disposeVariables:()=>ez,div:()=>$t,divNoNan:()=>Hc,dot:()=>Kc,dropout:()=>Kw,einsum:()=>$a,elu:()=>fp,enableDebugMode:()=>JG,enableProdMode:()=>QG,enclosingPowerOfTwo:()=>Bm,engine:()=>lr,ensureShape:()=>Og,env:()=>F,equal:()=>mp,erf:()=>qc,euclideanNorm:()=>jc,exp:()=>ur,expandDims:()=>Ye,expm1:()=>Xc,eye:()=>Yc,fft:()=>Fa,fill:()=>ho,findBackend:()=>pz,findBackendFactory:()=>uz,floor:()=>dp,floorDiv:()=>lp,fused:()=>Lm,gather:()=>hp,gatherND:()=>Uw,gather_util:()=>Al,getBackend:()=>Dx,getGradient:()=>xm,getKernel:()=>ep,getKernelsForBackend:()=>fc,grad:()=>gw,grads:()=>xw,greater:()=>xs,greaterEqual:()=>gp,ifft:()=>Cs,imag:()=>_a,image:()=>BC,inTopKAsync:()=>qw,io:()=>Fu,irfft:()=>Rp,isFinite:()=>Zc,isInf:()=>Qc,isNaN:()=>Jc,keep:()=>Je,kernel_impls:()=>De,leakyRelu:()=>xp,less:()=>ci,lessEqual:()=>Da,linalg:()=>LC,linspace:()=>Mg,loadGraphModel:()=>Ol,localResponseNormalization:()=>tl,log:()=>Wr,log1p:()=>yp,logSigmoid:()=>el,logSoftmax:()=>rl,logSumExp:()=>Ip,logicalAnd:()=>ys,logicalNot:()=>wp,logicalOr:()=>Cp,logicalXor:()=>ol,losses:()=>VC,lowerBound:()=>Bg,matMul:()=>_t,math:()=>ey,max:()=>_r,maxPool:()=>Sp,maxPool3d:()=>Lg,maxPoolWithArgmax:()=>Vg,maximum:()=>vp,mean:()=>bs,memory:()=>rz,meshgrid:()=>Gg,min:()=>ui,minimum:()=>Is,mirrorPad:()=>nl,mod:()=>sl,moments:()=>zg,movingAverage:()=>Vw,mul:()=>Z,multiRNNCell:()=>Wg,multinomial:()=>Ug,neg:()=>Ce,nextFrame:()=>nf,norm:()=>gs,notEqual:()=>Np,oneHot:()=>li,ones:()=>yo,onesLike:()=>al,op:()=>N,outerProduct:()=>Hg,pad:()=>Dr,pad1d:()=>Kg,pad2d:()=>qg,pad3d:()=>jg,pad4d:()=>Xg,pool:()=>il,pow:()=>zr,prelu:()=>kp,print:()=>pl,prod:()=>ul,profile:()=>oz,raggedGather:()=>Yg,raggedRange:()=>Zg,raggedTensorToTensor:()=>Qg,rand:()=>Jg,randomGamma:()=>lx,randomNormal:()=>cl,randomStandardNormal:()=>mx,randomUniform:()=>Ap,randomUniformInt:()=>fx,range:()=>Ra,ready:()=>az,real:()=>ws,reciprocal:()=>ll,registerBackend:()=>Pp,registerGradient:()=>M3,registerKernel:()=>ni,relu:()=>bo,relu6:()=>_p,removeBackend:()=>iz,reshape:()=>M,reverse:()=>Ze,reverse1d:()=>dx,reverse2d:()=>hx,reverse3d:()=>gx,reverse4d:()=>xx,rfft:()=>Oa,round:()=>Dp,rsqrt:()=>ml,scalar:()=>dt,scatterND:()=>Gw,scatter_util:()=>Ba,searchSorted:()=>ku,selu:()=>fl,separableConv2d:()=>dl,serialization:()=>jx,setBackend:()=>sz,setPlatform:()=>cz,setdiff1dAsync:()=>yx,sigmoid:()=>Ar,sign:()=>hl,signal:()=>qm,sin:()=>gl,sinh:()=>xl,slice:()=>St,slice1d:()=>bx,slice2d:()=>Ix,slice3d:()=>wx,slice4d:()=>Cx,slice_util:()=>Yt,softmax:()=>yl,softplus:()=>bp,spaceToBatchND:()=>Tp,sparse:()=>GC,sparseToDense:()=>Ww,spectral:()=>MC,split:()=>Ur,sqrt:()=>Pe,square:()=>Ie,squaredDifference:()=>Fp,squeeze:()=>Pa,stack:()=>_e,step:()=>Op,stridedSlice:()=>bl,string:()=>zC,sub:()=>ft,sum:()=>Rt,sumOutType:()=>ii,tan:()=>Il,tanh:()=>pi,tensor:()=>Se,tensor1d:()=>Te,tensor2d:()=>Ma,tensor3d:()=>wl,tensor4d:()=>Sx,tensor5d:()=>vx,tensor6d:()=>Nx,tensorScatterUpdate:()=>kx,tensor_util:()=>dg,test_util:()=>cx,tidy:()=>wt,tile:()=>xo,time:()=>nz,topk:()=>Cl,train:()=>xU,transpose:()=>La,truncatedNormal:()=>Ex,unique:()=>Sl,unregisterGradient:()=>L3,unregisterKernel:()=>B3,unsortedSegmentSum:()=>vl,unstack:()=>Qe,upcastType:()=>me,upperBound:()=>$x,util:()=>y,valueAndGrad:()=>yw,valueAndGrads:()=>bw,variable:()=>Ax,variableGrads:()=>Am,version_core:()=>M0,where:()=>je,whereAsync:()=>Nl,zeros:()=>cr,zerosLike:()=>fe});var Ao=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},Pr=class{refCount(t){return wr("refCount")}incRef(t){return wr("incRef")}timerAvailable(){return!0}time(t){return wr("time")}read(t){return wr("read")}readSync(t){return wr("readSync")}readToGPU(t,e){return wr("readToGPU")}numDataIds(){return wr("numDataIds")}disposeData(t,e){return wr("disposeData")}write(t,e,o){return wr("write")}move(t,e,o,n,s){return wr("move")}createTensorFromGPUData(t,e,o){return wr("createTensorFromGPUData")}memory(){return wr("memory")}floatPrecision(){return wr("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return wr("dispose")}};function wr(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function _I(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,dm(r,t,e)}function u3(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,dm(r,e,o),dm(t,e,o)}function mu(r,t,e){return Math.max(r,Math.min(t,e))}function c3(r){return r%2===0?r:r+1}function dm(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function l3(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function m3(r,t){let e=Math.random();return t*e+(1-e)*r}function f3(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Xt(r,t,e=""){E(He(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function $r(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function vt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function d3(r){return r.length===0}function qh(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==null&&t[e]!==null&&r[e]!==t[e])return!1;return!0}function He(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function Rs(r){return r%1===0}function h3(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function g3(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function x3(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return _I(t),t}function Ri(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function y3(r,t=n=>0,e,o){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}o!=null?o(i,p):setTimeout(i,p)};i()})}function b3(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Xa(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>Rs(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function jh(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Xa(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function Xh(r,t){return hm(r,t)}function hm(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Yh(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function Zh(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function I3(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function fu(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function Qh(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function to(r){return typeof r=="string"||r instanceof String}function DI(r){return typeof r=="boolean"}function RI(r){return typeof r=="number"}function Ya(r){return Array.isArray(r)?Ya(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":RI(r)?"float32":to(r)?"string":DI(r)?"bool":"float32"}function _o(r){return!!(r&&r.constructor&&r.call&&r.apply)}function du(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Do(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function FI(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((p,u)=>p*u)*(o?2:1);for(let p=0;p<s;p++)n[p]=FI(r+p*i,a,e,o)}return n}function Di(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return FI(0,r,t,e)}function w3(r,t){if(Array.isArray(r))return r;if(t==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(t==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${t}`)}function cc(r,t){let e=hu(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function hu(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function C3(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return Di(r,new Float32Array(e));if(t==="int32")return Di(r,new Int32Array(e));if(t==="bool")return Di(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Jt(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function S3(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function v3(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Fi(r){return r&&r.then&&typeof r.then=="function"}var OI="tfjsflags",gu=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=T3,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Fi(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);OI in t&&t[OI].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=E3(n,s)})}};function T3(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(k3(t,o[0],o[1]),o.join("="))),t}function k3(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function E3(r,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function F(){return gm}var gm=null;function PI(r){gm=r}var Jh;function tg(){if(Jh==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Jh=r}return Jh}function $3(){let r=tg();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function lc(r,t){let e=$3();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var Fs="Abs",Ro="Acos",Fo="Acosh",eo="Add",Oo="AddN",Os="All",Ps="Any",Ms="ArgMax",Bs="ArgMin",Po="Asin",Mo="Asinh",Bo="Atan",Lo="Atanh",Vo="Atan2",Go="AvgPool",Oi="AvgPoolGrad",Ls="AvgPool3D",Pi="AvgPool3DGrad",zo="BatchMatMul",Vs="BatchToSpaceND",Wo="Bincount",Uo="BitwiseAnd",A3="BroadcastTo",Gs="BroadcastArgs",ro="Cast",Ho="Ceil",oo="ClipByValue",Mi="Complex",Bi="ComplexAbs",zs="Concat",Ko="Conv2D",Li="Conv2DBackpropFilter",qo="Conv2DBackpropInput",jo="Conv3D",Za="Conv3DBackpropFilterV2",Xo="Conv3DBackpropInputV2",Ws="Cos",Yo="Cosh",Zo="Cumprod",Qo="Cumsum",Jo="CropAndResize",Us="DenseBincount",tn="DepthToSpace",en="DepthwiseConv2dNative",Vi="DepthwiseConv2dNativeBackpropFilter",Gi="DepthwiseConv2dNativeBackpropInput",Hs="Diag",rn="Dilation2D",zi="Dilation2DBackpropInput",Wi="Dilation2DBackpropFilter",xu="Draw",on="RealDiv",Ui="Einsum",Ks="Elu",Qa="EluGrad",qs="Erf",nn="Equal",js="Exp",Xs="ExpandDims",sn="Expm1",yu="FFT",Ys="Fill",an="FlipLeftRight",pn="Floor",un="FloorDiv",cn="FusedBatchNorm",Zs="GatherV2",ln="GatherNd",mn="Greater",fn="GreaterEqual",no="Identity",Hi="IFFT",Ki="Imag",dn="IsFinite",hn="IsInf",gn="IsNan",xn="LeakyRelu",yn="Less",bn="LessEqual",In="LinSpace",Qs="Log",wn="Log1p",Cn="LogicalAnd",Sn="LogicalNot",vn="LogicalOr",eg="LogicalXor",_3="LogSoftmax",D3="LowerBound",Js="LRN",Ja="LRNGrad",R3="MatrixBandPart",ta="Max",Nn="Maximum",Tn="MaxPool",qi="MaxPoolGrad",ea="MaxPool3D",ji="MaxPool3DGrad",ra="MaxPoolWithArgmax",kn="Mean",oa="Min",En="Minimum",$n="MirrorPad",na="Mod",An="Multinomial",_n="Multiply",ti="Neg",Dn="NotEqual",Rn="NonMaxSuppressionV3",Fn="NonMaxSuppressionV4",On="NonMaxSuppressionV5",sa="OnesLike",Pn="OneHot",aa="Pack",Mn="PadV2",F3="Pool",ia="Pow",Bn="Prelu",Ln="Prod",Xi="RaggedGather",Yi="RaggedRange",Zi="RaggedTensorToTensor",pa="Range",Qi="Real",Vn="Reciprocal",Gn="Relu",ua="Reshape",zn="ResizeNearestNeighbor",ei="ResizeNearestNeighborGrad",Wn="ResizeBilinear",ri="ResizeBilinearGrad",Un="Relu6",Hn="Reverse",Kn="Round",qn="Rsqrt",jn="ScatterNd",Xn="TensorScatterUpdate",Yn="SearchSorted",ca="Select",Zn="Selu",la="Slice",ma="Sin",Qn="Sinh",Jn="Sign",ts="Sigmoid",es="Softplus",rs="Sqrt",fa="Sum",da="SpaceToBatchND",ha="SplitV",os="Softmax",ga="SparseFillEmptyRows",ns="SparseReshape",xa="SparseSegmentMean",ya="SparseSegmentSum",ss="SparseToDense",as="SquaredDifference",Ji="Square",oi="StaticRegexReplace",is="StridedSlice",ba="StringNGrams",Ia="StringSplit",wa="StringToHashBucketFast",Ca="Sub",Sa="Tan",ps="Tanh",Mr="Tile",us="TopK",cs="Transform",Br="Transpose",va="Unique",Na="Unpack",tp="UnsortedSegmentSum",O3="UpperBound",Ta="ZerosLike",so="Step",bu="FromPixels",ls="RotateWithOffset",ao="_FusedMatMul",io="FusedConv2D",po="FusedDepthwiseConv2D";function ms(...r){F().getBool("IS_TEST")||F().getBool("PROD")||console.warn(...r)}function P3(...r){F().getBool("IS_TEST")||F().getBool("PROD")||console.log(...r)}var Iu=lc("kernelRegistry",()=>new Map),mc=lc("gradRegistry",()=>new Map);function ep(r,t){let e=rg(r,t);return Iu.get(e)}function xm(r){return mc.get(r)}function fc(r){let t=Iu.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function ni(r){let{kernelName:t,backendName:e}=r,o=rg(t,e);Iu.has(o)&&ms(`The kernel '${t}' for backend '${e}' is already registered`),Iu.set(o,r)}function M3(r){let{kernelName:t}=r;mc.has(t)&&F().getBool("DEBUG")&&ms(`Overriding the gradient for '${t}'`),mc.set(t,r)}function B3(r,t){let e=rg(r,t);if(!Iu.has(e))throw new Error(`The kernel '${r}' for backend '${t}' is not registered`);Iu.delete(e)}function L3(r){if(!mc.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);mc.delete(r)}function V3(r,t){fc(r).forEach(o=>{let n=Object.assign({},o,{backendName:t});ni(n)})}function rg(r,t){return`${t}_${r}`}var y={};Ot(y,{arraysEqual:()=>He,arraysEqualWithNull:()=>qh,assert:()=>E,assertNonNegativeIntegerDimensions:()=>Jt,assertNonNull:()=>$r,assertShapesMatch:()=>Xt,bytesFromStringArray:()=>Qh,bytesPerElement:()=>fu,checkConversionForErrors:()=>Yh,clamp:()=>mu,computeStrides:()=>Do,convertBackendValuesAndArrayBuffer:()=>w3,createScalarValue:()=>q3,createShuffledIndices:()=>x3,decodeString:()=>vu,distSquared:()=>f3,encodeString:()=>ai,fetch:()=>X3,fingerPrint64:()=>K3,flatten:()=>co,getArrayFromDType:()=>hm,getTypedArrayFromDType:()=>Xh,hasEncodingLoss:()=>I3,hexToLong:()=>dc,indexToLoc:()=>v3,inferDtype:()=>Ya,inferFromImplicitShape:()=>b3,isBoolean:()=>DI,isFunction:()=>_o,isInt:()=>Rs,isNumber:()=>RI,isPromise:()=>Fi,isScalarShape:()=>d3,isString:()=>to,isTypedArray:()=>le,isValidDtype:()=>Zh,locToIndex:()=>S3,makeOnesTypedArray:()=>cc,makeZerosNestedTypedArray:()=>C3,makeZerosTypedArray:()=>hu,nearestDivisor:()=>du,nearestLargerEven:()=>c3,now:()=>ap,parseAxisParam:()=>Xa,randUniform:()=>m3,repeatedTry:()=>y3,rightPad:()=>Ri,shuffle:()=>_I,shuffleCombo:()=>u3,sizeFromShape:()=>vt,sizeToSquarishShape:()=>g3,squeezeShape:()=>jh,sum:()=>l3,swap:()=>dm,tanh:()=>h3,toNestedArray:()=>Di,toTypedArray:()=>Su});function ym(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var ag=fm(jI());var sp=ag.default||ag;function dc(r){return sp.fromString(r,!0,16)}var YI=dc("c3a5c85c97cb3127"),np=dc("b492b66fbe98f273"),Ke=dc("9ae16a3b2f90404f");function sg(r){return r.xor(r.shru(47))}function ZI(r,t,e){let o=r.slice(t,t+e);return sp.fromBytes(Array.from(o),!0,!0)}function te(r,t){return ZI(r,t,8)}function XI(r,t){return ZI(r,t,4)}function Ae(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function si(r,t,e=dc("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function z3(r,t,e,o,n,s){n=n.add(r),s=Ae(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(Ae(n,44)),[n.add(o),s.add(a)]}function Im(r,t,e,o){return z3(te(r,t),te(r,t+8),te(r,t+16),te(r,t+24),e,o)}function W3(r,t=r.length){if(t>=8){let e=Ke.add(t*2),o=te(r,0).add(Ke),n=te(r,t-8),s=Ae(n,37).mul(e).add(o),a=Ae(o,25).add(n).mul(e);return si(s,a,e)}if(t>=4){let e=Ke.add(t*2),o=XI(r,0);return si(o.shl(3).add(t),XI(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return sg(Ke.mul(s).xor(YI.mul(a))).mul(Ke)}return Ke}function U3(r,t=r.length){let e=Ke.add(t*2),o=te(r,0).mul(np),n=te(r,8),s=te(r,t-8).mul(e),a=te(r,t-16).mul(Ke);return si(Ae(o.add(n),43).add(Ae(s,30)).add(a),o.add(Ae(n.add(Ke),18)).add(s),e)}function H3(r,t=r.length){let e=Ke.add(t*2),o=te(r,0).mul(Ke),n=te(r,8),s=te(r,t-8).mul(e),a=te(r,t-16).mul(Ke),i=Ae(o.add(n),43).add(Ae(s,30)).add(a),p=si(i,o.add(Ae(n.add(Ke),18)).add(s),e),u=te(r,16).mul(e),c=te(r,24),l=i.add(te(r,t-32)).mul(e),m=p.add(te(r,t-24)).mul(e);return si(Ae(u.add(c),43).add(Ae(l,30)).add(m),u.add(Ae(c.add(o),18)).add(l),e)}function K3(r,t=r.length){let e=sp.fromNumber(81,!0);if(t<=32)return t<=16?W3(r,t):U3(r,t);if(t<=64)return H3(r,t);let o=e,n=e.mul(np).add(113),s=sg(n.mul(Ke).add(113)).mul(Ke),a=[sp.UZERO,sp.UZERO],i=[sp.UZERO,sp.UZERO];o=o.mul(Ke).add(te(r,0));let p=0,u=(t-1>>6)*64,c=u+(t-1&63)-63;do o=Ae(o.add(n).add(a[0]).add(te(r,p+8)),37).mul(np),n=Ae(n.add(a[1]).add(te(r,p+48)),42).mul(np),o=o.xor(i[1]),n=n.add(a[0]).add(te(r,p+40)),s=Ae(s.add(i[0]),33).mul(np),a=Im(r,p,a[1].mul(np),o.add(i[0])),i=Im(r,p+32,s.add(i[1]),n.add(te(r,p+16))),[s,o]=[o,s],p+=64;while(p!==u);let l=np.add(s.and(255).shl(1));return p=c,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=Ae(o.add(n).add(a[0]).add(te(r,p+8)),37).mul(l),n=Ae(n.add(a[1]).add(te(r,p+48)),42).mul(l),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(te(r,p+40))),s=Ae(s.add(i[0]),33).mul(l),a=Im(r,p,a[1].mul(l),o.add(i[0])),i=Im(r,p+32,s.add(i[1]),n.add(te(r,p+16))),[s,o]=[o,s],si(si(a[0],i[0],l).add(sg(n).mul(YI)).add(s),si(a[1],i[1],l).add(o),l)}function q3(r,t){return t==="string"?ai(r):Su([r],t)}function j3(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Su(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=co(r)),F().getBool("DEBUG")&&Yh(r,t),j3(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function ap(){return F().platform.now()}function X3(r,t){return F().platform.fetch(r,t)}function ai(r,t="utf-8"){return t=t||"utf-8",F().platform.encode(r,t)}function vu(r,t="utf-8"){return t=t||"utf-8",F().platform.decode(r,t)}function le(r){return F().platform.isTypedArray!=null?F().platform.isTypedArray(r):ym(r)}function co(r,t=[],e=!1){if(t==null&&(t=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Fi(r)||r==null||le(r)&&e)t.push(r);else if(Array.isArray(r)||le(r))for(let o=0;o<r.length;++o)co(r[o],t,e);else{let o=-1;for(let n of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)co(r[n],t,e)}return t}var wm=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new ig)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=ap();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let u of n)u.dataSync();a=Promise.resolve({kernelMs:ap()-i})}if(F().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let u=0;u<n.length;u++){let c=n[u];c.data().then(l=>{Y3(l,c.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(u=>u.kernelMs),extraInfo:a.then(u=>u.getExtraProfileInfo!=null?u.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(p=>{this.logger.logKernelProfile(e,i,p[0],p[1],s,p[2])})})}};function Y3(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var ig=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?Ri(`${n}ms`,9):n.error,p=Ri(t,25),u=e.rank,c=e.size,l=Ri(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let h=d.shape||e.shape,g=h.length;m+=`${f}: ${g}D ${g>0?h:""} `}}console.log(`%c${p}	%c${i}	%c${u}D ${l}	%c${c}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function QI(r,t,e){let o={},n={};for(let p=0;p<t.length;p++)o[t[p].id]=!0;for(let p=0;p<r.length;p++){let u=r[p],c=u.inputs;for(let l in c){let m=c[l],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){u.outputs.forEach(h=>o[h.id]=!0),f=!0,n[u.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let u=r[p],c=u.inputs;for(let l=0;l<u.outputs.length;l++)if(s[u.outputs[l].id]){for(let m in c)s[c[m].id]=!0,a[u.id]=!0;break}}let i=[];for(let p=0;p<r.length;p++){let u=r[p];if(n[u.id]&&a[u.id]){let c={};for(let m in u.inputs){let f=u.inputs[m];o[f.id]&&(c[m]=f)}let l=Object.assign({},u);l.inputs=c,l.outputs=u.outputs,i.push(l)}}return i}function JI(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(p=>{let u=r[p.id];u!=null?a.push(u):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let p in s.inputs){if(!(p in i))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(i)}.`);let u=e(()=>i[p]());if(u.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${u.dtype}'`);let c=s.inputs[p];if(!He(u.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${u.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=u;else{let l=r[c.id];r[c.id]=o(l,u),l.dispose()}}}}var tw=20,hc=3,pg=7;function ew(r,t,e,o){let n=Do(t),s=Z3(r,t,e,n),a=t.length,i=Cm(r,t,e,n,s),p=["Tensor"];return o&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(i.map(u=>"    "+u).join(`
`)),p.join(`
`)}function Z3(r,t,e,o){let n=vt(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,p=e==="complex64"?xc(r):r;if(i>1)for(let u=0;u<n/s;u++){let c=u*s;for(let l=0;l<s;l++)a[l]=Math.max(a[l],gc(p[c+l],0,e).length)}return a}function gc(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(pg))} + ${parseFloat(r[1].toFixed(pg))}j`:to(r)?o=`'${r}'`:e==="bool"?o=rw(r):o=parseFloat(r.toFixed(pg)).toString(),Ri(o,t)}function rw(r){return r===0?"false":"true"}function Cm(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],p=t.length;if(p===0){if(e==="complex64"){let h=xc(r);return[gc(h[0],0,e)]}return e==="bool"?[rw(r[0])]:[r[0].toString()]}if(p===1){if(i>tw){let g=hc*a,x=Array.from(r.slice(0,g)),b=Array.from(r.slice((i-hc)*a,i*a));return e==="complex64"&&(x=xc(x),b=xc(b)),["["+x.map((I,w)=>gc(I,n[w],e)).join(", ")+", ..., "+b.map((I,w)=>gc(I,n[i-hc+w],e)).join(", ")+"]"]}return["["+(e==="complex64"?xc(r):Array.from(r)).map((g,x)=>gc(g,n[x],e)).join(", ")+"]"]}let u=t.slice(1),c=o.slice(1),l=o[0]*a,m=[];if(i>tw){for(let h=0;h<hc;h++){let g=h*l,x=g+l;m.push(...Cm(r.slice(g,x),u,e,c,n,!1))}m.push("...");for(let h=i-hc;h<i;h++){let g=h*l,x=g+l;m.push(...Cm(r.slice(g,x),u,e,c,n,h===i-1))}}else for(let h=0;h<i;h++){let g=h*l,x=g+l;m.push(...Cm(r.slice(g,x),u,e,c,n,h===i-1))}let f=p===2?",":"";m[0]="["+(i>0?m[0]+f:"");for(let h=1;h<m.length-1;h++)m[h]=" "+m[h]+f;let d=`,
`;for(let h=2;h<p;h++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function xc(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Pt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=vt(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||hm(e,this.size),this.strides=Do(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return lo().makeTensor(this.values,this.shape,this.dtype)}},lo=null,Nu=null,Q3=null;function ow(r){lo=r}function nw(r){Nu=r}function sw(r){Q3=r}var Lt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=vt(t),this.strides=Do(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return Nu.buffer(this.shape,this.dtype,t)}bufferSync(){return Nu.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return Di(this.shape,t,this.dtype==="complex64")}arraySync(){return Di(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=lo().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>vu(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),lo().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=lo().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>vu(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await lo().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),lo().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Nu.print(this,t)}clone(){return this.throwIfDisposed(),Nu.clone(this)}toString(t=!1){let e=this.dataSync();return ew(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Nu.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),lo().makeVariable(this,t,e,o)}};Object.defineProperty(Lt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function _(){return lc("Tensor",()=>Lt)}_();var fs=class extends Lt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!He(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);lo().disposeTensor(this),this.dataId=t.dataId,lo().incRef(this,null)}dispose(){lo().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(fs,Symbol.hasInstance,{value:r=>r instanceof Lt&&r.assign!=null&&r.assign instanceof Function});var dg={};Ot(dg,{assertTypesMatch:()=>fg,getTensorsInContainer:()=>yc,isTensorInList:()=>tB,makeTypesMatch:()=>Ct});var Sm;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Sm||(Sm={}));var ug;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(ug||(ug={}));var cg;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(cg||(cg={}));var lg;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(lg||(lg={}));var mg;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(mg||(mg={}));var J3={float32:lg,int32:ug,bool:cg,complex64:mg};function me(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return J3[r][t]}function ii(r){return me(r,"int32")}function vm(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function Nm(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function Ct(r,t){if(r.dtype===t.dtype)return[r,t];let e=me(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function fg(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function tB(r,t){return t.some(e=>e.id===r.id)}function yc(r){let t=[];return aw(r,t,new Set),t}function aw(r,t,e){if(r==null)return;if(r instanceof Lt){t.push(r);return}if(!eB(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),aw(s,t,e))}}function eB(r){return Array.isArray(r)||typeof r=="object"}function hg(r){return r.kernelName!=null}var Tm=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},bc=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new Tm}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(ms(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new wm(this.backendInstance),!0}setupRegisteredKernels(){fc(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){fc(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof Pr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,ms(`Initialization of backend ${t} failed`),ms(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return ms(`Initialization of backend ${t} failed`),ms(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=k.runKernel(no,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",p={x:a},u={dtype:i};return k.runKernel(ro,p,u)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(ep(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let p,u=hg(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(hg(t)){let{kernelName:d,inputs:h,attrs:g}=t;this.backendName==null&&this.backend;let x=ep(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();p=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let I=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,I);let w=I.map(T=>T.rank!=null?T:this.makeTensorFromTensorInfo(T));if(n){let T=this.getTensorsForGradient(d,h,w);o=this.saveTensorsForBackwardMode(T)}return w}}else{let{forwardFunc:d}=t,h=g=>{n&&(o=g.map(x=>this.keep(this.clone(x))))};i=()=>{let g=this.backend.numDataIds();p=this.tidy(()=>d(this.backend,h));let x=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(u,g,x),x}}let{inputs:c,attrs:l}=t,m=hg(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(u,c,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(u,c,e,m,o,l),this.state.profiling&&this.state.activeProfile.kernels.push({name:u,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(d=>c[d]!=null?c[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=xm(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(u=>e[u])):i=s.map(u=>e[u]);let p=o.filter((u,c)=>a[c]);return i.concat(p)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&to(t[0])&&(s=t.map(p=>ai(p)));let a=n.write(s,e,o),i=new Lt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let p=this.state.tensorInfo.get(a),u=Qh(s);this.state.numBytes+=u-p.bytes,p.bytes=u}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Lt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new fs(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*fu(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof fs||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*fu(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},p=xm(t);p!=null&&(n=p.gradFunc),n!=null&&(i.gradient=u=>(u=u.map((c,l)=>{if(c==null){let m=o[l],f=hu(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return c}),n(u.length>1?u:u[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=yc(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof Lt,()=>"The result y returned by f() must be a tensor.");let a=QI(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??rB(s.shape),JI(i,a,u=>this.tidy(u),oB);let p=e.map(u=>i[u.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(u=>{for(let c of u.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return E(_o(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof Lt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,p)=>{n[p]=i});let s=(i,p)=>(o=t(...e,p),E(o.value instanceof Lt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(_o(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,p)=>{let u=o.gradFunc(i,p),c=Array.isArray(u)?u:[u];E(c.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(c.every(m=>m instanceof Lt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let l={};return c.forEach((m,f)=>{l[f]=()=>m}),l};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=ap(),o=await this.backend.time(t);return o.wallMs=ap()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new Tm;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};bc.nextTensorId=0;bc.nextVariableId=0;function rB(r){let t=cc(vt(r),"float32");return k.makeTensor(t,r,"float32")}function gg(){let r=tg();if(r._tfengine==null){let t=new gu(r);r._tfengine=new bc(t)}return PI(r._tfengine.ENV),ow(()=>r._tfengine),r._tfengine}var k=gg();function oB(r,t){let e={a:r,b:t};return k.runKernel("Add",e)}function Oe(r,t){let e=r;if(le(r))return t==="string"?[]:[r.length];if(vm(r)){let n=r.channels||"RGBA";return[r.height,r.width*n.length]}else if(Nm(r))return[r.buffer.size/(t==null?4:fu(t))];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||le(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&F().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&pw(r,o,[]),o}function pw(r,t,e){if(e=e||[],!Array.isArray(r)&&!le(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)pw(r[n],o,e.concat(n))}function iw(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function v(r,t,e,o="numeric"){if(r instanceof _())return iw(o,r.dtype,t,e),r;let n=Ya(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),iw(o,n,t,e),r==null||!le(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=Oe(r,n);!le(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?Su(r,n):co(r,[],!0);return k.makeTensor(i,s,n)}function ka(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>v(s,`${t}[${a}]`,e,o))}var km="__op";function N(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+km;let n=(...s)=>{k.startScope(e);try{let a=o(...s);return Fi(a)&&console.error("Cannot return a Promise inside of tidy."),k.endScope(a),a}catch(a){throw k.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function nB(r){let t=v(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return k.runKernel(Bi,e)}else{let e={x:t};return k.runKernel("Abs",e)}}var be=N({abs_:nB});function sB(r){let e={x:v(r,"x","acos")};return k.runKernel(Ro,e)}var Ic=N({acos_:sB});function aB(r){let e={x:v(r,"x","acosh")};return k.runKernel(Fo,e)}var wc=N({acosh_:aB});function iB(r,t){let e=v(r,"a","add"),o=v(t,"b","add");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel("Add",n)}var pt=N({add_:iB});function pB(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>v(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!He(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return k.runKernel(Oo,o)}var xg=N({addN_:pB});function uB(r,t=null,e=!1){let n={x:v(r,"x","all","bool")},s={axis:t,keepDims:e};return k.runKernel("All",n,s)}var Cc=N({all_:uB});function cB(r,t=null,e=!1){let n={x:v(r,"x","any","bool")},s={axis:t,keepDims:e};return k.runKernel("Any",n,s)}var Sc=N({any_:cB});function lB(r,t=0){let o={x:v(r,"x","argMax")},n={axis:t};return k.runKernel(Ms,o,n)}var vc=N({argMax_:lB});function mB(r,t=0){let o={x:v(r,"x","argMin")},n={axis:t};return k.runKernel(Bs,o,n)}var Nc=N({argMin_:mB});function fB(r){let e={x:v(r,"x","asin")};return k.runKernel(Po,e)}var Tc=N({asin_:fB});function dB(r){let e={x:v(r,"x","asinh")};return k.runKernel(Mo,e)}var kc=N({asinh_:dB});function hB(r){let e={x:v(r,"x","atan")};return k.runKernel(Bo,e)}var Ec=N({atan_:hB});function gB(r,t){let e=v(r,"a","atan2"),o=v(t,"b","atan2");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel(Vo,n)}var $c=N({atan2_:gB});function xB(r){let e={x:v(r,"x","atanh")};return k.runKernel(Lo,e)}var Ac=N({atanh_:xB});function yB(r,t){let e=v(r,"x","cast");if(!Zh(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return k.runKernel(ro,o,n)}var yt=N({cast_:yB});function bB(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],p=cw(n);return pp(r,i,e,s,o,null,null,p)}function bg(r,t,e,o,n,s,a="channelsLast"){let[i,p]=_c(t),u;if(a==="channelsLast")u=[i,p,r[3],r[3]];else if(a==="channelsFirst")u=[i,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return pp(r,u,e,o,n,s,!1,a)}function IB(r,t,e,o,n,s,a="NDHWC"){let[i,p,u]=yg(t),c,l;if(a==="NDHWC")l="channelsLast",c=[i,p,u,r[4],r[4]];else if(a==="NCDHW")l="channelsFirst",c=[i,p,u,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return uw(r,c,e,o,n,!1,l,s)}function pp(r,t,e,o,n,s,a=!1,i="channelsLast"){let[p,u,c,l]=[-1,-1,-1,-1];if(i==="channelsLast")[p,u,c,l]=r;else if(i==="channelsFirst")[p,l,u,c]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[h,g]=_c(e),[x,b]=_c(o),I=Tu(m,x),w=Tu(f,b),{padInfo:T,outHeight:$,outWidth:A}=SB(n,u,c,h,g,I,w,s,i),D=a?d*l:d,R;return i==="channelsFirst"?R=[p,D,$,A]:i==="channelsLast"&&(R=[p,$,A,D]),{batchSize:p,dataFormat:i,inHeight:u,inWidth:c,inChannels:l,outHeight:$,outWidth:A,outChannels:D,padInfo:T,strideHeight:h,strideWidth:g,filterHeight:m,filterWidth:f,effectiveFilterHeight:I,effectiveFilterWidth:w,dilationHeight:x,dilationWidth:b,inShape:r,outShape:R,filterShape:t}}function uw(r,t,e,o,n,s=!1,a="channelsLast",i){let[p,u,c,l,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,u,c,l,m]=r;else if(a==="channelsFirst")[p,m,u,c,l]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,h,,g]=t,[x,b,I]=yg(e),[w,T,$]=yg(o),A=Tu(f,w),D=Tu(d,T),R=Tu(h,$),{padInfo:O,outDepth:P,outHeight:B,outWidth:L}=vB(n,u,c,l,x,b,I,A,D,R,i),G=s?g*m:g,V;return a==="channelsFirst"?V=[p,G,P,B,L]:a==="channelsLast"&&(V=[p,P,B,L,G]),{batchSize:p,dataFormat:a,inDepth:u,inHeight:c,inWidth:l,inChannels:m,outDepth:P,outHeight:B,outWidth:L,outChannels:G,padInfo:O,strideDepth:x,strideHeight:b,strideWidth:I,filterDepth:f,filterHeight:d,filterWidth:h,effectiveFilterDepth:A,effectiveFilterHeight:D,effectiveFilterWidth:R,dilationDepth:w,dilationHeight:T,dilationWidth:$,inShape:r,outShape:V,filterShape:t}}function wB(r,t,e,o,n){o==null&&(o=Ig(r,t,e));let s=r[0],a=r[1],i=Dc((s-t+2*o)/e+1,n),p=Dc((a-t+2*o)/e+1,n);return[i,p]}function CB(r,t,e,o,n,s){n==null&&(n=Ig(r,t[0],o[0]));let a=[0,0,0,e];for(let i=0;i<3;i++)r[i]+2*n>=t[i]&&(a[i]=Dc((r[i]-t[i]+2*n)/o[i]+1,s));return a}function Ig(r,t,e,o=1){let n=Tu(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function _c(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function yg(r){return typeof r=="number"?[r,r,r]:r}function Tu(r,t){return t<=1?r:r+(r-1)*(t-1)}function SB(r,t,e,o,n,s,a,i,p){let u,c,l;if(typeof r=="number"){u={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=wB([t,e],s,o,r,i);c=f[0],l=f[1]}else if(r==="same"){c=Math.ceil(t/o),l=Math.ceil(e/n);let m=Math.max(0,(c-1)*o+s-t),f=Math.max(0,(l-1)*n+a-e),d=Math.floor(m/2),h=m-d,g=Math.floor(f/2),x=f-g;u={top:d,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")u={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((t-s+1)/o),l=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],d=p==="channelsLast"?r[2][0]:r[3][0],h=p==="channelsLast"?r[2][1]:r[3][1];u={top:m,bottom:f,left:d,right:h,type:m===0&&f===0&&d===0&&h===0?"VALID":"EXPLICIT"},c=Dc((t-s+m+f)/o+1,i),l=Dc((e-a+d+h)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:u,outHeight:c,outWidth:l}}function vB(r,t,e,o,n,s,a,i,p,u,c){let l,m,f,d;if(r==="valid"&&(r=0),typeof r=="number"){l={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=CB([t,e,o,1],[i,p,u],1,[n,s,a],r,c);m=g[0],f=g[1],d=g[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let h=(m-1)*n+i-t,g=(f-1)*s+p-e,x=(d-1)*a+u-o,b=Math.floor(h/2),I=h-b,w=Math.floor(g/2),T=g-w,$=Math.floor(x/2),A=x-$;l={top:w,bottom:T,left:$,right:A,front:b,back:I,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outDepth:m,outHeight:f,outWidth:d}}function Dc(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function ip(r){let[t,e,o]=_c(r);return t===1&&e===1&&o===1}function Ge(r,t){return ip(r)||ip(t)}function ds(r){return _c(r).every(t=>t>0)}function cw(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function ge(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(Rs(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(Rs(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function NB(r,t){let o={x:v(r,"x","reshape","string_or_numeric")},n={shape:t};return k.runKernel(ua,o,n)}var M=N({reshape_:NB});function TB(r,t,e,o,n){let s=v(r,"x","avgPool","float32"),a=1;E(Ge(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,p=!1;s.rank===3&&(p=!0,i=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),ge("avgPool",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},l=k.runKernel(Go,u,c);return l=yt(l,s.dtype),p?M(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var up=N({avgPool_:TB});function kB(r,t,e,o,n,s="NDHWC"){let a=v(r,"x","avgPool3d","float32"),i=a,p=!1;a.rank===4&&(p=!0,i=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),E(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),ge("avgPool3d",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},l=k.runKernel(Ls,u,c);return l=yt(l,i.dtype),p?M(l,[l.shape[1],l.shape[2],l.shape[3],l.shape[4]]):l}var wg=N({avgPool3d_:kB});function EB(r){let e={x:v(r,"x","clone","string_or_numeric")};return k.runKernel(no,e)}var ir=N({clone_:EB});function $B(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=ka(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return ir(e[0]);let o=e,n={axis:t};return k.runKernel(zs,o,n)}var Kt=N({concat_:$B});function AB(r,t,e=!1,o=!1){let n=v(r,"a","matMul"),s=v(t,"b","matMul");[n,s]=Ct(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return k.runKernel(zo,a,i)}var _t=N({matMul_:AB});function _B(r,t){let e=v(r,"a","mul"),o=v(t,"b","mul");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel(_n,n)}var Z=N({mul_:_B});function DB(r){let e={x:v(r,"x","sigmoid","float32")};return k.runKernel(ts,e)}var Ar=N({sigmoid_:DB});function RB(r,t,e){let o=v(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return k.runKernel(la,n,s)}var St=N({slice_:RB});function FB(r){let e={x:v(r,"x","tanh","float32")};return k.runKernel(ps,e)}var pi=N({tanh_:FB});function OB(r,t,e,o,n,s){let a=v(r,"forgetBias","basicLSTMCell"),i=v(t,"lstmKernel","basicLSTMCell"),p=v(e,"lstmBias","basicLSTMCell"),u=v(o,"data","basicLSTMCell"),c=v(n,"c","basicLSTMCell"),l=v(s,"h","basicLSTMCell"),m=Kt([u,l],1),f=_t(m,i),d=pt(f,p),h=d.shape[0],g=d.shape[1]/4,x=[h,g],b=St(d,[0,0],x),I=St(d,[0,g],x),w=St(d,[0,g*2],x),T=St(d,[0,g*3],x),$=pt(Z(Ar(b),pi(I)),Z(c,Ar(pt(a,w)))),A=Z(pi($),Ar(T));return[$,A]}var Cg=N({basicLSTMCell_:OB});function PB(r,t,e){let o=v(r,"x","batchToSpaceND"),n=t.reduce((i,p)=>i*p);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return k.runKernel(Vs,s,a)}var cp=N({batchToSpaceND_:PB});function lw(r){let t;return r.rank===0||r.rank===1?t=M(r,[1,1,1,r.size]):r.rank===2?t=M(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function MB(r,t,e,o,n,s){s==null&&(s=.001);let a=v(r,"x","batchNorm"),i=v(t,"mean","batchNorm"),p=v(e,"variance","batchNorm"),u;n!=null&&(u=v(n,"scale","batchNorm"));let c;o!=null&&(c=v(o,"offset","batchNorm")),E(i.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(c==null||i.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(u==null||i.rank===u.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:lw(a),scale:u,offset:c,mean:i,variance:p},f={varianceEpsilon:s},d=k.runKernel(cn,m,f);return M(d,a.shape)}var mo=N({batchNorm_:MB});function BB(r,t,e,o,n,s){let a=v(r,"x","batchNorm"),i=v(t,"mean","batchNorm"),p=v(e,"variance","batchNorm"),u;n!=null&&(u=v(n,"scale","batchNorm"));let c;return o!=null&&(c=v(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),u!=null&&E(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${u.rank}.`),c!=null&&E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),mo(a,i,p,c,u,s)}var Sg=N({batchNorm2d_:BB});function LB(r,t,e,o,n,s){let a=v(r,"x","batchNorm"),i=v(t,"mean","batchNorm"),p=v(e,"variance","batchNorm"),u;n!=null&&(u=v(n,"scale","batchNorm"));let c;return o!=null&&(c=v(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),u!=null&&E(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${u.rank}.`),c!=null&&E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),mo(a,i,p,c,u,s)}var vg=N({batchNorm3d_:LB});function VB(r,t,e,o,n,s){let a=v(r,"x","batchNorm"),i=v(t,"mean","batchNorm"),p=v(e,"variance","batchNorm"),u;n!=null&&(u=v(n,"scale","batchNorm"));let c;return o!=null&&(c=v(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),u!=null&&E(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${u.rank}.`),c!=null&&E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),mo(a,i,p,c,u,s)}var Ng=N({batchNorm4d_:VB});function GB(r,t,e){let o=v(r,"x","bincount"),n=v(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return k.runKernel(Wo,s,a)}var Rc=N({bincount_:GB});function zB(r,t){let e=v(r,"x","bitwiseAnd"),o=v(t,"y","bitwiseAnd");if(!He(e.shape,o.shape))throw new Error(`BitwiseAnd: Tensors must have the same shape. x: ${e.shape}, y: ${o.shape}`);if(e.dtype!=="int32"||o.dtype!=="int32")throw new Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${e.dtype} and type of y: ${o.dtype}`);let n={a:e,b:o};return k.runKernel(Uo,n)}var Tg=N({bitwiseAnd_:zB});function WB(r,t){let e=v(r,"s0","broadcastArgs","int32"),o=v(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return k.runKernel(Gs,n)}var kg=N({broadcastArgs_:WB});function UB(r,t){let e=v(r,"broadcastTo","x"),o=e.shape;if(Jt(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let u=e.shape.slice();for(;u.length<t.length;)u.unshift(1);e=M(e,u)}let n=e.shape,s=Array.from(t);for(let u=t.length-1;u>=0;u--)if(n[u]===t[u])s[u]=1;else if(e.shape[u]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((u,c)=>u>1?c:-1).filter(u=>u>=0).length===0)return ir(e);let i={x:e},p={reps:s};return k.runKernel(Mr,i,p)}var fo=N({broadcastTo_:UB});function at(r,t="float32",e){return t=t||"float32",Jt(r),new Pt(r,t,e)}function HB(r){let e={x:v(r,"x","ceil","float32")};return k.runKernel(Ho,e)}var Fc=N({ceil_:HB});function ho(r,t,e){Jt(r),e=e||Ya(t);let o={shape:r,value:t,dtype:e};return k.runKernel(Ys,{},o)}function KB(r,t,e){let o=v(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return ho(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return k.runKernel(oo,n,s)}var Oc=N({clipByValue_:KB});function qB(r,t){let e=v(r,"real","complex"),o=v(t,"imag","complex");Xt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return k.runKernel(Mi,n)}var qe=N({complex_:qB});function jB(r){return Kt(r,0)}var Pc=N({concat1d_:jB});function XB(r,t){return Kt(r,t)}var Eg=N({concat2d_:XB});function YB(r,t){return Kt(r,t)}var $g=N({concat3d_:YB});function ZB(r,t){return Kt(r,t)}var Ag=N({concat4d_:ZB});function QB(r,t,e,o,n="NHWC",s=[1,1],a){let i=v(r,"x","conv2d","float32"),p=v(t,"filter","conv2d","float32"),u=i,c=!1;i.rank===3&&(c=!0,u=M(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(u.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${u.rank}.`),E(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),ge("conv2d",o,a);let l=n==="NHWC"?u.shape[3]:u.shape[1];E(l===p.shape[2],()=>`Error in conv2d: depth of input (${l}) must match input depth for filter ${p.shape[2]}.`),E(Ge(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(ds(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),E(ds(e),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:u,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(Ko,m,f);return c?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var go=N({conv2d_:QB});function JB(r,t,e,o,n="NWC",s=1,a){let i=v(r,"x","conv1d"),p=v(t,"filter","conv1d"),u=i,c=!1;i.rank===2&&(c=!0,u=M(i,[1,i.shape[0],i.shape[1]])),E(u.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${u.rank}.`),E(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),ge("conv1d",o,a),E(u.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${u.shape[2]}) must match input depth for filter ${p.shape[1]}.`),E(Ge(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(ds(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),E(ds(e),()=>"Error in conv1D: Stride should be larger than 0."),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let l=M(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=M(u,[u.shape[0],1,u.shape[1],u.shape[2]]),g=go(m,l,[1,e],o,"NHWC",[1,s],a);return c?M(g,[g.shape[2],g.shape[3]]):M(g,[g.shape[0],g.shape[2],g.shape[3]])}var Mc=N({conv1d_:JB});function tL(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,p=t,u=!1;t.rank===3&&(u=!0,p=M(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let c=s==="NHWC"?i[3]:i[1],l=s==="NHWC"?p.shape[3]:p.shape[1];E(c===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[2]}.`),E(l===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[3]}.`),ge("conv2dDerInput",n,a);let m={dy:p,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=k.runKernel(qo,m,f);return u?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Em=N({conv2DBackpropInput_:tL});function eL(r,t,e,o,n,s){let a=v(r,"x","conv2dTranspose"),i=v(t,"filter","conv2dTranspose");return Em(e,a,i,o,n,"NHWC",s)}var Bc=N({conv2dTranspose_:eL});function rL(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=v(r,"x","conv3d"),i=v(t,"filter","conv3d"),p=a,u=!1;a.rank===4&&(u=!0,p=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(p.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(Ge(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`),E(ds(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),E(ds(e),()=>"Error in conv3D: Strides should be larger than 0.");let c={x:p,filter:i},l={strides:e,pad:o,dataFormat:n,dilations:s},m=k.runKernel(jo,c,l);return u?M(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var _g=N({conv3d_:rL});function oL(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=M(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],u=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),E(u===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${u}) must match output depth for filter ${e.shape[4]}.`);let c={dy:a,filter:e},l={pad:n,strides:o,inputShape:s},m=k.runKernel(Xo,c,l);return i?M(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var mw=N({conv3DBackpropInput_:oL});function nL(r,t,e,o,n){let s=v(r,"x","conv3dTranspose"),a=v(t,"filter","conv3dTranspose");return mw(e,s,a,o,n)}var Dg=N({conv3dTranspose_:nL});function sL(r){let e={x:v(r,"x","cos","float32")};return k.runKernel("Cos",e)}var Lc=N({cos_:sL});function aL(r){let e={x:v(r,"x","cosh","float32")};return k.runKernel(Yo,e)}var Vc=N({cosh_:aL});function iL(r,t=0,e=!1,o=!1){let s={x:v(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Zo,s,a)}var Gc=N({cumprod_:iL});function pL(r,t=0,e=!1,o=!1){let s={x:v(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Qo,s,a)}var zc=N({cumsum_:pL});function uL(r,t,e,o=!1){let n=v(r,"x","denseBincount"),s=v(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return k.runKernel(Us,a,i)}var Rg=N({denseBincount_:uL});function cL(r,t,e="NHWC"){let o=v(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},p={blockSize:t,dataFormat:e};return k.runKernel(tn,i,p)}var Wc=N({depthToSpace_:cL});function lL(r,t,e,o,n="NHWC",s=[1,1],a){let i=v(r,"x","depthwiseConv2d","float32"),p=v(t,"filter","depthwiseConv2d","float32"),u=i,c=!1;i.rank===3&&(c=!0,u=M(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(u.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${u.rank}.`),E(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let l=n==="NHWC"?u.shape[3]:u.shape[1];E(l===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${l}) must match the inChannels dimension in filter ${p.shape[2]}.`),ge("depthwiseConv2d",o,a);let m={x:u,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(en,m,f);return c?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Ea=N({depthwiseConv2d_:lL});function mL(r){let e={x:v(r,"x","diag")};return k.runKernel(Hs,e)}var Fg=N({diag_:mL});function fL(r,t,e,o,n=[1,1],s="NHWC"){let a=v(r,"x","dilation2d"),i=v(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,u=!1;a.rank===3&&(p=M(a,[1,a.shape[0],a.shape[1],a.shape[2]]),u=!0),E(p.shape[3]===i.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${p.shape[3]} vs ${i.shape[2]}`);let c={x:p,filter:i},l={strides:e,pad:o,dilations:n},m=k.runKernel(rn,c,l);return u?M(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Uc=N({dilation2d_:fL});function dL(r,t){let e=v(r,"a","floorDiv"),o=v(t,"b","floorDiv");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel(un,n)}var lp=N({floorDiv_:dL});function hL(r,t){let e=v(r,"a","div"),o=v(t,"b","div");if([e,o]=Ct(e,o),e.dtype==="int32"&&o.dtype==="int32")return lp(e,o);let n={a:e,b:o},s={};return k.runKernel(on,n,s)}var $t=N({div_:hL});var pr={};Ot(pr,{assertAndGetBroadcastShape:()=>Vt,getBroadcastDims:()=>fw,getReductionAxes:()=>$m});function fw(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function $m(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Vt(r,t){let e=Math.max(r.length,t.length),o=new Array(e);for(let n=0;n<e;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)o[e-n-1]=a;else if(a===1)o[e-n-1]=s;else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else o[e-n-1]=s}return o}function gL(r,t){let e=v(r,"a","equal","string_or_numeric"),o=v(t,"b","equal","string_or_numeric");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(nn,n)}var mp=N({equal_:gL});function xL(r,t,e){let o=v(t,"a","where"),n=v(e,"b","where"),s=v(r,"condition","where","bool"),a=Vt(Vt(s.shape,o.shape),n.shape),i=fo(s,a),p=fo(o,a),u=fo(n,a),c={condition:i,t:p,e:u};return k.runKernel(ca,c)}var je=N({where_:xL});function yL(r){let e={x:v(r,"x","zerosLike")};return k.runKernel(Ta,e)}var fe=N({zerosLike_:yL});function bL(r,t){let e=v(r,"a","div"),o=v(t,"b","div");[e,o]=Ct(e,o);let n=$t(e,o),s=fe(n),a=mp(o,s);return je(a,s,n)}var Hc=N({divNoNan_:bL});function IL(r,t){let e=v(r,"t1","dot"),o=v(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=M(e,[1,-1]),i=M(o,[-1,1]),p=_t(a,i);return M(p,[])}else if(e.rank===1&&o.rank===2){let a=M(e,[1,-1]),i=M(o,[o.shape[0],o.shape[1]]),p=_t(a,i);return M(p,[p.size])}else if(e.rank===2&&o.rank===1){let a=M(o,[-1,1]),i=_t(e,a);return M(i,[i.size])}else{let a=M(o,[o.shape[0],o.shape[1]]);return _t(e,a)}}var Kc=N({dot_:IL});function wL(r,...t){let e=t.map((n,s)=>v(n,`tensors${s}`,"einsum")),o={equation:r};return k.runKernel(Ui,e,o)}var $a=N({einsum_:wL});function CL(r){let e={x:v(r,"x","elu","float32")};return k.runKernel("Elu",e)}var fp=N({elu_:CL});function SL(r,t){let e=v(r,"x","ensureShape","string_or_numeric");if(!qh(e.shape,t))throw new Error(`EnsureShape: Shape of tensor ${e.shape} is not compatible with expected shape ${t}`);return r}var Og=N({ensureShape_:SL});function vL(r){let t=v(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=yt(t,"float32"));let e={x:t};return k.runKernel("Erf",e)}var qc=N({erf_:vL});function Pg(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function dw(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function NL(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Aa(r,t){let e=t.map(o=>1);return dw(r,e,t)}function TL(r,t,e){E(Pg(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function kL(r,t){if(Pg(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function EL(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function $L(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function _L(r,t=null,e=!1){let n={x:v(r,"x","max")},s={reductionIndices:t,keepDims:e};return k.runKernel("Max",n,s)}var _r=N({max_:_L});function DL(r,t=null,e=!1){let n={x:v(r,"x","min")},s={axis:t,keepDims:e};return k.runKernel("Min",n,s)}var ui=N({min_:DL});function RL(r,t){let e=v(r,"base","pow"),o=v(t,"exp","pow");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel("Pow",n)}var zr=N({pow_:RL});function Xe(r,t,e,o){if(o==null)o=Ya(r);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Nm(r)||vm(r)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return k.backend.createTensorFromGPUData(r,t||e,o)}if(!le(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Jt(t);let n=vt(t),s=vt(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],p=a===e.length-1?i!==vt(t.slice(a)):!0;E(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!le(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Su(r,o):co(r,[],!0),k.makeTensor(r,t,o)}function dt(r,t){if((le(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&le(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Xe(r,[],[],t)}function FL(r){let e={x:v(r,"x","sqrt","float32")};return k.runKernel(rs,e)}var Pe=N({sqrt_:FL});function OL(r){let t=v(r,"x","square"),e={};return k.runKernel("Square",{x:t},e)}var Ie=N({square_:OL});function PL(r,t=null,e=!1){let o=v(r,"x","sum");o.dtype==="bool"&&(o=yt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel("Sum",n,s)}var Rt=N({sum_:PL});function ML(r,t="euclidean",e=null,o=!1){r=v(r,"x","norm");let n=hw(r,t,e),s=n.shape;if(o){let a=Xa(e,r.shape);s=Aa(n.shape,a)}return M(n,s)}function hw(r,t,e=null){if(r.rank===0)return be(r);if(r.rank!==1&&e===null)return hw(M(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return Rt(be(r),e);if(t===1/0)return _r(be(r),e);if(t===-1/0)return ui(be(r),e);if(t==="euclidean"||t===2)return Pe(Rt(zr(be(r),dt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return _r(Rt(be(r),e[0]),e[1]-1);if(t===1/0)return _r(Rt(be(r),e[1]),e[0]);if(t===-1/0)return ui(Rt(be(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Pe(Rt(Ie(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var gs=N({norm_:ML});function BL(r,t=null,e=!1){return gs(r,"euclidean",t,e)}var jc=N({euclideanNorm_:BL});function LL(r){let e={x:v(r,"x","exp")};return k.runKernel("Exp",e)}var ur=N({exp_:LL});function VL(r,t=0){let e=v(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return k.runKernel(Xs,o,n)}var Ye=N({expandDims_:VL});function GL(r){let e={x:v(r,"x","expm1")};return k.runKernel(sn,e)}var Xc=N({expm1_:GL});function zL(r,t){let e=v(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return k.runKernel(Mr,o,n)}var xo=N({tile_:zL});function WL(r,t,e,o="float32"){t==null&&(t=r);let n=at([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=M(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return xo(Ye(a,0),[e[0],1,1]);if(e.length===2)return xo(Ye(Ye(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return xo(Ye(Ye(Ye(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Yc=N({eye_:WL});function UL(r){let e={x:v(r,"x","floor","float32")};return k.runKernel(pn,e)}var dp=N({floor_:UL});function HL(r,t,e=0,o=0){let n=v(r,"x","gather"),s=v(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return k.runKernel(Zs,a,i)}var hp=N({gather_:HL});function KL(r,t){let e=v(r,"a","greater","string_or_numeric"),o=v(t,"b","greater","string_or_numeric");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(mn,n)}var xs=N({greater_:KL});function qL(r,t){let e=v(r,"a","greaterEqual","string_or_numeric"),o=v(t,"b","greaterEqual","string_or_numeric");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(fn,n)}var gp=N({greaterEqual_:qL});function jL(r){let e={input:v(r,"input","imag")};return k.runKernel(Ki,e)}var _a=N({imag_:jL});function XL(r){let e={x:v(r,"x","isFinite")};return k.runKernel(dn,e)}var Zc=N({isFinite_:XL});function YL(r){let e={x:v(r,"x","isInf")};return k.runKernel(hn,e)}var Qc=N({isInf_:YL});function ZL(r){let e={x:v(r,"x","isNaN")};return k.runKernel(gn,e)}var Jc=N({isNaN_:ZL});function QL(r,t=.2){let o={x:v(r,"x","leakyRelu")},n={alpha:t};return k.runKernel(xn,o,n)}var xp=N({leakyRelu_:QL});function JL(r,t){let e=v(r,"a","less","string_or_numeric"),o=v(t,"b","less","string_or_numeric");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(yn,n)}var ci=N({less_:JL});function tV(r,t){let e=v(r,"a","lessEqual","string_or_numeric"),o=v(t,"b","lessEqual","string_or_numeric");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(bn,n)}var Da=N({lessEqual_:tV});function Mg(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return k.runKernel(In,{},o)}function eV(r,t=5,e=1,o=1,n=.5){let s=v(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(Rs(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=M(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},u={depthRadius:t,bias:e,alpha:o,beta:n},c=k.runKernel("LRN",p,u);return i?M(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var tl=N({localResponseNormalization_:eV});function rV(r){let e={x:v(r,"x","log","float32")};return k.runKernel("Log",e)}var Wr=N({log_:rV});function oV(r){let e={x:v(r,"x","log1p")};return k.runKernel(wn,e)}var yp=N({log1p_:oV});function gw(r){return E(_o(r),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let o=v(t,"x","tf.grad","string_or_numeric"),n=e!=null?v(e,"dy","tf.grad"):null;return k.tidy(()=>{let{value:s,grads:a}=k.gradients(()=>r(o),[o],n);return n!=null&&Xt(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),_m(a),a[0]})}}function xw(r){return E(_o(r),()=>"The f passed in grads(f) must be a function"),(t,e)=>{E(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let o=ka(t,"args","tf.grads","string_or_numeric"),n=e!=null?v(e,"dy","tf.grads"):null;return k.tidy(()=>{let{value:s,grads:a}=k.gradients(()=>r(...o),o,n);return n!=null&&Xt(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),_m(a),a})}}function yw(r){return E(_o(r),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{E(t instanceof Lt,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),E(e==null||e instanceof Lt,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:o,value:n}=k.gradients(()=>r(t),[t],e);return _m(o),{grad:o[0],value:n}}}function bw(r){return E(_o(r),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{E(Array.isArray(t)&&t.every(n=>n instanceof Lt),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),E(e==null||e instanceof Lt,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let o=k.gradients(()=>r(...t),t,e);return e!=null&&Xt(o.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),_m(o.grads),o}}function Am(r,t){E(_o(r),()=>"The f passed in variableGrads(f) must be a function"),E(t==null||Array.isArray(t)&&t.every(u=>u instanceof fs),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let u in k.registeredVariables)t.push(k.registeredVariables[u])}let o=e?t.filter(u=>!u.trainable):null,n=t.length;t=t.filter(u=>u.trainable),E(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:a,grads:i}=k.gradients(r,t,null,s);E(i.some(u=>u!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),E(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let p={};return t.forEach((u,c)=>{i[c]!=null&&(p[u.name]=i[c])}),o?.forEach(u=>p[u.name]=null),{value:a,grads:p}}function ze(r){return k.customGrad(r)}function _m(r){if(r.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}function nV(r){let e={x:v(r,"x","neg")};return k.runKernel("Neg",e)}var Ce=N({neg_:nV});function sV(r){let e={x:v(r,"x","softplus")};return k.runKernel(es,e)}var bp=N({softplus_:sV});function aV(r){let t=v(r,"x","logSigmoid");return ze(o=>({value:Ce(bp(Ce(o))),gradFunc:a=>Z(a,Ar(Ce(o)))}))(t)}var el=N({logSigmoid_:aV});function iV(r,t){let e=v(r,"a","sub"),o=v(t,"b","sub");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel("Sub",n)}var ft=N({sub_:iV});function pV(r,t=-1){let e=v(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return ze((n,s)=>{let i=_r(n,t,!0),p=ft(n,i),u=ft(yt(p,"float32"),Wr(Rt(ur(p),t,!0)));return s([u]),{value:u,gradFunc:(l,m)=>{let[f]=m,d=!0,h=ur(f);return ft(l,Z(Rt(l,t,d),h))}}})(e)}var rl=N({logSoftmax_:pV});function uV(r,t=null,e=!1){let o=v(r,"x","logSumExp"),n=Xa(t,o.shape),s=_r(o,n,!0),a=ft(o,s),i=ur(a),p=Rt(i,n),u=Wr(p),c=pt(M(s,u.shape),u);if(e){let l=Aa(c.shape,n);return M(c,l)}return c}var Ip=N({logSumExp_:uV});function cV(r,t){let e=v(r,"a","logicalAnd","bool"),o=v(t,"b","logicalAnd","bool");Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Cn,n)}var ys=N({logicalAnd_:cV});function lV(r){let e={x:v(r,"x","logicalNot","bool")};return k.runKernel(Sn,e)}var wp=N({logicalNot_:lV});function mV(r,t){let e=v(r,"a","logicalOr","bool"),o=v(t,"b","logicalOr","bool");Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(vn,n)}var Cp=N({logicalOr_:mV});function fV(r,t){let e=v(r,"a","logicalXor","bool"),o=v(t,"b","logicalXor","bool");return Vt(e.shape,o.shape),ys(Cp(r,t),wp(ys(r,t)))}var ol=N({logicalXor_:fV});var Dm=2147483648;function dV(r,t,e="left"){let o=v(r,"sortedSequence","searchSorted"),n=v(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=M(o,[-1,s]),p=M(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(vt(p.shape)>=Dm)throw new Error(`values tensor size must less than ${Dm}`);if(i.shape[1]>=Dm)throw new Error(`trailing dim_size must less than ${Dm} for int32 output type, was ${i.shape[1]}`);let u={sortedSequence:i,values:p},c={side:e};return k.runKernel(Yn,u,c)}var ku=N({searchSorted_:dV});function Bg(r,t){return ku(r,t,"left")}function hV(r,t,e,o,n){let s=v(r,"x","maxPool"),a=1,i=s,p=!1;s.rank===3&&(p=!0,i=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(Ge(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),ge("maxPool",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},l=k.runKernel(Tn,u,c);return p?M(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Sp=N({maxPool_:hV});function gV(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=v(r,"x","maxPool3d"),i=a,p=!1;a.rank===4&&(p=!0,i=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),ge("maxPool3d",o,n);let u={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},l=k.runKernel(ea,u,c);return p?M(l,[l.shape[1],l.shape[2],l.shape[3],l.shape[4]]):l}var Lg=N({maxPool3d_:gV});function xV(r,t,e,o,n=!1){let a={x:v(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},p=k.runKernel(ra,a,i);return{result:p[0],indexes:p[1]}}var Vg=N({maxPoolWithArgmax_:xV});function yV(r,t){let e=v(r,"a","maximum"),o=v(t,"b","maximum");[e,o]=Ct(e,o),e.dtype==="bool"&&(e=yt(e,"int32"),o=yt(o,"int32")),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Nn,n)}var vp=N({maximum_:yV});function bV(r,t=null,e=!1){let n={x:v(r,"x","mean")},s={axis:t,keepDims:e};return k.runKernel(kn,n,s)}var bs=N({mean_:bV});function cr(r,t="float32"){if(Jt(r),t==="complex64"){let o=cr(r,"float32"),n=cr(r,"float32");return qe(o,n)}let e=hu(vt(r),t);return k.makeTensor(e,r,t)}function yo(r,t="float32"){if(Jt(r),t==="complex64"){let o=yo(r,"float32"),n=cr(r,"float32");return qe(o,n)}let e=cc(vt(r),t);return k.makeTensor(e,r,t)}function Gg(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=v(r,"x","meshgrid",r instanceof Lt?r.dtype:"float32");if(t===void 0)return[o];let n=v(t,"y","meshgrid",t instanceof Lt?t.dtype:"float32"),s=vt(o.shape),a=vt(n.shape);return e==="xy"?(o=M(o,[1,-1]),n=M(n,[-1,1]),[_t(yo([a,1],o.dtype),o),_t(n,yo([1,s],n.dtype))]):(o=M(o,[-1,1]),n=M(n,[1,-1]),[_t(o,yo([1,a],o.dtype)),_t(yo([s,1],n.dtype),n)])}function IV(r,t){let e=v(r,"a","minimum"),o=v(t,"b","minimum");[e,o]=Ct(e,o),e.dtype==="bool"&&(e=yt(e,"int32"),o=yt(o,"int32")),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(En,n)}var Is=N({minimum_:IV});function wV(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=v(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return k.runKernel($n,a,s)}var nl=N({mirrorPad_:wV});function CV(r,t){let e=v(r,"a","mod"),o=v(t,"b","mod");[e,o]=Ct(e,o);let n={a:e,b:o};return k.runKernel("Mod",n)}var sl=N({mod_:CV});function SV(r,t=null,e=!1){r=v(r,"x","moments");let o=Xa(t,r.shape),n=bs(r,o,e),s=n.shape;e||(s=Aa(n.shape,o));let a=Ie(ft(yt(r,"float32"),M(n,s))),i=bs(a,o,e);return{mean:n,variance:i}}var zg=N({moments_:SV});function vV(r,t,e,o){let n=v(t,"data","multiRNNCell"),s=ka(e,"c","multiRNNCell"),a=ka(o,"h","multiRNNCell"),i=n,p=[];for(let l=0;l<r.length;l++){let m=r[l](i,s[l],a[l]);p.push(m[0]),p.push(m[1]),i=m[1]}let u=[],c=[];for(let l=0;l<p.length;l+=2)u.push(p[l]),c.push(p[l+1]);return[u,c]}var Wg=N({multiRNNCell_:vV});function NV(r,t,e,o=!1){let n=v(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?M(n,[1,-1]):n},u={numSamples:t,seed:e,normalized:o},c=k.runKernel(An,p,u);return a===1?M(c,[c.size]):c}var Ug=N({multinomial_:NV});function TV(r,t){let e=v(r,"a","notEqual","string_or_numeric"),o=v(t,"b","notEqual","string_or_numeric");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Dn,n)}var Np=N({notEqual_:TV});function kV(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:v(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return k.runKernel(Pn,a,i)}var li=N({oneHot_:kV});function EV(r){let e={x:v(r,"x","onesLike")};return k.runKernel(sa,e)}var al=N({onesLike_:EV});function $V(r,t){let e=v(r,"v1","outerProduct"),o=v(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=M(e,[-1,1]),s=M(o,[1,-1]);return _t(n,s)}var Hg=N({outerProduct_:$V});function AV(r,t,e=0){let o=v(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return k.runKernel(Mn,s,n)}var Dr=N({pad_:AV});function _V(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),Dr(r,[t],e)}var Kg=N({pad1d_:_V});function DV(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Dr(r,t,e)}var qg=N({pad2d_:DV});function RV(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Dr(r,t,e)}var jg=N({pad3d_:RV});function FV(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Dr(r,t,e)}var Xg=N({pad4d_:FV});function OV(r,t,e){let o=v(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,p)=>p>0&&p<=t.length?a&&(i+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return k.runKernel(da,n,s)}var Tp=N({spaceToBatchND_:OV});function PV(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=v(r,"x","maxPool"),p=i,u=!1;i.rank===3&&(u=!0,p=M(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(Ge(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let c=bg(p.shape,t,s,n,o),l=[c.dilationHeight,c.dilationWidth],m;o==="same"?m=BV([c.filterHeight,c.filterWidth],l):m=[[0,0],[0,0]];let f=l[0]===1&&l[1]===1,[d,h]=MV([c.inHeight,c.inWidth],l,m),g=f?o:"valid",x=f?p:Tp(p,l,d),I=(e==="avg"?()=>up(x,t,s,g,a):()=>Sp(x,t,s,g,a))(),w=f?I:cp(I,l,h);return u?M(w,[w.shape[1],w.shape[2],w.shape[3]]):w}function MV(r,t,e){let o=e.map(c=>c[0]),n=e.map(c=>c[1]),s=r.concat(o,n),a=t.map((c,l)=>(c-s[l]%c)%c),i=n.map((c,l)=>c+a[l]),p=t.map((c,l)=>[o[l],i[l]]),u=t.map((c,l)=>[0,a[l]]);return[p,u]}function BV(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var il=N({pool_:PV});function LV(r,t){let e=v(r,"x","prelu"),o=v(t,"alpha","prelu"),n={x:e,alpha:o};return k.runKernel(Bn,n)}var kp=N({prelu_:LV});function pl(r,t=!1){console.log(r.toString(t))}function VV(r,t=null,e=!1){let o=v(r,"x","prod");o.dtype==="bool"&&(o=yt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel(Ln,n,s)}var ul=N({prod_:VV});function GV(r,t,e,o){let n=r.map((c,l)=>v(c,`tensors${l}`,"raggedGather","int32")),s=v(t,"paramsDenseValues","raggedGather"),a=v(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},p={outputRaggedRank:o},u=k.runKernel(Xi,i,p);return{outputNestedSplits:u.slice(0,u.length-1),outputDenseValues:u[u.length-1]}}var Yg=N({raggedGather_:GV});function zV(r,t,e){let o=v(r,"starts","raggedRange"),n=v(t,"limits","raggedRange",o.dtype),s=v(e,"deltas","raggedRange",o.dtype),a={starts:o,limits:n,deltas:s},i=k.runKernel(Yi,a);return{rtNestedSplits:i[0],rtDenseValues:i[1]}}var Zg=N({raggedRange_:zV});function WV(r,t,e,o,n){let s=v(r,"shape","raggedTensorToTensor","int32"),a=v(t,"values","raggedTensorToTensor"),i=v(e,"defaultValue","raggedTensorToTensor",a.dtype),p=o.map((l,m)=>v(l,`tensors${m}`,"raggedTensorToTensor","int32")),u={shape:s,values:a,defaultValue:i,rowPartitionTensors:p},c={rowPartitionTypes:n};return k.runKernel(Zi,u,c)}var Qg=N({raggedTensorToTensor_:WV});function UV(r,t,e){Jt(r);let o=vt(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return k.makeTensor(n,r,e)}var Jg=N({rand_:UV});var Pm=fm(ax());var cx={};Ot(cx,{TEST_EPSILON_FLOAT16:()=>Pw,createVideoElement:()=>nG,encodeStrings:()=>Mw,expectArrayBuffersEqual:()=>oG,expectArraysClose:()=>QV,expectArraysEqual:()=>tG,expectNumbersClose:()=>eG,expectPromiseToFail:()=>JV,expectValuesInRange:()=>rG,play:()=>sG,testEpsilon:()=>px});var ZV=.001,Pw=.1;function QV(r,t,e){return e==null&&(e=px()),ix(r,t,(o,n)=>ux(o,n,e))}function px(){return k.backend.floatPrecision()===32?ZV:Pw}function ix(r,t,e){let o=!0;if((le(r)||le(t))&&(o=!1),le(r)&&le(t)&&(o=!0),o){let a=r.constructor.name,i=t.constructor.name;if(a!==i)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${i}`)}if(Array.isArray(r)&&Array.isArray(t)){let a=Oe(r),i=Oe(t);if(!He(a,i))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${i}]`)}let n=le(r)?r:co(r),s=le(t)?t:co(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let i=n[a],p=s[a];if(!e(i,p))throw new Error(`Arrays differ: actual[${a}] = ${i}, expected[${a}] = ${p}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect<"u"&&expect().nothing()}function JV(r,t){r().then(()=>t.fail(),()=>t()),typeof expect<"u"&&expect().nothing()}function tG(r,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return to(r)||to(r[0])||to(t)||to(t[0])?ix(r,e,(o,n)=>o==n):ix(r,t,(o,n)=>ux(o,n,0))}function eG(r,t,e){if(e==null&&(e=px()),!ux(r,t,e))throw new Error(`Numbers differ: actual === ${r}, expected === ${t}`);typeof expect<"u"&&expect().nothing()}function ux(r,t,e){return!isFinite(r)&&!isFinite(t)?!0:!(isNaN(r)||isNaN(t)||Math.abs(r-t)>e)}function rG(r,t,e){for(let o=0;o<r.length;o++)if(r[o]<t||r[o]>e)throw new Error(`Value out of range:${r[o]} low: ${t}, high: ${e}`)}function oG(r,t){let e=new Float32Array(r),o=new Float32Array(t);if(e.length!==o.length)throw new Error(`Expected ArrayBuffer to be of length ${o.length}, but it was ${e.length}`);for(let n=0;n<o.length;n++)if(e[n]!==o[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${o[n]} but got ${e[n]} instead`)}function Mw(r){for(let t=0;t<r.length;t++){let e=r[t];Array.isArray(e)?Mw(e):r[t]=ai(e)}return r}function nG(r){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(r),new Promise(e=>{t.addEventListener("loadeddata",o=>e(t)),t.load()})}async function sG(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(t=>{r.requestVideoFrameCallback(t)})}var $p=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Pm.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Fm=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=Pm.alea(s.toString()),this.randn=new $p(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},Om=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Pm.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function aG(r,t,e=1,o="float32",n){if(Jt(r),e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new Fm(t,e,o,n),a=at(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var lx=N({randomGamma_:aG});function iG(r,t=0,e=1,o,n){if(Jt(r),o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new $p(t,e,o,!1,n),a=at(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var cl=N({randomNormal_:iG});function pG(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return cl(r,0,1,t,e)}var mx=N({randomStandardNormal_:pG});function uG(r,t=0,e=1,o="float32",n){Jt(r);let s=at(r,o),a=new Om(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var Ap=N({randomUniform_:uG});function cG(r,t,e,o){return Ap(r,t,e,"int32",o)}var fx=N({randomUniformInt_:cG});function Ra(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return k.runKernel(pa,{},n)}function lG(r){let e={input:v(r,"input","real")};return k.runKernel(Qi,e)}var ws=N({real_:lG});function mG(r){let e={x:v(r,"x","reciprocal")};return k.runKernel(Vn,e)}var ll=N({reciprocal_:mG});function fG(r){let e={x:v(r,"x","relu")};return k.runKernel(Gn,e)}var bo=N({relu_:fG});function dG(r){let e={x:v(r,"x","relu6")};return k.runKernel(Un,e)}var _p=N({relu6_:dG});function hG(r,t){let o={x:v(r,"x","reverse")},n={dims:t};return k.runKernel(Hn,o,n)}var Ze=N({reverse_:hG});function gG(r){let t=v(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),Ze(t,0)}var dx=N({reverse1d_:gG});function xG(r,t){let e=v(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),Ze(e,t)}var hx=N({reverse2d_:xG});function yG(r,t){let e=v(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),Ze(e,t)}var gx=N({reverse3d_:yG});function bG(r,t){let e=v(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),Ze(e,t)}var xx=N({reverse4d_:bG});function IG(r){let e={x:v(r,"x","round")};return k.runKernel(Kn,e)}var Dp=N({round_:IG});function wG(r){let e={x:v(r,"x","rsqrt","float32")};return k.runKernel(qn,e)}var ml=N({rsqrt_:wG});function CG(r){let e={x:v(r,"x","selu")};return k.runKernel(Zn,e)}var fl=N({selu_:CG});function SG(r,t,e,o,n,s=[1,1],a="NHWC"){let i=v(r,"x","separableConv2d"),p=v(t,"depthwiseFilter","separableConv2d"),u=v(e,"pointwiseFilter","separableConv2d"),c=i,l=!1;if(i.rank===3&&(l=!0,c=M(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),E(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),E(u.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),E(u.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${u.shape[0]}.`),E(u.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${u.shape[1]}.`);let m=p.shape[2],f=p.shape[3];E(u.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${u.shape[2]}.`);let d=Ea(c,p,o,n,a,s),g=go(d,u,1,"valid",a);return l?M(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var dl=N({separableConv2d_:SG});async function vG(r,t){let e=v(r,"x","setdiff1d"),o=v(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let c=0;c<n.length;c++)a.has(n[c])||i++;let p=new Pt([i],e.dtype),u=new Pt([i],"int32");for(let c=0,l=0;c<n.length;c++)a.has(n[c])||(p.values[l]=n[c],u.values[l]=c,l++);return[p.toTensor(),u.toTensor()]}var yx=vG;function NG(r){let e={x:v(r,"x","sign")};return k.runKernel(Jn,e)}var hl=N({sign_:NG});function TG(r){let e={x:v(r,"x","sin","float32")};return k.runKernel("Sin",e)}var gl=N({sin_:TG});function kG(r){let e={x:v(r,"x","sinh")};return k.runKernel(Qn,e)}var xl=N({sinh_:kG});function EG(r,t,e){let o=v(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),St(o,[t],[e])}var bx=N({slice1d_:EG});function $G(r,t,e){let o=v(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),St(o,t,e)}var Ix=N({slice2d_:$G});function AG(r,t,e){let o=v(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),St(o,t,e)}var wx=N({slice3d_:AG});function _G(r,t,e){let o=v(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),St(o,t,e)}var Cx=N({slice4d_:_G});function DG(r,t=-1){let e=v(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return k.runKernel(os,o,n)}var yl=N({softmax_:DG});function RG(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel("FFT",t)}var Fa=N({fft_:RG});function FG(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel(Hi,t)}var Cs=N({ifft_:FG});function OG(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=M(r,[e,t]);o=Cs(n)}else{let n=[e,2*(t-1)],s=M(ws(r),[e,t]),a=M(_a(r),[e,t]),i=Ze(St(s,[0,1],[e,t-2]),1),p=Z(Ze(St(a,[0,1],[e,t-2]),1),dt(-1)),u=Kt([s,i],1),c=Kt([a,p],1),l=M(qe(u,c),[n[0],n[1]]);o=Cs(l)}if(o=ws(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=M(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Rp=N({irfft_:OG});function PG(r,t,e=0){let n={x:v(r,"x","split")},s={numOrSizeSplits:t,axis:e};return k.runKernel(ha,n,s)}var Ur=N({split_:PG});function MG(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(g=>0),h=r.shape.map(g=>g);h[r.shape.length-1]=t,n=St(r,d,h),e=t}else if(t!=null&&t>e){let d=r.shape.map(h=>h);d[r.shape.length-1]=t-e,n=Kt([r,cr(d)],r.shape.length-1),e=t}else n=r;let s=fe(n),a=M(qe(n,s),[o,e]),i=Fa(a),p=Math.floor(e/2)+1,u=ws(i),c=_a(i),l=Ur(u,[p,e-p],u.shape.length-1),m=Ur(c,[p,e-p],c.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=p,M(qe(l[0],m[0]),f)}var Oa=N({rfft_:MG});function BG(r,t){let e=v(r,"a","squaredDifference"),o=v(t,"b","squaredDifference");[e,o]=Ct(e,o),Vt(e.shape,o.shape);let n={a:e,b:o},s={};return k.runKernel(as,n,s)}var Fp=N({squaredDifference_:BG});function LG(r,t){let e=v(r,"x","squeeze","string_or_numeric");return M(e,jh(e.shape,t).newShape)}var Pa=N({squeeze_:LG});function VG(r,t=0){let e=ka(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return k.runKernel(aa,o,n)}var _e=N({stack_:VG});function GG(r,t=0){let o={x:v(r,"x","step")},n={alpha:t};return k.runKernel(so,o,n)}var Op=N({step_:GG});function zG(r,t,e,o,n=0,s=0,a=0,i=0,p=0){let c={x:v(r,"x","stridedSlice","string_or_numeric")},l={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};return k.runKernel(is,c,l)}var bl=N({stridedSlice_:zG});function WG(r){let e={x:v(r,"x","tan","float32")};return k.runKernel("Tan",e)}var Il=N({tan_:WG});function Se(r,t,e){let o=Oe(r,e);return Xe(r,t,o,e)}function Te(r,t){$r(r);let e=Oe(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Xe(r,null,e,t)}function Ma(r,t,e){if($r(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=Oe(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Xe(r,t,o,e)}function wl(r,t,e){if($r(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=Oe(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Xe(r,t,o,e)}function Sx(r,t,e){if($r(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=Oe(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Xe(r,t,o,e)}function vx(r,t,e){if($r(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=Oe(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Xe(r,t,o,e)}function Nx(r,t,e){if($r(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=Oe(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Xe(r,t,o,e)}var Ba={};Ot(Ba,{calculateShapes:()=>Bw,validateInput:()=>Eu,validateUpdateShape:()=>Tx});function Tx(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function Eu(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Tx(e,t,r)}function Bw(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let l=n;l<s;++l)a*=e[l];let i=n<1?1:n,p=vt(t.shape)/i,u=[...Do(e.slice(0,n)),1],c=vt(e);return{sliceRank:n,numUpdates:p,sliceSize:a,strides:u,outputSize:c}}function UG(r,t,e){let o=v(r,"tensor","tensorScatterupdate"),n=v(t,"indices","tensorScatterupdate","int32"),s=v(e,"updates","tensorScatterupdate");if(Eu(s,n,o.shape),o.dtype!==s.dtype)throw new Error(`tensor and updates must have the same dtype, instead they are ${o.dtype} and ${s.dtype}.`);let a={tensor:o,indices:n,updates:s},i={};return k.runKernel(Xn,a,i)}var kx=N({tensorScatterUpdate_:UG});function HG(r,t=1,e=!0){let o=v(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,p]=k.runKernel(us,s,a);return{values:i,indices:p}}var Cl=N({topk_:HG});function KG(r,t=0,e=1,o,n){if(Jt(r),o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new $p(t,e,o,!0,n),a=at(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Ex=N({truncatedNormal_:KG});function qG(r,t=0){let e=v(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=k.runKernel(va,o,n);return{values:s,indices:a}}var Sl=N({unique_:qG});function jG(r,t,e){let o=v(r,"x","unsortedSegmentSum"),n=v(t,"segmentIds","unsortedSegmentSum","int32");E(Rs(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return k.runKernel(tp,s,a)}var vl=N({unsortedSegmentSum_:jG});function XG(r,t=0){let e=v(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return k.runKernel(Na,o,n)}var Qe=N({unstack_:XG});function $x(r,t){return ku(r,t,"right")}function Ax(r,t=!0,e,o){return k.makeVariable(r,t,e,o)}function Mm(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=at(r,"int32"),n=at([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function YG(r){let t=v(r,"condition","whereAsync","bool"),e=await t.data(),o=Mm(t.shape,e);return r!==t&&t.dispose(),o}var Nl=YG;async function ZG(r,t,e){let o=v(r,"tensor","boolMask"),n=v(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),Xt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let h=s;h<s+a;h++)p*=i[h];let u=i.slice(0,s).concat([p],i.slice(s+a)),c=M(o,u),l=M(n,[-1]),m=await Nl(l),f=Pa(m,[1]),d=hp(c,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),c.dispose(),l.dispose(),m.dispose(),d}var Lw=ZG;function QG(){F().set("PROD",!0)}function JG(){F().set("DEBUG",!0)}function tz(){F().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function _x(r){F().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}sw(_x);function ez(){k.disposeVariables()}function lr(){return k}function rz(){return k.memory()}function oz(r){return k.profile(r)}function wt(r,t){return k.tidy(r,t)}function pe(r){yc(r).forEach(e=>e.dispose())}function Je(r){return k.keep(r)}function nz(r){return k.time(r)}function sz(r){return k.setBackend(r)}function az(){return k.ready()}function Dx(){return k.backendName}function iz(r){k.removeBackend(r)}function pz(r){return k.findBackend(r)}function uz(r){return k.findBackendFactory(r)}function Pp(r,t,e=1){return k.registerBackend(r,t,e)}function Rx(){return k.backend}function cz(r,t){F().setPlatform(r,t)}function lz(r,t,e){let o=v(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?wt(()=>{let a=ws(o),i=_a(o);return a=k.runKernel(Br,{x:a},s),i=k.runKernel(Br,{x:i},s),e&&(i=Ce(i)),qe(a,i)}):k.runKernel(Br,n,s)}var La=N({transpose_:lz});function mz(r,t,e,o,n=!0){let s=v(r,"v","movingAverage"),a=v(t,"x","movingAverage"),i=v(e,"decay","movingAverage");fg(s,a),E(He(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=dt(1),u=ft(p,i),c=Z(ft(a,s),u);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let l=v(o,"step","movingAverage");c=$t(c,ft(p,zr(i,l)))}return pt(s,c)}var Vw=N({movingAverage_:mz});function fz(r,t,e){Jt(e);let o=v(r,"indices","scatterND","int32"),n=v(t,"updates","scatterND");Eu(n,o,e);let s={indices:o,updates:n},a={shape:e};return k.runKernel(jn,s,a)}var Gw=N({scatterND_:fz});function zw(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function hz(r,t,e,o=0){Jt(e);let n=v(r,"sparseIndices","sparseToDense","int32"),s=v(t,"sparseValues","sparseToDense","string_or_numeric"),a=v(o,"defaultValue","sparseToDense",s.dtype);zw(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},p={outputShape:e};return k.runKernel(ss,i,p)}var Ww=N({sparseToDense_:hz});function gz(r,t){let e=v(t,"indices","gatherND","int32"),n={params:v(r,"x","gatherND","string_or_numeric"),indices:e};return k.runKernel(ln,n)}var Uw=N({gatherND_:gz});function Hw(r,t){if(t==null)return r.shape.slice();if(He(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function xz(r,t,e,o){let n=v(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Lt?n.clone():n;let s=Hw(n,e),a=1-t,i=$t(dp(pt(Ap(s,0,1,"float32",o),a)),a);return Z(n,i)}var Kw=N({dropout_:xz});function Bm(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function $u(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return Te(n,"float32")}async function yz(r,t,e=1){let o=v(r,"predictions","inTopK"),n=v(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Xt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[p,u]=[a.length/s,s],c=Xh("bool",p);for(let l=0;l<p;l++){let m=l*u,f=a.subarray(m,m+u),d=[];for(let h=0;h<f.length;h++)d.push({value:f[h],index:h});d.sort((h,g)=>g.value-h.value),c[l]=0;for(let h=0;h<e;h++)if(d[h].index===i[l]){c[l]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),Se(c,n.shape,"bool")}var qw=yz;var Lm={};Ot(Lm,{conv2d:()=>Xw,depthwiseConv2d:()=>Qw,matMul:()=>Jw});function bz(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=M(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let u=s==="NHWC"?i.shape[3]:i.shape[1],c=s==="NHWC"?p.shape[3]:p.shape[1];E(u===e[2],()=>`Error in conv2dDerFilter: depth of input ${u}) must match input depth in filter (${e[2]}.`),E(c===e[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${e[3]}).`),ge("conv2dDerFilter",n,a);let l={x:i,dy:p},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return k.runKernel(Li,l,m)}var jw=N({conv2DBackpropFilter_:bz});function Mp(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return Z(r,Op(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Bp(r,t){let e=t,o=$m(r.shape,t.shape);return o.length>0&&(e=Rt(e,o)),M(e,r.shape)}function Lp(r,t,e,o){if(t==="linear")return r;if(t==="relu")return bo(r);if(t==="elu")return fp(r);if(t==="relu6")return _p(r);if(t==="prelu")return kp(r,e);if(t==="leakyrelu")return xp(r,o);if(t==="sigmoid")return Ar(r);throw new Error(`Unknown fused activation ${t}.`)}var Vp=(r,t)=>!(r>0)||t==="linear";function Iz({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:u,leakyreluAlpha:c}){if(p=p||"linear",Vp(k.state.gradientDepth,p)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let $=go(r,t,e,o,n,s,a);return i!=null&&($=pt($,i)),Lp($,p,u,c)}let l=v(r,"x","conv2d","float32"),m=v(t,"filter","conv2d","float32"),f=l,d=!1;l.rank===3&&(d=!0,f=M(l,[1,l.shape[0],l.shape[1],l.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),ge("fused conv2d",o,a);let h=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${m.shape[2]}.`),E(Ge(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let g=pp(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=v(i,"bias","fused conv2d"),[x]=Ct(x,l),n==="NHWC"?Vt(g.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let b;if(u!=null){let $=u.shape;if(E($.length<=1||$.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${$.length}.`),$.length===1)E($[0]===1||$[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the number of output channels (${g.outChannels}).`);else if($.length===3)try{Vt($,g.outShape)}catch{let D=`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(D)}b=v(u,"prelu weights","fused conv2d")}let I=($,A)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[D,R,O,P]=A,B=Mp($,O,p);E(ip(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let L=Em(R.shape,B,D,e,o),G=jw(R,B,D.shape,e,o),V=[L,G];if(P!=null){let U=Bp(P,B);V.push(U)}return V},w={x:f,filter:m,bias:x,preluActivationWeights:b},T={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?ze((A,D,R)=>{let O=k.runKernel(io,w,T);return R([D,A,O]),d&&(O=M(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:I}})(f,m):ze((A,D,R,O)=>{let P=k.runKernel(io,w,T);return O([D,A,P,R]),d&&(P=M(P,[P.shape[1],P.shape[2],P.shape[3]])),{value:P,gradFunc:I}})(f,m,x)}var Xw=N({fusedConv2d_:Iz});function wz(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=M(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let u={x:i,dy:p},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return k.runKernel(Vi,u,c)}var Yw=N({depthwiseConv2dNativeBackpropFilter_:wz});function Cz(r,t,e,o,n,s=[1,1],a){let i=t,p=!1;t.rank===3&&(p=!0,i=M(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let u={dy:i,filter:e},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},l=k.runKernel(Gi,u,c);return p?M(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Zw=N({depthwiseConv2dNativeBackpropInput_:Cz});function Sz({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:u,leakyreluAlpha:c}){if(Vp(k.state.gradientDepth,p)===!1){let T=Ea(r,t,e,o,n,s,a);return i!=null&&(T=pt(T,i)),Lp(T,p,u,c)}let l=v(r,"x","depthwiseConv2d","float32"),m=v(t,"filter","depthwiseConv2d","float32"),f=l,d=!1;l.rank===3&&(d=!0,f=M(l,[1,l.shape[0],l.shape[1],l.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(Ge(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),ge("fused depthwiseConv2d",o,a);let h=pp(f.shape,m.shape,e,s,o,a,!0),g;i!=null&&(g=v(i,"bias","fused conv2d"),[g]=Ct(g,l),Vt(h.outShape,g.shape));let x;u!=null&&(x=v(u,"prelu weights","fused depthwiseConv2d"));let b=(T,$)=>{E(ip(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[A,D,R,O]=$,P=Mp(T,R,p),B=Zw(D.shape,P,A,e,o,s,a),L=Yw(D,P,A.shape,e,o,s,a);if(O!=null){let G=Bp(g,P);return[B,L,G]}return[B,L]},I={x:f,filter:m,bias:g,preluActivationWeights:x},w={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?ze(($,A,D)=>{let R=k.runKernel(po,I,w);return D([A,$,R]),d&&(R=M(R,[R.shape[1],R.shape[2],R.shape[3]])),{value:R,gradFunc:b}})(f,m):ze(($,A,D,R)=>{let O=k.runKernel(po,I,w);return R([A,$,O,D]),d&&(O=M(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:b}})(f,m,g)}var Qw=N({fusedDepthwiseConv2d_:Sz});function vz({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(Vp(k.state.gradientDepth,s)===!1){let P=_t(r,t,e,o);return n!=null&&(P=pt(P,n)),Lp(P,s,a,i)}let p=v(r,"a","fused matMul"),u=v(t,"b","fused matMul");[p,u]=Ct(p,u);let c=e?p.shape[p.rank-2]:p.shape[p.rank-1],l=o?u.shape[u.rank-1]:u.shape[u.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=o?u.shape[u.rank-2]:u.shape[u.rank-1],d=p.shape.slice(0,-2),h=u.shape.slice(0,-2),g=vt(d),x=vt(h);E(c===l,()=>`Error in fused matMul: inner shapes (${c}) and (${l}) of Tensors with shapes ${p.shape} and ${u.shape} and transposeA=${e} and transposeB=${o} must match.`);let I=Vt(p.shape.slice(0,-2),u.shape.slice(0,-2)).concat([m,f]),w=e?M(p,[g,c,m]):M(p,[g,m,c]),T=o?M(u,[x,f,l]):M(u,[x,l,f]),$;n!=null&&($=v(n,"bias","fused matMul"),[$]=Ct($,p),Vt(I,$.shape));let A;a!=null&&(A=v(a,"prelu weights","fused matMul"));let D=(P,B)=>{let[L,G,V,U]=B,K=Mp(M(P,V.shape),V,s),W,q;if(!e&&!o?(W=_t(K,G,!1,!0),q=_t(L,K,!0,!1)):!e&&o?(W=_t(K,G,!1,!1),q=_t(K,L,!0,!1)):e&&!o?(W=_t(G,K,!1,!0),q=_t(L,K,!1,!1)):(W=_t(G,K,!0,!0),q=_t(K,L,!0,!0)),n!=null){let X=Bp(U,K);return[W,q,X]}else return[W,q]},R={a:w,b:T,bias:$,preluActivationWeights:A},O={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?ze((B,L,G)=>{let V=k.runKernel(ao,R,O);return G([B,L,V]),{value:M(V,I),gradFunc:D}})(w,T):ze((B,L,G,V)=>{let U=k.runKernel(ao,R,O);return V([B,L,U,G]),{value:M(U,I),gradFunc:D}})(w,T,$)}var Jw=N({fusedMatMul_:vz});function Nz(r){return $u(r,.54,.46)}var tC=N({hammingWindow_:Nz});function Tz(r){return $u(r,.5,.5)}var Vm=N({hannWindow_:Tz});function kz(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(St(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,p=Kt([St(r,s,t-i),ho([i],n)]);a.push(p),s+=e}return a.length===0?Ma([],[0,t]):M(Kt(a),[a.length,t])}var Gm=N({frame_:kz});function Ez(r,t,e,o,n=Vm){o==null&&(o=Bm(t));let s=Gm(r,t,e),a=Z(s,n(t));return Oa(a,o)}var eC=N({stft_:Ez});function $z(r,t,e,o,n="bilinear",s=0){let a=v(r,"image","cropAndResize"),i=v(t,"boxes","cropAndResize","float32"),p=v(e,"boxInd","cropAndResize","int32"),u=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${u},4] but had shape ${i.shape}.`),E(p.rank===1&&p.shape[0]===u,()=>`Error in cropAndResize: boxInd must be have size [${u}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let c={image:a,boxes:i,boxInd:p},l={method:n,extrapolationValue:s,cropSize:o};return k.runKernel(Jo,c,l)}var rC=N({cropAndResize_:$z});function Az(r){let t=v(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return k.runKernel(an,e,{})}var oC=N({flipLeftRight_:Az});function _z(r){let t=v(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,xo(t,n)}var nC=N({grayscaleToRGB_:_z});function Dz(r){let t=v(r,"image","RGBToGrayscale"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),E(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=t.dtype,s=yt(t,"float32"),a=Te([.2989,.587,.114]),i;switch(t.rank){case 2:i=$a("ij,j->i",s,a);break;case 3:i=$a("ijk,k->ij",s,a);break;case 4:i=$a("ijkl,l->ijk",s,a);break;case 5:i=$a("ijklm,m->ijkl",s,a);break;case 6:i=$a("ijklmn,n->ijklm",s,a);break;default:throw new Error("Not a valid tensor rank.")}return i=Ye(i,-1),yt(i,n)}var sC=N({rgbToGrayscale_:Dz});function Rz(r,t,e=0,o=.5){let n=v(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return k.runKernel(ls,s,a)}var aC=N({rotateWithOffset_:Rz});function Hr(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function Fz(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=v(r,"boxes","nonMaxSuppression","float32"),a=v(t,"scores","nonMaxSuppression","float32"),i=Hr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return k.runKernel(Rn,{boxes:s,scores:a},p)}var iC=N({nonMaxSuppression_:Fz});function pC(r,t,e){let o=Oz(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function Oz(r,t,e){return Mz(r,t,e||Pz)}function Pz(r,t){return r>t?1:r<t?-1:0}function Mz(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function zm(r,t,e,o,n){return Fx(r,t,e,o,n,0)}function Wm(r,t,e,o,n,s){return Fx(r,t,e,o,n,0,!1,s,!0)}function Um(r,t,e,o,n,s){return Fx(r,t,e,o,n,s,!0)}function Fx(r,t,e,o,n,s,a=!1,i=!1,p=!1){let u=[];for(let g=0;g<t.length;g++)t[g]>n&&u.push({score:t[g],boxIndex:g,suppressBeginIndex:0});u.sort(uC);let c=s>0?-.5/s:0,l=[],m=[];for(;l.length<e&&u.length>0;){let g=u.pop(),{score:x,boxIndex:b,suppressBeginIndex:I}=g;if(x<n)break;let w=!1;for(let T=l.length-1;T>=I;--T){let $=Bz(r,b,l[T]);if($>=o){w=!0;break}if(g.score=g.score*Lz(o,c,$),g.score<=n)break}g.suppressBeginIndex=l.length,w||(g.score===x?(l.push(b),m.push(g.score)):g.score>n&&pC(u,g,uC))}let f=l.length,d=e-f;i&&d>0&&(l.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let h={selectedIndices:l};return a&&(h.selectedScores=m),p&&(h.validOutputs=f),h}function Bz(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),p=Math.max(o[1],o[3]),u=Math.min(n[0],n[2]),c=Math.min(n[1],n[3]),l=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(p-a),d=(l-u)*(m-c);if(f<=0||d<=0)return 0;let h=Math.max(s,u),g=Math.max(a,c),x=Math.min(i,l),b=Math.min(p,m),I=Math.max(x-h,0)*Math.max(b-g,0);return I/(f+d-I)}function Lz(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function uC(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function Vz(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=v(r,"boxes","nonMaxSuppressionAsync"),a=v(t,"scores","nonMaxSuppressionAsync"),i=Hr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),u=p[0],c=p[1],{selectedIndices:l}=zm(u,c,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),Te(l,"int32")}var cC=Vz;function Gz(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=v(r,"boxes","nonMaxSuppression"),i=v(t,"scores","nonMaxSuppression"),p=Hr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let u={boxes:a,scores:i},c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},l=k.runKernel(On,u,c);return{selectedIndices:l[0],selectedScores:l[1]}}var lC=N({nonMaxSuppressionWithScore_:Gz});async function zz(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=v(r,"boxes","nonMaxSuppressionAsync"),i=v(t,"scores","nonMaxSuppressionAsync"),p=Hr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let u=await Promise.all([a.data(),i.data()]),c=u[0],l=u[1],{selectedIndices:m,selectedScores:f}=Um(c,l,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Te(m,"int32"),selectedScores:Te(f)}}var mC=zz;function Wz(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=v(r,"boxes","nonMaxSuppression"),i=v(t,"scores","nonMaxSuppression"),p=Hr(a,i,e,o,n,null),u=p.maxOutputSize,c=p.iouThreshold,l=p.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:u,iouThreshold:c,scoreThreshold:l,padToMaxOutputSize:s},d=k.runKernel(Fn,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var fC=N({nonMaxSuppressionPadded_:Wz});async function Uz(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=v(r,"boxes","nonMaxSuppressionAsync"),i=v(t,"scores","nonMaxSuppressionAsync"),p=Hr(a,i,e,o,n,null),u=p.maxOutputSize,c=p.iouThreshold,l=p.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:h}=Wm(m,f,u,c,l,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:Te(d,"int32"),validOutputs:dt(h,"int32")}}var dC=Uz;function Hz(r,t,e=!1,o=!1){let n=v(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=M(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},u=k.runKernel(Wn,i,p);return a?M(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Hm=N({resizeBilinear_:Hz});function Kz(r,t,e=!1,o=!1){let n=v(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=M(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},u=k.runKernel(zn,i,p);return a?M(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Km=N({resizeNearestNeighbor_:Kz});function qz(r,t="binary",e=!1,o=.5){let n=v(r,"image","threshold"),s=.2989,a=.587,i=.114,p=n.shape[0]*n.shape[1],u=Z(Te([o]),255),c,l,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[c,l,m]=Ur(n,[1,1,1],-1);let g=Z(c,s),x=Z(l,a),b=Z(m,i);f=pt(pt(g,x),b)}else f=r;if(t==="otsu"){let g=Rc(yt(Dp(f),"int32"),Se([]),256);u=jz(g,p)}let d=e?Da(f,u):xs(f,u);return yt(Z(d,255),"int32")}function jz(r,t){let e=Te([-1]),o=Te([0]),n=Te([0]),s,a,i,p,u,c;for(let l=0;l<r.size-1;l++){s=St(r,0,l+1),a=St(r,l+1),u=$t(Rt(s),t),c=$t(Rt(a),t);let m=Rt(Z(s,Ra(0,s.size)));i=$t(m,Rt(s));let f=ho(a.shape,s.size),d=pt(Ra(0,a.size),f),h=Z(a,d);p=$t(Rt(h),Rt(a));let g=ft(i,p),x=ft(i,p),b=Z(u,c);n=Z(Z(b,g),x);let I=xs(n,o);o=je(I,n,o),e=je(I,Te([l]),e)}return e}var hC=N({threshold_:qz});function Xz(r,t,e="nearest",o="constant",n=0,s){let a=v(r,"image","transform","float32"),i=v(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:i},u={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return k.runKernel(cs,p,u)}var gC=N({transform_:Xz});function Yz(r,t,e){let o=v(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2),i,p;typeof t=="number"?(E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),i=v(t<0?s:t,"numLower","bandPart")):(E(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),i=je(ci(t,0),s,Is(t,s))),typeof e=="number"?(E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),E(e<=a,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`),p=v(e<0?a:e,"numUpper","bandPart")):(E(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),p=je(ci(e,0),a,Is(e,a)));let u=M(Ra(0,s,1,"int32"),[-1,1]),c=Ra(0,a,1,"int32"),l=ft(u,c),m=ys(Da(l,i),gp(l,Ce(p))),f=cr([s,a],o.dtype);return M(_e(Qe(M(o,[-1,s,a])).map(d=>je(m,d,f))),n)}var xC=N({bandPart_:Yz});function Zz(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=Ur(r,r.shape[0],0).map(n=>Pa(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(k.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=Z(Rt(Z(e[a],s)),e[a]);s=ft(s,i)}return $t(s,gs(s,"euclidean"))}));return t?_e(e,0):e}var yC=N({gramSchmidt_:Zz});function Qz(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return bC(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,u)=>p*u),o=Qe(M(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(p=>{let[u,c]=bC(p,t);n.push(u),s.push(c)});let a=M(_e(n,0),r.shape),i=M(_e(s,0),r.shape);return[a,i]}}function bC(r,t=!1){return k.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Yc(e),s=ir(r),a=Ma([[1]],[1,1]),i=ir(a),p=e>=o?o:e;for(let u=0;u<p;++u){let c=s,l=i,m=n;[i,s,n]=k.tidy(()=>{let f=St(s,[u,u],[e-u,1]),d=gs(f),h=St(s,[u,u],[1,1]),g=je(xs(h,0),Ma([[-1]]),Ma([[1]])),x=ft(h,Z(g,d)),b=$t(f,x);b.shape[0]===1?i=ir(a):i=Kt([a,St(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let I=Ce($t(_t(g,x),d)),w=St(s,[u,0],[e-u,o]),T=Z(I,i),$=La(i);if(u===0)s=ft(w,_t(T,_t($,w)));else{let R=ft(w,_t(T,_t($,w)));s=Kt([St(s,[0,0],[u,o]),R],0)}let A=La(T),D=St(n,[0,u],[e,n.shape[1]-u]);if(u===0)n=ft(D,_t(_t(D,i),A));else{let R=ft(D,_t(_t(D,i),A));n=Kt([St(n,[0,0],[e,u]),R],1)}return[i,s,n]}),pe([c,l,m])}return!t&&e>o&&(n=St(n,[0,0],[e,o]),s=St(s,[0,0],[o,o])),[n,s]})}var IC=N({qr_:Qz});var ie;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(ie||(ie={}));function Jz(r,t,e=ie.SUM_BY_NONZERO_WEIGHTS){let o=v(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=v(t,"weights","computeWeightedLoss"));let s=n==null?o:Z(o,n);if(e===ie.NONE)return s;if(e===ie.SUM)return Rt(s);if(e===ie.MEAN){if(n==null)return bs(s);{let a=o.size/n.size,i=$t(Rt(s),Rt(n));return a>1?$t(i,dt(a)):i}}if(e===ie.SUM_BY_NONZERO_WEIGHTS){if(n==null)return $t(Rt(s),dt(o.size));{let a=Z(n,yo(o.shape)),i=yt(Rt(Np(a,dt(0))),"float32");return $t(Rt(s),i)}}throw Error(`Unknown reduction: ${e}`)}var Me=N({computeWeightedLoss_:Jz});function tW(r,t,e,o=ie.SUM_BY_NONZERO_WEIGHTS){let n=v(r,"labels","absoluteDifference"),s=v(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=v(e,"weights","absoluteDifference")),Xt(n.shape,s.shape,"Error in absoluteDifference: ");let i=be(ft(n,s));return Me(i,a,o)}var wC=N({absoluteDifference_:tW});function eW(r,t,e,o,n=ie.SUM_BY_NONZERO_WEIGHTS){let s=v(r,"labels","cosineDistance"),a=v(t,"predictions","cosineDistance"),i=null;o!=null&&(i=v(o,"weights","cosineDistance")),Xt(s.shape,a.shape,"Error in cosineDistance: ");let p=dt(1),u=ft(p,Rt(Z(s,a),e,!0));return Me(u,i,n)}var CC=N({cosineDistance_:eW});function rW(r,t,e,o=ie.SUM_BY_NONZERO_WEIGHTS){let n=v(r,"labels","hingeLoss"),s=v(t,"predictions","hingeLoss"),a=null;e!=null&&(a=v(e,"weights","hingeLoss")),Xt(n.shape,s.shape,"Error in hingeLoss: ");let i=dt(1);n=ft(Z(dt(2),n),i);let p=bo(ft(i,Z(n,s)));return Me(p,a,o)}var SC=N({hingeLoss_:rW});function oW(r,t,e,o=1,n=ie.SUM_BY_NONZERO_WEIGHTS){let s=v(r,"labels","huberLoss"),a=v(t,"predictions","huberLoss"),i=null;e!=null&&(i=v(e,"weights","huberLoss")),Xt(s.shape,a.shape,"Error in huberLoss: ");let p=dt(o),u=be(ft(a,s)),c=Is(u,p),l=ft(u,c),m=pt(Z(dt(.5),Ie(c)),Z(p,l));return Me(m,i,n)}var vC=N({huberLoss_:oW});function nW(r,t,e,o=1e-7,n=ie.SUM_BY_NONZERO_WEIGHTS){let s=v(r,"labels","logLoss"),a=v(t,"predictions","logLoss"),i=null;e!=null&&(i=v(e,"weights","logLoss")),Xt(s.shape,a.shape,"Error in logLoss: ");let p=dt(1),u=dt(o),c=Ce(Z(s,Wr(pt(a,u)))),l=Z(ft(p,s),Wr(pt(ft(p,a),u))),m=ft(c,l);return Me(m,i,n)}var NC=N({logLoss_:nW});function sW(r,t,e,o=ie.SUM_BY_NONZERO_WEIGHTS){let n=v(r,"labels","meanSquaredError"),s=v(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=v(e,"weights","meanSquaredError")),Xt(n.shape,s.shape,"Error in meanSquaredError: ");let i=Fp(n,s);return Me(i,a,o)}var TC=N({meanSquaredError_:sW});function aW(r,t){let e=v(r,"labels","sigmoidCrossEntropyWithLogits"),o=v(t,"logits","sigmoidCrossEntropyWithLogits");Xt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=bo(o),s=Z(o,e),a=yp(ur(Ce(be(o))));return pt(ft(n,s),a)}function iW(r,t,e,o=0,n=ie.SUM_BY_NONZERO_WEIGHTS){let s=v(r,"multiClassLabels","sigmoidCrossEntropy"),a=v(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=v(e,"weights","sigmoidCrossEntropy")),Xt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let u=dt(o),c=dt(1),l=dt(.5);s=pt(Z(s,ft(c,u)),Z(l,u))}let p=aW(s,a);return Me(p,i,n)}var kC=N({sigmoidCrossEntropy_:iW});function pW(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return ze((n,s,a)=>{let p=Ip(s,[e],!0),u=ft(yt(s,"float32"),p);a([n,u]);let c=Ce(Z(u,n));return{value:Rt(c,[e]),gradFunc:(f,d)=>{let[h,g]=d,x=Aa(f.shape,[e]);return[Z(M(f,x),ft(yt(h,"float32"),ur(g))),Z(M(f,x),ft(ur(g),yt(h,"float32")))]}}})(r,t)}function uW(r,t,e,o=0,n=ie.SUM_BY_NONZERO_WEIGHTS){let s=v(r,"onehotLabels","softmaxCrossEntropy"),a=v(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=v(e,"weights","softmaxCrossEntropy")),Xt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let u=dt(o),c=dt(1),l=dt(s.shape[1]);s=pt(Z(s,ft(c,u)),$t(u,l))}let p=pW(s,a);return Me(p,i,n)}var EC=N({softmaxCrossEntropy_:uW});function cW(r,t,e,o){let n=v(r,"indices","sparseFillEmptyRows","int32"),s=v(t,"values","sparseFillEmptyRows"),a=v(e,"denseShape","sparseFillEmptyRows","int32"),i=v(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let p={indices:n,values:s,denseShape:a,defaultValue:i},u=k.runKernel(ga,p);return{outputIndices:u[0],outputValues:u[1],emptyRowIndicator:u[2],reverseIndexMap:u[3]}}var $C=N({sparseFillEmptyRows_:cW});function lW(r,t,e){let o=v(r,"inputIndices","sparseReshape","int32"),n=v(t,"inputShape","sparseReshape","int32"),s=v(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=k.runKernel(ns,a);return{outputIndices:i[0],outputShape:i[1]}}var AC=N({sparseReshape_:lW});function mW(r,t,e){let o=v(r,"data","sparseSegmentMean"),n=v(t,"indices","sparseSegmentMean","int32"),s=v(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(xa,a)}var _C=N({sparseSegmentMean_:mW});function fW(r,t,e){let o=v(r,"data","sparseSegmentSum"),n=v(t,"indices","sparseSegmentSum","int32"),s=v(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(ya,a)}var DC=N({sparseSegmentSum_:fW});function dW(r,t,e,o,n,s,a,i){let p=v(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let u=v(t,"dataSplits","stringNGrams");if(u.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let c={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},l={data:p,dataSplits:u},m=k.runKernel(ba,l,c);return{nGrams:m[0],nGramsSplits:m[1]}}var RC=N({stringNGrams_:dW});function hW(r,t,e=!0){let o=v(r,"input","stringSplit","string"),n=v(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=k.runKernel(Ia,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var FC=N({stringSplit_:hW});function gW(r,t){let e=v(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return k.runKernel(wa,n,o)}var OC=N({stringToHashBucketFast_:gW});function xW(r,t,e,o=!0){let n=v(r,"input","staticRegexReplace","string"),s={pattern:t,rewrite:e,replaceGlobal:o};return k.runKernel(oi,{x:n},s)}var PC=N({staticRegexReplace_:xW});var MC={fft:Fa,ifft:Cs,rfft:Oa,irfft:Rp},qm={hammingWindow:tC,hannWindow:Vm,frame:Gm,stft:eC},BC={flipLeftRight:oC,grayscaleToRGB:nC,resizeNearestNeighbor:Km,resizeBilinear:Hm,rgbToGrayscale:sC,rotateWithOffset:aC,cropAndResize:rC,nonMaxSuppression:iC,nonMaxSuppressionAsync:cC,nonMaxSuppressionWithScore:lC,nonMaxSuppressionWithScoreAsync:mC,nonMaxSuppressionPadded:fC,nonMaxSuppressionPaddedAsync:dC,threshold:hC,transform:gC},LC={bandPart:xC,gramSchmidt:yC,qr:IC},VC={absoluteDifference:wC,computeWeightedLoss:Me,cosineDistance:CC,hingeLoss:SC,huberLoss:vC,logLoss:NC,meanSquaredError:TC,sigmoidCrossEntropy:kC,softmaxCrossEntropy:EC},GC={sparseFillEmptyRows:$C,sparseReshape:AC,sparseSegmentMean:_C,sparseSegmentSum:DC},zC={stringNGrams:RC,stringSplit:FC,stringToHashBucketFast:OC,staticRegexReplace:PC};_().prototype.abs=function(){return this.throwIfDisposed(),be(this)};_().prototype.acos=function(){return this.throwIfDisposed(),Ic(this)};_().prototype.acosh=function(){return this.throwIfDisposed(),wc(this)};_().prototype.add=function(r){return this.throwIfDisposed(),pt(this,r)};_().prototype.all=function(r,t){return this.throwIfDisposed(),Cc(this,r,t)};_().prototype.any=function(r,t){return this.throwIfDisposed(),Sc(this,r,t)};_().prototype.argMax=function(r){return this.throwIfDisposed(),vc(this,r)};_().prototype.argMin=function(r){return this.throwIfDisposed(),Nc(this,r)};_().prototype.asScalar=function(){return this.throwIfDisposed(),E(this.size===1,()=>"The array must have only 1 element."),M(this,[])};_().prototype.asType=function(r){return this.throwIfDisposed(),yt(this,r)};_().prototype.as1D=function(){return this.throwIfDisposed(),M(this,[this.size])};_().prototype.as2D=function(r,t){return this.throwIfDisposed(),M(this,[r,t])};_().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),M(this,[r,t,e])};_().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),M(this,[r,t,e,o])};_().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),M(this,[r,t,e,o,n])};_().prototype.asin=function(){return this.throwIfDisposed(),Tc(this)};_().prototype.asinh=function(){return this.throwIfDisposed(),kc(this)};_().prototype.atan=function(){return this.throwIfDisposed(),Ec(this)};_().prototype.atan2=function(r){return this.throwIfDisposed(),$c(this,r)};_().prototype.atanh=function(){return this.throwIfDisposed(),Ac(this)};_().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),up(this,r,t,e,o)};_().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),cp(this,r,t)};_().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),mo(this,r,t,e,o,n)};_().prototype.broadcastTo=function(r){return this.throwIfDisposed(),fo(this,r)};_().prototype.cast=function(r){return this.throwIfDisposed(),yt(this,r)};_().prototype.ceil=function(){return this.throwIfDisposed(),Fc(this)};_().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),Oc(this,r,t)};_().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Lt&&(r=[r]),Kt([this,...r],t)};_().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Mc(this,r,t,e,o,n,s)};_().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),Bc(this,r,t,e,o,n)};_().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),go(this,r,t,e,o,n,s)};_().prototype.cos=function(){return this.throwIfDisposed(),Lc(this)};_().prototype.cosh=function(){return this.throwIfDisposed(),Vc(this)};_().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),Gc(this,r,t,e)};_().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),zc(this,r,t,e)};_().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),Wc(this,r,t)};_().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Ea(this,r,t,e,o,n,s)};_().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),Uc(this,r,t,e,o,n)};_().prototype.divNoNan=function(r){return this.throwIfDisposed(),Hc(this,r)};_().prototype.div=function(r){return this.throwIfDisposed(),$t(this,r)};_().prototype.dot=function(r){return this.throwIfDisposed(),Kc(this,r)};_().prototype.elu=function(){return this.throwIfDisposed(),fp(this)};_().prototype.equal=function(r){return this.throwIfDisposed(),mp(this,r)};_().prototype.erf=function(){return this.throwIfDisposed(),qc(this)};_().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),jc(this,r,t)};_().prototype.exp=function(){return this.throwIfDisposed(),ur(this)};_().prototype.expandDims=function(r){return this.throwIfDisposed(),Ye(this,r)};_().prototype.expm1=function(){return this.throwIfDisposed(),Xc(this)};_().prototype.fft=function(){return this.throwIfDisposed(),Fa(this)};_().prototype.flatten=function(){return this.throwIfDisposed(),M(this,[this.size])};_().prototype.floor=function(){return this.throwIfDisposed(),dp(this)};_().prototype.floorDiv=function(r){return this.throwIfDisposed(),lp(this,r)};_().prototype.gather=function(r,t,e){return this.throwIfDisposed(),hp(this,r,t,e)};_().prototype.greaterEqual=function(r){return this.throwIfDisposed(),gp(this,r)};_().prototype.greater=function(r){return this.throwIfDisposed(),xs(this,r)};_().prototype.ifft=function(){return this.throwIfDisposed(),Cs(this)};_().prototype.irfft=function(){return this.throwIfDisposed(),Rp(this)};_().prototype.isFinite=function(){return this.throwIfDisposed(),Zc(this)};_().prototype.isInf=function(){return this.throwIfDisposed(),Qc(this)};_().prototype.isNaN=function(){return this.throwIfDisposed(),Jc(this)};_().prototype.leakyRelu=function(r){return this.throwIfDisposed(),xp(this,r)};_().prototype.lessEqual=function(r){return this.throwIfDisposed(),Da(this,r)};_().prototype.less=function(r){return this.throwIfDisposed(),ci(this,r)};_().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),tl(this,r,t,e,o)};_().prototype.logSigmoid=function(){return this.throwIfDisposed(),el(this)};_().prototype.logSoftmax=function(r){return this.throwIfDisposed(),rl(this,r)};_().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),Ip(this,r,t)};_().prototype.log=function(){return this.throwIfDisposed(),Wr(this)};_().prototype.log1p=function(){return this.throwIfDisposed(),yp(this)};_().prototype.logicalAnd=function(r){return this.throwIfDisposed(),ys(this,r)};_().prototype.logicalNot=function(){return this.throwIfDisposed(),wp(this)};_().prototype.logicalOr=function(r){return this.throwIfDisposed(),Cp(this,r)};_().prototype.logicalXor=function(r){return this.throwIfDisposed(),ol(this,r)};_().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),_t(this,r,t,e)};_().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),Sp(this,r,t,e,o)};_().prototype.max=function(r,t){return this.throwIfDisposed(),_r(this,r,t)};_().prototype.maximum=function(r){return this.throwIfDisposed(),vp(this,r)};_().prototype.mean=function(r,t){return this.throwIfDisposed(),bs(this,r,t)};_().prototype.min=function(r,t){return this.throwIfDisposed(),ui(this,r,t)};_().prototype.minimum=function(r){return this.throwIfDisposed(),Is(this,r)};_().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),nl(this,r,t)};_().prototype.mod=function(r){return this.throwIfDisposed(),sl(this,r)};_().prototype.mul=function(r){return this.throwIfDisposed(),Z(this,r)};_().prototype.neg=function(){return this.throwIfDisposed(),Ce(this)};_().prototype.norm=function(r,t,e){return this.throwIfDisposed(),gs(this,r,t,e)};_().prototype.notEqual=function(r){return this.throwIfDisposed(),Np(this,r)};_().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),li(this,r,t,e)};_().prototype.onesLike=function(){return this.throwIfDisposed(),al(this)};_().prototype.pad=function(r,t){return this.throwIfDisposed(),Dr(this,r,t)};_().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),il(this,r,t,e,o,n,s)};_().prototype.pow=function(r){return this.throwIfDisposed(),zr(this,r)};_().prototype.prelu=function(r){return this.throwIfDisposed(),kp(this,r)};_().prototype.prod=function(r,t){return this.throwIfDisposed(),ul(this,r,t)};_().prototype.reciprocal=function(){return this.throwIfDisposed(),ll(this)};_().prototype.relu=function(){return this.throwIfDisposed(),bo(this)};_().prototype.relu6=function(){return this.throwIfDisposed(),_p(this)};_().prototype.reshapeAs=function(r){return this.throwIfDisposed(),M(this,r.shape)};_().prototype.reshape=function(r){return this.throwIfDisposed(),M(this,r)};_().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Hm(this,r,t,e)};_().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),Km(this,r,t,e)};_().prototype.reverse=function(r){return this.throwIfDisposed(),Ze(this,r)};_().prototype.rfft=function(){return this.throwIfDisposed(),Oa(this)};_().prototype.round=function(){return this.throwIfDisposed(),Dp(this)};_().prototype.rsqrt=function(){return this.throwIfDisposed(),ml(this)};_().prototype.selu=function(){return this.throwIfDisposed(),fl(this)};_().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),dl(this,r,t,e,o,n,s)};_().prototype.sigmoid=function(){return this.throwIfDisposed(),Ar(this)};_().prototype.sign=function(){return this.throwIfDisposed(),hl(this)};_().prototype.sin=function(){return this.throwIfDisposed(),gl(this)};_().prototype.sinh=function(){return this.throwIfDisposed(),xl(this)};_().prototype.slice=function(r,t){return this.throwIfDisposed(),St(this,r,t)};_().prototype.softmax=function(r){return this.throwIfDisposed(),yl(this,r)};_().prototype.softplus=function(){return this.throwIfDisposed(),bp(this)};_().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),Tp(this,r,t)};_().prototype.split=function(r,t){return this.throwIfDisposed(),Ur(this,r,t)};_().prototype.sqrt=function(){return this.throwIfDisposed(),Pe(this)};_().prototype.square=function(){return this.throwIfDisposed(),Ie(this)};_().prototype.squaredDifference=function(r){return this.throwIfDisposed(),Fp(this,r)};_().prototype.squeeze=function(r){return this.throwIfDisposed(),Pa(this,r)};_().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Lt?[this,r]:[this,...r];return _e(e,t)};_().prototype.step=function(r){return this.throwIfDisposed(),Op(this,r)};_().prototype.stridedSlice=function(r,t,e,o,n,s,a,i){return this.throwIfDisposed(),bl(this,r,t,e,o,n,s,a,i)};_().prototype.sub=function(r){return this.throwIfDisposed(),ft(this,r)};_().prototype.sum=function(r,t){return this.throwIfDisposed(),Rt(this,r,t)};_().prototype.tan=function(){return this.throwIfDisposed(),Il(this)};_().prototype.tanh=function(){return this.throwIfDisposed(),pi(this)};_().prototype.tile=function(r){return this.throwIfDisposed(),xo(this,r)};_().prototype.toBool=function(){return this.throwIfDisposed(),yt(this,"bool")};_().prototype.toFloat=function(){return this.throwIfDisposed(),yt(this,"float32")};_().prototype.toInt=function(){return this.throwIfDisposed(),yt(this,"int32")};_().prototype.topk=function(r,t){return this.throwIfDisposed(),Cl(this,r,t)};_().prototype.transpose=function(r){return this.throwIfDisposed(),La(this,r)};_().prototype.unique=function(r){return this.throwIfDisposed(),Sl(this,r)};_().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),vl(this,r,t)};_().prototype.unstack=function(r){return this.throwIfDisposed(),Qe(this,r)};_().prototype.where=function(r,t){return this.throwIfDisposed(),je(r,this,t)};_().prototype.zerosLike=function(){return this.throwIfDisposed(),fe(this)};var Va={};Ot(Va,{isBrowser:()=>Px,isMobile:()=>IW,mockIsMobile:()=>bW});function yW(){return typeof navigator<"u"&&navigator!=null}var Ox;function bW(r){Ox=r}function IW(r){if(Ox!==void 0)return Ox;if(r||yW()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Px(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var mr=F();mr.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});mr.registerFlag("IS_BROWSER",()=>Px());mr.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");mr.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));mr.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));mr.registerFlag("PROD",()=>!1);mr.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>mr.getBool("DEBUG"));mr.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);mr.registerFlag("IS_TEST",()=>!1);mr.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>mr.getBool("DEBUG"));mr.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);mr.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);mr.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);var Ga={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Be=class r{static join(t){return new r(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(o=>le(o)?o.buffer:o),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let o=0;o<t.length;o++){let n=t[o];o!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+n.byteLength;this.shards.push({buffer:n,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let o=this.findShardForByte(t);if(o===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=e-t,s=new ArrayBuffer(n),a=new Uint8Array(s),i=0;for(let p=o;p<this.shards.length;p++){let u=this.shards[p],l=t+i-u.start,m=i,d=Math.min(e,u.end)-u.start,h=new Uint8Array(u.buffer,l,d-l);if(a.set(h,m),i+=h.length,e<u.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(n){return t<n.start?-1:t>=n.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=wW(this.shards,e);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}};function wW(r,t){let e=0,o=r.length;for(;e<=o;){let n=Math.floor((o-e)/2)+e,s=t(r[n]);if(s===0)return n;s<0?o=n:e=n+1}return-1}var mi=4;async function HC(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],p=Array.isArray(r)?r[a].tensor:r[i];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${p.dtype}`);let u={name:i,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let c=new Promise(async l=>{let m=await p.bytes(),f=m.reduce((g,x)=>g+x.length,0)+mi*m.length,d=new Uint8Array(f),h=0;for(let g=0;g<m.length;g++){let x=m[g],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,h),h+=mi,d.set(x,h),h+=x.length}l(d)});o.push(c)}else o.push(p.data());t!=null&&(u.group=t),e.push(u)}let s=await Promise.all(o);return{data:vW(s),specs:e}}function jm(r,t){let e=new Be(r),o={},n=0;for(let s of t){let a=CW(s,(i,p)=>e.slice(n+i,n+p));o[s.name]=KC(s,e.slice(n,n+a)),n+=a}return o}function CW(r,t){let e=vt(r.shape),o;if("quantization"in r){let n=r.quantization;o=Ga[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=mi+new Uint32Array(t(n,n+mi))[0];return n}else o=Ga[r.dtype];return e*o}async function SW(r,t){let e=vt(r.shape),o;if("quantization"in r){let n=r.quantization;o=Ga[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=mi+new Uint32Array(await t(n,n+mi))[0];return n}else o=Ga[r.dtype];return e*o}function KC(r,t){let e=r.name,o=r.dtype,n=r.shape,s=vt(n),a,i=0;if("quantization"in r){let p=r.quantization;if(p.dtype==="uint8"||p.dtype==="uint16"){if(!("min"in p&&"scale"in p))throw new Error(`Weight ${r.name} with quantization ${p.dtype} doesn't have corresponding metadata min and scale.`)}else if(p.dtype==="float16"){if(o!=="float32")throw new Error(`Weight ${r.name} is quantized with ${p.dtype} which only supports weights of type float32 not ${o}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${p.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let u=Ga[p.dtype],c=p.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(o==="float32")if(p.dtype==="uint8"||p.dtype==="uint16"){a=new Float32Array(c.length);for(let l=0;l<c.length;l++){let m=c[l];a[l]=m*p.scale+p.min}}else if(p.dtype==="float16")a=EW()(c);else throw new Error(`Unsupported quantization type ${p.dtype} for weight type float32.`);else if(o==="int32"){if(p.dtype!=="uint8"&&p.dtype!=="uint16")throw new Error(`Unsupported quantization type ${p.dtype} for weight type int32.`);a=new Int32Array(c.length);for(let l=0;l<c.length;l++){let m=c[l];a[l]=Math.round(m*p.scale+p.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);i+=s*u}else if(o==="string"){let p=vt(r.shape);a=[];for(let u=0;u<p;u++){let c=new Uint32Array(t.slice(i,i+mi))[0];i+=mi;let l=new Uint8Array(t.slice(i,i+c));a.push(l),i+=c}}else{let p=Ga[o];if(o==="float32")a=new Float32Array(t);else if(o==="int32")a=new Int32Array(t);else if(o==="bool")a=new Uint8Array(t);else if(o==="complex64"){a=new Float32Array(t);let u=new Float32Array(a.length/2),c=new Float32Array(a.length/2);for(let d=0;d<u.length;d++)u[d]=a[d*2],c[d]=a[d*2+1];let l=Se(u,n,"float32"),m=Se(c,n,"float32"),f=qe(l,m);return l.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);i+=s*p}return Se(a,n,o)}async function WC(r,t,e){let o=new Uint8Array(t);for(;o.byteLength<e;){let{done:n,value:s}=await r.read();if(n&&s==null){let i=e-o.byteLength;throw new Error(`Reader is done but ${i} bytes are still expected`)}let a=new Uint8Array(o.length+s.byteLength);a.set(o,0),a.set(new Uint8Array(s),o.length),o=a}return o.buffer}async function Xm(r,t){let e={},o=r.getReader(),n=new ArrayBuffer(0);for(let s of t){let a=await SW(s,async(u,c)=>(n=await WC(o,n,c),n.slice(u,c)));n=await WC(o,n,a);let i=n.slice(0,a);n=n.slice(a);let p=KC(s,i);if(e[s.name]=p,Dx()==="webgpu"){let u=Rx();"uploadToGPU"in u&&vt(p.shape)>=F().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&u.uploadToGPU(p.dataId)}}return e}function vW(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Mx=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function UC(r){return Mx?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function qC(r){if(Mx)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function jC(r){if(Mx){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function XC(r){return Be.join(r)}function Bx(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function Ym(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(e.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Lx(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(o.initializerSignature=r.initializerSignature),o}async function Au(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Lx(r,e,o)}function Ss(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:UC(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:UC(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Be(r.weightData).byteLength}}function Tl(r){let t=[];for(let e of r)t.push(...e.weights);return t}function NW(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function TW(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function kW(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function EW(){let r=NW(),t=TW(),e=kW();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],p=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=p}return new Float32Array(n)}}var ke=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},YC=r=>ke.registerSaveRouter(r),ZC=r=>ke.registerLoadRouter(r),QC=r=>ke.getSaveHandlers(r),JC=(r,t)=>ke.getLoadHandlers(r,t);var Vx="tensorflowjs",Gx=1,Gp="models_store",fi="model_info_store";function t0(){if(!F().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function zx(r){let t=r.result;t.createObjectStore(Gp,{keyPath:"modelPath"}),t.createObjectStore(fi,{keyPath:"modelPath"})}var vs=class{constructor(t){if(this.indexedDB=t0(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Vx,Gx);s.onupgradeneeded=()=>zx(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Gp,"readonly"),u=i.objectStore(Gp).get(this.modelPath);u.onsuccess=()=>{if(u.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(u.result.modelArtifacts)},u.onerror=c=>(a.close(),n(u.error)),i.oncomplete=()=>a.close()}else{e.weightData=Be.join(e.weightData);let i=Ss(e),p=a.transaction(fi,"readwrite"),u=p.objectStore(fi),c;try{c=u.put({modelPath:this.modelPath,modelArtifactsInfo:i})}catch(m){return n(m)}let l;c.onsuccess=()=>{l=a.transaction(Gp,"readwrite");let m=l.objectStore(Gp),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i})}catch(d){return n(d)}f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{u=p.objectStore(fi);let h=u.delete(this.modelPath);h.onsuccess=()=>(a.close(),n(f.error)),h.onerror=g=>(a.close(),n(f.error))}},c.onerror=m=>(a.close(),n(c.error)),p.oncomplete=()=>{l==null?a.close():l.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};vs.URL_SCHEME="indexeddb://";var e0=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(vs.URL_SCHEME)?$W(r.slice(vs.URL_SCHEME.length)):null;ke.registerSaveRouter(e0);ke.registerLoadRouter(e0);function $W(r){return new vs(r)}function AW(r){return r.startsWith(vs.URL_SCHEME)?r.slice(vs.URL_SCHEME.length):r}var Zm=class{constructor(){this.indexedDB=t0()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Vx,Gx);o.onupgradeneeded=()=>zx(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(fi,"readonly"),i=s.objectStore(fi).getAll();i.onsuccess=()=>{let p={};for(let u of i.result)p[u.modelPath]=u.modelArtifactsInfo;t(p)},i.onerror=p=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=AW(t),new Promise((e,o)=>{let n=this.indexedDB.open(Vx,Gx);n.onupgradeneeded=()=>zx(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(fi,"readwrite"),i=a.objectStore(fi),p=i.get(t),u;p.onsuccess=()=>{if(p.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let c=i.delete(t),l=()=>{u=s.transaction(Gp,"readwrite");let f=u.objectStore(Gp).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=d=>o(p.error)};c.onsuccess=l,c.onerror=m=>(l(),s.close(),o(p.error))}},p.onerror=c=>(s.close(),o(p.error)),a.oncomplete=()=>{u==null?s.close():u.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var za="/",_u="tensorflowjs_models",r0="info",_W="model_topology",DW="weight_specs",RW="weight_data",FW="model_metadata";function o0(r){return{info:[_u,r,r0].join(za),topology:[_u,r,_W].join(za),weightSpecs:[_u,r,DW].join(za),weightData:[_u,r,RW].join(za),modelMetadata:[_u,r,FW].join(za)}}function n0(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function OW(r){let t=r.split(za);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(za)}function PW(r){return r.startsWith(Ns.URL_SCHEME)?r.slice(Ns.URL_SCHEME.length):r}var Ns=class{constructor(t){if(!F().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=o0(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Ss(t),s=Be.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,qC(s));let a={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(a)),{modelArtifactsInfo:n}}catch{throw n0(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.initializerSignature!=null&&(e.initializerSignature=i.initializerSignature),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=jC(a),e}};Ns.URL_SCHEME="localstorage://";var s0=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Ns.URL_SCHEME)?MW(r.slice(Ns.URL_SCHEME.length)):null;ke.registerSaveRouter(s0);ke.registerLoadRouter(s0);function MW(r){return new Ns(r)}var Qm=class{constructor(){E(F().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=_u+za,o=za+r0;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=OW(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=PW(t);let e=o0(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return n0(e),o}};var Du="://",Io=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Du)&&(t=t.slice(0,t.indexOf(Du))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function Jm(r){if(r.indexOf(Du)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Io.getSchemes().join(",")}`);return{scheme:r.split(Du)[0],path:r.split(Du)[1]}}async function a0(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=ke.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=ke.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Jm(r).scheme,p=Jm(r).path,u=i===Jm(r).scheme,c=await n.load();e&&u&&await Io.getManager(i).removeModel(p);let l=await a.save(c);return e&&!u&&await Io.getManager(i).removeModel(p),l.modelArtifactsInfo}async function i0(){let r=Io.getSchemes(),t={};for(let e of r){let o=await Io.getManager(e).listModels();for(let n in o){let s=e+Du+n;t[s]=o[n]}}return t}async function p0(r){let t=Jm(r);return Io.getManager(t.scheme).removeModel(t.path)}async function u0(r,t){return a0(r,t,!1)}async function c0(r,t){return a0(r,t,!0)}var Wx=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!F().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return ym(t)}};if(F().get("IS_BROWSER")){F().setPlatform("browser",new Wx);try{Io.registerManager(Ns.URL_SCHEME,new Qm)}catch{}try{Io.registerManager(vs.URL_SCHEME,new Zm)}catch{}}var BW={importFetch:()=>l0()},Ux;var Hx=class{constructor(){this.util=m0(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return F().global.fetch!=null?F().global.fetch(t,e):(Ux==null&&(Ux=BW.importFetch()),Ux(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};F().get("IS_NODE")&&!F().get("IS_BROWSER")&&F().setPlatform("node",new Hx);gg();var LW={buffer:at,cast:yt,clone:ir,print:pl};nw(LW);var jx={};Ot(jx,{Serializable:()=>kl,SerializationMap:()=>tf,getRegisteredName:()=>GW,registerClass:()=>qx});var VW=new Map,Kx=new Map,kl=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},tf=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function qx(r,t,e){E(r.className!=null,()=>"Class being registered does not have the static className property defined."),E(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),E(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=r.className);let o=e,n=t+">"+o;return tf.register(r),VW.set(n,r),Kx.set(r,n),r}function GW(r){return Kx.has(r)?Kx.get(r):r.className}var We=class extends kl{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let a=o.map(i=>({name:i.name,tensor:s[i.name]}));this.applyGradients(a)}else this.applyGradients(s);return pe(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Am(t,e)}dispose(){this.iterations_!=null&&pe(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:dt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(We,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var di=class extends We{static get className(){return"Adadelta"}constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o],a=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:wt(()=>fe(s).variable(a))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:wt(()=>fe(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedGrads[n].variable,u=this.accumulatedUpdates[n].variable;wt(()=>{let c=pt(Z(p,this.rho),Z(Ie(i),1-this.rho)),l=Z($t(Pe(pt(u,this.epsilon)),Pe(pt(p,this.epsilon))),i),m=pt(Z(u,this.rho),Z(Ie(l),1-this.rho));p.assign(c),u.assign(m);let f=pt(Z(l,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(pe(this.accumulatedGrads.map(t=>t.variable)),pe(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};var hi=class extends We{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:wt(()=>ho(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let i=this.accumulatedGrads[n].variable;wt(()=>{let p=pt(i,Ie(a));i.assign(p);let u=pt(Z($t(a,Pe(pt(p,k.backend.epsilon()))),-this.learningRate),s);s.assign(u)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&pe(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};var gi=class extends We{static get className(){return"Adam"}constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],wt(()=>{this.accBeta1=dt(e).variable(),this.accBeta2=dt(o).variable()}),n==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);wt(()=>{let o=ft(1,this.accBeta1),n=ft(1,this.accBeta2);e.forEach((s,a)=>{let i=k.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:wt(()=>fe(i).variable(p))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:wt(()=>fe(i).variable(p))});let u=Array.isArray(t)?t[a].tensor:t[s];if(u==null)return;let c=this.accumulatedFirstMoment[a].variable,l=this.accumulatedSecondMoment[a].variable,m=pt(Z(c,this.beta1),Z(u,1-this.beta1)),f=pt(Z(l,this.beta2),Z(Ie(u),1-this.beta2)),d=$t(m,o),h=$t(f,n);c.assign(m),l.assign(f);let g=pt(Z($t(d,pt(Pe(h),this.epsilon)),-this.learningRate),i);i.assign(g)}),this.accBeta1.assign(Z(this.accBeta1,this.beta1)),this.accBeta2.assign(Z(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&pe(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&pe(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),wt(()=>{this.accBeta1.assign(zr(this.beta1,this.iterations_+1)),this.accBeta2.assign(zr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};var xi=class extends We{static get className(){return"Adamax"}constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],wt(()=>{this.iteration=dt(0).variable(),this.accBeta1=dt(e).variable()}),n==null&&(this.epsilon=k.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);wt(()=>{let o=ft(1,this.accBeta1),n=$t(-this.learningRate,pt(Z(this.iteration,this.decay),1));e.forEach((s,a)=>{let i=k.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:fe(i).variable(p)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:fe(i).variable(p)});let u=Array.isArray(t)?t[a].tensor:t[s];if(u==null)return;let c=this.accumulatedFirstMoment[a].variable,l=this.accumulatedWeightedInfNorm[a].variable,m=pt(Z(c,this.beta1),Z(u,1-this.beta1)),f=Z(l,this.beta2),d=be(u),h=vp(f,d);c.assign(m),l.assign(h);let g=pt(Z($t(n,o),$t(m,pt(h,this.epsilon))),i);i.assign(g)}),this.iteration.assign(pt(this.iteration,1)),this.accBeta1.assign(Z(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&pe(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&pe(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};var Ts=class extends We{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let a=k.registeredVariables[o];wt(()=>{let i=pt(Z(this.c,s),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Je(dt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};var yi=class extends Ts{static get className(){return"Momentum"}constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=dt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:wt(()=>fe(s).variable(!1))});let a=this.accumulations[n].variable,i=Array.isArray(t)?t[n].tensor:t[o];i!=null&&wt(()=>{let p,u=pt(Z(this.m,a),i);this.useNesterov?p=pt(Z(this.c,pt(i,Z(u,this.m))),s):p=pt(Z(this.c,u),s),a.assign(u),s.assign(p)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&pe(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};var bi=class extends We{static get className(){return"RMSProp"}constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=k.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=k.registeredVariables[o],a=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:wt(()=>fe(s).variable(a))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:wt(()=>fe(s).variable(a))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:wt(()=>fe(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedMeanSquares[n].variable,u=this.accumulatedMoments[n].variable;wt(()=>{let c=pt(Z(p,this.decay),Z(Ie(i),1-this.decay));if(this.centered){let l=this.accumulatedMeanGrads[n].variable,m=pt(Z(l,this.decay),Z(i,1-this.decay)),f=$t(Z(i,this.learningRate),Pe(ft(c,pt(Ie(m),this.epsilon)))),d=pt(Z(u,this.momentum),f);p.assign(c),l.assign(m),u.assign(d);let h=ft(s,d);s.assign(h)}else{let l=pt(Z(p,this.decay),Z(Ie(i),1-this.decay)),m=pt(Z(u,this.momentum),$t(Z(i,this.learningRate),Pe(pt(l,this.epsilon))));p.assign(l),u.assign(m);let f=ft(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&pe(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&pe(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&pe(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};var zW=[di,hi,gi,xi,yi,bi,Ts];function f0(){for(let r of zW)qx(r)}var Fu={};Ot(Fu,{CompositeArrayBuffer:()=>Be,browserFiles:()=>h0,browserHTTPRequest:()=>b0,concatenateArrayBuffers:()=>XC,copyModel:()=>u0,decodeWeights:()=>jm,decodeWeightsStream:()=>Xm,encodeWeights:()=>HC,fromMemory:()=>I0,fromMemorySync:()=>ty,getLoadHandlers:()=>JC,getModelArtifactsForJSON:()=>Au,getModelArtifactsForJSONSync:()=>Lx,getModelArtifactsInfoForJSON:()=>Ss,getSaveHandlers:()=>QC,getWeightSpecs:()=>Tl,http:()=>rf,isHTTPScheme:()=>ef,listModels:()=>i0,loadWeights:()=>x0,moveModel:()=>c0,registerLoadRouter:()=>ZC,registerSaveRouter:()=>YC,removeModel:()=>p0,weightsLoaderFactory:()=>Qx,withSaveHandler:()=>w0,withSaveHandlerSync:()=>C0});var WW="model",UW=".json",HW=".weights.bin";function d0(r){return new Promise(t=>setTimeout(t)).then(r)}var Ru=class r{constructor(t){if(!F().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=WW),this.modelJsonFileName=t+UW,this.weightDataFileName=t+HW}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=Be.join(t.weightData),o=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=Ym(t,n),a=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),i=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(i.download=this.modelJsonFileName,i.href=a,await d0(()=>i.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let p=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;p.download=this.weightDataFileName,p.href=o,await d0(()=>p.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Ss(t)}}}};Ru.URL_SCHEME="downloads://";var Xx=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=Au(s,u=>this.loadWeights(u));t(p)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,a])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Bx(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=Bx(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},KW=r=>F().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Ru.URL_SCHEME)?qW(r.slice(Ru.URL_SCHEME.length)):null;ke.registerSaveRouter(KW);function qW(r="model"){return new Ru(r)}function h0(r){return new Xx(r)}function Yx(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=p=>(p.then(u=>{let c=e+ ++n/r.length*(o-e);return t(c),u}),p);function a(p){E(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function i(p,u){E(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),E(u>=0&&u<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${u}`),E(u>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${u}`)}return Promise.all(r.map(s))}async function Zx(r,t){t==null&&(t={});let e=t.fetchFunc==null?F().platform.fetch:t.fetchFunc,o=r.map(l=>e(l,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await Yx(o,t.onProgress,0,.5)).map(l=>l.arrayBuffer());return t.onProgress==null?await Promise.all(i):await Yx(i,t.onProgress,.5,1)}function g0(r,t){var e;let o=t.fetchFunc==null?F().platform.fetch:t.fetchFunc,n=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async a=>{for(var i;n<r.length;){s||(s=(await o(r[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:p,value:u}=await s.read();if(p){n++,s=void 0,(i=t.onProgress)===null||i===void 0||i.call(t,n/r.length);continue}a.enqueue(u);return}a.close()}})}async function x0(r,t="",e,o){return Qx(a=>Zx(a,{requestInit:o}))(r,t,e)}function Qx(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let h=0;f.weights.forEach(g=>{let x="quantization"in g?g.quantization.dtype:g.dtype,b=Ga[x]*vt(g.shape),I=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:g,groupOffset:h,sizeBytes:b})};o!=null?o.forEach((w,T)=>{w===g.name&&(I(),a[T]=!0)}):I(),i.push(g.name),h+=b})}),!a.every(f=>f)){let f=o.filter((d,h)=>!a[h]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let p=n.reduce((f,d,h)=>(d&&f.push(h),f),[]),u=[];p.forEach(f=>{t[f].paths.forEach(d=>{let h=e+(e.endsWith("/")?"":"/")+d;u.push(h)})});let c=await r(u),l={},m=0;return p.forEach(f=>{let d=t[f].paths.length,h=new Be(c.slice(m,m+d));s[f].forEach(x=>{let b=h.slice(x.groupOffset,x.groupOffset+x.sizeBytes),I=jm(b,[x.manifestEntry]);for(let w in I)l[w]=I[w]}),m+=d}),l}}var jW="application/octet-stream",XW="application/json",El=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=F().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=Ym(t,o);if(e.body.append("model.json",new Blob([JSON.stringify(n)],{type:XW}),"model.json"),t.weightData!=null){let a=Be.join(t.weightData);e.body.append("model.weights.bin",new Blob([a],{type:jW}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Ss(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return Au(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),o=Tl(t.weightsManifest),n=()=>g0(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=YW(e),s=this.weightPathPrefix||o,a=[],i=[];for(let p of t)for(let u of p.paths)this.weightUrlConverter!=null?i.push(this.weightUrlConverter(u)):a.push(s+u+n);return this.weightUrlConverter&&a.push(...await Promise.all(i)),a}async loadWeights(t){let e=await this.getWeightUrls(t),o=Tl(t),n=await Zx(e,this.loadOptions);return[o,n]}};El.URL_SCHEME_REGEX=/^https?:\/\//;function YW(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function ef(r){return r.match(El.URL_SCHEME_REGEX)!=null}var y0=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>ef(o)):e=ef(r),e)return rf(r,t)}return null};ke.registerSaveRouter(y0);ke.registerLoadRouter(y0);function rf(r,t){return new El(r,t)}function b0(r,t){return rf(r,t)}var $l=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},of=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},Jx=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function I0(r,t,e,o){let n=arguments;return new Jx(ty(...n))}function ty(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new $l(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new $l({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new $l({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function w0(r){return new of(r)}function C0(r){return new of(r)}var ey={};Ot(ey,{confusionMatrix:()=>S0});function ZW(r,t,e){let o=v(r,"labels","confusionMatrix"),n=v(t,"predictions","confusionMatrix");E(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),E(o.rank===1,()=>`Expected the rank of labels to be 1, but got ${o.rank}`),E(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),E(o.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${o.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),E(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=li(yt(o,"int32"),e),a=li(yt(n,"int32"),e),i=La(s),p=_t(i,a);return yt(p,"int32")}var S0=N({confusionMatrix_:ZW});var ry={};Ot(ry,{draw:()=>sU,fromPixels:()=>aU,fromPixelsAsync:()=>rU,toPixels:()=>nU});var zp,v0=!1;function N0(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,a=!1,i=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)i=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(ep(bu,k.backendName)!=null){let d={pixels:r},h={numChannels:t};return k.runKernel(bu,d,h)}let[u,c]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],l;if(a)l=r.getContext("2d").getImageData(0,0,u,c).data;else if(o||e)l=r.data;else if(s||n||i){if(zp==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")zp=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else zp=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});zp.canvas.width=u,zp.canvas.height=c,zp.drawImage(r,0,0,u,c),l=zp.getImageData(0,0,u,c).data}let m;if(t===4)m=new Int32Array(l);else{let d=u*c;m=new Int32Array(d*t);for(let h=0;h<d;h++)for(let g=0;g<t;++g)m[h*t+g]=l[h*4+g]}return wl(m,[c,u,t],"int32")}function QW(r){return r!=null&&r.data instanceof Uint8Array}function JW(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function tU(r){return r!=null&&r.width!==0&&r.height!==0}function eU(r){return JW()&&!(r instanceof ImageBitmap)&&tU(r)&&!QW(r)}async function rU(r,t=3){let e=null;if(F().getBool("WRAP_TO_IMAGEBITMAP")&&eU(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return N0(e,t)}function T0(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let t=r.rank===2?1:r.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function oU(r){let t=r?.alpha||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function nU(r,t){let e=v(r,"img","toPixels");if(!(r instanceof Lt)){let u=e;e=yt(u,"int32"),u.dispose()}T0(e);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],a=await e.data(),i=e.dtype==="float32"?255:1,p=new Uint8ClampedArray(n*o*4);for(let u=0;u<o*n;++u){let c=[0,0,0,255];for(let m=0;m<s;m++){let f=a[u*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(c[0]=f*i,c[1]=f*i,c[2]=f*i):c[m]=f*i}let l=u*4;p[l+0]=Math.round(c[0]),p[l+1]=Math.round(c[1]),p[l+2]=Math.round(c[2]),p[l+3]=Math.round(c[3])}if(t!=null){v0||ep(xu,k.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),v0=!0),t.width=n,t.height=o;let u=t.getContext("2d"),c=new ImageData(p,n,o);u.putImageData(c,0,0)}return e!==r&&e.dispose(),p}function sU(r,t,e){let o=v(r,"img","draw");if(!(r instanceof Lt)){let a=o;o=yt(a,"int32"),a.dispose()}T0(o),oU(e?.imageOptions);let n={image:o},s={canvas:t,options:e};k.runKernel(xu,n,s)}var aU=N({fromPixels_:N0});var Al={};Ot(Al,{prepareAndValidate:()=>k0});function k0(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(vt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let l=0;l<n.length-1;++l)a*=n[l];let i=r.shape,p=n.slice();p.pop();let u=1;for(let l=s;l<e;++l)u*=i[l],p.push(i[l]);let c=[...Do(r.shape).map(l=>l/u),1].slice(0,s);return[p,a,u,c]}var Yt={};Ot(Yt,{assertParamsValid:()=>pU,computeFlatOffset:()=>fU,computeOutShape:()=>cU,getNormalizedAxes:()=>lU,isSliceContinous:()=>mU,maskToAxes:()=>uU,parseSliceParams:()=>dU,sliceInfo:()=>hU,startForAxis:()=>O0,startIndicesWithElidedDims:()=>D0,stopForAxis:()=>P0,stopIndicesWithElidedDims:()=>R0,stridesForAxis:()=>F0,stridesWithElidedDims:()=>$0});var oy=-2,iU=-1;function pU(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function uU(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function cU(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function $0(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function A0(r,t,e){return e<=r?e:e-(t-1)}function _0(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function lU(r,t,e,o,n,s,a,i,p){let u=r.length,c=new Array(u),l=new Array(u),m=new Array(u);if(t.length&&e>0){let f=t[0],d=e+1;c=D0(a,f,d,o,r),l=R0(i,f,d,n,r),m=$0(s,f,d,r)}else for(let f=0;f<u;f++)c[f]=O0(a,o,s,r,f,p),l[f]=P0(i,n,s,r,f,p),m[f]=F0(s,f,p);return{begin:c,end:l,strides:m}}function D0(r,t,e,o,n){let s=[...n],a=_0(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let p=A0(t,e,i),u=o[p];r&1<<p&&(u=0),s[i]=u}return s}function R0(r,t,e,o,n){let s=[...n],a=_0(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let p=A0(t,e,i),u=o[p];r&1<<p&&(u=Number.MAX_SAFE_INTEGER),s[i]=u}for(let i=0;i<s.length;i++){let p=n[i];s[i]<0&&(s[i]+=p),s[i]=mu(0,s[i],n[i])}return s}function F0(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function O0(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),a=mu(0,a,p-1),a}function P0(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),i>0?a=mu(0,a,p):a=mu(-1,a,p-1),a}function mU(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function fU(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function dU(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function hU(r,t,e,o,n,s,a,i,p){let u;if(o==null?(u=new Array(t.length),u.fill(1)):u=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,l={dims:u.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:u.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};for(let I=0;I<l.dims;I++)c&&(1<<I&i)!==0&&l.numAddAxisAfterEllipsis++,1<<I&a&&(c=!0);c||(l.ellipsisMask|=1<<l.dims,l.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};gU(l,m);let f=!0,d=!0,h=!0,g=[],x=[];for(let I=0;I<r.length;++I){if(m.strides[I]===0)throw Error(`strides[${I}] must be non-zero`);let w=!!(m.shrinkAxisMask&1<<I),T=r[I];if(T===-1){g.push(w?1:-1);continue}let $=[m.beginMask&1<<I,m.endMask&1<<I],A=[m.strides[I]>0?0:-1,m.strides[I]>0?T:T-1];if(w&&m.strides[I]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&m.strides[I]===1;let D=!!(m.beginMask&1<<I&&m.endMask&1<<I);if(m.beginValid&&m.endValid){if(w){let B=m.begin[I]<0?T+m.begin[I]:m.begin[I];if(m.begin[I]=B,m.end[I]=m.begin[I]+1,B<0||B>=T)throw Error(`slice index ${m.begin[I]} of dimension ${I} out of bounds.`)}else m.begin[I]=E0(m.begin[I],0,m.strides[I],T,$,A),m.end[I]=E0(m.end[I],1,m.strides[I],T,$,A);let P=m.strides[I]===1&&m.begin[I]===0&&m.end[I]===T;f=f&&P,d=d&&(I===0&&m.strides[I]===1||P)}else f=f&&m.strides[I]===1&&D,d=d&&(I===0&&m.strides[I]===1||D);let R,O=!1;if(m.beginValid&&m.endValid?(R=m.end[I]-m.begin[I],O=!0):w?(R=1,O=!0):D&&T>=0&&(m.strides[I]<0?R=-T:R=T,O=!0),O){let P;R===0||R<0!=m.strides[I]<0?P=0:P=Math.trunc(R/m.strides[I])+(R%m.strides[I]!==0?1:0),g.push(P)}else g.push(-1)}for(let I=0;I<m.finalShapeGatherIndices.length;++I){let w=m.finalShapeGatherIndices[I];w>=0?x.push(g[w]):w===oy&&x.push(1)}return{finalShapeSparse:x.filter((I,w)=>m.finalShapeGatherIndices[w]!==oy),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:h,begin:m.begin,end:m.end,strides:m.strides}}function gU(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(oy),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(iU),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function E0(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var M0="4.22.0";var Ou=class{static sgd(t){return new Ts(t)}static momentum(t,e,o=!1){return new yi(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new bi(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new gi(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new di(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new xi(t,e,o,n,s)}static adagrad(t,e=.1){return new hi(t,e)}};var xU=Ou;var yU=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function nf(){return new Promise(r=>yU(()=>r()))}var S={};Ot(S,{ERF_A1:()=>OU,ERF_A2:()=>PU,ERF_A3:()=>MU,ERF_A4:()=>BU,ERF_A5:()=>LU,ERF_P:()=>FU,PARALLELIZE_THRESHOLD:()=>sf,RowPartitionType:()=>ks,SELU_SCALE:()=>RU,SELU_SCALEALPHA:()=>DU,applyActivation:()=>Lp,assertAndGetBroadcastShape:()=>Vt,assertAxesAreInnerMostDims:()=>TL,assertParamsConsistent:()=>bU,assignToTypedArray:()=>HU,axesAreInnerMostDims:()=>Pg,calculateShapes:()=>Bw,checkEinsumDimSizes:()=>ZU,checkPadOnDimRoundingMode:()=>ge,combineLocations:()=>dw,combineRaggedTensorToTensorShapes:()=>wU,complexWithEvenIndex:()=>zU,complexWithOddIndex:()=>WU,computeConv2DInfo:()=>pp,computeConv3DInfo:()=>uw,computeDefaultPad:()=>Ig,computeDilation2DInfo:()=>bB,computeOptimalWindowSize:()=>NU,computeOutAndReduceShapes:()=>NL,computeOutShape:()=>IU,computePool2DInfo:()=>bg,computePool3DInfo:()=>IB,convertConv2DDataFormat:()=>cw,decodeEinsumEquation:()=>XU,eitherStridesOrDilationsAreOne:()=>Ge,expandShapeToKeepDim:()=>Aa,exponent:()=>qU,exponents:()=>KU,fromStringArrayToUint8:()=>y4,fromUint8ToStringArray:()=>x4,getAxesPermutation:()=>kL,getBroadcastDims:()=>fw,getComplexWithIndex:()=>UU,getEinsumComputePath:()=>QU,getEinsumPermutation:()=>YU,getFusedBiasGradient:()=>Bp,getFusedDyActivation:()=>Mp,getImageCenter:()=>TU,getInnerMostAxes:()=>$L,getPermuted:()=>EU,getRaggedRank:()=>SU,getReductionAxes:()=>$m,getReshaped:()=>kU,getReshapedPermuted:()=>$U,getRowPartitionTypesHelper:()=>CU,getSliceBeginCoords:()=>AU,getSliceSize:()=>_U,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>r4,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>o4,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>n4,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>i4,getSparseReshapeInputOutputMismatchErrorMessage:()=>u4,getSparseReshapeInputOutputMultipleErrorMessage:()=>p4,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>s4,getSparseReshapeNegativeOutputDimErrorMessage:()=>a4,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>f4,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>c4,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>l4,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>m4,getUndoAxesPermutation:()=>EL,isIdentityPermutation:()=>JU,log:()=>P3,mergeRealAndImagArrays:()=>VU,prepareAndValidate:()=>k0,prepareSplitSize:()=>e4,segment_util:()=>sy,shouldFuse:()=>Vp,slice_util:()=>Yt,splitRealAndImagArrays:()=>GU,stridesOrDilationsArePositive:()=>ds,tupleValuesAreOne:()=>ip,upcastType:()=>me,validateDefaultValueShape:()=>vU,validateInput:()=>Eu,validateUpdateShape:()=>Tx,warn:()=>ms});function bU(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function IU(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var ks;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(ks||(ks={}));function wU(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function CU(r){let t={FIRST_DIM_SIZE:ks.FIRST_DIM_SIZE,VALUE_ROWIDS:ks.VALUE_ROWIDS,ROW_LENGTHS:ks.ROW_LENGTHS,ROW_SPLITS:ks.ROW_SPLITS,ROW_LIMITS:ks.ROW_LIMITS,ROW_STARTS:ks.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function SU(r){return r.length===0?0:r[0]===ks.FIRST_DIM_SIZE?r.length-1:r.length}function vU(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var sf=30;function NU(r){return r<=sf?r:du(r,Math.floor(Math.sqrt(r)))}function TU(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function kU(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function EU(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function $U(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function AU(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function _U(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var DU=1.7580993408473768,RU=1.0507009873554805;var FU=.3275911,OU=.254829592,PU=-.284496736,MU=1.421413741,BU=-1.453152027,LU=1.061405429;function VU(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function GU(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function zU(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function WU(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function UU(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function HU(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function KU(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function qU(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var ny="->",jU=/->/g,B0=",",L0="...";function XU(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(jU,"").length)/ny.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${ny}").`);let[o,n]=r.split(ny);E(o.indexOf(L0)===-1,()=>`The ellipsis notation ("${L0}") is not supported yet.`);let s=o.split(B0),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==B0&&i.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(i.indexOf(s[m][f]))}let u=i.length,c=n.length,l=[];for(let m=c;m<u;++m)l.push(m);return{allDims:i,summedDims:l,idDims:p}}function YU(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function ZU(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function QU(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],p=t4(t,i);for(let u of p)s.indexOf(u)===-1&&(o[a].push(u),s.push(u))}return{path:e,steps:o}}function JU(r){return r.every((t,e)=>t===e)}function t4(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function e4(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,p)=>p>0?i+p:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function r4(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function o4(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function n4(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function s4(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function a4(r,t){return`size ${r} must be non-negative, not ${t}`}function i4(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function p4(r,t){let e=vt(r),o=vt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function u4(r,t){let e=vt(r),o=vt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function c4(){return"segment ids must be >= 0"}function l4(){return"segment ids are not increasing"}function m4(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function f4(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var sy={};Ot(sy,{collectGatherOpShapeInfo:()=>g4,computeOutShape:()=>h4,segOpComputeOptimalWindowSize:()=>d4});function d4(r,t){let e=!1,o;for(r<=sf?(o=r,e=!0):o=du(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=du(r,o+1);return o}function h4(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function g4(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let l=0;l<o;++l)if(r.shape[l]!==t.shape[l])throw new Error(`x.shape[${l}]: ${r.shape[l]} should be equal to indices.shape[${l}]: ${t.shape[l]}.`);let a=r.shape[e],i=[],p=1,u=1,c=1;for(let l=0;l<o;++l)i.push(r.shape[l]),p*=r.shape[l];for(let l=o;l<e;l++)i.push(r.shape[l]),u*=r.shape[l];for(let l=o;l<n;l++)i.push(t.shape[l]);for(let l=e+1;l<s;l++)i.push(r.shape[l]),c*=r.shape[l];return{batchSize:p,sliceSize:c,outerSize:u,dimSize:a,outputShape:i}}function x4(r){try{return r.map(t=>vu(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function y4(r){return r.map(t=>ai(t))}var De={};Ot(De,{nonMaxSuppressionV3Impl:()=>zm,nonMaxSuppressionV4Impl:()=>Wm,nonMaxSuppressionV5Impl:()=>Um,whereImpl:()=>Mm});f0();var b4=F();b4.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var fr;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(fr||(fr={}));var G0;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(G0||(G0={}));var w4={};function af(r){return w4[r]}function C(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd,u=i<0?t.inputNames.length+i:i;if(s.type==="tensor")return xe(t.inputNames[u],e,o,n);if(s.type==="tensors"){let m=t.inputs.slice(i,p);return t.inputNames.slice(i,p).filter((d,h)=>{var g;return((g=m[h])===null||g===void 0?void 0:g.op)!=="NoOp"}).map(d=>xe(d,e,o,n))}let c=xe(t.inputNames[u],e,o,n),l=c.dataSync();return s.type==="number"?l[0]:y.toNestedArray(c.shape,l)}let a=t.attrParams[r];return a&&a.value}function xe(r,t,e,o){let[n,s]=tr(r,e);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[pf(n,i)]);return a!==void 0?t[pf(n,a)][s]:void 0}function ay(r,t,e){return t[pf(r,e.currentContextId)]}function wo(r,t){let[e,o,n]=tr(r,t);return[pf(e,t&&t.currentContextId),o,n]}function pf(r,t){return t?`${r}-${t}`:r}function tr(r,t){if(r==="")return["",0,void 0];let e=t!=null&&t.parseNodeNameCache!=null;if(e){let s=t.parseNodeNameCache.get(r);if(s!=null)return s}let o=r.split(":"),n;if(o.length===1)n=[r,0,void 0];else{let s=o[0],a=o.length===3?o[1]:void 0,i=Number(o[o.length-1]);n=[s,i,a]}return e&&t.parseNodeNameCache.set(r,n),n}function _l(r,t,e){let o=C("pad",r,t,e);if(o==="explicit"){o=C("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function Co(r){return r.kept?r:ir(r)}var iy={};Ot(iy,{json:()=>C4});var C4=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var py={};Ot(py,{json:()=>S4});var S4=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsFinite",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsInf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var uy={};Ot(uy,{json:()=>v4});var v4=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var cy={};Ot(cy,{json:()=>N4});var N4=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var ly={};Ot(ly,{json:()=>T4});var T4=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniformInt",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number"},{tfName:"maxval",name:"maxval",type:"number"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var my={};Ot(my,{json:()=>k4});var k4=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var fy={};Ot(fy,{json:()=>E4});var E4=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var dy={};Ot(dy,{json:()=>$4});var $4=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var hy={};Ot(hy,{json:()=>A4});var A4=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"InitializeTable",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]},{tfOpName:"InitializeTableV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var gy={};Ot(gy,{json:()=>_4});var _4=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var xy={};Ot(xy,{json:()=>D4});var D4=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BitwiseAnd",category:"logical",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}]}];var yy={};Ot(yy,{json:()=>R4});var R4=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"MatrixBandPart",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"numLower",type:"tensor"},{start:1,name:"numUpper",type:"tensor"}]}];var by={};Ot(by,{json:()=>F4});var F4=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]}];var Iy={};Ot(Iy,{json:()=>O4});var O4=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var wy={};Ot(wy,{json:()=>P4});var P4=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]},{tfOpName:"TensorScatterUpdate",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"values",type:"tensor"}]}];var Cy={};Ot(Cy,{json:()=>M4});var M4=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var Sy={};Ot(Sy,{json:()=>B4});var B4=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var vy={};Ot(vy,{json:()=>L4});var L4=[{tfOpName:"StaticRegexReplace",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"pattern",name:"pattern",type:"string"},{tfName:"rewrite",name:"rewrite",type:"string"},{tfName:"replace_global",name:"replaceGlobal",type:"bool"}]},{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var Ny={};Ot(Ny,{json:()=>V4});var V4=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"EnsureShape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var Dl=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[iy,py,uy,cy,ly,my,fy,dy,hy,gy,xy,yy,by,Iy,wy,Cy,Sy,vy,Ny],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((h,g)=>(h[g.name]=this.mapNode(g),g.op.startsWith("Placeholder")?n.push(h[g.name]):g.op==="Const"?s.push(h[g.name]):(g.input==null||g.input.length===0)&&a.push(h[g.name]),h),{}),p=[],u=[],c={},l={};e!=null&&(c=this.mapSignatureEntries(e.inputs),l=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(h=>{let g=i[h];g.inputNames.forEach((x,b)=>{let[I,,w]=wo(x),T=i[I];if(T.outputs!=null){let $=T.outputs.indexOf(w);if($!==-1){let A=`${I}:${$}`;g.inputNames[b]=A}}g.inputs.push(T),T.children.push(g)})}),Object.keys(l).length===0?m.forEach(h=>{let g=i[h];g.children.length===0&&u.push(g)}):Object.keys(l).forEach(h=>{let[g]=wo(h),x=i[g];x!=null&&(x.signatureKey=l[h],u.push(x))}),Object.keys(c).length>0?Object.keys(c).forEach(h=>{let[g]=wo(h),x=i[g];x&&(x.signatureKey=c[h],p.push(x))}):p=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((h,g)=>(h[g.signature.name]=this.mapFunction(g),h),{}));let d={nodes:i,inputs:p,outputs:u,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=af(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=uf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=uf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=gf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=gf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=lf(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=lf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=hf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=hf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=cf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=cf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=yf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=yf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=df(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=df(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=xf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=xf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=mf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=mf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=ff(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=ff(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=z0(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=z0(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((l,m)=>(l[m.name]=this.mapNode(m),m.op==="Const"&&n.push(l[m.name]),l),{}));let a=[],i=[];t.signature.inputArg.forEach(l=>{let[m]=wo(l.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:Ty(l.type),type:"dtype"}},children:[]};f.signatureKey=l.name,a.push(f),s[m]=f}),Object.keys(s).forEach(l=>{let m=s[l];m.inputNames.forEach((f,d)=>{let[h,,g]=wo(f),x=s[h];if(x.outputs!=null){let b=x.outputs.indexOf(g);if(b!==-1){let I=`${h}:${b}`;m.inputNames[d]=I}}m.inputs.push(x),x.children.push(m)})});let u=t.ret;t.signature.outputArg.forEach(l=>{let[m,f]=wo(u[l.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let c=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:c}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function G4(r){let t=F().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function W0(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):G4(r);return t?e:e.toLowerCase()}function uf(r,t,e,o=!1){let n=r[t];return n!=null?W0(n.s,o):e}function cf(r,t,e){let o=r[t];return o?o.b:e}function lf(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function Ty(r){switch(typeof r=="string"&&(r=fr[r]),r){case fr.DT_FLOAT:case fr.DT_HALF:return"float32";case fr.DT_INT32:case fr.DT_INT64:case fr.DT_INT8:case fr.DT_UINT8:return"int32";case fr.DT_BOOL:return"bool";case fr.DT_DOUBLE:return"float32";case fr.DT_STRING:return"string";case fr.DT_COMPLEX64:case fr.DT_COMPLEX128:return"complex64";default:return null}}function z0(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function mf(r,t,e){let o=r[t];return o&&o.type?Ty(o.type):e}function ff(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>Ty(n)):e}function U0(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function df(r,t,e){let o=r[t];return o&&o.shape?U0(o.shape):e}function hf(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function gf(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>W0(s,o)):e}function xf(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>U0(n)):e}function yf(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var bf=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return xe(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return xe(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return lf(this.node.rawAttrs,t,e);if(o.s!=null)return uf(this.node.rawAttrs,t,e);if(o.b!=null)return cf(this.node.rawAttrs,t,e);if(o.shape!=null)return df(this.node.rawAttrs,t,e);if(o.type!=null)return mf(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return hf(this.node.rawAttrs,t,e);if(o.list.s!=null)return gf(this.node.rawAttrs,t,e);if(o.list.shape!=null)return xf(this.node.rawAttrs,t,e);if(o.list.b!=null)return yf(this.node.rawAttrs,t,e);if(o.list.type!=null)return ff(this.node.rawAttrs,t,e)}return e}};var Mt={};Ot(Mt,{OP_SCOPE_SUFFIX:()=>km,abs:()=>be,acos:()=>Ic,acosh:()=>wc,add:()=>pt,addN:()=>xg,all:()=>Cc,any:()=>Sc,argMax:()=>vc,argMin:()=>Nc,asin:()=>Tc,asinh:()=>kc,atan:()=>Ec,atan2:()=>$c,atanh:()=>Ac,avgPool:()=>up,avgPool3d:()=>wg,basicLSTMCell:()=>Cg,batchNorm:()=>mo,batchNorm2d:()=>Sg,batchNorm3d:()=>vg,batchNorm4d:()=>Ng,batchToSpaceND:()=>cp,bincount:()=>Rc,bitwiseAnd:()=>Tg,booleanMaskAsync:()=>Lw,broadcastArgs:()=>kg,broadcastTo:()=>fo,buffer:()=>at,cast:()=>yt,ceil:()=>Fc,clipByValue:()=>Oc,clone:()=>ir,complex:()=>qe,concat:()=>Kt,concat1d:()=>Pc,concat2d:()=>Eg,concat3d:()=>$g,concat4d:()=>Ag,conv1d:()=>Mc,conv2d:()=>go,conv2dTranspose:()=>Bc,conv3d:()=>_g,conv3dTranspose:()=>Dg,cos:()=>Lc,cosh:()=>Vc,cosineWindow:()=>$u,cumprod:()=>Gc,cumsum:()=>zc,denseBincount:()=>Rg,depthToSpace:()=>Wc,depthwiseConv2d:()=>Ea,diag:()=>Fg,dilation2d:()=>Uc,div:()=>$t,divNoNan:()=>Hc,dot:()=>Kc,dropout:()=>Kw,einsum:()=>$a,elu:()=>fp,enclosingPowerOfTwo:()=>Bm,ensureShape:()=>Og,equal:()=>mp,erf:()=>qc,euclideanNorm:()=>jc,exp:()=>ur,expandDims:()=>Ye,expm1:()=>Xc,eye:()=>Yc,fft:()=>Fa,fill:()=>ho,floor:()=>dp,floorDiv:()=>lp,fused:()=>Lm,gather:()=>hp,gatherND:()=>Uw,greater:()=>xs,greaterEqual:()=>gp,ifft:()=>Cs,imag:()=>_a,image:()=>BC,inTopKAsync:()=>qw,irfft:()=>Rp,isFinite:()=>Zc,isInf:()=>Qc,isNaN:()=>Jc,leakyRelu:()=>xp,less:()=>ci,lessEqual:()=>Da,linalg:()=>LC,linspace:()=>Mg,localResponseNormalization:()=>tl,log:()=>Wr,log1p:()=>yp,logSigmoid:()=>el,logSoftmax:()=>rl,logSumExp:()=>Ip,logicalAnd:()=>ys,logicalNot:()=>wp,logicalOr:()=>Cp,logicalXor:()=>ol,losses:()=>VC,lowerBound:()=>Bg,matMul:()=>_t,max:()=>_r,maxPool:()=>Sp,maxPool3d:()=>Lg,maxPoolWithArgmax:()=>Vg,maximum:()=>vp,mean:()=>bs,meshgrid:()=>Gg,min:()=>ui,minimum:()=>Is,mirrorPad:()=>nl,mod:()=>sl,moments:()=>zg,movingAverage:()=>Vw,mul:()=>Z,multiRNNCell:()=>Wg,multinomial:()=>Ug,neg:()=>Ce,norm:()=>gs,notEqual:()=>Np,oneHot:()=>li,ones:()=>yo,onesLike:()=>al,op:()=>N,outerProduct:()=>Hg,pad:()=>Dr,pad1d:()=>Kg,pad2d:()=>qg,pad3d:()=>jg,pad4d:()=>Xg,pool:()=>il,pow:()=>zr,prelu:()=>kp,print:()=>pl,prod:()=>ul,raggedGather:()=>Yg,raggedRange:()=>Zg,raggedTensorToTensor:()=>Qg,rand:()=>Jg,randomGamma:()=>lx,randomNormal:()=>cl,randomStandardNormal:()=>mx,randomUniform:()=>Ap,randomUniformInt:()=>fx,range:()=>Ra,real:()=>ws,reciprocal:()=>ll,relu:()=>bo,relu6:()=>_p,reshape:()=>M,reverse:()=>Ze,reverse1d:()=>dx,reverse2d:()=>hx,reverse3d:()=>gx,reverse4d:()=>xx,rfft:()=>Oa,round:()=>Dp,rsqrt:()=>ml,scalar:()=>dt,scatterND:()=>Gw,searchSorted:()=>ku,selu:()=>fl,separableConv2d:()=>dl,setdiff1dAsync:()=>yx,sigmoid:()=>Ar,sign:()=>hl,signal:()=>qm,sin:()=>gl,sinh:()=>xl,slice:()=>St,slice1d:()=>bx,slice2d:()=>Ix,slice3d:()=>wx,slice4d:()=>Cx,softmax:()=>yl,softplus:()=>bp,spaceToBatchND:()=>Tp,sparse:()=>GC,sparseToDense:()=>Ww,spectral:()=>MC,split:()=>Ur,sqrt:()=>Pe,square:()=>Ie,squaredDifference:()=>Fp,squeeze:()=>Pa,stack:()=>_e,step:()=>Op,stridedSlice:()=>bl,string:()=>zC,sub:()=>ft,sum:()=>Rt,tan:()=>Il,tanh:()=>pi,tensor:()=>Se,tensor1d:()=>Te,tensor2d:()=>Ma,tensor3d:()=>wl,tensor4d:()=>Sx,tensor5d:()=>vx,tensor6d:()=>Nx,tensorScatterUpdate:()=>kx,tile:()=>xo,topk:()=>Cl,transpose:()=>La,truncatedNormal:()=>Ex,unique:()=>Sl,unsortedSegmentSum:()=>vl,unstack:()=>Qe,upperBound:()=>$x,variable:()=>Ax,where:()=>je,whereAsync:()=>Nl,zeros:()=>cr,zerosLike:()=>fe});var H0=(r,t,e,o=Mt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(C("a",r,t,e),C("b",r,t,e))];case"AddN":return[o.addN(C("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(C("a",r,t,e),C("b",r,t,e))];case"Mul":return[o.mul(C("a",r,t,e),C("b",r,t,e))];case"RealDiv":case"Div":return[o.div(C("a",r,t,e),C("b",r,t,e))];case"DivNoNan":return[o.divNoNan(C("a",r,t,e),C("b",r,t,e))];case"FloorDiv":return[o.floorDiv(C("a",r,t,e),C("b",r,t,e))];case"Sub":return[o.sub(C("a",r,t,e),C("b",r,t,e))];case"Minimum":return[o.minimum(C("a",r,t,e),C("b",r,t,e))];case"Maximum":return[o.maximum(C("a",r,t,e),C("b",r,t,e))];case"Pow":return[o.pow(C("a",r,t,e),C("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var K0=(r,t,e,o=Mt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(C("x",r,t,e))];case"Acos":return[o.acos(C("x",r,t,e))];case"Acosh":return[o.acosh(C("x",r,t,e))];case"Asin":return[o.asin(C("x",r,t,e))];case"Asinh":return[o.asinh(C("x",r,t,e))];case"Atan":return[o.atan(C("x",r,t,e))];case"Atan2":return[o.atan2(C("x",r,t,e),C("y",r,t,e))];case"Atanh":return[o.atanh(C("x",r,t,e))];case"Ceil":return[o.ceil(C("x",r,t,e))];case"Complex":return[o.complex(C("real",r,t,e),C("imag",r,t,e))];case"Cos":return[o.cos(C("x",r,t,e))];case"Cosh":return[o.cosh(C("x",r,t,e))];case"Elu":return[o.elu(C("x",r,t,e))];case"Erf":return[o.erf(C("x",r,t,e))];case"Exp":return[o.exp(C("x",r,t,e))];case"Expm1":return[o.expm1(C("x",r,t,e))];case"Floor":return[o.floor(C("x",r,t,e))];case"Log":return[o.log(C("x",r,t,e))];case"Log1p":return[o.log1p(C("x",r,t,e))];case"Imag":return[o.imag(C("x",r,t,e))];case"Neg":return[o.neg(C("x",r,t,e))];case"Reciprocal":return[o.reciprocal(C("x",r,t,e))];case"Real":return[o.real(C("x",r,t,e))];case"Relu":return[o.relu(C("x",r,t,e))];case"Round":return[o.round(C("x",r,t,e))];case"Selu":return[o.selu(C("x",r,t,e))];case"Sigmoid":return[o.sigmoid(C("x",r,t,e))];case"Sin":return[o.sin(C("x",r,t,e))];case"Sign":return[o.sign(C("x",r,t,e))];case"Sinh":return[o.sinh(C("x",r,t,e))];case"Softplus":return[o.softplus(C("x",r,t,e))];case"Sqrt":return[o.sqrt(C("x",r,t,e))];case"Square":return[o.square(C("x",r,t,e))];case"Tanh":return[o.tanh(C("x",r,t,e))];case"Tan":return[o.tan(C("x",r,t,e))];case"ClipByValue":return[o.clipByValue(C("x",r,t,e),C("clipValueMin",r,t,e),C("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(C("x",r,t,e))];case"Rsqrt":return[o.rsqrt(xe(r.inputNames[0],t,e))];case"LeakyRelu":return[o.leakyRelu(C("x",r,t,e),C("alpha",r,t,e))];case"Prelu":return[o.prelu(C("x",r,t,e),C("alpha",r,t,e))];case"IsNan":return[o.isNaN(xe(r.inputNames[0],t,e))];case"IsInf":return[o.isInf(xe(r.inputNames[0],t,e))];case"IsFinite":return[o.isFinite(xe(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function vr(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function q0(r){return!(typeof r=="number"||r.some(t=>t<0))}function Pu(r,t,e){let o=If(r,e),n=!q0(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=If(s.shape,o)}),!q0(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function If(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var wf=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=dt(0),Je(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),vr(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,Je(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return Se([],[0].concat(this.elementShape));let o=this.readMany(t);return vr(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),_e(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return Se([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return vr(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),Kt(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,Qe(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(p=>(o+=p,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];wt(()=>{e=M(e,[1,o,s]);for(let p=0;p<t.length;++p){let c=[0,p===0?0:n[p-1],0],l=[1,t[p],s];a[p]=M(St(e,c,l),this.elementShape)}return a});let i=[];for(let p=0;p<t.length;p++)i[p]=p;this.writeMany(i,a)}};var Mu=class r{get id(){return this.idTensor.id}constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);vr(e,s.shape,"TensorList shape mismatch: "),Je(s)}),this.idTensor=dt(0),this.maxNumElements=n,Je(this.idTensor)}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);vr(t,this.elementShape,"TensorList shape mismatch: ");let n=Pu(this.elementShape,this.tensors,t);return wt(()=>{let s=this.tensors.map(a=>M(a,n));return _e(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=Pu(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,vr(n.shape,t,"TensorList shape mismatch: "),M(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(vr(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Je(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);vr(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=Pu(this.elementShape,this.tensors,e);return M(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);vr(this.elementShape,e.shape,"TensorList shape mismatch: "),Je(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);vr(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=Pu(this.elementShape,this.tensors,o);return t.length===0?Se([],[0].concat(n)):wt(()=>{let s=t.map(a=>M(this.tensors[a],n));return _e(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);vr(this.elementShape,e,"TensorList shape mismatch: ");let o=Pu(this.elementShape,this.tensors,e);return this.size()===0?Se([],[0].concat(o)):wt(()=>{let n=this.tensors.map(s=>M(s,o));return Kt(n,0)})}};function j0(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);vr(n,t,"TensorList shape mismatch: ");let s=Qe(r);return new Mu(s,t,o)}function X0(r,t,e,o){return new Mu([],r,t,o)}function Y0(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new Mu([],e,r.dtype,o),a=Qe(r,0);return t.forEach((i,p)=>{s.setItem(i,a[p])}),s}function Z0(r,t,e){let o=0,n=t.map(c=>(o+=c,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=If(s,e),i=o===0?0:r.size/o,p=wt(()=>{let c=[];r=M(r,[1,o,i]);for(let l=0;l<t.length;++l){let f=[0,l===0?0:n[l-1],0],d=[1,t[l],i];c[l]=M(St(r,f,d),a)}return r.dispose(),c}),u=new Mu([],e,r.dtype,t.length);for(let c=0;c<p.length;c++)u.setItem(c,p[c]);return u}var Q0=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=C("thenBranch",r,t,e),n=C("elseBranch",r,t,e),s=C("cond",r,t,e),a=C("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=C("body",r,t,e),n=C("cond",r,t,e),s=C("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(c=>c.id),p=await a[0].data();a.forEach(c=>{!c.kept&&i.indexOf(c.id)===-1&&c.dispose()});let u=s;for(;p[0];){let c=u;u=await e.functionMap[o].executeFunctionAsync(u,e.tensorArrayMap,e.tensorListMap);let l=u.map(f=>f.id);c.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&l.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(u,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&l.indexOf(f.id)===-1&&f.dispose()})}return u}case"LoopCond":{let o=C("pred",r,t,e);return[Co(o)]}case"Switch":{let o=C("pred",r,t,e),n=C("data",r,t,e);return n.kept||(n=Co(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>xe(n,t,e)!==void 0);if(o){let n=xe(o,t,e);return[Co(n)]}return}case"Enter":{let o=C("frameName",r,t,e),n=C("tensor",r,t,e);return e.enterFrame(o),[Co(n)]}case"Exit":{let o=C("tensor",r,t,e);return e.exitFrame(),[Co(o)]}case"NextIteration":{let o=C("tensor",r,t,e);return e.nextIteration(),[Co(o)]}case"TensorArrayV3":{let o=C("size",r,t,e),n=C("dtype",r,t,e),s=C("elementShape",r,t,e),a=C("dynamicSize",r,t,e),i=C("clearAfterRead",r,t,e),p=C("identicalElementShapes",r,t,e),u=C("name",r,t,e),c=new wf(u,n,o,s,p,a,i);return e.addTensorArray(c),[c.idTensor,dt(1)]}case"TensorArrayWriteV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=C("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=C("tensorArrayId",r,t,e),n=C("tensor",r,t,e),s=C("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[dt(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=C("indices",r,t,e),n=C("tensor",r,t,e),s=C("elementShape",r,t,e),a=C("numElements",r,t,e),i=Y0(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=C("elementShape",r,t,e),n=C("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=C(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,p=X0(o,n,a,i);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let o=C("tensorListId",r,t,e),n=C("indices",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=C("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=j0(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id),s=C("dtype",r,t,e),a=C("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=C("tensorListId",r,t,e),n=C("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("lengths",r,t,e),a=Z0(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id);return[dt(n.size(),"int32")]}case"TensorListResize":{let o=C("tensorListId",r,t,e),n=C("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function J0(r,t,e){let[o,n]=C("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",p=o==="fusedbatchnorm",u=C("numArgs",r,t,e);if(s){if(i&&u!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&u!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let c=C("strides",r,t,e),l=_l(r,t,e),m=C("dataFormat",r,t,e).toUpperCase(),f=C("dilations",r,t,e),[d,h]=C("args",r,t,e);a&&(h=d,d=void 0);let g=C("leakyreluAlpha",r,t,e);return{stride:c,pad:l,dataFormat:m,dilations:f,biasArg:d,preluArg:h,activationFunc:n,leakyreluAlpha:g}}var tS=(r,t,e,o=Mt)=>{switch(r.op){case"Conv1D":{let n=C("stride",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilation",r,t,e);return[o.conv1d(C("x",r,t,e),C("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=C("strides",r,t,e),s=_l(r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv2d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:u,activationFunc:c,leakyreluAlpha:l}=J0(r,t,e);return[o.fused.conv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:u,leakyreluAlpha:l})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:u,activationFunc:c,leakyreluAlpha:l}=J0(r,t,e);return[o.fused.depthwiseConv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:u,leakyreluAlpha:l})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=C("outputShape",r,t,e),s=C("strides",r,t,e),a=_l(r,t,e);return[o.conv2dTranspose(C("x",r,t,e),C("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=C("strides",r,t,e),s=_l(r,t,e),a=C("dilations",r,t,e),i=C("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(C("input",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv3d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e),i=C("includeBatchInIndex",r,t,e),{result:p,indexes:u}=o.maxPoolWithArgmax(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[p,u]}case"AvgPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dilations",r,t,e),i=n[1],p=n[2],u=a[1],c=a[2];return[o.dilation2d(C("x",r,t,e),C("filter",r,t,e),[i,p],s,[u,c],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var eS=(r,t,e,o=Mt)=>{switch(r.op){case"Fill":{let n=C("shape",r,t,e),s=C("dtype",r,t,e),a=C("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=C("logits",r,t,e),s=C("numSamples",r,t,e),a=C("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=C("indices",r,t,e),s=C("depth",r,t,e),a=C("onValue",r,t,e),i=C("offValue",r,t,e),p=C("dtype",r,t,e);return[o.oneHot(n,s,a,i,p)]}case"Ones":return[o.ones(C("shape",r,t,e),C("dtype",r,t,e))];case"OnesLike":return[o.onesLike(C("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(C("shape",r,t,e),C("dtype",r,t,e),C("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("dtype",r,t,e))];case"RandomUniformInt":return[o.randomUniformInt(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("seed",r,t,e))];case"Range":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("step",r,t,e);return[o.range(n,s,a,C("dtype",r,t,e))]}case"TruncatedNormal":{let n=C("shape",r,t,e),s=C("mean",r,t,e),a=C("stdDev",r,t,e),i=C("seed",r,t,e);return[o.truncatedNormal(n,s,a,C("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(C("shape",r,t,e),C("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function ky(r,t,e){let o=C("boxes",r,t,e),n=C("scores",r,t,e),s=C("maxOutputSize",r,t,e),a=C("iouThreshold",r,t,e),i=C("scoreThreshold",r,t,e),p=C("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:p}}var rS=async(r,t,e,o,n=Mt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:u,softNmsSigma:c}=ky(r,t,e),l=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,p,u,c);return[l.selectedIndices,l.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:u}=ky(r,t,e),c=C("padToMaxOutputSize",r,t,e),l=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,p,u,c);return[l.selectedIndices,l.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:u}=ky(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,p,u)]}case"Where":{let s=n.cast(C("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(C("x",r,t,e),C("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var oS=(r,t,e,o=Mt)=>{switch(r.op){case"LowerBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=C("x",r,t,e),s=C("k",r,t,e),a=C("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=C("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=C("x",r,t,e),s=C("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var nS=(r,t,e,o=Mt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=C("default",r,t,e);return[xe(r.name,t,e)||n];case"Placeholder":return[xe(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let c=C("x",r,t,e);return[Co(c)]}case"IdentityN":return C("x",r,t,e).map(c=>Co(c));case"Snapshot":let s=C("x",r,t,e);return[Co(s)];case"Shape":return[o.tensor1d(C("x",r,t,e).shape,"int32")];case"ShapeN":return C("x",r,t,e).map(c=>o.tensor1d(c.shape));case"Size":return[o.scalar(C("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(C("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=C("x",r,t,e),i=C("data",r,t,e),p=C("message",r,t,e),u=C("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let c=0;c<i.length;c++)console.log(Array.prototype.slice.call(i[c].dataSync()).slice(0,u));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Cf=class{get id(){return this.handle.id}constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=dt(0),this.tensorMap=new Map,Je(this.handle)}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return dt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),wt(()=>{let n=Qe(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let p=o[i],u=n[i];Je(u),this.tensorMap.set(p,u)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return wt(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return _e(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var sS=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=o.getHashTableHandleByName(r.name);if(n!=null)return[n];{let s=C("keyDType",r,t,e),a=C("valueDType",r,t,e),i=new Cf(s,a);return o.addHashTable(r.name,i),[i.handle]}}case"InitializeTable":case"InitializeTableV2":case"LookupTableImport":case"LookupTableImportV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=C("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var aS=(r,t,e,o=Mt)=>{switch(r.op){case"ResizeBilinear":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=C("image",r,t,e),s=C("boxes",r,t,e),a=C("boxInd",r,t,e),i=C("cropSize",r,t,e),p=C("method",r,t,e),u=C("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,p,u)]}case"ImageProjectiveTransformV3":{let n=C("images",r,t,e),s=C("transforms",r,t,e),a=C("outputShape",r,t,e),i=C("fillValue",r,t,e),p=C("interpolation",r,t,e),u=C("fillMode",r,t,e);return[o.image.transform(n,s,p.toLowerCase(),u.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var iS=(r,t,e,o=Mt)=>{switch(r.op){case"Equal":return[o.equal(C("a",r,t,e),C("b",r,t,e))];case"NotEqual":return[o.notEqual(C("a",r,t,e),C("b",r,t,e))];case"Greater":return[o.greater(C("a",r,t,e),C("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(C("a",r,t,e),C("b",r,t,e))];case"Less":return[o.less(C("a",r,t,e),C("b",r,t,e))];case"LessEqual":return[o.lessEqual(C("a",r,t,e),C("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(C("a",r,t,e),C("b",r,t,e))];case"LogicalNot":return[o.logicalNot(C("a",r,t,e))];case"LogicalOr":return[o.logicalOr(C("a",r,t,e),C("b",r,t,e))];case"Select":case"SelectV2":return[o.where(C("condition",r,t,e),C("a",r,t,e),C("b",r,t,e))];case"BitwiseAnd":return[o.bitwiseAnd(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var pS=(r,t,e,o=Mt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(C("a",r,t,e),C("b",r,t,e),C("transposeA",r,t,e),C("transposeB",r,t,e))];case"Einsum":return[o.einsum(C("equation",r,t,e),...C("tensors",r,t,e))];case"Transpose":return[o.transpose(C("x",r,t,e),C("perm",r,t,e))];case"_FusedMatMul":let[n,s]=C("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",p=C("numArgs",r,t,e),u=C("leakyreluAlpha",r,t,e);if(a){if(i&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[c,l]=C("args",r,t,e);return[o.fused.matMul({a:C("a",r,t,e),b:C("b",r,t,e),transposeA:C("transposeA",r,t,e),transposeB:C("transposeB",r,t,e),bias:c,activation:s,preluActivationWeights:l,leakyreluAlpha:u})];case"MatrixBandPart":return[o.linalg.bandPart(C("a",r,t,e),C("numLower",r,t,e),C("numUpper",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var uS=(r,t,e,o=Mt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(C("x",r,t,e),C("axis",r,t,e),C("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(C("x",r,t,e),C("radius",r,t,e),C("bias",r,t,e),C("alpha",r,t,e),C("beta",r,t,e))];case"Softmax":return[o.softmax(C("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var cS=(r,t,e,o=Mt)=>{switch(r.op){case"RaggedGather":{let{outputNestedSplits:n,outputDenseValues:s}=o.raggedGather(C("paramsNestedSplits",r,t,e),C("paramsDenseValues",r,t,e),C("indices",r,t,e),C("outputRaggedRank",r,t,e));return n.concat(s)}case"RaggedRange":{let{rtNestedSplits:n,rtDenseValues:s}=o.raggedRange(C("starts",r,t,e),C("limits",r,t,e),C("splits",r,t,e));return[n,s]}case"RaggedTensorToTensor":return[o.raggedTensorToTensor(C("shape",r,t,e),C("values",r,t,e),C("defaultValue",r,t,e),C("rowPartitionTensors",r,t,e),C("rowPartitionTypes",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var lS=(r,t,e,o=Mt)=>{switch(r.op){case"Max":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.max(C("x",r,t,e),i,p)]}case"Mean":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.mean(C("x",r,t,e),i,p)]}case"Min":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.min(C("x",r,t,e),i,p)]}case"Sum":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.sum(C("x",r,t,e),i,p)]}case"All":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.all(C("x",r,t,e),i,p)]}case"Any":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.any(C("x",r,t,e),i,p)]}case"ArgMax":{let i=C("axis",r,t,e);return[o.argMax(C("x",r,t,e),i)]}case"ArgMin":{let i=C("axis",r,t,e);return[o.argMin(C("x",r,t,e),i)]}case"Prod":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.prod(C("x",r,t,e),i,p)]}case"Cumprod":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),u=C("reverse",r,t,e);return[o.cumprod(C("x",r,t,e),i,p,u)]}case"Cumsum":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),u=C("reverse",r,t,e);return[o.cumsum(C("x",r,t,e),i,p,u)]}case"Bincount":let n=C("x",r,t,e),s=C("weights",r,t,e),a=C("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=C("x",r,t,e),p=C("weights",r,t,e),u=C("size",r,t,e),c=C("binaryOutput",r,t,e);return[o.denseBincount(i,p,u,c)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var mS=(r,t,e,o=Mt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=C("n",r,t,e),s=C("axis",r,t,e),a=C("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=C("axis",r,t,e),s=C("batchDims",r,t,e),a=C("x",r,t,e),i=C("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=C("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=C("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=C("axis",r,t,e),s=C("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=C("begin",r,t,e),s=C("size",r,t,e);return[o.slice(C("x",r,t,e),n,s)]}case"StridedSlice":{let n=C("begin",r,t,e),s=C("end",r,t,e),a=C("strides",r,t,e),i=C("beginMask",r,t,e),p=C("endMask",r,t,e),u=C("ellipsisMask",r,t,e),c=C("newAxisMask",r,t,e),l=C("shrinkAxisMask",r,t,e),m=C("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,p,u,c,l)]}case"Pack":return wt(()=>{let n=C("axis",r,t,e),s=C("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,p=s.map(u=>{let c=y.arraysEqual(u.shape,a);if(!c&&!y.arraysEqual(o.squeeze(u).shape,i))throw new Error("the input tensors shape does not match");return c?u:o.reshape(u,a)});return[o.stack(p,n)]});case"Unpack":{let n=C("axis",r,t,e),s=C("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=C("reps",r,t,e);return[o.tile(C("x",r,t,e),n)]}case"Split":case"SplitV":{let n=C("axis",r,t,e),s=C("numOrSizeSplits",r,t,e),a=C("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=C("sparseIndices",r,t,e),s=C("outputShape",r,t,e),a=C("sparseValues",r,t,e),i=C("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}case"TensorScatterUpdate":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("tensor",r,t,e);return[o.tensorScatterUpdate(a,n,s)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var fS=(r,t,e,o=Mt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(C("indices",r,t,e),C("values",r,t,e),C("denseShape",r,t,e),C("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(C("inputIndices",r,t,e),C("inputShape",r,t,e),C("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var dS=(r,t,e,o=Mt)=>{switch(r.op){case"FFT":return[o.fft(C("x",r,t,e))];case"IFFT":return[o.ifft(C("x",r,t,e))];case"RFFT":return[o.rfft(C("x",r,t,e))];case"IRFFT":return[o.irfft(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var hS=(r,t,e,o=Mt)=>{switch(r.op){case"StaticRegexReplace":return[o.string.staticRegexReplace(C("input",r,t,e),C("pattern",r,t,e),C("rewrite",r,t,e),C("replaceGlobal",r,t,e))];case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(C("data",r,t,e),C("dataSplits",r,t,e),C("separator",r,t,e),C("nGramWidths",r,t,e),C("leftPad",r,t,e),C("rightPad",r,t,e),C("padWidth",r,t,e),C("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(C("input",r,t,e),C("delimiter",r,t,e),C("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(C("input",r,t,e),C("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var gS=(r,t,e,o=Mt)=>{switch(r.op){case"Cast":return[o.cast(C("x",r,t,e),C("dtype",r,t,e))];case"ExpandDims":{let n=C("axis",r,t,e);return[o.expandDims(C("x",r,t,e),n)]}case"Squeeze":{let n=C("axis",r,t,e);return[o.squeeze(C("x",r,t,e),n)]}case"Reshape":return[o.reshape(C("x",r,t,e),C("shape",r,t,e))];case"EnsureShape":return[o.ensureShape(C("x",r,t,e),C("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(C("x",r,t,e),C("padding",r,t,e),C("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(C("x",r,t,e),C("padding",r,t,e),C("constantValue",r,t,e))];case"SpaceToBatchND":{let n=C("blockShape",r,t,e),s=C("paddings",r,t,e);return[o.spaceToBatchND(C("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=C("blockShape",r,t,e),s=C("crops",r,t,e);return[o.batchToSpaceND(C("x",r,t,e),n,s)]}case"DepthToSpace":{let n=C("blockSize",r,t,e),s=C("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(C("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(C("x",r,t,e),C("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(C("s0",r,t,e),C("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Ey(r,t,e,o,n=wt){let s=((a,i,p)=>{switch(a.category){case"arithmetic":return n(()=>H0(a,i,p));case"basic_math":return n(()=>K0(a,i,p));case"control":return Q0(a,i,p);case"convolution":return n(()=>tS(a,i,p));case"creation":return n(()=>eS(a,i,p));case"dynamic":return rS(a,i,p);case"evaluation":return n(()=>oS(a,i,p));case"image":return n(()=>aS(a,i,p));case"graph":return n(()=>nS(a,i,p));case"logical":return n(()=>iS(a,i,p));case"matrices":return n(()=>pS(a,i,p));case"normalization":return n(()=>uS(a,i,p));case"ragged":return n(()=>cS(a,i,p));case"reduction":return n(()=>lS(a,i,p));case"slice_join":return n(()=>mS(a,i,p));case"sparse":return n(()=>fS(a,i,p));case"spectral":return n(()=>dS(a,i,p));case"string":return n(()=>hS(a,i,p));case"transformation":return n(()=>gS(a,i,p));case"hash_table":return sS(a,i,p,o);case"custom":let u=af(a.op);if(u&&u.customExecutor)return u.customExecutor(new bf(a,i,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var Rl=class{constructor(t={},e={},o={},n={},s){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.parseNodeNameCache=s,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function $y(r,t,e,o){let n=new Set,s=[],a=null,i=null,p=new Set,u=new Set(Object.keys(r).map(m=>tr(m)[0]));o=o||[];let c=new Set(o.map(m=>tr(m.name)[0])),l=[...t];for(;l.length>0;){let m=l.pop();if((Ii(m)||fH(m)||dH(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&!u.has(m.name)&&!c.has(m.name)){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),l.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function xS(r,t){let{usedNodes:e,inputs:o}=t,n=Object.keys(o).map(g=>tr(g)[0]).map(g=>r.nodes[g]),s=r.initNodes||[],a=g=>e.has(typeof g=="string"?g:g.name);function i(g){return[...new Map(g.map(x=>[x.name,x])).values()]}let p=i([...n,...r.weights,...s]).filter(a),u=i([...p,...Object.values(r.nodes)]).filter(a),c=new Map(u.map(g=>[g.name,g])),l={};for(let g of u){l[g.name]=l[g.name]||0;for(let x of g.children)a(x)||(l[x.name]=Number.POSITIVE_INFINITY),l[x.name]=(l[x.name]||0)+1}let m=Object.entries(l).filter(([,g])=>g===0).map(([g])=>g),f=[...m];for(;m.length>0;){let g=m.pop(),x=c.get(g);for(let b of x.children.filter(a))--l[b.name]===0&&(f.push(b.name),m.push(b.name))}let d=f.map(g=>c.get(g)),h=pH(d,p);return uH(h,p),h}function pH(r,t){let e=new Map(r.map(a=>[a.name,a])),o=t.map(a=>a.name),n=new Set(o);for(;o.length>0;){let a=o.pop(),i=e.get(a);for(let p of i.children)!e.has(p.name)||n.has(p.name)||(n.add(p.name),o.push(p.name))}return r.filter(a=>n.has(a.name))}var Bu=class extends Error{constructor(t){super(`NodesExecutionOrderError: ${t}`)}};function uH(r,t){let e=new Map(r.map((i,p)=>[i.name,p])),o=new Set(t.map(i=>i.name)),n=i=>o.has(typeof i=="string"?i:i.name),s=new Set(r.map(i=>i.name)),a=i=>s.has(typeof i=="string"?i:i.name);for(let i of r){for(let p of i.children.filter(a)){if(!e.has(p.name))throw new Bu(`Child ${p.name} of node ${i.name} is unreachable.`);if(e.get(i.name)>e.get(p.name))throw new Bu(`Node ${i.name} is scheduled to run after its child ${p.name}.`)}if(!n(i))for(let p of i.inputs){if(!e.has(p.name))throw new Bu(`Input ${p.name} of node ${i.name} is unreachable.`);if(e.get(p.name)>e.get(i.name))throw new Bu(`Node ${i.name} is scheduled to run before its input ${p.name}.`)}}}function yS(r){let t=new Map(r.map((i,p)=>[i.name,p])),e=Number.MAX_SAFE_INTEGER,o=r.map((i,p)=>Ii(i)?e:p),n=i=>{let p=o[t.get(i.name)];return p??-1},s=r.map((i,p)=>i.children.map(n).reduce((u,c)=>Math.max(u,c),o[p])),a=new Map;for(let i=0;i<r.length;++i){let p=s[i];if(p===e)continue;let u=r[i],c=r[p];a.has(c.name)||a.set(c.name,[]),a.get(c.name).push(u)}return a}var cH=new Set(["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"]),lH=new Set(["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"]),mH=new Set(["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]);function Ii(r){return cH.has(r.op)}function fH(r){return lH.has(r.op)}function dH(r){return mH.has(r.op)}var Fl=class r{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=",",this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPARATOR)+"--"+n.join(this.SEPARATOR)}compile(t,e){let o=$y(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let u=e.map(l=>l.name),c=Object.keys(t);throw new Error(`Cannot compute the outputs [${u}] from the provided inputs [${c}]. Missing the following inputs: [${n}]`)}let i=xS(this.graph,o),p=yS(i);return{orderedNodes:i,nodeLiveUntilMap:p}}cloneAndKeepTensor(t){if(t==null)return null;let e=t.clone();return Je(e),e}cloneTensorList(t){return t?t.map(o=>this.cloneAndKeepTensor(o)):null}cloneTensorMap(t){return Object.fromEntries(Object.entries(t).map(([e,o])=>[e,this.cloneTensorList(o)]))}execute(t,e){this.disposeIntermediateTensors(),t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(m=>this.graph.nodes[tr(m)[0]]),s=e.map(m=>tr(m)[0]),a=new Set(s),i=s.map(m=>this.graph.nodes[m]);i.length===0&&(i=this._outputs);let p=this.getCompilationKey(n,i),u=this.compiledMap.get(p);u==null&&(u=this.compile(t,i),this.compiledMap.set(p,u));try{this.keepIntermediateTensors=F().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let c={},l={};return wt(()=>{let m=new Rl(this.weightMap,c,l,this.functionExecutorMap,this.parseNodeNameCache),f=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(t).forEach(x=>{let[b,I]=tr(x,m),w=[];w[I]=t[x],f[b]=w,this.keepIntermediateTensors&&(this.clonedTensorsMap[b]=this.cloneTensorList(w))});let d=this.getFrozenTensorIds(f),{orderedNodes:h,nodeLiveUntilMap:g}=u;for(let x of h){if(f[x.name])continue;let b=Ey(x,f,m,this._resourceManager);if(y.isPromise(b))throw new Error(`The execution of the op '${x.op}' returned a promise. Please use model.executeAsync() instead.`);f[x.name]=b,this.keepIntermediateTensors&&(this.clonedTensorsMap[x.name]=this.cloneTensorList(b)),this.checkTensorForDisposalWithNodeLiveUntilInfo(x,f,m,d,a,g.get(x.name))}return this.parent==null&&m.dispose(d),e.map(x=>xe(x,f,m))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){if(!(Ii(e)||a.has(t))){for(let p of o[t])p!=null&&(i[p.id]=(i[p.id]||0)+e.children.length);for(let p of e.inputs){if(Ii(p))continue;let u=ay(p.name,o,n);if(u!=null)for(let c of u){if(!c||c.kept||s.has(c.id))continue;let l=i[c.id];l===1?(c.dispose(),delete i[c.id]):l!=null&&i[c.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(t,e,o,n,s,a){function i(p){return Ii(p)||s.has(p.name)}if(!(Ii(t)||a==null))for(let p of a){if(i(p))continue;let u=ay(p.name,e,o);for(let c of u)!c||c.kept||n.has(c.id)||c.dispose()}}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.clonedTensorsMap&&(Object.values(this.clonedTensorsMap).forEach(t=>{for(let e of t)e&&!e.isDisposed&&e.dispose()}),this.clonedTensorsMap=null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(t,e,o=!1,n={},s={}){this.disposeIntermediateTensors(),o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepIntermediateTensors=F().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(m){this.keepIntermediateTensors=!1,console.warn(m.message)}let a=new Rl(this.weightMap,n,s,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let i=await this.executeWithControlFlow(t,a,e,o),p=e.map(m=>xe(m,i,a)),u=p.map(m=>m.id),c=Object.keys(t).map(m=>t[m].id),l=new Set([...u,...c,...this.weightIds]);return Object.values(i).forEach(m=>{m.forEach(f=>{f&&!f.isDisposed&&!l.has(f.id)&&f.dispose()})}),this.parent==null&&a.dispose(l),p}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(w=>this.graph.nodes[tr(w)[0]]),i=o.map(w=>tr(w)[0]),p=new Set(i),u=i.map(w=>this.graph.nodes[w]);u.length===0&&(u=this._outputs);let{usedNodes:c,missingInputs:l,dynamicNode:m,syncInputs:f}=$y(t,u,this.weightMap,this._initNodes),d=[...a,...this.graph.weights,...this._initNodes||[]].map(w=>({node:w,contexts:e.currentContext})),h=Object.assign({},this.weightMap);Object.keys(t).forEach(w=>{let[T,$]=tr(w),A=[];A[$]=t[w],h[T]=A});let g={},x=this.getFrozenTensorIds(h),b={};for(;d.length>0;){let w=this.processStack(a,d,e,h,b,x,p,g,c);await Promise.all(w)}m==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let I=u.filter(w=>!Ii(w)&&!xe(w.name,h,e)).map(w=>w.name);if(I.length>0){let w="";throw m!=null&&(w=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),new Error(`Cannot compute the outputs [${I}] from the provided inputs [${s}]. Consider providing the following inputs: [${l}]. ${w}`)}return h}processStack(t,e,o,n,s,a,i,p,u){let c=[];for(;e.length>0;){let l=e.pop();o.currentContext=l.contexts;let m="";if(l.node.op==="Enter"&&C("isConstant",l.node,n,o)&&([m]=wo(l.node.name,o)),n[l.node.name]==null){let f=Ey(l.node,n,o,this._resourceManager);m||([m]=wo(l.node.name,o));let d=o.currentContext;y.isPromise(f)?c.push(f.then(h=>(n[m]=h,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(h)),o.currentContext=d,this.checkTensorForDisposal(m,l.node,n,o,a,i,p),this.processChildNodes(l.node,e,o,n,s,u),h))):(n[m]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[m]=this.cloneTensorList(f)),this.checkTensorForDisposal(m,l.node,n,o,a,i,p),this.processChildNodes(l.node,e,o,n,s,u))}else this.processChildNodes(l.node,e,o,n,s,u)}return c}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[p]=wo(i.name,o);s[p]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(u=>!!xe(u,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(u=>!!xe(u,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=tr(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((p,u)=>a[u]===-1||a[u]===p);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){var e,o;let n={};for(let s in t){let a=(o=(e=this._signature)===null||e===void 0?void 0:e.inputs)===null||o===void 0?void 0:o[s];a!=null?n[a.name]=t[s]:n[s]=t[s]}return n}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=tr(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>{var o,n;let s=(n=(o=this._signature)===null||o===void 0?void 0:o.outputs)===null||n===void 0?void 0:n[e];return s!=null?s.name:e},{})}checkOutputs(t){t.forEach(e=>{let[o]=tr(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Sf=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var hH="?tfjs-format=file",gH="model.json",vf=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(t,e={},o=Fu){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Sf}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>e.getWeightStream==null?this.loadSync(e):this.loadStreaming(e)):this.loadSync(t)}loadSync(t){let e=this.io.decodeWeights(t.weightData,t.weightSpecs);return this.loadWithWeightMap(t,e)}async loadStreaming(t){if(t.getWeightStream==null)throw new Error("Model artifacts missing streamWeights function");let e=await Xm(t.getWeightStream(),t.weightSpecs);return this.loadWithWeightMap(t,e)}loadWithWeightMap(t,e){this.artifacts=t;let o=this.artifacts.modelTopology,n=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(n=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}if(this.signature=n,this.version=`${o.versions.producer}.${o.versions.minConsumer}`,this.executor=new Fl(Dl.Instance.transformGraph(o,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(e),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=Dl.Instance.transformGraph(t.modelInitializer);this.initializer=new Fl(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=t.initializerSignature}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}addStructuredOutputNames(t){if(this.structuredOutputKeys){let e=t instanceof Lt?[t]:t,o={};return e.forEach((n,s)=>o[this.structuredOutputKeys[s]]=n),o}return t}predict(t,e){let o=this.execute(t,this.outputNodes);return this.addStructuredOutputNames(o)}async predictAsync(t,e){let o=await this.executeAsync(t,this.outputNodes);return this.addStructuredOutputNames(o)}normalizeInputs(t){var e;if(!(t instanceof Lt)&&!Array.isArray(t)){let s=(e=this.signature)===null||e===void 0?void 0:e.inputs;if(s!=null)for(let a in s){let i=s[a];i.resourceId!=null&&(t[a]=this.resourceIdToCapturedInput[i.resourceId])}return t}t=Array.isArray(t)?t:[t];let o=Object.keys(this.resourceIdToCapturedInput).length;if(t.length+o!==this.inputNodes.length)throw new Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-o} non-resource placeholders, while there are ${t.length} input tensors provided.`);let n=0;return this.inputNodes.reduce((s,a)=>{var i,p,u;let c=(u=(p=(i=this.signature)===null||i===void 0?void 0:i.inputs)===null||p===void 0?void 0:p[a])===null||u===void 0?void 0:u.resourceId;return c!=null?s[a]=this.resourceIdToCapturedInput[c]:s[a]=t[n++],s},{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(t){if(this.resourceIdToCapturedInput={},this.initializerSignature){let e=this.initializerSignature.outputs,o=Object.keys(e);for(let n=0;n<o.length;n++){let s=o[n],a=e[s];this.resourceIdToCapturedInput[a.resourceId]=t[n]}}}execute(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(this.executeInitializerGraph()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){this.resourceIdToCapturedInput==null&&this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&pe(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function Ol(r,t={},e=Fu){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=xH(r));let o=new vf(r,t,e);return await o.load(),o}function xH(r){return r.endsWith("/")||(r=r+"/"),`${r}${gH}${hH}`}var Wp={},Nf={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function bS(r,t){Wp[r]=t}function Nr(r,t){if(!(r in Wp)||t!=null){let o=bH(r,t);if(o!==null)Wp[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=Wp[r];return e==null||e.isContextLost()?(delete Wp[r],Nr(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),Wp[r])}function yH(r){if(!F().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function bH(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??yH(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete Wp[r]},!1),F().getBool("SOFTWARE_WEBGL_ENABLED")&&(Nf.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",Nf)||e.getContext("experimental-webgl",Nf):e.getContext("webgl2",Nf)}var wi;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(wi||(wi={}));var Le;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Le||(Le={}));var Re;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(Re||(Re={}));function Up(r,t){return[t,r]}function IS(r,t){return r*t}function Pl(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function Es(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function wS(r,t){let[e,o]=Es(r,t);return e*o*4}function Ml(r,t){let e=r,o,n,s,a,i,p,u,c,l,m;return F().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,u=4,c=1,l=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,u=4,c=4,l=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:p,downloadUnpackNumChannels:u,defaultNumChannels:c,textureTypeHalfFloat:l,textureTypeFloat:m}}function st(r,t){let e=t();return F().getBool("DEBUG")&&IH(r),e}function IH(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+SH(r,t))}var wH=596e-10,CH=65504;function CS(r){return!!(F().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||wH<Math.abs(r)&&Math.abs(r)<CH)}function SH(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Bl(r,t){return Wa(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function SS(r,t){let e=Wa(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(st(r,()=>r.shaderSource(e,t)),st(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function vS(r,t){let e=Wa(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(st(r,()=>r.shaderSource(e,t)),st(r,()=>r.compileShader(e)),F().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw Fy(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var vH=/ERROR: [0-9]+:([0-9]+):/g;function Fy(r,t){let e=vH.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((l,m)=>y.rightPad((m+1).toString(),s)+l),i=0;for(let l=0;l<a.length;l++)i=Math.max(a[l].length,i);let p=a.slice(0,o-1),u=a.slice(o-1,o),c=a.slice(o);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(u[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function NS(r){return Wa(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function TS(r,t){if(st(r,()=>r.linkProgram(t)),!F().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function kf(r,t){if(st(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function kS(r,t){let e=Wa(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return st(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),st(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function ES(r,t){let e=Wa(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return st(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),st(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function $S(r){return Wa(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function AS(r,t){let e=F().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function _S(r){return Wa(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function Oy(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(st(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),st(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),st(r,()=>r.enableVertexAttribArray(i)),!0)}function NH(r,t,e){kH(r,e),st(r,()=>r.activeTexture(r.TEXTURE0+e)),st(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function DS(r,t,e){return Wa(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function RS(r,t,e){return r.getUniformLocation(t,e)}function FS(r,t,e,o){st(r,()=>NH(r,t,o)),st(r,()=>r.uniform1i(e,o))}function Ef(r,t,e){st(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),st(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function Py(r,t){st(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),st(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Ll(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+TH(r,t))}function TH(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Wa(r,t,e){let o=st(r,()=>t());if(o==null)throw new Error(e);return o}function kH(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Ci(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function Si(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Vl(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Ci(r),...Si(r)]),t}function OS(r,t=!1){let e=F().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=F().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&F().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,p)=>p>=r.length-2?y.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=Ci(r),p=2,u=2;r.length&&([p,u]=Si(r)),n=i*(p/2)*(u/2),s=y.sizeToSquarishShape(n).map(c=>c*2)}else s=y.sizeToSquarishShape(n);return s}function Tf(r){return r%2===0}function Hp(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r[r.length-1],o=t[t.length-1];if(e===o||Tf(e)&&Tf(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Tf(r[0])&&Tf(t[0])}var _y,Dy;function PS(r){if(_y==null){let t=Nr(r);_y=t.getParameter(t.MAX_TEXTURE_SIZE)}return _y}function MS(r){if(Dy==null){let t=Nr(r);Dy=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,Dy)}function BS(r){if(r===0)return 0;let t,e=Nr(r);return Rr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Rr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Rr(r,t){return r.getExtension(t)!=null}function My(r){try{if(Nr(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function LS(r){if(r===0)return!1;let t=Nr(r);if(r===1){if(!Rr(t,"OES_texture_float"))return!1}else if(!Rr(t,"EXT_color_buffer_float"))return!1;return Ry(t)}function VS(r){if(r===0)return!1;let t=Nr(r);if(r===1){if(!Rr(t,"OES_texture_float")||!Rr(t,"WEBGL_color_buffer_float"))return!1}else{if(Rr(t,"EXT_color_buffer_float"))return Ry(t);let o="EXT_color_buffer_half_float";if(Rr(t,o)){let n=t.getExtension(o);return EH(t,n)}return!1}return Ry(t)}function Ry(r){let t=Ml(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function EH(r,t){let e=Ml(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function GS(r){return r!==2?!1:Nr(r).fenceSync!=null}function $s(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var lt=F();lt.registerFlag("HAS_WEBGL",()=>lt.getNumber("WEBGL_VERSION")>0);lt.registerFlag("WEBGL_VERSION",()=>My(2)?2:My(1)?1:0);lt.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);lt.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>lt.get("WEBGL_VERSION")===2);lt.registerFlag("WEBGL_CPU_FORWARD",()=>!0);lt.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);lt.registerFlag("WEBGL_PACK",()=>lt.getBool("HAS_WEBGL"));lt.registerFlag("WEBGL_PACK_NORMALIZATION",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_CLIP",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_REDUCE",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_LAZILY_UNPACK",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_CONV_IM2COL",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>lt.getBool("WEBGL_PACK"));lt.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>PS(lt.getNumber("WEBGL_VERSION")));lt.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>MS(lt.getNumber("WEBGL_VERSION")));lt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=lt.getNumber("WEBGL_VERSION");return r===0?0:BS(r)});lt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>lt.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Va.isMobile());lt.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>LS(lt.getNumber("WEBGL_VERSION")));lt.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>lt.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:lt.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));lt.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>VS(lt.getNumber("WEBGL_VERSION")));lt.registerFlag("WEBGL_FENCE_API_ENABLED",()=>GS(lt.getNumber("WEBGL_VERSION")));lt.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>lt.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);lt.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});lt.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Va.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});lt.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);lt.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);lt.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);lt.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);lt.registerFlag("WEBGL_EXP_CONV",()=>!1);lt.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>lt.getBool("IS_TEST"));lt.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);lt.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);lt.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);lt.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function ee(){let r,t,e,o,n,s,a,i,p,u;return F().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=F().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",u=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,u=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:p,defineRound:u}}function So(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function Kp(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function $H(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function zS(r,t,e="index"){let o=r.map((s,a)=>a),n=$H(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,p=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${p};`}).join("")}function Lu(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Vu(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Af=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:WS}=S;function US(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:h}=_f(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(h.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>AH(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=ee(),p=RH(i),u,c,l=PH(i);return t.isPacked?(u=_H(t.logicalShape,a,e.enableShapeUniforms),c=OH(i)):(u=DH(t.logicalShape,a,e.enableShapeUniforms),c=FH(i)),e.packedInputs&&(l+=VH),[l,p,c,n,u,s,e.userCode].join(`
`)}function zu(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return QH(r,t);case 1:return tK(r,t);case 2:return rK(r,t);case 3:return nK(r,t);case 4:return aK(r,t);case 5:return iK(r);case 6:return pK(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function HS(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return ZH(r);case 1:return JH(r,t);case 2:return eK(r,t);case 3:return oK(r,t);default:return sK(r,t)}}function AH(r,t,e=!1,o){let n="";e?n+=HS(r,o):n+=zu(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=uK(r,t):n+=cK(r,t)),n}function _H(r,t,e){switch(r.length){case 0:return KS();case 1:return GH(r,t,e);case 2:return XH(r,t,e);case 3:return WH(r,t,e);default:return HH(r,t,e)}}function DH(r,t,e){switch(r.length){case 0:return KS();case 1:return zH(r,t,e);case 2:return YH(r,t,e);case 3:return UH(r,t,e);case 4:return KH(r,t,e);case 5:return qH(r,t);case 6:return jH(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function RH(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function FH(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function OH(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function PH(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${MH}
    ${BH}
    ${LH}
  `}var MH=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,BH=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,LH=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,VH=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function KS(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function GH(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function zH(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function WH(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function UH(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Kp(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=So(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function HH(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",p="b, r, c";for(let u=2;u<r.length-1;u++)a*=r[r.length-u-1],i=`
      int b${u} = index / ${a};
      index -= b${u} * ${a};
    `+i,p=`b${u}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${p});
    }
  `}function KH(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Kp(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=So(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function qH(r,t){let e=So(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function jH(r,t){let e=So(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function XH(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function YH(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function qp(r){return`offset${r}`}function ZH(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=ee();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function QH(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=qp(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,p]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function JH(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=ee();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function tK(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Wu(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=qp(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function eK(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],p=ee();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${p.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${p.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `;let u=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${u[0]}, ${u[1]}, row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `}function rK(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),p=a;if(p.length<e.length){let m=Uu(r,p),f=["row","col"];return`
      ${zu(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${Hu(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Wu(r)}
      }
    `;let u=s[0],c=s[1],l=qp(o);return c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${l}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${l}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${u}.0);
      return sampleTexture(${o}, uv);
    }
  `:u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${l}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${l}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${l};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${l};
    vec2 uv = uvFromFlat(${u}, ${c}, index);
    return sampleTexture(${o}, uv);
  }
`}function oK(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=Uu(r,m),h=["b","row","col"];return`
        ${HS(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Hu(h,f)});
        }
      `}let i=ee();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let p=a[0],u=a[1],c=Math.ceil(e[2]/2),l=c*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${u}, ${l}, ${c}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function nK(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:p}=y.squeezeShape(e),u=i;if(u.length<e.length){let h=Uu(r,u),g=["row","col","depth"];return`
        ${zu(h,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Hu(g,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Wu(r)}
      }
    `;let c=r.shapeInfo.texShape,l=c[0],m=c[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${l}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=qp(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${l}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function sK(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=ee();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,p=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],u=p[0],c=p[1],l=Math.ceil(s[a-1]/2),m=l*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${l} + (col / 2)`;for(let h=2;h<a-1;h++)f=`int b${h}, `+f,m*=s[a-h-1],d=`b${h} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${u});
      return ${n.texture2D}(${e}, uv);
    }
  `}function aK(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:p,keptDims:u}=y.squeezeShape(e);if(p.length<e.length){let b=Uu(r,p),I=["row","col","depth","depth2"];return`
      ${zu(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Hu(I,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Wu(r)}
      }
    `;let c=r.shapeInfo.flatOffset,l=r.shapeInfo.texShape,m=l[0],f=l[1],d=`int stride2 = ${o}Shape[3];`,h=`int stride1 = ${o}Shape[2] * stride2;`,g=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=qp(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function iK(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:p,keptDims:u}=y.squeezeShape(t);if(p.length<t.length){let h=Uu(r,p),g=["row","col","depth","depth2","depth3"];return`
      ${zu(h)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Hu(g,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Wu(r)}
      }
    `;let c=r.shapeInfo.flatOffset,l=r.shapeInfo.texShape,m=l[0],f=l[1];if(f===i&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=qp(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function pK(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let g=Uu(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${zu(g)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Hu(x,s)});
      }
    `}let a=t[5],i=t[4]*a,p=t[3]*i,u=t[2]*p,c=t[1]*u;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${u}, ${p}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Wu(r)}
      }
    `;let l=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===c&&l==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${u}, ${p}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&l==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=qp(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${u} + depth * ${p} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${h};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Wu(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function uK(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=WS(r.shapeInfo.logicalShape,t.logicalShape),p=It(a),u=a-s,c,l=["x","y","z","w","u","v"];s===0?c="":a<2&&i.length>=1?c="coords = 0;":c=i.map(b=>`coords.${l[b+u]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,I)=>`coords.${l[I+u]}`).join(", ");let f="return outputValue;",h=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!h&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,I=s-1;i.indexOf(b)>-1&&i.indexOf(I)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(I)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${p} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function cK(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===p&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let u=It(p),c=WS(r.shapeInfo.logicalShape,t.logicalShape),l=p-i,m,f=["x","y","z","w","u","v"];i===0?m="":p<2&&c.length>=1?m="coords = 0;":m=c.map(h=>`coords.${f[h+l]} = 0;`).join(`
`);let d="";return p<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((h,g)=>`coords.${f[g+l]}`).join(", "),`
    float ${n}() {
      ${u} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function It(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function _f(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,p=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:p,uniformShape:p?i:t,keptDims:n}}function Uu(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Hu(r,t){return t.map(e=>r[e]).join(", ")}function jS(r,t,e,o){let n=e.map((c,l)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:t.variableNames[l],shapeInfo:m}}),s=n.map(c=>c.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=US(n,a,t),p=vS(r.gl,i),u=r.createProgram(p);return F().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:i,webGLProgram:u,inShapeInfos:s,outShapeInfo:a,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(u),Object.assign({program:t,fragmentShader:p,source:i,webGLProgram:u,inShapeInfos:s,outShapeInfo:a},By(r,t,u)))}function By(r,t,e){let o=[],n=[],s,a,i,p=null,u=null;u=r.getUniformLocation(e,"NAN",!1),F().getNumber("WEBGL_VERSION")===1&&(p=r.getUniformLocation(e,"INFINITY",!1));let c=!1;for(let l of t.variableNames){let m={name:l,uniform:r.getUniformLocation(e,l,c),offset:r.getUniformLocation(e,`offset${l}`,c)};t.enableShapeUniforms&&(m.shape=r.getUniformLocation(e,`${l}Shape`,c),m.texShape=r.getUniformLocation(e,`${l}TexShape`,c)),o.push(m)}if(t.enableShapeUniforms&&(s=r.getUniformLocation(e,"outShape",c),i=r.getUniformLocation(e,"outShapeStrides",c),a=r.getUniformLocation(e,"outTexShape",c)),t.customUniforms)for(let l of t.customUniforms)n.push(r.getUniformLocation(e,l.name,c));return{variablesLocations:o,customUniformLocations:n,infLoc:p,nanLoc:u,outShapeLocation:s,outShapeStridesLocation:i,outTexShapeLocation:a}}function qS(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${p} must match`)})}function XS(r,t,e,o,n){t.program.enableShapeUniforms||(qS(t.inShapeInfos,e),qS([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),r.bindVertexArray(t.webGLProgram.vao),F().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN);for(let p=0;p<e.length;++p){let u=e[p],{uniform:c,offset:l,shape:m,texShape:f}=t.variablesLocations[p];if(m){let{uniformShape:d}=_f(t.program.packedInputs,u.shape,u.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(m,new Int32Array(d));break;case 2:r.gl.uniform2iv(m,new Int32Array(d));break;case 3:r.gl.uniform3iv(m,new Int32Array(d));break;case 4:r.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&r.gl.uniform2i(f,u.texData.texShape[0],u.texData.texShape[1]),c!=null){if(u.isUniform){if(y.sizeFromShape(u.shape)<2)r.gl.uniform1f(c,u.uniformValues[0]);else{let d=u.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(c,d)}continue}u.texData.slice!=null&&l!=null&&r.gl.uniform1i(l,u.texData.slice.flatOffset),r.setInputMatrixTexture(u.texData.texture.texture,c,p)}}let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let p=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}if(t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n)for(let p=0;p<t.program.customUniforms.length;++p){let u=t.program.customUniforms[p],c=t.customUniformLocations[p],l=n[p];if(u.type==="float")r.gl.uniform1fv(c,l);else if(u.type==="vec2")r.gl.uniform2fv(c,l);else if(u.type==="vec3")r.gl.uniform3fv(c,l);else if(u.type==="vec4")r.gl.uniform4fv(c,l);else if(u.type==="int")r.gl.uniform1iv(c,l);else if(u.type==="ivec2")r.gl.uniform2iv(c,l);else if(u.type==="ivec3")r.gl.uniform3iv(c,l);else if(u.type==="ivec4")r.gl.uniform4iv(c,l);else throw Error(`uniform type ${u.type} is not supported yet.`)}r.executeProgram()}function YS(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:u,uniformShape:c,keptDims:l}=_f(r.packedInputs,a.shape,p),m="",f="",d="";if(c.length===1&&r.packedInputs){let T=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${T[0]>1}_${T[1]>1}`}else if(c.length===2&&!r.packedInputs)f=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let T=y.computeStrides(c);d=`${T[0]===p[1]}_${T[T.length-1]===p[1]}`}let h=a.shape.length,g=c.length===2&&y.arraysEqual(a.shape,p),x=y.sizeFromShape(a.shape)===1,b=S.getBroadcastDims(a.shape,e.shape),I=!r.packedInputs&&h===e.shape.length&&y.arraysEqual(p,e.texData.texShape),w=r.packedInputs||c.length>2?"":`${p[0]>1}_${p[1]>1}`;o+=`${h}_${I}_${u?l:""}_${c.length}_${x}_${b}_${g}_${m}_${f}_${d}_${w}_${i}`}else{let p=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${p}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${F().getNumber("WEBGL_VERSION")}`,s}function zt(r){return F().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Df=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=wi.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=ee();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Kp(["r","c","d"],t):So(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var Rf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=wi.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=ee();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Kp(["r","c","d"],t):So(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var Ff=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Le.DOWNLOAD;let e=ee();this.outputShape=t,this.userCode=`
      ${Af}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var Of=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Le.DOWNLOAD;let e=ee();this.outputShape=t,this.userCode=`
      ${Af}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var fK={R:0,G:1,B:2,A:3},Gl=class{constructor(t,e=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=ee();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let a="";for(let i=0;i<o.length;i++){let p=o[i];a+=`
          if(offset == ${i}) {
            result = values[${fK[p]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Vu():Lu(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${o.length});

        flatIndex = idiv(flatIndex, ${o.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${a}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var Pf=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=ee();this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let p=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Vu():Lu(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function ZS(r){let t=ee(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return SS(r,e)}function QS(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return kS(r,t)}function JS(r){let t=new Uint16Array([0,1,2,2,1,3]);return ES(r,t)}function zl(r,t,e,o,n,s){AS(t,e);let a=$S(r),i=r.TEXTURE_2D;return st(r,()=>r.bindTexture(i,a)),st(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),st(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),st(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),st(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),F().getNumber("WEBGL_VERSION")===1?st(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):st(r,()=>r.texStorage2D(i,1,o,t,e)),st(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function Ly(r){return r.internalFormatFloat}function tv(r,t,e,o){let[n,s]=Up(t,e);return zl(r,n,s,Ly(o),o.textureFormatFloat,r.FLOAT)}function Vy(r){return r.internalFormatHalfFloat}function ev(r,t,e,o){let[n,s]=Up(t,e);return zl(r,n,s,Vy(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function Gy(r){return r.downloadTextureFormat}function rv(r,t,e,o){let[n,s]=Up(t,e);return zl(r,n,s,Gy(o),r.RGBA,r.UNSIGNED_BYTE)}function zy(r){return r.internalFormatPackedFloat}function ov(r,t,e,o){let[n,s]=Es(t,e);return zl(r,n,s,zy(o),r.RGBA,r.FLOAT)}function Wy(r){return r.internalFormatPackedHalfFloat}function nv(r,t,e,o){let[n,s]=Es(t,e);return zl(r,n,s,Wy(o),r.RGBA,o.textureTypeHalfFloat)}function sv(r,t,e){return st(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),Oy(r,t,"clipSpacePos",e,3,20,0)&&Oy(r,t,"uv",e,2,20,12)}function av(r,t,e,o,n,s){st(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,p;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,p=s.internalFormatPackedFloat),a.set(n),F().getNumber("WEBGL_VERSION")===2?st(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):st(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,o,0,r.RGBA,i,a)),st(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function iv(r,t,e){st(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?F().getNumber("WEBGL_VERSION")===2?st(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):st(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):F().getNumber("WEBGL_VERSION")===2?st(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):st(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),st(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function pv(r,t,e,o){let n=r.createBuffer();st(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return st(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),st(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),st(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function uv(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function cv(r,t,e,o){let[n,s]=Up(t,e),a=4,i=new Uint8Array(IS(t*e,a));return st(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function lv(r,t,e,o,n,s,a,i){let p=r,u=new Float32Array(wS(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,u),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),u}function mv(r,t,e){let o=new Float32Array(t*e*4);return st(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Ku=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=F().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,bS(e,t)):this.gl=Nr(e),t=this.gl,F().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>st(s,()=>s.createVertexArray()),this.bindVertexArray=a=>st(s,()=>s.bindVertexArray(a)),this.deleteVertexArray=a=>st(s,()=>s.deleteVertexArray(a)),this.getVertexArray=()=>st(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>st(t,()=>s.createVertexArrayOES()),this.bindVertexArray=a=>st(t,()=>s.bindVertexArrayOES(a)),this.deleteVertexArray=a=>st(t,()=>s.deleteVertexArrayOES(a)),this.getVertexArray=()=>st(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),F().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Bl(this.gl,s),Rr(this.gl,a))this.textureHalfFloatExtension=Bl(this.gl,a);else if(F().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Rr(this.gl,n))this.colorBufferHalfFloatExtension=Bl(this.gl,n);else if(F().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Rr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Rr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=QS(this.gl),this.indexBuffer=JS(this.gl),this.framebuffer=_S(this.gl),this.textureConfig=Ml(this.gl,this.textureHalfFloatExtension)}get debug(){return F().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;st(t,()=>t.finish()),st(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),st(t,()=>t.deleteFramebuffer(this.framebuffer)),st(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),st(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),st(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),tv(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),ev(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),rv(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),iv(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),av(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),nv(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),ov(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(Py(this.gl,this.framebuffer),this.outputTexture=null),st(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>cv(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return lv(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return uv(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=pv(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(F().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>mv(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=ZS(e));let o=NS(e);st(e,()=>e.attachShader(o,this.vertexShader)),st(e,()=>e.attachShader(o,t)),TS(e,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&kf(e,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;st(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),sv(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(st(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&kf(this.gl,this.program),st(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?DS(this.gl,t,e):RS(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),st(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),FS(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=Es(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&kf(this.gl,this.program),Ll(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}st(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),st(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Bl(this.gl,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=hK(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in F().platform&&(o=F().platform.setTimeoutCustom.bind(F().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Ef(this.gl,t,this.framebuffer),this.debug&&Ll(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Ef(this.gl,this.outputTexture,this.framebuffer),this.debug&&Ll(this.gl)):Py(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;Ef(n,t,this.framebuffer),this.debug&&Ll(n),this.outputTexture=t,st(n,()=>n.viewport(0,0,e,o)),st(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),st(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function hK(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var bb={};Ot(bb,{addImpl:()=>Ky,bincountImpl:()=>Xu,bincountReduceImpl:()=>Mf,bitwiseAndImpl:()=>qy,castImpl:()=>Hy,ceilImpl:()=>jy,concatImpl:()=>jp,equalImpl:()=>Xy,expImpl:()=>Zy,expm1Impl:()=>Jy,floorDivImpl:()=>eb,floorImpl:()=>tb,gatherNdImpl:()=>Bf,gatherV2Impl:()=>Lf,greaterEqualImpl:()=>ob,greaterImpl:()=>rb,lessEqualImpl:()=>sb,lessImpl:()=>nb,linSpaceImpl:()=>Vf,logImpl:()=>ab,maxImpl:()=>Gf,maximumImpl:()=>ib,minimumImpl:()=>pb,multiplyImpl:()=>Wl,negImpl:()=>ub,notEqualImpl:()=>cb,prodImpl:()=>lb,raggedGatherImpl:()=>zf,raggedRangeImpl:()=>Wf,raggedTensorToTensorImpl:()=>Uf,rangeImpl:()=>Yp,rsqrtImpl:()=>fb,scatterImpl:()=>vo,sigmoidImpl:()=>Wv,simpleAbsImpl:()=>Uy,sliceImpl:()=>Zp,sparseFillEmptyRowsImpl:()=>Hf,sparseReshapeImpl:()=>Kf,sparseSegmentReductionImpl:()=>Zu,sqrtImpl:()=>Kv,squaredDifferenceImpl:()=>hb,staticRegexReplaceImpl:()=>gb,stridedSliceImpl:()=>qf,stringNGramsImpl:()=>Qp,stringSplitImpl:()=>Jp,stringToHashBucketFastImpl:()=>tu,subImpl:()=>yb,tileImpl:()=>jf,topKImpl:()=>Xf,transposeImpl:()=>Yu,uniqueImpl:()=>eu});function H(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function Uy(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var gK=r=>{let{x:t}=r.inputs,e=r.backend;H(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=Uy(n),e.makeOutput(o,t.shape,t.dtype)},fv={kernelName:"Abs",backendName:"cpu",kernelFunc:gK};function Nt(r){return(t,e,o,n,s)=>{let a=S.assertAndGetBroadcastShape(t,e),i=a.length,p=y.computeStrides(a),u=y.sizeFromShape(a),c=y.getTypedArrayFromDType(s,u),l=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),h=S.getBroadcastDims(t,a),g=S.getBroadcastDims(e,a);if(h.length+g.length===0)for(let x=0;x<c.length;++x)c[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<c.length;++x){let b=y.indexToLoc(x,i,p),I=b.slice(-l);h.forEach(A=>I[A]=0);let w=y.locToIndex(I,l,f),T=b.slice(-m);g.forEach(A=>T[A]=0);let $=y.locToIndex(T,m,d);c[x]=r(o[w],n[$])}return[c,a]}}function ve(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),p=e.data.get(i.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var dv={kernelName:Mi,backendName:"cpu",kernelFunc:ve};function qu(r,t,e="float32"){if(e==="complex64"){let n=qu(r,t,"float32"),s=qu(r,t,"float32");return ve({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function Ve(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var hv={kernelName:no,backendName:"cpu",kernelFunc:Ve};function Kr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var gv={kernelName:Qi,backendName:"cpu",kernelFunc:Kr};function Hy(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=Nt((i,p)=>i!==p?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function qr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Ve({inputs:{x:n},backend:e});let c=qu(e,n.shape,n.dtype),l=qr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=ve({inputs:{real:l,imag:c},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),m}if(n.dtype==="complex64"){let c=Kr({inputs:{input:n},backend:e}),l=qr({inputs:{x:c},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(c),l}if(!y.hasEncodingLoss(n.dtype,s)){let c=Ve({inputs:{x:n},backend:e});return{dataId:c.dataId,shape:c.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,p,u]=Hy(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,u)}var xv={kernelName:ro,backendName:"cpu",kernelFunc:qr};function Dt(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;H([a,i],r);let u=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,l=a.dtype==="string"?S.fromUint8ToStringArray(u):u,m=a.dtype==="string"?S.fromUint8ToStringArray(c):c,f=o||a.dtype,[d,h]=t(a.shape,i.shape,l,m,f);return p.makeTensorInfo(h,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let u=qr({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),c=p.data.get(u.dataId),l=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,f=p.data.get(l.dataId).values,d=p.data.get(m.dataId).values,h=qr({inputs:{x:i},backend:p,attrs:{dtype:"complex64"}}),g=p.data.get(h.dataId),x=g.complexTensorInfos.real,b=g.complexTensorInfos.imag,I=p.data.get(x.dataId).values,w=p.data.get(b.dataId).values,[T,$,A]=e(a.shape,i.shape,f,d,I,w),D=p.makeTensorInfo(A,"float32",T),R=p.makeTensorInfo(A,"float32",$),O=ve({inputs:{real:D,imag:R},backend:p});return p.disposeIntermediateTensorInfo(u),p.disposeIntermediateTensorInfo(h),p.disposeIntermediateTensorInfo(D),p.disposeIntermediateTensorInfo(R),O}else{let u=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,l=o||a.dtype,[m,f]=t(a.shape,i.shape,u,c,l);return p.makeTensorInfo(f,l,m)}}}function ju(r){return(t,e,o,n,s,a)=>{let i=S.assertAndGetBroadcastShape(t,e),p=y.sizeFromShape(i),u=i.length,c=y.computeStrides(i),l=y.getTypedArrayFromDType("float32",p),m=y.getTypedArrayFromDType("float32",p),f=S.getBroadcastDims(t,i),d=S.getBroadcastDims(e,i),h=S.mergeRealAndImagArrays(o,n),g=S.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),I=e.length,w=y.computeStrides(e);if(f.length+d.length===0)for(let T=0;T<l.length;T++){let $=T%h.length,A=T%g.length,D=r(h[$*2],h[$*2+1],g[A*2],g[A*2+1]);l[T]=D.real,m[T]=D.imag}else for(let T=0;T<l.length;T++){let $=y.indexToLoc(T,u,c),A=$.slice(-x);f.forEach(B=>A[B]=0);let D=y.locToIndex(A,x,b),R=$.slice(-I);d.forEach(B=>R[B]=0);let O=y.locToIndex(R,I,w),P=r(h[D*2],h[D*2+1],g[O*2],g[O*2+1]);l[T]=P.real,m[T]=P.imag}return[l,m,i]}}var Ky=Nt(((r,t)=>r+t)),xK=ju(((r,t,e,o)=>({real:r+e,imag:t+o}))),As=Dt("Add",Ky,xK),yv={kernelName:"Add",backendName:"cpu",kernelFunc:As};function Xu(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let p=r[i];if(p<0)throw new Error("Input x must be non-negative!");p>=n||(s>0?a[p]+=t[i]:a[p]+=1)}return a}function Mf(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=at([n,e],t.dtype);for(let i=0;i<n;i++)for(let p=0;p<s;p++){let u=r.get(i,p);if(u<0)throw new Error("Input x must be non-negative!");u>=e||(o?a.set(1,i,u):t.size>0?a.set(a.get(i,u)+t.get(i,p),i,u):a.set(a.get(i,u)+1,i,u))}return a}var qy=Nt(((r,t)=>r&t)),yK=Dt(Uo,qy),bv={kernelName:Uo,backendName:"cpu",kernelFunc:yK};function Ee(r){return(t,e,o)=>{let n=y.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function ht(r,t,e){let o=Ee(t);return dr(r,o,e)}function dr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;H(a,r);let i=s,p=i.data.get(a.dataId).values,u;if(a.dtype==="string"){if(!Array.isArray(p))throw new Error("String tensor's value was not an instance of Array");u=S.fromUint8ToStringArray(p)}else u=p;let c=e||a.dtype,l=t(u,c,n);return i.makeTensorInfo(a.shape,c,l)}}var jy=Ee(r=>Math.ceil(r)),bK=dr(Ho,jy),Iv={kernelName:Ho,backendName:"cpu",kernelFunc:bK};function jp(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?S.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let u=0;u<a.shape[0];++u){let c=u*t[1]+s;for(let l=0;l<a.shape[1];++l)n[c+l]=i[p++]}s+=a.shape[1]})}return n}var Xy=Nt((r,t)=>r===t?1:0),Yy=Dt(nn,Xy,null,"bool"),wv={kernelName:nn,backendName:"cpu",kernelFunc:Yy};var Zy=Ee(r=>Math.exp(r)),Qy=dr("Exp",Zy,"float32"),Cv={kernelName:"Exp",backendName:"cpu",kernelFunc:Qy};var Jy=Ee(r=>Math.expm1(r)),IK=dr(sn,Jy),Sv={kernelName:sn,backendName:"cpu",kernelFunc:IK};var tb=Ee(r=>Math.floor(r)),wK=dr(pn,tb),vv={kernelName:pn,backendName:"cpu",kernelFunc:wK};var eb=Nt((r,t)=>Math.floor(r/t)),CK=Dt(un,eb,null,"int32"),Nv={kernelName:un,backendName:"cpu",kernelFunc:CK};function Bf(r,t,e,o,n,s,a,i,p){let u=at([o,s],e);for(let c=0;c<o;c++){let l=[],m=0;for(let f=0;f<n;f++){let d=r[c*n+f];m+=d*a[f],l.push(d)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${l} does not index into ${i}`);for(let f=0;f<s;f++)u.values[c*s+f]=t.get(...t.indexToLoc(m*s+f))}return u}function Lf(r,t,e){let o=at(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],p=a[2],u=t.locToIndex([i,p]);a[2]=t.values[u];let c=r.locToIndex(a);0<=c&&c<r.values.length&&(o.values[n]=r.values[c])}return o}var rb=Nt((r,t)=>r>t?1:0),SK=Dt(mn,rb,null,"bool"),Tv={kernelName:mn,backendName:"cpu",kernelFunc:SK};var ob=Nt((r,t)=>r>=t?1:0),vK=Dt(fn,ob,null,"bool"),kv={kernelName:fn,backendName:"cpu",kernelFunc:vK};var nb=Nt((r,t)=>r<t?1:0),NK=Dt(yn,nb,null,"bool"),Ev={kernelName:yn,backendName:"cpu",kernelFunc:NK};var sb=Nt((r,t)=>r<=t?1:0),TK=Dt(bn,sb,null,"bool"),$v={kernelName:bn,backendName:"cpu",kernelFunc:TK};function Vf(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var ab=Ee(r=>Math.log(r)),kK=dr("Log",ab),Av={kernelName:"Log",backendName:"cpu",kernelFunc:kK};function Gf(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let p=0;p<t;++p){let u=r[a+p];(Number.isNaN(u)||u>i)&&(i=u)}n[s]=i}return n}var ib=Nt(((r,t)=>Math.max(r,t))),EK=Dt(Nn,ib),_v={kernelName:Nn,backendName:"cpu",kernelFunc:EK};var pb=Nt(((r,t)=>Math.min(r,t))),$K=Dt(En,pb),Dv={kernelName:En,backendName:"cpu",kernelFunc:$K};var Wl=Nt(((r,t)=>r*t)),AK=ju(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),Xp=Dt(_n,Wl,AK),Rv={kernelName:_n,backendName:"cpu",kernelFunc:Xp};function ub(r,t,e){let o=y.createScalarValue(-1,e);return Wl([],t,o,r,e)}function _K(r){let{inputs:t,backend:e}=r,{x:o}=t;H(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=ub(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var Fv={kernelName:"Neg",backendName:"cpu",kernelFunc:_K};var cb=Nt(((r,t)=>r!==t?1:0)),DK=Dt(Dn,cb,null,"bool"),Ov={kernelName:Dn,backendName:"cpu",kernelFunc:DK};function Yu(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),p=y.computeStrides(n),u=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let c=0;c<a;++c){let l=y.indexToLoc(c,s,i),m=new Array(l.length);for(let d=0;d<m.length;d++)m[d]=l[o[d]];let f=y.locToIndex(m,s,p);u[f]=r[c]}return u}function re(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;H(n,"transpose");let a=n.shape.length,i=new Array(a);for(let l=0;l<i.length;l++)i[l]=n.shape[s[l]];let p=o.data.get(n.dataId).values,u=Yu(p,n.shape,n.dtype,s,i);return{dataId:o.write(u,i,n.dtype),shape:i,dtype:n.dtype}}var Pv={kernelName:Br,backendName:"cpu",kernelFunc:re};function lb(r,t,e,o){let[n,s]=S.computeOutAndReduceShapes(r,o),a=me(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),p=y.sizeFromShape(s);for(let u=0;u<i.length;++u){let c=u*p,l=1;for(let m=0;m<p;++m)l*=e[c+m];i[u]=l}return{outVals:i,outShape:n,outDtype:a}}function RK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;H(n,"prod");let i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=S.getAxesPermutation(p,i),c=p,l=n,m=[];u!=null&&(l=re({inputs:{x:n},backend:e,attrs:{perm:u}}),m.push(l),c=S.getInnerMostAxes(c.length,i));let f=e.data.get(l.dataId).values,{outVals:d,outShape:h,outDtype:g}=lb(l.shape,l.dtype,f,c),x=h;return a&&(x=S.expandShapeToKeepDim(h,p)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,g,d)}var Mv={kernelName:Ln,backendName:"cpu",kernelFunc:RK};function FK(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function OK(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function PK(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);OK(e,o);let p=1;for(let u=0;u<t.length-1;++u){p*=t[u];let c=t[u+1];for(let l=1;l<p+1;++l)i[u].push(l*c)}for(let u=0;u<r.length;++u){let c=r[u],l=r[u]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let h=i[d],g=h[h.length-1]-f[c];for(let x=c;x<l;++x)i[d].push(f[x+1]+g)}c=f[c],l=f[l]}l!==c&&(n.push([c,l]),s+=l-c)}return{outSplits:i,valueSlices:n,numValues:s}}function MK(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function Bv(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function BK(r,t,e,o,n,s){let a=Bv(t,2)[1],i=Bv(s,2)[1],p=0;for(let u of e)for(let c=u[0];c<u[1];++c){for(let l=0;l<o;++l)n[p*i+l]=r[c*a+l];++p}}function LK(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,p=i===0?0:i/t[0];return BK(r,t,o,p,a,s),[a,s]}function zf(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(FK(s,a,p),o.length===0)throw new Error("params.rank must be nonzero");let u=o[0],{outSplits:c,valueSlices:l,numValues:m}=PK(s,a,r,u),f=MK(c),d=LK(e,o,n,l,m);return[f,d[0],d[1]]}var Lv=2147483647;function Wf(r,t,e,o,n,s,a){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(a.length>1)throw new Error("deltas must be a scalar or vector");let i=t.length===0,p=n.length===0,u=a.length===0,c=[];i||c.push(t[0]),p||c.push(n[0]),u||c.push(a[0]);for(let g=1;g<c.length;++g)if(c[g]!==c[g-1])throw new Error("starts, limits, and deltas must have the same shape");let l=c.length===0?1:c[0],m=y.getArrayFromDType("int32",l+1);m[0]=0;for(let g=0;g<l;++g){let x=i?r[0]:r[g],b=p?o[0]:o[g],I=u?s[0]:s[g];if(I===0)throw new Error("Requires delta != 0");let w;if(I>0&&b<x||I<0&&b>x)w=0;else if(w=Math.ceil(Math.abs((b-x)/I)),w>Lv)throw new Error(`Requires ((limit - start) / delta) <= ${Lv}`);m[g+1]=m[g]+w}let f=m[l],d=y.getArrayFromDType(e,f),h=0;for(let g=0;g<l;++g){let x=m[g+1]-m[g],b=i?r[0]:r[g],I=u?s[0]:s[g];for(let w=0;w<x;++w)d[h++]=b,b+=I}return[m,d]}var jr=S.RowPartitionType,mb=class r{constructor(t,e,o,n,s,a,i,p,u,c){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=p,this.rowPartitionValuesShapes=u,this.rowPartitionTypes=S.getRowPartitionTypesHelper(c),this.raggedRank=S.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===jr.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===jr.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case jr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case jr.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${jr[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return Gv(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;S.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=S.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let p=t[i+1]-t[i],u=Math.min(n,p),c=e[i];c===-1&&(u=0);for(let l=0;l<u;++l)a.push(c),c+=o;for(let l=0;l<p-u;++l)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let u=e[p];a.push(u);for(let c=1;c<s;++c){let l=t[c];if(l===p)u>=0&&(++i,i<n?u+=o:u=-1);else{if(i=0,p=l,l>=e.length)throw new Error(`Got nextValueRowId=${l} which is not less than ${e.length}`);u=e[l]}a.push(u)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case jr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case jr.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${jr[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case jr.FIRST_DIM_SIZE:return t[0];case jr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case jr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${jr[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let p=n.length-2;p>=0;--p)n[p]=n[p+1]*o[p+1];let s=Gv(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let p=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let u=1;u<=this.raggedRank;++u)p=this.calculateOutputIndex(u-1,p,n[u],o[u]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let p=y.sizeFromShape(i),u=e.length,c=this.defaultValue;if(c.length!==p&&c.length!==1){let d=this.defaultValueShape;wt(()=>{let h=M(c,d);c=fo(h,i).dataSync()})}let l=0,m=0,f=0;for(let d=0;d<=u;++d){let h=d<u?e[d]:-1;if(h===f){++f;continue}if(m<f){let g=s.subarray(l*p),x=a.subarray(m*p),b=(f-m)*p;Vv(x,g,b)}if(d>=u){let g=o.length;h=Math.floor(g/p)}if(h>f)if(this.defaultValue.length===1)a.subarray(f*p,h*p).fill(this.defaultValue[0]),f=h;else for(;h>f;){let g=a.slice(f*p);Vv(g,c,p),++f}h<0?(l=d+1,m=f):(l=d,m=f,f=m+1)}}};function Vv(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function Gv(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function Uf(r,t,e,o,n,s,a,i,p,u){return new mb(r,t,e,o,n,s,a,i,p,u).compute()}function Yp(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),p=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),p[0]=r;for(let u=1;u<p.length;u++)p[u]=p[u-1]+e;return p}var fb=Ee(r=>1/Math.sqrt(r)),VK=dr(qn,fb),zv={kernelName:qn,backendName:"cpu",kernelFunc:VK};function vo(r,t,e,o,n,s,a,i,p,u){let c=[o/n,n],l=r.values,m=t.values;if(o===0)return at(e,t.dtype);let f=p instanceof Pt?p:at(c,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let d=0;d<s;d++){let h=[],g=0;for(let x=0;x<a;x++){let b=l[d*a+x];h.push(b),g+=b*i[x]}if(g<0||g>=o/n)throw new Error(`Invalid indices: ${h} does not index into ${e}`);for(let x=0;x<n;x++)u?f.values[g*n+x]+=m[d*n+x]:f.values[g*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var Wv=Ee(r=>1/(1+Math.exp(-r))),db=ht(ts,r=>1/(1+Math.exp(-r))),Uv={kernelName:ts,backendName:"cpu",kernelFunc:db};function Zp(r,t,e,o,n){let s=Yt.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let l=Yt.computeFlatOffset(t,i);return n==="string"?r.slice(l,l+a):r.subarray(l,l+a)}let p=n==="string"?S.fromUint8ToStringArray(r):r,u=at(o,n,p),c=at(e,n);for(let l=0;l<c.size;++l){let m=c.indexToLoc(l),f=m.map((d,h)=>d+t[h]);c.set(u.get(...f),...m)}return n==="string"?S.fromStringArrayToUint8(c.values):c.values}function Xr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;H(n,"slice");let[i,p]=Yt.parseSliceParams(n,s,a);Yt.assertParamsValid(n,i,p);let u=e.data.get(n.dataId).values,c=Zp(u,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,c)}var Hv={kernelName:la,backendName:"cpu",kernelFunc:Xr};function Hf(r,t,e,o,n,s,a){let i=t[0],p=s[0],u=new Array(p),c=new Array(i),l=t[1];if(p===0){if(i!==0)throw new Error(S.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let g=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[g,[0,l],x,u,c]}let m=!0,f=0,d=new Array(p).fill(0);for(let g=0;g<i;++g){let x=r[g*l];if(x<0)throw new Error(S.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=p)throw new Error(S.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,p));++d[x],m=m&&x>=f,f=x}let h=!0;for(let g=0;g<p;++g){let x=d[g]===0;u[g]=x,h=h&&!x,d[g]=Math.max(d[g],1),g>0&&(d[g]+=d[g-1])}if(h&&m){let g=r,x=o;for(let b=0;b<i;++b)c[b]=b;return[g,[i,l],x,u,c]}else{let g=d[p-1],x=y.getArrayFromDType(e,g*l),b=y.getArrayFromDType(n,g),I=new Array(p).fill(0);for(let w=0;w<i;++w){let T=r[w*l],$=I[T],A=(T===0?0:d[T-1])+$;I[T]++;for(let D=0;D<l;++D)x[A*l+D]=r[w*l+D];b[A]=o[w],c[w]=A}for(let w=0;w<p;++w)if(I[w]===0){let $=w===0?0:d[w-1];x[$*l+0]=w;for(let A=1;A<l;++A)x[$*l+A]=0;b[$]=a}return[x,[g,l],b,u,c]}}function Kf(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,p=[],u=1,c=-1;for(let g=0;g<i;++g){let x=n[g];if(x===-1){if(c!==-1)throw new Error(S.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,g));c=g,p.push(1)}else{if(x<0)throw new Error(S.getSparseReshapeNegativeOutputDimErrorMessage(g,x));u*=x,p.push(x)}}if(c!==-1){if(u<=0)throw new Error(S.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/u);if(u*g!==s)throw new Error(S.getSparseReshapeInputOutputMultipleErrorMessage(o,p));p[c]=g}if(y.sizeFromShape(p)!==s)throw new Error(S.getSparseReshapeInputOutputMismatchErrorMessage(o,p));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let g=m-2;g>=0;--g)f[g]=f[g+1]*o[g+1]}let d=[];if(i>0){d[i-1]=1;for(let g=i-2;g>=0;--g)d[g]=d[g+1]*p[g+1]}let h=y.getArrayFromDType(e,a*i);for(let g=0;g<a;++g){let x=0;for(let b=0;b<m;++b)x+=r[g*m+b]*f[b];for(let b=0;b<i;++b)h[g*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[h,[a,i],p]}function Zu(r,t,e,o,n,s=!1,a=0){let i=o.length,p=[t[0],r.length/t[0]],u=p[1],l=i>0?n[i-1]+1:0;if(l<0)throw new Error(S.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=l;let f=m.reduce((I,w)=>I*w,1),d=y.getArrayFromDType(e,f);if(i===0)return l>0&&d.fill(a),[d,m];if(l<=0)throw new Error(S.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,b=n[h];for(;;){let I=0;if(g<i){if(I=n[g],b===I){++g;continue}if(b>=I)throw new Error(S.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=l)throw new Error(S.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,l));b>x&&d.fill(a,x*u,b*u);for(let w=h;w<g;++w){let T=o[w];if(T<0||T>=p[0])throw new Error(S.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w,o[w],p[0]));for(let $=0;$<u;$++)d[b*u+$]+=r[T*u+$]}if(s)for(let w=0;w<u;w++)d[b*u+w]/=g-h;if(h=g,++g,x=b+1,b=I,g>i)break}return x<l&&d.fill(a,x*u,l*u),[d,m]}var Kv=Ee(r=>Math.sqrt(r)),GK=ht(rs,r=>Math.sqrt(r)),qv={kernelName:rs,backendName:"cpu",kernelFunc:GK};var hb=Nt(((r,t)=>{let e=r-t;return e*e})),zK=Dt(as,hb),jv={kernelName:as,backendName:"cpu",kernelFunc:zK};var gb=Ee((r,t)=>{let{pattern:e,replaceGlobal:o,rewrite:n}=t;return r.replace(new RegExp(e,o?"g":""),n)}),WK=dr(oi,gb),Xv={kernelName:oi,backendName:"cpu",kernelFunc:WK};function qf(r,t,e,o){let n=at(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let p=0;p<i.length;p++)i[p]=a[p]*e[p]+o[p];n.set(t.get(...i),...a)}return n}var xb=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let p=this.getPadWidth(a),u=Math.max(0,p-i),c=Math.max(0,p-(s-(i+1))),l=a-(u+c),m=e+(u>0?0:i-p),f=0;f+=u*this.leftPad.length;for(let b=0;b<l;++b)f+=t[m+b].length;f+=c*this.rightPad.length;let d=u+c+l-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let h=o[n+i],g=0,x=b=>b.forEach(I=>h[g++]=I);for(let b=0;b<u;++b)x(this.leftPad),x(this.separator);for(let b=0;b<l-1;++b)x(t[m+b]),x(this.separator);if(l>0){x(t[m+l-1]);for(let b=0;b<c;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<c-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let u=1;u<n;++u){let c=e[u]>=p;if(c=c&&e[u]<=o,!c)throw new Error(`Invalid split value ${e[u]}, must be in [${p}, ${o}]`);p=e[u]}if(p!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${p}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let p=new Array(o);for(let u=0;u<=s;++u)a[u]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let u=e[p]-e[p-1],c=0;this.nGramWidths.forEach(l=>{c+=this.getNumNGrams(u,l)}),this.preserveShort&&u>0&&c===0&&(c=1),a[p]=a[p-1]+c}let i=new Array(a[s]);for(let p=0;p<s;++p){let u=e[p],c=a[p];if(this.nGramWidths.forEach(l=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,l);this.createNGrams(t,u,i,c,f,l),c+=f}),this.preserveShort&&c===a[p]){let l=e[p+1]-e[p];if(l===0)continue;let m=l+2*this.padWidth;this.createNGrams(t,u,i,c,1,m)}}return[i,a]}};function Qp(r,t,e,o,n,s,a,i){return new xb(e,o,n,s,a,i).compute(r,t)}function UK(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function Jp(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;UK(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let p=y.getArrayFromDType("int32",s*2),u=new Array(s),c=[o,a],l=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)p[l*2]=m,p[l*2+1]=f,u[l]=n[l],++l;return[p,u,c]}function tu(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var yb=Nt(((r,t)=>r-t)),HK=ju(((r,t,e,o)=>({real:r-e,imag:t-o}))),Ul=Dt("Sub",yb,HK),Yv={kernelName:"Sub",backendName:"cpu",kernelFunc:Ul};function jf(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=at(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var Hl=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function Zv(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,p=t-e+1,u=Math.log(i),c=.5*Math.exp(2*u/3),l=.5*Math.sqrt(u*c*(i-c)/i)*Math.sign(p-i/2),m=Math.max(e,Math.floor(t-p*c/i+l)),f=Math.min(o,Math.floor(t+(i-p)*c/i+l));Zv(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),Hl(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;Hl(r[s],n)<0;)s=s+1;for(;Hl(r[a],n)>0;)a=a-1}Hl(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Xf(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],p=y.getTypedArrayFromDType(e,a*o),u=y.getTypedArrayFromDType("int32",a*o);for(let l=0;l<a;l++){let m=l*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,I)=>d[I]={value:b,index:I}),o<d.length&&(Zv(d,o),d=d.slice(0,o)),n&&d.sort(Hl);let h=l*o,g=p.subarray(h,h+o),x=u.subarray(h,h+o);for(let b=0;b<o;b++)g[b]=d[b].value,x[b]=d[b].index}let c=t.slice();return c[c.length-1]=o,[at(c,e,p),at(c,"int32",u)]}function eu(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a=new Map,i=new Int32Array(e[n]),p=new Pt(s,o,r),u=[],c=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let h;if(c)h=r[d].toString();else{let x=[];for(let b=0;b<s[0];b++)for(let I=0;I<s[2];I++)x.push(p.get(b,d,I));h=x.join(",")}let g=a.get(h);if(g!=null)i[d]=g;else{let x=a.size;a.set(h,x),i[d]=x,u.push(d)}}let l=s.slice();l[1]=a.size;let m=new Pt(l,o);u.forEach((d,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)m.set(p.get(g,d,x),g,h,x)});let f=e.slice();return f[n]=l[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:Qv,bincountImpl:Yf,bincountReduceImpl:Jv,bitwiseAndImpl:tN,castImpl:eN,ceilImpl:rN,concatImpl:oN,equalImpl:nN,expImpl:sN,expm1Impl:aN,floorImpl:iN,gatherNdImpl:pN,gatherV2Impl:uN,greaterImpl:cN,greaterEqualImpl:lN,lessImpl:mN,lessEqualImpl:fN,linSpaceImpl:dN,logImpl:hN,maxImpl:gN,maximumImpl:xN,minimumImpl:yN,multiplyImpl:bN,negImpl:IN,notEqualImpl:wN,prodImpl:CN,raggedGatherImpl:SN,raggedRangeImpl:vN,raggedTensorToTensorImpl:NN,rangeImpl:TN,rsqrtImpl:kN,scatterImpl:EN,sigmoidImpl:$N,simpleAbsImpl:Zf,sliceImpl:AN,sparseFillEmptyRowsImpl:_N,sparseReshapeImpl:DN,sparseSegmentReductionImpl:Qf,sqrtImpl:RN,staticRegexReplaceImpl:FN,stridedSliceImpl:ON,stringNGramsImpl:PN,stringSplitImpl:MN,stringToHashBucketFastImpl:BN,subImpl:LN,tileImpl:VN,topKImpl:GN,transposeImpl:ru,uniqueImpl:zN}=bb;function Ib(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function ue(r,t){return t===1?[r]:Ib(r,t)}function WN(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Jf=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=zt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=ue("rc",this.rank),o=It(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Qu=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${KK(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Vu():Lu(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function KK(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?zS(["r","c","d"],"inputShape"):So(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var td=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,o){let n=HN(e,o),s=KN(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=UN(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].pop();return this.usedTextures[s].push(p),p}let i;return n===Re.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===Re.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===Re.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===Re.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===Re.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=HN(o,n),a=KN(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=UN(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),p=F().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let u=this.usedTextures[a],c=u&&u.indexOf(t);if(c==null||c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");u[c]=u[u.length-1],u.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function qK(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function UN(r,t,e,o,n){let s=jK(t,o),a;if(n){let[p,u]=Es(r[0],r[1]);a=p*u}else{let[p,u]=Up(r[0],r[1]);a=p*u}let i=qK(e,s);return a*i}function jK(r,t){switch(r){case Re.PACKED_2X2_FLOAT32:return zy(t);case Re.PACKED_2X2_FLOAT16:return Wy(t);case Re.UNPACKED_FLOAT32:return Ly(t);case Re.UNPACKED_FLOAT16:return Vy(t);case Re.PACKED_4X1_UNSIGNED_BYTE:return Gy(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function XK(r){return F().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?Re.PACKED_2X2_FLOAT32:Re.UNPACKED_FLOAT32:r?Re.PACKED_2X2_FLOAT16:Re.UNPACKED_FLOAT16}function HN(r,t){if(r===Le.UPLOAD)return Re.PACKED_2X2_FLOAT32;if(r===Le.RENDER||r==null)return XK(t);if(r===Le.DOWNLOAD||r===Le.PIXELS)return Re.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function KN(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var Fe=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},we="if (isnan(x)) return x;",qN="return x;",wb="return abs(x);";var jN="return (x >= 0.0) ? x : (exp(x) - 1.0);",XN=we+`
  return (x < 0.0) ? 0.0 : x;
`,YN=we+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,_s="return x;",ZN="return 1.0 / (1.0 + exp(-1.0 * x));";var JN="return x;",tT=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,eT=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,rT=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,oT="return 1.0 / (1.0 + exp(-1.0 * x));",hr=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var ed=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let e=t.length,o=ue("rc",e),n=It(e),s=WN(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var ZK=De.whereImpl,QK=1e-7,JK=1e-4,rd={};function tq(r){return r in rd||(rd[r]={}),rd[r]}var eq=F().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),rq=600;function oq(){return F().global.screen==null?1024:F().global.screen.height*F().global.screen.width*window.devicePixelRatio*rq/1024/1024}var Kl=class r extends Pr{nextDataId(){return r.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!F().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Ku)e=t;else{let o=Nr(F().getNumber("WEBGL_VERSION"),t);e=new Ku(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Nr(F().getNumber("WEBGL_VERSION"));e=new Ku(o),this.binaryCache=tq(F().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new td(this.gpgpu),this.numMBBeforeWarning=oq(),this.texData=new Ao(this,lr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,o,n,s,a){let i=this.makeTensorInfo(e,o),p=this.texData.get(i.dataId);p.isPacked=!1,p.texture={texture:t,texShape:[n,s]},p.texShape=[n,s];let u=Vl(e),c=new Gl(u,!1,a),l=this.runWebGLProgram(c,[i],o,[[n,s]]);return l.shape=e,p.texture=null,this.disposeIntermediateTensorInfo(i),l.dataId}write(t,e,o){if((F().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||F().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:Le.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(F().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:Le.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:p}=e;if(a!=null){let m;p?m=new hr(i,_s):m=new Fe(i,_s);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let u=this.activeTimers!=null,c;u&&(c=y.now());let l;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);l=S.mergeRealAndImagArrays(m,f)}else l=this.getValuesFromTexture(t);return u&&(this.downloadWaitMs+=y.now()-c),this.convertAndCacheOnCPU(t,l)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(h=>d.push(h))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:p}=e;if(s!=null){let d;p?d=new hr(n,_s):d=new Fe(n,_s);let h=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(o!=null)return this.convertAndCacheOnCPU(t);if(F().getBool("DEBUG")&&!F().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&F().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let u=null,c;if(a!=="complex64"&&F().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(t);let d=this.texData.get(c.dataId);u=this.gpgpu.createBufferFromTexture(d.texture.texture,...Pl(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let l;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),h=d[0],g=d[1];l=S.mergeRealAndImagArrays(h,g)}else if(u==null)l=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);l=this.gpgpu.downloadFloat32MatrixFromBuffer(u,d)}if(c!=null&&this.disposeIntermediateTensorInfo(c),u!=null){let d=this.gpgpu.gl;st(d,()=>d.deleteBuffer(u))}let m=this.convertAndCacheOnCPU(t,l),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&lr().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:p,texture:u}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new hr(s,_s):f=new Fe(s,_s);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),h=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),h}if(u==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(t,e.customTexShape),l=lr().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:l},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return at(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return at(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!CS(o))throw F().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(F().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Pl(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=F().getBool("WEBGL_PACK")&&n===!0,i=a?Vl(e):e,p=a?new Of(i):new Ff(i),u=this.runWebGLProgram(p,[{shape:i,dtype:o,dataId:t}],"float32"),c=this.texData.get(u.dataId),l=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(u),l}timerAvailable(){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=y.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);i.kernelMs=y.sum(p),i.getExtraProfileInfo=()=>p.map((u,c)=>({name:a[c],ms:u})).map(u=>`${u.name}: ${u.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(F().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),p=i&&i.origDataId||t,u=this.dataRefCount.get(p);u>1?this.dataRefCount.set(p,u-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let c=this.texData.get(t);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=eq){return F().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){S.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return ZK(t.shape,e)}packedUnaryOp(t,e,o){let n=new hr(t.shape,e),s=this.compileAndRun(n,[t],o);return lr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Zf(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(F().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,wb,t.dtype);let e=new Fe(t.shape,wb),o=this.compileAndRun(e,[t]);return lr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return lr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new ed(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Jf(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Ci(t.shape),...Si(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Ci(e),...Si(e)],a=new Qu(s,o),i=!0,p=[o],u=this.runWebGLProgram(a,[n],t.dtype,p,i);return{dataId:u.dataId,shape:e,dtype:u.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=Vl(s),p;n?p=new Rf(i):p=new Df(i);let u=!0,c=[e??Pl(i)],l=this.runWebGLProgram(p,[{shape:i,dtype:a,dataId:t}],a,c,u,e);return{dtype:a,shape:s,dataId:l.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),p=this.texData.get(i.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===wi.DENSE){let x=a??Pl(t.outputShape);p.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return p.values=y.getTypedArrayFromDType(i.dtype,0),i;let u=[],c=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=F().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),u.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!Hp(b.shape,x.shape)){let I=x,w=x.shape;x.shape=b.shape,x=this.packedReshape(x,w),u.push(x),b=this.texData.get(x.dataId),I.shape=w}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let l={shape:i.shape,texData:p,isUniform:!1},m=YS(t,c,l),f=this.getAndSaveBinary(m,()=>jS(this.gpgpu,t,c,l)),d=this.activeTimers!=null,h;d&&(h=this.startTimer()),F().get("ENGINE_COMPILE_ONLY")||XS(this.gpgpu,f,c,l,n),u.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(h=this.endTimer(h),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(h)}));let g=F().getNumber("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=y.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!F().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(F().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=wt(()=>{if(!F().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=F().getBool("DEBUG");F().set("DEBUG",!1);let e=this.abs(dt(1e-8)).dataSync()[0];if(F().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?QK:JK}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:p}=e;if(a!=null)return;let u=this.activeTimers!=null,c;u&&(c=y.now());let l=e.texShape;if(l==null&&(l=OS(o,p),e.texShape=l),s!=null){let m=Vl(o),f,d=l[1],h=l[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!g)&&([d,h]=Es(l[0],l[1])),p?f=new Pf(m,g):f=new Gl(m,g);let x=g?[h,d]:l,b=this.makeTensorInfo(x,n),I=this.texData.get(b.dataId);g?I.usage=Le.PIXELS:I.usage=Le.UPLOAD,I.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,h,s);let w=[[h,d]],$=this.runWebGLProgram(f,[b],n,w,!0),A=this.texData.get($.dataId);e.texShape=A.texShape,e.isPacked=A.isPacked,e.usage=A.usage,F().get("ENGINE_COMPILE_ONLY")?this.disposeData($.dataId):(e.texture=A.texture,e.values=null,this.texData.delete($.dataId)),this.disposeIntermediateTensorInfo(b),u&&(this.uploadWaitMs+=y.now()-c)}else{let m=this.acquireTexture(l,i,n,p);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return e!=null&&(o.values=nq(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await nf(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(Fy(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:a,outShapeStridesLocation:i,outTexShapeLocation:p}=By(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=a,t.outShapeStridesLocation=i,t.outTexShapeLocation=p}}createTensorFromGPUData(t,e,o){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:a,channels:i}=t,p=lr().backend;if(!p.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let u=p.writeTexture(n,e,o,s,a,i);return lr().makeTensorFromDataId(u,e,o,p)}};Kl.nextDataId=0;function nq(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}Va.isBrowser()&&Pp("webgl",()=>new Kl,2);var Ju=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var gr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=S.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=zt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var kr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Tr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=S.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=zt(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${It(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=ue("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function ce(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var nT={kernelName:no,backendName:"webgl",kernelFunc:ce};function xr(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=ce({inputs:{x:o},backend:e}),p=ce({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:p},s}var sT={kernelName:Mi,backendName:"webgl",kernelFunc:xr};var Cb="return (a < 0.) ? b * a : a;",Sb=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function sq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(Sb,n.shape,a.shape):new gr(Cb,n.shape,a.shape),p=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var aT={kernelName:xn,backendName:"webgl",kernelFunc:sq};var vb="return (a < 0.) ? b * a : a;",Nb=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function aq(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(Nb,o.shape,n.shape):new gr(vb,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var iT={kernelName:Bn,backendName:"webgl",kernelFunc:aq};var Yr="if (isnan(x)) return x;";function ut({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,p=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let l=i.texData.get(a.dataId),m=e(l.values,p);return i.makeTensorInfo(a.shape,p,m)}let u=F().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,c;return u?c=new hr(a.shape,t):c=new Fe(a.shape,r),i.runWebGLProgram(c,[a],p)}}function Gt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:p,b:u}=a,c=i;if(o&&p.dtype==="complex64"){let d=c.texData.get(p.dataId),h=c.texData.get(u.dataId),[g,x]=[[d.complexTensorInfos.real,h.complexTensorInfos.real],[d.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(I=>{let[w,T]=I,$={dataId:w.dataId,dtype:w.dtype,shape:p.shape},A={dataId:T.dataId,dtype:T.dtype,shape:u.shape},D=new gr(r,p.shape,u.shape);return c.runWebGLProgram(D,[$,A],me(w.dtype,T.dtype))}),b=xr({inputs:{real:g,imag:x},backend:c});return c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(x),b}let l=s||me(p.dtype,u.dtype);if((p.dtype==="string"||u.dtype==="string"||c.shouldExecuteOnCPU([p,u]))&&n!=null){let d=c.texData.get(p.dataId).values,h=c.texData.get(u.dataId).values,g=p.dtype==="string"?S.fromUint8ToStringArray(d):d,x=p.dtype==="string"?S.fromUint8ToStringArray(h):h,[b,I]=n(p.shape,u.shape,g,x,l),w=c.makeTensorInfo(I,l),T=c.texData.get(w.dataId);return T.values=b,w}let m=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new Tr(t,p.shape,u.shape,e):f=new gr(r,p.shape,u.shape),c.runWebGLProgram(f,[p,u],l)}}function Ua(r,t=!1){if(r==="linear")return t?JN:qN;if(r==="relu")return t?eT:XN;if(r==="elu")return t?tT:jN;if(r==="relu6")return t?rT:YN;if(r==="prelu")return t?Nb:vb;if(r==="leakyrelu")return t?Sb:Cb;if(r==="sigmoid")return t?oT:ZN;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var tc=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,p=!1,u=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=zt(this.outputShape.length);let c=n?t[1]:t[2],l=Math.ceil(c/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";i&&(p?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:u?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:g=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),u&&this.variableNames.push("leakyreluAlpha");let I="rc.x",w="rc.x";t[0]<e[0]?I=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(w=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${l}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${I};
        int batchB = ${w};
        for (int i = 0; i < ${l}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${h[0]});
          result += (${d[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var Tb={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},ql=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=S.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var pT="return a * b;";function jl(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=S.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),u=new ql(Tb.REAL,o.shape,n.shape),c=new ql(Tb.IMAG,o.shape,n.shape),l=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:n.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(u,l,"float32"),f=e.runWebGLProgram(c,l,"float32"),d=xr({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),[u,c]=bN(o.shape,n.shape,i.values,p.values,s),l=e.makeTensorInfo(c,s),m=e.texData.get(l.dataId);return m.values=u,l}let a;return F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new Tr(pT,o.shape,n.shape):a=new gr(pT,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var uT={kernelName:_n,backendName:"webgl",kernelFunc:jl};function cT(r,t,e){let o=[Ci(r.shape),...Si(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Ci(t),...Si(t)],a=new Qu(s,o),i=!0,p=[o],u=e.runWebGLProgram(a,[n],r.dtype,p,i);return{dataId:u.dataId,shape:t,dtype:u.dtype}}function j(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),p=y.inferFromImplicitShape(s,i),u=y.sizeFromShape(p);y.assert(i===u,()=>`The new shape (${p}) has ${u} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let c=a.texData.get(n.dataId);return c.isPacked&&!Hp(n.shape,p)&&!(c.texture!==null&&Hp(c.shape,p))?cT(n,p,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:p,dtype:n.dtype})}var lT={kernelName:ua,backendName:"webgl",kernelFunc:j};var Xl=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,p=o%4,u="sumValue += dot(values, ones);";if(e!=null){let l=1/e;u=`sumValue += dot(values * ${y.isInt(l)?l.toPrecision(2):l}, ones);`}let c="";s%o>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${u}
        }

        int inIdx = inOffset + ${i};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${u}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${u}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${u}
        }
        setOutput(sumValue);
      }
    `}};var od=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",p="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",p="min"):e==="max"&&(i="-1.0 / 1e-20",p="max");let u=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?u="sumValue":e==="prod"?u="prodValue":e==="all"?u="allValue":e==="any"&&(u="anyValue");let c=Math.floor(o/4)*4,l=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${l===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${l===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${l===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${u});
      }
    `}};function pq(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=S.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Er(r,t,e,o){let n=pq(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:p,outSize:u}=n[a],c,l;e==="mean"?c=a===0?new Xl({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:u},i):new Xl({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:u}):c=new od({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:u},e),l=s,s=o.runWebGLProgram(c,[s],t),l.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(l)}return s}var nd=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=It(this.rank),s=uq(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function uq(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var sd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let c=0;c<o.length;c++)o[c]=t[e[c]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=It(this.rank),s=Ib("rc",this.rank),a=new Array(this.rank);for(let c=0;c<e.length;c++)a[e[c]]=s[c];let i=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${o[this.rank-1]}`,u=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${u};
      if(${p}) {
        result[1] = ${u};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${u};
        if(${p}) {
          result[3] = ${u};
        }
      }
      setOutput(result);
    }
    `}};function vi(r,t,e){let o=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new sd(r.shape,t):new nd(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function mT(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,p=S.getAxesPermutation(i,s),u=p!=null,c=r;u&&(c=vi(r,p,o),i=S.getInnerMostAxes(i.length,s)),S.assertAxesAreInnerMostDims("sum",i,s);let[l,m]=S.computeOutAndReduceShapes(c.shape,i),f=l;e&&(f=S.expandShapeToKeepDim(l,a));let d=y.sizeFromShape(m),g=y.sizeFromShape(r.shape)/d,x=j({inputs:{x:c},attrs:{shape:[g,d]},backend:o}),b=ii(r.dtype),I=Er(x,b,"sum",o),w=j({inputs:{x:I},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(I),u&&o.disposeIntermediateTensorInfo(c),w}function ou(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return mT(n,s,a,e)}var fT={kernelName:"Sum",backendName:"webgl",kernelFunc:ou};function Zt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,p=new Array(i);for(let c=0;c<p.length;c++)p[c]=n.shape[s[c]];let u;if(a.shouldExecuteOnCPU([n])){let l=a.texData.get(n.dataId).values,m=ru(l,n.shape,n.dtype,s,p);u=a.makeTensorInfo(p,n.dtype);let f=a.texData.get(u.dataId);f.values=m}else u=vi(n,s,a);return u}var dT={kernelName:Br,backendName:"webgl",kernelFunc:Zt};var kb=1e3;function nu({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:p=null}){let u=r.shape.length,c=t.shape.length,l=e?r.shape[u-2]:r.shape[u-1],m=o?t.shape[c-1]:t.shape[c-2],f=e?r.shape[u-1]:r.shape[u-2],d=o?t.shape[c-2]:t.shape[c-1],h=r.shape.slice(0,-2),g=t.shape.slice(0,-2),x=y.sizeFromShape(h),b=y.sizeFromShape(g),w=pr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(l===m,()=>`Error in matMul: inner shapes (${l}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let T=e?[x,l,f]:[x,f,l],$=o?[b,d,m]:[b,m,d],A=j({inputs:{x:r},backend:n,attrs:{shape:T}}),D=j({inputs:{x:t},backend:n,attrs:{shape:$}}),R=[A,D],O=Math.max(x,b),P=e?A.shape[1]:A.shape[2],B=s!=null,L=a!=null,G=p==="leakyrelu",V=p!=null?Ua(p,!0):null,U=B||L||G||V!=null,K;if((f===1||d===1)&&P>kb&&U===!1){let q=A,X=D;e&&(q=Zt({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),R.push(q)),o&&(X=Zt({inputs:{x:D},backend:n,attrs:{perm:[0,2,1]}}),R.push(X));let Q=d!==1,tt=d===1,Y=q;Q&&(Y=j({inputs:{x:q},backend:n,attrs:{shape:[O,P,1]}}),R.push(Y));let rt=d===1?2:1,et=X;tt&&(et=j({inputs:{x:X},backend:n,attrs:{shape:[O,1,P]}}),R.push(et));let nt=jl({inputs:{a:Y,b:et},backend:n});K=ou({inputs:{x:nt},backend:n,attrs:{axis:rt,keepDims:!0}}),R.push(nt)}else{let q=me(r.dtype,t.dtype),X=new tc(T,$,[O,f,d],e,o,B,V,L,G),Q=[A,D];if(s!=null&&Q.push(s),L&&Q.push(a),G){let tt=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));Q.push(tt),R.push(tt)}K=n.runWebGLProgram(X,Q,q)}let W=j({inputs:{x:K},backend:n,attrs:{shape:w}});R.push(K);for(let q of R)n.disposeIntermediateTensorInfo(q);return W}function cq(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:u,activation:c,leakyreluAlpha:l}=o;return nu({a:n,b:s,transposeA:p,transposeB:u,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:l,activation:c})}var hT={kernelName:ao,backendName:"webgl",kernelFunc:cq};var gT="return abs(x);";function lq(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=Zf(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return F().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new hr(o.shape,gT):n=new Fe(o.shape,gT),e.runWebGLProgram(n,[o],o.dtype)}var xT={kernelName:"Abs",backendName:"webgl",kernelFunc:lq};var mq=we+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,fq=ut({opSnippet:mq}),yT={kernelName:Ro,backendName:"webgl",kernelFunc:fq};var dq=we+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,hq=ut({opSnippet:dq}),bT={kernelName:Fo,backendName:"webgl",kernelFunc:hq};var IT="return a + b;",gq=Gt({opSnippet:IT,packedOpSnippet:IT,supportsComplex:!0,cpuKernelImpl:Qv}),wT={kernelName:"Add",backendName:"webgl",kernelFunc:gq};var ad=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var id=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function pd(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return ce({inputs:{x:o[0]},backend:e});if(o.length>F().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(o.length/2),u=pd({inputs:o.slice(0,p),backend:e}),c=pd({inputs:o.slice(p),backend:e});return pd({inputs:[u,c],backend:e})}let n=o.map(p=>p.dtype).reduce((p,u)=>me(p,u)),s=o.map(p=>p.shape),i=F().getBool("WEBGL_PACK")?new id(o[0].shape,s):new ad(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var CT={kernelName:Oo,backendName:"webgl",kernelFunc:pd};function xq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=S.getAxesPermutation(u,i),l=n;c!=null&&(l=Zt({inputs:{x:n},backend:e,attrs:{perm:c}}),u=S.getInnerMostAxes(u.length,i)),S.assertAxesAreInnerMostDims("all",u,i);let[m,f]=S.computeOutAndReduceShapes(l.shape,u),d=y.sizeFromShape(f),h=j({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),g=Er(h,h.dtype,"all",e),x;if(a){let b=S.expandShapeToKeepDim(m,p);x=j({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=j({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(l),x}var ST={kernelName:"All",backendName:"webgl",kernelFunc:xq};function yq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=S.getAxesPermutation(u,i),l=n;c!=null&&(l=Zt({inputs:{x:n},backend:e,attrs:{perm:c}}),u=S.getInnerMostAxes(u.length,i)),S.assertAxesAreInnerMostDims("any",u,i);let[m,f]=S.computeOutAndReduceShapes(l.shape,u),d=y.sizeFromShape(f),h=j({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),g=Er(h,h.dtype,"any",e),x;if(a){let b=S.expandShapeToKeepDim(m,p);x=j({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=j({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(l),x}var vT={kernelName:"Any",backendName:"webgl",kernelFunc:yq};var ud=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",p=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var cd=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,p=i.length,u=It(p),c=ue("coords",p),l,m;if(a===1){m=p+1;let D=It(m);l=`
        ${D} sourceLocR = ${D}(${c.join()}, 0);
        ++${c[p-1]};
        ${D} sourceLocG = ${D}(${c.join()}, 0);
        ++${c[p-2]};
        ${D} sourceLocA = ${D}(${c.join()}, 0);
        --${c[p-1]};
        ${D} sourceLocB = ${D}(${c.join()}, 0);
        --${c[p-2]};`}else m=p,l=`
        ${u} sourceLocR = coords;
        ++${c[p-1]};
        ${u} sourceLocG = coords;
        ++${c[p-2]};
        ${u} sourceLocA = coords;
        --${c[p-1]};
        ${u} sourceLocB = coords;
        --${c[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],h=f.map(D=>"int "+D),g=ue("sourceLocR",m-1).concat("inIdx.r"),x=ue("sourceLocG",m-1).concat("inIdx.g"),b=ue("sourceLocB",m-1).concat("inIdx.b"),I=ue("sourceLocA",m-1).concat("inIdx.a"),w=o==="max"?"greaterThan":"lessThan",T=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${I.join()})));`,$=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${I.join()}) : 0.)`,A=n?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${A}
      void main() {
        ${u} coords = getOutputCoords();
        bool hasNextCol = ${c[p-1]} < ${i[p-1]-1};
        bool hasNextRow = ${c[p-2]} < ${i[p-2]-1};
        ${l}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${$};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${T}
          vec4 candidate = ${$};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${w}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function NT(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=S.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},p=new ud(i,e,o==null),u=[t];o!=null&&u.push(o);let c=r.runWebGLProgram(p,u,"int32");if(c.shape[1]===1)return c;let l=NT(r,t,e,c);return r.disposeIntermediateTensorInfo(c),l}function TT(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=S.computeOptimalWindowSize(s),i=new cd(n,a,e,o==null),p=o==null?[t]:[t,o],u=r.runWebGLProgram(i,p,"int32");if(u.shape.length===t.shape.length){let c=TT(r,t,e,u);return r.disposeIntermediateTensorInfo(u),c}return u}function ld(r,t,e,o){let n=[e];if(S.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!F().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,p=t;i&&(p=r.unpackTensor(t),s.push(p));let[u,c]=S.computeOutAndReduceShapes(p.shape,n),l=y.sizeFromShape(c),m=j({inputs:{x:p},backend:r,attrs:{shape:[-1,l]}});s.push(m);let f=NT(r,m,o);s.push(f);let d=j({inputs:{x:f},backend:r,attrs:{shape:u}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),d}return TT(r,t,o)}function bq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=S.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=Zt({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=S.getInnerMostAxes(a.length,p.shape.length)),S.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let c=ld(e,p,a[0],"max");return u.forEach(l=>e.disposeIntermediateTensorInfo(l)),c}var kT={kernelName:Ms,backendName:"webgl",kernelFunc:bq};function Iq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=S.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=Zt({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=S.getInnerMostAxes(a.length,p.shape.length)),S.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let c=ld(e,p,a[0],"min");return u.forEach(l=>e.disposeIntermediateTensorInfo(l)),c}var ET={kernelName:Bs,backendName:"webgl",kernelFunc:Iq};var wq=we+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,Cq=ut({opSnippet:wq}),$T={kernelName:Po,backendName:"webgl",kernelFunc:Cq};var Sq=we+"return log(x + sqrt(x * x + 1.0));",vq=ut({opSnippet:Sq}),AT={kernelName:Mo,backendName:"webgl",kernelFunc:vq};var Nq=we+`
  return atan(x);
`,Tq=ut({opSnippet:Nq}),_T={kernelName:Bo,backendName:"webgl",kernelFunc:Tq};var kq=Ju+`
  return atan(a, b);
`,Eq=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+kr+`
  return result;
`,$q=Gt({opSnippet:kq,packedOpSnippet:Eq}),DT={kernelName:Vo,backendName:"webgl",kernelFunc:$q};var Aq=we+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,_q=ut({opSnippet:Aq}),RT={kernelName:Lo,backendName:"webgl",kernelFunc:_q};var No=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,p=t.strideWidth,u=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let h=e==="avg",g=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(h||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${p});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${l};
              wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?g:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let I="max",w=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(w="avgValue / max(count, 1.0)");let T=Math.floor(a/4)*4,$=a%4,A=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${I}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${p});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${l};
            wR += ${u}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${T}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${A}
          }

          int xC = xCCorner + ${T};
          if (${$===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${$===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${$===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${A}
          }
        }
        setOutput(${w});
      }
    `}},Ni=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,p=t.strideHeight,u=t.strideWidth,c=t.dilationDepth,l=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,h=t.effectiveFilterWidth,g=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let I=e==="avg",w="0.0";if(I||(w="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${p}, ${u});
        const ivec3 pads = ivec3(${g}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${l}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let T="max",$=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&($="avgValue / max(count, 1.0)");let A=Math.floor(a/4)*4,D=a%4,R=`
      if (${I}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${T}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${p}, ${u});
      const ivec3 pads = ivec3(${g}, ${x}, ${b});
      const float initializationValue = ${w};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${w});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${A}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${R}
            }

            int xC = xCCorner + ${A};
            if (${D===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${R}
            } else if (${D===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${R}
            } else if (${D===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${R}
            }
          }
        }
        setOutput(${$});
      }
    `}};function Dq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;$s(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(S.eitherStridesOrDilationsAreOne(a,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=S.computePool2DInfo(n.shape,s,a,u,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return ce({inputs:{x:n},backend:e});let l=new No(c,"avg",!1);return e.runWebGLProgram(l,[n],"float32")}var FT={kernelName:Go,backendName:"webgl",kernelFunc:Dq};function Rq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o,c=[1,1,1],l=S.computePool3DInfo(n.shape,s,a,c,i,p,u),m=new Ni(l,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var OT={kernelName:Ls,backendName:"webgl",kernelFunc:Rq};var md=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterHeight,u=t.effectiveFilterWidth,c=p-1-t.padInfo.top,l=u-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${l});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${u};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},fd=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,u=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=l-1-t.padInfo.front,h=m-1-t.padInfo.top,g=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${u}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function Fq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:u,dimRoundingMode:c}=o,l=[1,1,1],m=S.computePool3DInfo(a.shape,i,p,l,u,c),f=new fd(m);return e.runWebGLProgram(f,[n],a.dtype)}var PT={kernelName:Pi,backendName:"webgl",kernelFunc:Fq};function Oq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;$s([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:u}=o,c=S.computePool2DInfo(a.shape,i,p,1,u),l=new md(c);return e.runWebGLProgram(l,[n],a.dtype)}var MT={kernelName:Oi,backendName:"webgl",kernelFunc:Oq};function Pq(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return nu({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var BT={kernelName:zo,backendName:"webgl",kernelFunc:Pq};var dd=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],S.assertAndGetBroadcastShape(t,e),S.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(S.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="1.0";s!=null&&(S.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var hd=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],S.assertAndGetBroadcastShape(t,e),S.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(S.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(S.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var Mq=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let u=[o,n,s],c=null;a!=null&&(c=a.shape,u.push(a));let l=null;i!=null&&(l=i.shape,u.push(i));let m=F().getBool("WEBGL_PACK_NORMALIZATION")?new hd(o.shape,n.shape,s.shape,c,l,p):new dd(o.shape,n.shape,s.shape,c,l,p);return t.runWebGLProgram(m,u,u[0].dtype)},LT={kernelName:cn,backendName:"webgl",kernelFunc:Mq};var gd=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=It(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=Bq(this.rank),n,s=t.map((a,i)=>`sourceLoc.${Eb[i]} = start[${i}] + coords.${Eb[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},Eb=["x","y","z","w","u","v"];function Bq(r){if(r===1)return"sourceLoc";if(r<=6)return Eb.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var xd=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=It(this.rank),o=ue("coords",this.rank),n=ue("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,u=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((c,l)=>`start[${l}]`).join()});`:t.map((c,l)=>`${n[l]} = ${o[l]} + start[${l}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${u}
        vec4 result = vec4(0.);
        ${i}
        ${p}
        setOutput(result);
      }
    `}};function Lq(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=Yt.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let p=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,p+1),s}function To(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,p]=Yt.parseSliceParams(n,s,a);if(Yt.assertParamsValid(n,i,p),y.sizeFromShape(p)===0)return e.makeTensorInfo(p,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let l=e.texData.get(n.dataId),m=AN(l.values,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,m)}let{isPacked:u}=e.texData.get(n.dataId),c=Yt.isSliceContinous(n.shape,i,p);if(u||!c){let l=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new xd(p):new gd(p),m=[i];return e.runWebGLProgram(l,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),Lq(n,i,p,e)}var VT={kernelName:la,backendName:"webgl",kernelFunc:To};var Vq=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,I)=>b*I),p=S.getReshaped(n.shape,s,i),u=S.getPermuted(p.length,s.length),c=S.getReshapedPermuted(n.shape,s,i),l=S.getSliceBeginCoords(a,s.length),m=S.getSliceSize(c,a,s.length),f=[],d=j({inputs:{x:n},backend:e,attrs:{shape:p}}),h=Zt({inputs:{x:d},backend:e,attrs:{perm:u}}),g=j({inputs:{x:h},backend:e,attrs:{shape:c}}),x=To({inputs:{x:g},backend:e,attrs:{begin:l,size:m}});return f.push(d),f.push(h),f.push(g),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},GT={kernelName:Vs,backendName:"webgl",kernelFunc:Vq};function Gq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),p=e.readSync(s.dataId),u=Yf(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}var zT={kernelName:Wo,backendName:"webgl",kernelFunc:Gq};var zq=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,Wq=`
  return float(int(a.r) & int(b.r));
`;function Uq(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS"),a=F().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([o,n])||a===1){let p=e.texData.get(o.dataId).values,u=e.texData.get(n.dataId).values,[c,l]=tN(o.shape,n.shape,p,u,o.dtype),m=e.makeTensorInfo(l,o.dtype),f=e.texData.get(m.dataId);return f.values=c,m}let i;return s?i=new Tr(zq,o.shape,n.shape,!1):i=new gr(Wq,o.shape,n.shape),e.runWebGLProgram(i,[o,n],o.dtype)}var WT={kernelName:Uo,backendName:"webgl",kernelFunc:Uq};function Hq(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=S.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var UT={kernelName:Gs,backendName:"webgl",kernelFunc:Hq};var Kq="return float(a != b);",$b=Gt({opSnippet:Kq,cpuKernelImpl:wN,dtype:"bool"}),HT={kernelName:Dn,backendName:"webgl",kernelFunc:$b};function Ha(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return ce({inputs:{x:n.complexTensorInfos.real},backend:e})}var KT={kernelName:Qi,backendName:"webgl",kernelFunc:Ha};var qq="return float(int(x));";function qT(r,t){let e=new Fe(r.shape,qq),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Ab(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return ce({inputs:{x:n},backend:e});let a=cr(n.shape),i=Ab({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),p=xr({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),p}if(n.dtype==="complex64"){let a=Ha({inputs:{input:n},backend:e}),i=Ab({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=ce({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,p,u]=eN(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,u)}if(s==="int32")return qT(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),p=$b({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var jT={kernelName:ro,backendName:"webgl",kernelFunc:Ab};var XT="return ceil(x);",jq=ut({opSnippet:XT,packedOpSnippet:XT,cpuKernelImpl:rN}),YT={kernelName:Ho,backendName:"webgl",kernelFunc:jq};var yd=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var bd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function Xq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;F().getBool("WEBGL_PACK_CLIP")?i=new bd(n.shape):i=new yd(n.shape);let p=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,p)}var ZT={kernelName:oo,backendName:"webgl",kernelFunc:Xq};var Id=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function QT(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function Yq(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new Id(o.shape),a=[QT(o,n.complexTensorInfos.real),QT(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var JT={kernelName:Bi,backendName:"webgl",kernelFunc:Yq};var wd=class{constructor(t){this.outputShape=[],this.outputShape=S.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var Sd=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=S.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=It(n),a=ue("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((h,g)=>`T${g}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let h=1;h<p.length;h++)p[h]=p[h-1]+t[h][e];let u=i[e],c=i.slice(-2),l=i.join(),m=`if (${u} < ${p[0]}) {
        return getChannel(
            getT0(${l}), vec2(${c.join()}));
        }`;for(let h=1;h<p.length;h++){let g=p[h-1];m+=`
        if (${u} < ${p[h]}  && ${u} >= ${p[h-1]}) {
          return getChannel(
            getT${h}(${Cd(i,u,g)}),
            vec2(${Cd(c,u,g)}));
        }`}let f=p.length,d=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${Cd(i,u,d)}),
          vec2(${Cd(c,u,d)}));`,this.userCode=`
      float getValue(${i.map(h=>"int "+h)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Cd(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function su(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return ce({inputs:{x:n.complexTensorInfos.imag},backend:e})}var tk={kernelName:Ki,backendName:"webgl",kernelFunc:su};function ec(r,t,e){let o=r[0].dtype;if(o==="complex64"){let f=r.map(b=>Ha({inputs:{input:b},backend:e})),d=r.map(b=>su({inputs:{input:b},backend:e})),h=ec(f,t,e),g=ec(d,t,e),x=xr({inputs:{real:h,imag:g},backend:e});return f.forEach(b=>e.disposeIntermediateTensorInfo(b)),d.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),x}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let f=r.map(w=>{let $=[-1,y.sizeFromShape(w.shape.slice(t))];return j({inputs:{x:w},backend:e,attrs:{shape:$}})}),d=f.map(w=>({vals:e.readSync(w.dataId),shape:w.shape})),h=S.computeOutShape(f.map(w=>w.shape),1),g=f[0].shape[0]===1,x=oN(d,h,o,g),b=S.computeOutShape(r.map(w=>w.shape),t),I=e.makeTensorInfo(b,o,x);return f.forEach(w=>e.disposeIntermediateTensorInfo(w)),I}let s=r.filter(f=>y.sizeFromShape(f.shape)>0),a=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=a?new Fe(r[0].shape,_s):new hr(r[0].shape,_s);return e.runWebGLProgram(f,r,o)}let i=F().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>i){let f=[];for(let h=0;h<s.length;h+=i){let g=s.slice(h,h+i);f.push(ec(g,t,e))}let d=ec(f,t,e);for(let h of f)e.disposeIntermediateTensorInfo(h);return d}if(a){let f=new Sd(s.map(d=>d.shape),t);return e.runWebGLProgram(f,s,o)}let{tensors2D:p,outShape:u}=Zq(s,t,e),c=new wd(p.map(f=>f.shape)),l=e.runWebGLProgram(c,p,o);p.forEach(f=>e.disposeIntermediateTensorInfo(f));let m=j({inputs:{x:l},attrs:{shape:u},backend:e});return e.disposeIntermediateTensorInfo(l),m}function Zq(r,t,e){let o=S.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>j({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function _b(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(u=>u.shape);S.assertParamsConsistent(a,s);let i=S.computeOutShape(t.map(u=>u.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(u=>y.sizeFromShape(u.shape)>0);return p.length===1?ce({inputs:{x:p[0]},backend:e}):ec(p,s,e)}var ek={kernelName:zs,backendName:"webgl",kernelFunc:_b};var rc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,p=t.strideHeight,u=t.strideWidth,c=t.dilationHeight,l=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4,g=t.dataFormat==="channelsLast",x=g?1:2,b=g?2:3,I=g?3:1,w="",T="";o&&(n?w=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?w=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:w=`
          float activation(float x) {
            ${o}
          }
        `,T="result = activation(result);");let $=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${w}

      const ivec2 strides = ivec2(${p}, ${u});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${I}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${l};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${$}
        ${T}
        setOutput(result);
      }
    `}},vd=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,u=t.dilationHeight,c=t.dilationWidth,l=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${l}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${u};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var oc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=zt(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,p=t.dilationWidth,u=t.filterHeight,c=t.filterWidth,l=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<c;g++)m+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;m+=`
     for (int r = 0; r < ${u}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let g=0;g<c;g++)m+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(l+1)/2;g++){let x=g*2;if(m+=`
           xC = xCCorner + ${x*p};
           `,i===1){if(x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,p===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<c)){let b=a%2===0?y.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<c&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<c&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<c&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${d}
         setOutput(result);
       }
     `}};var Nd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=zt(this.outputShape.length);let{dataFormat:o}=e,n=ee(),s=o==="channelsLast",a=s?1:2,i=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,u="";for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)u+=`
          blockIndex = rc.z + ${l};
          pos = rc.y + ${c};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+l}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+l}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${u}

        ${n.output} = result;
      }
    `}};function Td(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function kd({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let p=r.shape,u=o.texData.get(r.dataId),c=e.inChannels,l=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,h=!1,g,x=[];if(s!=null){let w=Td(s.shape,f);w!=null&&(s=j({inputs:{x:s},backend:o,attrs:{shape:w}}),x.push(s))}if(n!=null){let w=Td(n.shape,f);w!=null&&(n=j({inputs:{x:n},backend:o,attrs:{shape:w}}),x.push(n))}if(!((l===1||m===1)&&c>kb)&&u.isPacked&&f&&u.texture!=null&&p[2]%2!==0&&y.arraysEqual(u.shape.slice(-3),p.slice(-3))){let w=p[0]*p[1]*(p[2]+1),T={dataId:r.dataId,shape:[1,w,e.inChannels],dtype:r.dtype},$=u.shape;u.shape=u.shape.slice(),u.shape[u.shape.length-2]++,y.assert(Hp(u.shape,T.shape),()=>`packed reshape ${u.shape} to ${T.shape} isn't free`);let A=j({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(A);let D=nu({a:T,b:A,backend:o,transposeA:d,transposeB:h,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),R=o.texData.get(D.dataId);y.assert(R.isPacked,()=>"batchMatMul result is expected to be packed"),u.shape=$,R.shape=e.outShape,g=ce({inputs:{x:D},backend:o}),g.shape=e.outShape,x.push(D)}else{let w=e.outHeight*e.outWidth,T=j({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,w,e.inChannels]:[e.batchSize,e.inChannels,w]}}),$=j({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),A=nu({a:f?T:$,b:f?$:T,transposeA:!f,transposeB:h,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});g=j({inputs:{x:A},backend:o,attrs:{shape:e.outShape}}),x.push(T),x.push($),x.push(A)}for(let w of x)o.disposeIntermediateTensorInfo(w);return g}function Ed({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:p,filterHeight:u,inChannels:c,outWidth:l,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",h=p*u*c,g=m*l,x=[e.batchSize,h,g],b=!0,I=!1,w=[];if(s!=null){let W=Td(s.shape,d);W!=null&&(s=j({inputs:{x:s},backend:o,attrs:{shape:W}}),w.push(s))}if(n!=null){let W=Td(n.shape,d);W!=null&&(n=j({inputs:{x:n},backend:o,attrs:{shape:W}}),w.push(n))}let T=j({inputs:{x:t},backend:o,attrs:{shape:[1,h,y.sizeFromShape(t.shape)/h]}});w.push(T);let $=new Nd(x,e),A=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],D=o.runWebGLProgram($,[r],"float32",A),R=j({inputs:{x:D},backend:o,attrs:{shape:x}});w.push(D),w.push(R);let O=n!=null,P=s!=null,B=i==="leakyrelu",L=i?Ua(i,!0):null,G=new tc(d?R.shape:T.shape,d?T.shape:R.shape,d?[e.batchSize,g,e.outChannels]:[e.batchSize,e.outChannels,g],b,I,O,L,P,B),V=d?[R,T]:[T,R];if(n&&V.push(n),P&&V.push(s),B){let W=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));V.push(W),w.push(W)}let U=o.runWebGLProgram(G,V,"float32"),K=j({inputs:{x:U},backend:o,attrs:{shape:e.outShape}});w.push(U);for(let W of w)o.disposeIntermediateTensorInfo(W);return K}function Qq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:u,dimRoundingMode:c}=o,l=S.convertConv2DDataFormat(p),m=S.computeConv2DInfo(n.shape,s.shape,a,u,i,c,!1,l),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=kd({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&l==="channelsLast"&&F().getBool("WEBGL_EXP_CONV")){let h=new oc(m),g=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(h,[n,s],"float32",g)}else if(F().getBool("WEBGL_CONV_IM2COL"))f=Ed({x:n,filter:s,convInfo:m,backend:e});else{let h=new rc(m);f=e.runWebGLProgram(h,[n,s],"float32")}let d=j({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var rk={kernelName:Ko,backendName:"webgl",kernelFunc:Qq};var $d=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${a?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Ad=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,p=o-1-t.padInfo.left,u=a?1:2,c=a?2:3,l=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${l}];

        ivec2 dyCorner = ivec2(coords[${u}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},_d=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Dd=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=e-1-t.padInfo.front,u=o-1-t.padInfo.top,c=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${u}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function Jq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:u,filterShape:c}=o,l=S.convertConv2DDataFormat(p),m=S.computeConv2DInfo(n.shape,c,a,1,i,u,!1,l),f=new $d(m);return e.runWebGLProgram(f,[n,s],"float32")}var ok={kernelName:Li,backendName:"webgl",kernelFunc:Jq};var Rd=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=zt(this.outputShape.length);let e=t.filterHeight,o=t.filterWidth,n=e-1-t.padInfo.top,s=o-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            int wCPerm = ${o} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function t6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:u,dimRoundingMode:c}=o,l=S.convertConv2DDataFormat(u),m=S.computeConv2DInfo(a,s.shape,i,1,p,c,!1,l);if(F().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&l==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new Rd(m);return e.runWebGLProgram(d,[n,s],"float32",f)}else{let f=new Ad(m);return e.runWebGLProgram(f,[n,s],"float32")}}var nk={kernelName:qo,backendName:"webgl",kernelFunc:t6};function e6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,u=S.computeConv3DInfo(n.shape,s.shape,a,p,i),c=new vd(u);return e.runWebGLProgram(c,[n,s],"float32")}var sk={kernelName:jo,backendName:"webgl",kernelFunc:e6};function r6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o,u=S.computeConv3DInfo(n.shape,p,a,1,i),c=new _d(u);return e.runWebGLProgram(c,[n,s],"float32")}var ak={kernelName:Za,backendName:"webgl",kernelFunc:r6};function o6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o,u=S.computeConv3DInfo(p,s.shape,i,1,a),c=new Dd(u);return e.runWebGLProgram(c,[n,s],"float32")}var ik={kernelName:Xo,backendName:"webgl",kernelFunc:o6};var n6=Yr+`
  return cos(x);
`,s6=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${kr}
  return result;
`,a6=ut({opSnippet:n6,packedOpSnippet:s6}),pk={kernelName:"Cos",backendName:"webgl",kernelFunc:a6};var i6=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,p6=ut({opSnippet:i6}),uk={kernelName:Yo,backendName:"webgl",kernelFunc:p6};var Fd=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,p,u]=t,[c]=e,[l,m]=o;this.outputShape=[c,l,m,u];let f=n==="bilinear"?1:0,[d,h]=[`${i-1}.0`,`${p-1}.0`],[g,x,b]=l>1?[`${(i-1)/(l-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[I,w,T]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${I});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${w};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${T};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var u6=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:u}=o,c=new Fd(n.shape,s.shape,i,p,u);return e.runWebGLProgram(c,[n,s,a],"float32")},ck={kernelName:Jo,backendName:"webgl",kernelFunc:u6};var au;(function(r){r.Prod="*",r.Sum="+"})(au||(au={}));var Yl=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===au.Prod?"1.0":"0.0",i=o?a:`getX(${lk(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],u="",c="";o?(u=n?`end != ${p-1}`:"end != 0",c=n?"end + 1":"end - 1"):(u=n?`end + pow2 < ${p}`:"end >= pow2",c=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${It(s)} coords = getOutputCoords();
        int end = ${mk(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${u}) {
          int idx = ${c};
          ${mk(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${lk(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function lk(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function mk(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function Od(r,t,e,o,n,s){let a=t.shape.length,i=S.getAxesPermutation([o],a),p=t;i!=null&&(p=Zt({inputs:{x:t},backend:e,attrs:{perm:i}}));let u=S.getInnerMostAxes(1,a)[0];if(u!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let c=p.shape[u],l=ce({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let f=new Yl(r,p.shape,!1,s),d=[[m]],h=l;l=e.runWebGLProgram(f,[l],l.dtype,d),e.disposeIntermediateTensorInfo(h)}if(n){let m=new Yl(r,p.shape,n,s),f=l;l=e.runWebGLProgram(m,[l],l.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=S.getUndoAxesPermutation(i),f=Zt({inputs:{x:l},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),f}return l}function c6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Od(au.Prod,n,e,s,a,i)}var fk={kernelName:Zo,backendName:"webgl",kernelFunc:c6};function l6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Od(au.Sum,n,e,s,a,i)}var dk={kernelName:Qo,backendName:"webgl",kernelFunc:l6};function m6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.readSync(n.dataId),u=e.readSync(s.dataId),c=Yf(p,u,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),u=e.bufferSync(s),c=Jv(p,u,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var hk={kernelName:Us,backendName:"webgl",kernelFunc:m6};var Pd=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function f6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],u=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],l=p*s,m=u*s,f=c/(s*s),d=a==="NHWC"?[i,l,m,f]:[i,f,l,m],h=new Pd(d,s,a);return e.runWebGLProgram(h,[n],n.dtype)}var gk={kernelName:tn,backendName:"webgl",kernelFunc:f6};var nc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=zt(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,p=t.outChannels/t.inChannels,u="",c="";o&&(n?u=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?u=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:u=`
          float activation(float x) {
            ${o}
          }
        `,c="result = activation(result);");let l=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${u}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${l}
        ${c}
        setOutput(result);
      }
    `}};var sc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=zt(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,p=t.strideWidth,u=t.dilationWidth,c=t.filterHeight,l=t.filterWidth,m=l,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<l;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let x=0;x<l;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*u};
          `,p===1){if(b<l&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,u===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<l)){let I=i%2===0?y.nearestLargerEven(u):u;u%2===0&&i%2===1||u%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${I};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,u>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):I===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${I};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<l&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<l&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<l&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<l&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<l&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",h="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function d6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:u}=o,c=p;c==null&&(c=[1,1]),y.assert(S.eitherStridesOrDilationsAreOne(a,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let l=S.computeConv2DInfo(n.shape,s.shape,a,c,i,u,!0),m;F().getBool("WEBGL_PACK_DEPTHWISECONV")&&l.strideWidth<=2&&l.outChannels/l.inChannels===1?m=new sc(l):m=new nc(l);let f=[[l.padInfo.top,l.padInfo.left],[l.strideHeight,l.strideWidth],[l.dilationHeight,l.dilationWidth],[l.inHeight,l.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var xk={kernelName:en,backendName:"webgl",kernelFunc:d6};var Md=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Bd=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function h6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,filterShape:c}=o,l=S.computeConv2DInfo(n.shape,c,a,i,p,u,!0),m=new Md(l);return e.runWebGLProgram(m,[n,s],"float32")}var yk={kernelName:Vi,backendName:"webgl",kernelFunc:h6};function g6(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,inputShape:c}=o,l=S.computeConv2DInfo(c,s.shape,a,i,p,u,!0),m=new Bd(l);return e.runWebGLProgram(m,[n,s],"float32")}var bk={kernelName:Gi,backendName:"webgl",kernelFunc:g6};var Ld=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function x6(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=j({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new Ld(s),p=e.runWebGLProgram(i,[a],a.dtype),u=j({inputs:{x:p},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),u}var Ik={kernelName:Hs,backendName:"webgl",kernelFunc:x6};var Vd=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:p,dilationHeight:u,dilationWidth:c}=t,{top:l,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${l}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${u};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function y6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,u=S.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),c,l=new Vd(u);c=e.runWebGLProgram(l,[n,s],"float32");let m=j({inputs:{x:c},backend:e,attrs:{shape:u.outShape}});return e.disposeIntermediateTensorInfo(c),m}var wk={kernelName:rn,backendName:"webgl",kernelFunc:y6};function b6(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=S.decodeEinsumEquation(n,s.length);S.checkEinsumDimSizes(a.length,p,s);let{path:u,steps:c}=S.getEinsumComputePath(i,p),l=c.length,m=null,f=a.length,d=[];for(let h=0;h<l;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:b}=S.getEinsumPermutation(f,p[g]),I;S.isIdentityPermutation(x)?I=s[g]:(I=Zt({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(I));let w=I.shape.slice();for(let T=0;T<b.length;++T)w.splice(b[T],0,1);y.arraysEqual(I.shape,w)||(I=j({inputs:{x:I},backend:e,attrs:{shape:w}}),d.push(I)),m===null?m=I:(m=jl({inputs:{a:I,b:m},backend:e}),d.push(m))}h<l-1&&(u[h]>=0&&(m=ou({inputs:{x:m},backend:e,attrs:{axis:u[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var Ck={kernelName:Ui,backendName:"webgl",kernelFunc:b6};var I6="return (x >= 0.0) ? x : (exp(x) - 1.0);",w6=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,C6=ut({opSnippet:I6,packedOpSnippet:w6}),Sk={kernelName:"Elu",backendName:"webgl",kernelFunc:C6};var S6="return (b >= 0.0) ? a : a * (b + 1.0);",v6=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,N6=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=F().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(v6,o.shape,n.shape):new gr(S6,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},vk={kernelName:Qa,backendName:"webgl",kernelFunc:N6};var T6=`
  return vec4(equal(a, b));
`,k6="return float(a == b);",E6=Gt({opSnippet:k6,packedOpSnippet:T6,dtype:"bool",cpuKernelImpl:nN}),Nk={kernelName:nn,backendName:"webgl",kernelFunc:E6};var $6=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${S.ERF_P};
  float a1 = ${S.ERF_A1};
  float a2 = ${S.ERF_A2};
  float a3 = ${S.ERF_A3};
  float a4 = ${S.ERF_A4};
  float a5 = ${S.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,A6=ut({opSnippet:$6}),Tk={kernelName:"Erf",backendName:"webgl",kernelFunc:A6};var _6=Yr+`
  return exp(x);
`,D6=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Db=ut({opSnippet:_6,packedOpSnippet:D6,cpuKernelImpl:sN,dtype:"float32"}),kk={kernelName:"Exp",backendName:"webgl",kernelFunc:Db};function Gd(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),p=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+n+1),i.splice(p,0,1),j({inputs:{x:s},backend:o,attrs:{shape:i}})}var Ek={kernelName:Xs,backendName:"webgl",kernelFunc:Gd};var $k="return exp(x) - 1.0;",R6=ut({opSnippet:$k,packedOpSnippet:$k,cpuKernelImpl:aN}),Ak={kernelName:sn,backendName:"webgl",kernelFunc:R6};var Zl=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function zd(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=j({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=i.shape,u=new Zl("real",p,t),c=new Zl("imag",p,t),l=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:p},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(u,l,"float32"),f=e.runWebGLProgram(c,l,"float32"),d=xr({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let h=j({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),h}function F6(r){let{inputs:t,backend:e}=r,{input:o}=t;return zd(o,!1,e)}var _k={kernelName:"FFT",backendName:"webgl",kernelFunc:F6};var Wd=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Ka(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new Wd(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var Dk={kernelName:Ys,backendName:"webgl",kernelFunc:Ka};var Ud=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Rk={kernelName:an,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Ud(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var Fk="return floor(x);",O6=ut({opSnippet:Fk,packedOpSnippet:Fk,cpuKernelImpl:iN}),Ok={kernelName:pn,backendName:"webgl",kernelFunc:O6};var P6=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,M6=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,B6=Gt({opSnippet:P6,packedOpSnippet:M6,dtype:"int32"}),Pk={kernelName:un,backendName:"webgl",kernelFunc:B6};var Hd=class{constructor(t){this.variableNames=["A"];let e=ee(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Kd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=ee(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var Mk={kernelName:bu,backendName:"webgl",kernelFunc:L6},ac,Rb=F().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function L6(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[p,u]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],c=[u,p],l=[u,p,s];if(i||a){let h=F().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(ac==null||h!==Rb)&&(Rb=h,ac=document.createElement("canvas").getContext("2d",{willReadFrequently:Rb})),ac.canvas.width=p,ac.canvas.height=u,ac.drawImage(n,0,0,p,u),n=ac.canvas}let m=e.makeTensorInfo(c,"int32");e.texData.get(m.dataId).usage=Le.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=F().getBool("WEBGL_PACK")?new Kd(l):new Hd(l),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function V6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=S.convertConv2DDataFormat(c),g=S.computeConv2DInfo(n.shape,s.shape,p,l,u,m,!1,h),x,b=[],I=a!=null,w=i!=null,T=f==="leakyrelu",$=()=>{let D=[n,s],R=(O,P)=>{if(P==="NCHW"&&O.shape.length===1&&O.shape[0]!==1){let B=j({inputs:{x:O},backend:e,attrs:{shape:[O.shape[0],1,1]}});return b.push(B),B}return O};if(I&&D.push(R(a,c)),w&&D.push(R(i,c)),T){let O=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));D.push(O),b.push(O)}return D};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=kd({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(g.strideWidth<=2&&h==="channelsLast"&&F().getBool("WEBGL_EXP_CONV")){let D=f?Ua(f,!0):null,R=new oc(g,I,D,w,T),O=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],P=$();x=e.runWebGLProgram(R,P,"float32",O)}else if(F().getBool("WEBGL_CONV_IM2COL"))x=Ed({x:n,filter:s,convInfo:g,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let D=f?Ua(f,!1):null,R=new rc(g,I,D,w,T),O=$();x=e.runWebGLProgram(R,O,"float32")}let A=j({inputs:{x},backend:e,attrs:{shape:g.outShape}});return b.push(x),b.forEach(D=>e.disposeIntermediateTensorInfo(D)),A}var Bk={kernelName:io,backendName:"webgl",kernelFunc:V6};function G6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dilations:c,dimRoundingMode:l,activation:m,leakyreluAlpha:f}=o,d=[],h=c;h==null&&(h=[1,1]),y.assert(S.eitherStridesOrDilationsAreOne(p,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${h}'`);let g=S.computeConv2DInfo(n.shape,s.shape,p,h,u,l,!0),x=F().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,b=m?Ua(m,x):null,I=[n,s],w=a!=null,T=i!=null,$=m==="leakyrelu";if(w&&I.push(a),T&&I.push(i),$){let O=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));I.push(O),d.push(O)}let A;x?A=new sc(g,w,b,T,$):A=new nc(g,w,b,T,$);let D=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],R=e.runWebGLProgram(A,I,"float32",D);return d.forEach(O=>e.disposeIntermediateTensorInfo(O)),R}var Lk={kernelName:po,backendName:"webgl",kernelFunc:G6};var qd=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=It(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function z6(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[p,u,c,l]=S.prepareAndValidate(o,n),m=j({inputs:{x:n},backend:e,attrs:{shape:[u,a]}}),f=j({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/c,c]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),I=pN(x,b,o.dtype,u,a,c,l,o.shape,i);return e.makeTensorInfo(p,o.dtype,I.values)}let d=new qd(a,l,[u,c],o.shape),h=e.runWebGLProgram(d,[f,m],f.dtype),g=j({inputs:{x:h},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}var Vk={kernelName:ln,backendName:"webgl",kernelFunc:z6};var jd=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=It(this.rank),n=W6(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function W6(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function Fb(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0];if(F().get("DEBUG")){let b=e.readSync(s.dataId),I=n.shape[p];for(let w=0;w<b.length;++w){let T=b[w];y.assert(T<=I-1&&T>=0,()=>`GatherV2: the index value ${T} is not in [0, ${I-1}]`)}}let u=S.segment_util.collectGatherOpShapeInfo(n,s,p,i),c=y.sizeFromShape(s.shape),l=[],m=j({inputs:{x:n},backend:e,attrs:{shape:[u.batchSize,u.outerSize,u.dimSize,u.sliceSize]}}),f=j({inputs:{x:s},backend:e,attrs:{shape:[u.batchSize,c/u.batchSize]}});l.push(m),l.push(f);let d=[u.batchSize,u.outerSize,c/u.batchSize,u.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),I=e.bufferSync(m),w=uN(I,b,d);return l.forEach(T=>e.disposeIntermediateTensorInfo(T)),e.makeTensorInfo(u.outputShape,w.dtype,w.values)}let h=new jd(m.shape,d),g=e.runWebGLProgram(h,[m,f],m.dtype);l.push(g);let x=j({inputs:{x:g},backend:e,attrs:{shape:u.outputShape}});return l.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var Gk={kernelName:Zs,backendName:"webgl",kernelFunc:Fb};var U6="return float(a > b);",H6=`
  return vec4(greaterThan(a, b));
`,K6=Gt({opSnippet:U6,packedOpSnippet:H6,cpuKernelImpl:cN,dtype:"bool"}),zk={kernelName:mn,backendName:"webgl",kernelFunc:K6};var q6="return float(a >= b);",j6=`
  return vec4(greaterThanEqual(a, b));
`,X6=Gt({opSnippet:q6,packedOpSnippet:j6,dtype:"bool",cpuKernelImpl:lN}),Wk={kernelName:fn,backendName:"webgl",kernelFunc:X6};function Y6(r){let{inputs:t,backend:e}=r,{input:o}=t;return zd(o,!0,e)}var Uk={kernelName:Hi,backendName:"webgl",kernelFunc:Y6};var Z6="return float(!isnan(x) && !isinf(x));",Q6=ut({opSnippet:Z6,dtype:"bool"}),Hk={kernelName:dn,backendName:"webgl",kernelFunc:Q6};var J6="return float(isinf(x));",tj=ut({opSnippet:J6,dtype:"bool"}),Kk={kernelName:hn,backendName:"webgl",kernelFunc:tj};var ej="return float(isnan(x));",rj=ut({opSnippet:ej,dtype:"bool"}),qk={kernelName:gn,backendName:"webgl",kernelFunc:rj};var oj="return float(a < b);",nj=`
  return vec4(lessThan(a, b));
`,sj=Gt({opSnippet:oj,packedOpSnippet:nj,cpuKernelImpl:mN,dtype:"bool"}),jk={kernelName:yn,backendName:"webgl",kernelFunc:sj};var aj="return float(a <= b);",ij=`
  return vec4(lessThanEqual(a, b));
`,pj=Gt({opSnippet:aj,packedOpSnippet:ij,cpuKernelImpl:fN,dtype:"bool"}),Xk={kernelName:bn,backendName:"webgl",kernelFunc:pj};function uj(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=dN(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var Yk={kernelName:In,backendName:"webgl",kernelFunc:uj};var cj=Yr+`
  return x < 0.0 ? 0./0. : log(x);
`,lj=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,mj=ut({opSnippet:cj,packedOpSnippet:lj,cpuKernelImpl:hN}),Zk={kernelName:"Log",backendName:"webgl",kernelFunc:mj};var fj=Yr+`
  return log(1.0 + x);
`,dj=ut({opSnippet:fj}),Qk={kernelName:wn,backendName:"webgl",kernelFunc:dj};var hj="return float(a >= 1.0 && b >= 1.0);",gj=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,xj=Gt({opSnippet:hj,packedOpSnippet:gj,dtype:"bool"}),Jk={kernelName:Cn,backendName:"webgl",kernelFunc:xj};var yj="return float(!(x >= 1.0));",bj=ut({opSnippet:yj}),t1={kernelName:Sn,backendName:"webgl",kernelFunc:bj};var Ij="return float(a >= 1.0 || b >= 1.0);",wj=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,Cj=Gt({opSnippet:Ij,packedOpSnippet:wj,dtype:"bool"}),e1={kernelName:vn,backendName:"webgl",kernelFunc:Cj};var Xd=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let p,u=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${u})`:s===1?p=`1.0/(${u})`:p=`exp(log(${u}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}};var Yd=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let p,u=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${u})`:s===1?p=`1.0/(${u})`:p=`exp(log(${u}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}};var Sj=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o,u=F().getBool("WEBGL_PACK_NORMALIZATION")?new Yd(n.shape,s,a,i,p):new Xd(n.shape,s,a,i,p);return e.runWebGLProgram(u,[n],n.dtype)},r1={kernelName:"LRN",backendName:"webgl",kernelFunc:Sj};var Zd=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var vj=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:u,beta:c}=o,l=new Zd(n.shape,i,p,u,c);return e.runWebGLProgram(l,[n,s,a],n.dtype)},o1={kernelName:Ja,backendName:"webgl",kernelFunc:vj};function n1(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=j({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Er(i,r.dtype,"max",o),u=j({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),u}function Ob(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=S.getAxesPermutation(u,i),l=c!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(l){if(m){let I=e.texData.get(f.dataId).values,w=new Array(i);for(let A=0;A<w.length;A++)w[A]=n.shape[c[A]];let T=ru(I,n.shape,n.dtype,c,w);f=e.makeTensorInfo(w,n.dtype);let $=e.texData.get(f.dataId);$.values=T}else f=vi(n,c,e);u=S.getInnerMostAxes(u.length,i)}S.assertAxesAreInnerMostDims("max",u,i);let[d,h]=S.computeOutAndReduceShapes(f.shape,u),g=d;a&&(g=S.expandShapeToKeepDim(d,p));let x;if(m){let I=e.texData.get(f.dataId).values,w=gN(I,y.sizeFromShape(h),g,n.dtype);x=e.makeTensorInfo(g,n.dtype);let T=e.texData.get(x.dataId);T.values=w}else x=n1(f,h,g,e);return l&&e.disposeIntermediateTensorInfo(f),x}var s1={kernelName:"Max",backendName:"webgl",kernelFunc:Ob};var Nj=Ju+`
  return max(a, b);
`,Tj=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+kr+`
  return result;
`,kj=Gt({opSnippet:Nj,packedOpSnippet:Tj,cpuKernelImpl:xN}),a1={kernelName:Nn,backendName:"webgl",kernelFunc:kj};function Ej(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;$s(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(S.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=S.computePool2DInfo(n.shape,s,a,u,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return ce({inputs:{x:n},backend:e});let l=new No(c,"max",!1);return e.runWebGLProgram(l,[n],n.dtype)}var i1={kernelName:Tn,backendName:"webgl",kernelFunc:Ej};function $j(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:p,dimRoundingMode:u}=o,c=[1,1,1],l=S.computePool3DInfo(n.shape,s,a,c,i,u,p),m=new Ni(l,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var p1={kernelName:ea,backendName:"webgl",kernelFunc:$j};var Qd=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,p=a-1-t.padInfo.left,u=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${u} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Jd=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterDepth,u=t.effectiveFilterHeight,c=t.effectiveFilterWidth,l=p-1-t.padInfo.front,m=u-1-t.padInfo.top,f=c-1-t.padInfo.left,d=p*u*c-1;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${u};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${u} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function Aj(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:u,dimRoundingMode:c}=o,l=[1,1,1],m=S.computePool3DInfo(a.shape,i,p,l,u,c),f=new Ni(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),h=new Jd(m),g=e.runWebGLProgram(h,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),g}var u1={kernelName:ji,backendName:"webgl",kernelFunc:Aj};function _j(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;$s([s,a],"maxPoolGrad");let{filterSize:p,strides:u,pad:c,dimRoundingMode:l}=o,m=S.computePool2DInfo(i.shape,p,u,1,c,l),f=!0,d=new No(m,"max",f),h=e.runWebGLProgram(d,[i],i.dtype),g=new Qd(m),x=e.runWebGLProgram(g,[n,h],i.dtype);return e.disposeIntermediateTensorInfo(h),x}var c1={kernelName:qi,backendName:"webgl",kernelFunc:_j};function l1(r,t,e,o){let n=new No(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new No(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var m1={kernelName:ra,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let u=[1,1];y.assert(S.eitherStridesOrDilationsAreOne(s,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${u}'`);let c=S.computePool2DInfo(o.shape,n,s,u,a),[l,m]=l1(o,i,c,p);return[l,m]}};function f1(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=j({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Er(i,"float32","mean",o),u=j({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),u}var d1={kernelName:kn,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,p=y.parseAxisParam(s,o.shape),u=p,c=S.getAxesPermutation(u,i),l=c!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(l){if(m){let w=a.texData.get(d.dataId).values,T=new Array(i);for(let D=0;D<T.length;D++)T[D]=o.shape[c[D]];let $=ru(w,o.shape,o.dtype,c,T);d=a.makeTensorInfo(T,o.dtype);let A=a.texData.get(d.dataId);A.values=$}else d=vi(o,c,a);f.push(d),u=S.getInnerMostAxes(u.length,i)}S.assertAxesAreInnerMostDims("sum",u,i);let[h,g]=S.computeOutAndReduceShapes(d.shape,u),x=h;n&&(x=S.expandShapeToKeepDim(h,p));let b=f1(d,g,x,a);for(let I of f)a.disposeIntermediateTensorInfo(I);return b}};function Dj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),u=p,c=S.getAxesPermutation(u,i),l=n;c!=null&&(l=Zt({inputs:{x:n},backend:e,attrs:{perm:c}}),u=S.getInnerMostAxes(u.length,n.shape.length)),S.assertAxesAreInnerMostDims("min",u,i);let[m,f]=S.computeOutAndReduceShapes(l.shape,u),d=y.sizeFromShape(f),h=j({inputs:{x:l},backend:e,attrs:{shape:[-1,d]}}),g=Er(h,h.dtype,"min",e),x;if(a){let b=S.expandShapeToKeepDim(m,p);x=j({inputs:{x:g},backend:e,attrs:{shape:b}})}else x=j({inputs:{x:g},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),c!=null&&e.disposeIntermediateTensorInfo(l),x}var h1={kernelName:"Min",backendName:"webgl",kernelFunc:Dj};var Rj=Ju+`
  return min(a, b);
`,Fj=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+kr+`
  return result;
`,Oj=Gt({opSnippet:Rj,packedOpSnippet:Fj,cpuKernelImpl:yN}),g1={kernelName:En,backendName:"webgl",kernelFunc:Oj};var th=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((c,l)=>c[0]+t[l]+c[1]);let n=t.length,s=It(n),a=e.map(c=>c[0]).join(","),i=e.map((c,l)=>c[0]+t[l]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),u=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${u};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${u};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${u};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${u};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}};var eh=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,h)=>d[0]+t[h]+d[1]);let n=t.length,s=It(n),a=e.map(d=>d[0]).join(","),i=e.map((d,h)=>d[0]+t[h]).join(","),p=ue("rc",n),u=ue("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,l=n===1?"source":`vec2(${u.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${u.join()}), ${l});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${u.join()}), ${l});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${u.join()}), ${l});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${u.join()}), ${l});
        }
        rc = outputLoc;
        ${p[n-2]} += 1;
        if(${p[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${u.join()}), ${l});
          ${p[n-1]} += 1;
          if(${c}) {
            ${d}
            result[3] = getChannel(getX(${u.join()}), ${l});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var Pj=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new eh(o.shape,n,s):new th(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},x1={kernelName:$n,backendName:"webgl",kernelFunc:Pj};var Mj=`if (b == 0.0) return NAN;
  return mod(a, b);`,Bj=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+kr+`
  return result;
`,Lj=Gt({opSnippet:Mj,packedOpSnippet:Bj}),y1={kernelName:"Mod",backendName:"webgl",kernelFunc:Lj};var rh=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var Vj=`
if (a == b) {
  return 1.0;
};
return a / b;`,Gj=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Pb=Gt({opSnippet:Vj,packedOpSnippet:Gj,checkOutOfBounds:!0}),b1={kernelName:on,backendName:"webgl",kernelFunc:Pb};var I1="return a - b;",Mb=Gt({opSnippet:I1,packedOpSnippet:I1,supportsComplex:!0,cpuKernelImpl:LN}),w1={kernelName:"Sub",backendName:"webgl",kernelFunc:Mb};function Bb(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=Ob({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=S.expandShapeToKeepDim(i.shape,a),u=j({inputs:{x:i},backend:e,attrs:{shape:p}}),c=Mb({inputs:{a:n,b:u},backend:e}),l=Db({inputs:{x:c},backend:e}),m=ou({inputs:{x:l},backend:e,attrs:{axis:a,keepDims:!1}}),f=j({inputs:{x:m},backend:e,attrs:{shape:p}}),d=Pb({inputs:{a:l,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var C1={kernelName:os,backendName:"webgl",kernelFunc:Bb};function zj(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,p=i?n:Bb({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),u=p.shape[0],c=p.shape[1],l=new rh(u,c,s),m=[[a]],f=e.runWebGLProgram(l,[p],"int32",m);return i||e.disposeIntermediateTensorInfo(p),f}var S1={kernelName:An,backendName:"webgl",kernelFunc:zj};var Wj=we+`
  return -x;
`,Uj=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function Hj(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=IN(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return F().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new hr(o.shape,Uj):n=new Fe(o.shape,Wj),e.runWebGLProgram(n,[o],o.dtype)}var v1={kernelName:"Neg",backendName:"webgl",kernelFunc:Hj};var Kj=De.nonMaxSuppressionV3Impl;function qj(r){S.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o,u=e.readSync(n.dataId),c=e.readSync(s.dataId),{selectedIndices:l}=Kj(u,c,a,i,p);return e.makeTensorInfo([l.length],"int32",new Int32Array(l))}var N1={kernelName:Rn,backendName:"webgl",kernelFunc:qj};var jj=De.nonMaxSuppressionV4Impl;function Xj(r){S.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:u}=o,c=e.readSync(n.dataId),l=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=jj(c,l,a,i,p,u);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var T1={kernelName:Fn,backendName:"webgl",kernelFunc:Xj};var Yj=De.nonMaxSuppressionV5Impl;function Zj(r){S.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:u}=o,c=e.readSync(n.dataId),l=e.readSync(s.dataId),m=a,f=i,d=p,h=u,{selectedIndices:g,selectedScores:x}=Yj(c,l,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var k1={kernelName:On,backendName:"webgl",kernelFunc:Zj};var oh=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var Qj=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,u=y.sizeFromShape(n.shape),c=new oh(u,a,i,p),l=j({inputs:{x:n},backend:e,attrs:{shape:[u]}}),m=e.runWebGLProgram(c,[l],s);e.disposeIntermediateTensorInfo(l);let f=[...n.shape,a],d=j({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},E1={kernelName:Pn,backendName:"webgl",kernelFunc:Qj};function Ql(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=Ha({inputs:{input:o},backend:e}),s=Ql({inputs:{x:n},backend:e}),a=su({inputs:{input:o},backend:e}),i=Ql({inputs:{x:a},backend:e}),p=xr({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Ka({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var $1={kernelName:Ta,backendName:"webgl",kernelFunc:Ql};function A1(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=Ha({inputs:{input:o},backend:e}),s=A1({inputs:{x:n},backend:e}),a=su({inputs:{input:o},backend:e}),i=Ql({inputs:{x:a},backend:e}),p=xr({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Ka({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var _1={kernelName:sa,backendName:"webgl",kernelFunc:A1};function Jj(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Gd({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let l=Gd({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(l),l}),u=_b({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),u}var D1={kernelName:aa,backendName:"webgl",kernelFunc:Jj};var nh=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((u,c)=>u[0]+t[c]+u[1]);let n=t.length,s=It(n),a=e.map(u=>u[0]).join(","),i=e.map((u,c)=>u[0]+t[c]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}};var sh=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=It(n),a=e.map(h=>h[0]).join(","),i=e.map((h,g)=>h[0]+t[g]).join(","),p=ue("rc",n),u=ue("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,l=n===1?"source":`vec2(${u.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[n-1]} += 1;
       if(${c}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${p[n-2]} += 1;
       if(${p[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${p[n-1]} += 1;
         if(${c}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let h=0,g=n===1?2:4;h<g;h++)d+=`
        ${m[h]}
        if (${f}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${u.join()}), ${l});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var Lb=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let u=s.map((c,l)=>c[0]+n.shape[l]+c[1]);return Ka({backend:e,attrs:{shape:u,value:a,dtype:n.dtype}})}let i=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new sh(n.shape,s,a):new nh(n.shape,s,a),p=[[a]];return e.runWebGLProgram(i,[n],n.dtype,p)},R1={kernelName:Mn,backendName:"webgl",kernelFunc:Lb};var tX=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,eX=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+kr+`
  return result;
`,rX=Gt({opSnippet:tX,packedOpSnippet:eX}),F1={kernelName:"Pow",backendName:"webgl",kernelFunc:rX};function oX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=[],u=y.parseAxisParam(s,n.shape),c=u,l=S.getAxesPermutation(c,i),m=n;l!=null&&(m=Zt({inputs:{x:n},backend:e,attrs:{perm:l}}),c=S.getInnerMostAxes(c.length,i),p.push(m)),S.assertAxesAreInnerMostDims("prod",c,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:h,outShape:g,outDtype:x}=CN(m.shape,m.dtype,d,c);f=e.makeTensorInfo(g,x,h)}else{let[d,h]=S.computeOutAndReduceShapes(m.shape,c),g=y.sizeFromShape(h),x=j({inputs:{x:m},backend:e,attrs:{shape:[-1,g]}}),b=ii(n.dtype),I=Er(x,b,"prod",e);f=j({inputs:{x:I},backend:e,attrs:{shape:d}}),p.push(x),p.push(I)}if(a){p.push(f);let d=S.expandShapeToKeepDim(f.shape,u);f=j({inputs:{x:f},backend:e,attrs:{shape:d}})}return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var O1={kernelName:Ln,backendName:"webgl",kernelFunc:oX};function nX(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.readSync(x.dataId)),u=n.map(x=>x.shape),c=e.readSync(s.dataId),l=e.readSync(a.dataId),[m,f,d]=SN(p,u,c,s.shape,s.dtype,l,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var P1={kernelName:Xi,backendName:"webgl",kernelFunc:nX};function sX(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[u,c]=vN(a,o.shape,o.dtype,i,n.shape,p,s.shape),l=e.makeTensorInfo([u.length],"int32",u),m=e.makeTensorInfo([c.length],o.dtype,c);return[l,m]}var M1={kernelName:Yi,backendName:"webgl",kernelFunc:sX};function aX(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,u=e.readSync(n.dataId),c=e.readSync(s.dataId),l=e.readSync(a.dataId),m=i.map(g=>e.readSync(g.dataId)),f=i.map(g=>g.shape),[d,h]=NN(u,n.shape,c,s.shape,s.dtype,l,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,h)}var B1={kernelName:Zi,backendName:"webgl",kernelFunc:aX};var Vb=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=TN(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},L1={kernelName:pa,backendName:"webgl",kernelFunc:Vb};var iX="return 1.0 / x;",pX=ut({opSnippet:iX}),V1={kernelName:Vn,backendName:"webgl",kernelFunc:pX};var uX=we+`
  return (x < 0.0) ? 0.0 : x;
`,cX=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,lX=ut({opSnippet:uX,packedOpSnippet:cX}),G1={kernelName:Gn,backendName:"webgl",kernelFunc:lX};var mX=we+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,fX=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,dX=ut({opSnippet:mX,packedOpSnippet:fX}),z1={kernelName:Un,backendName:"webgl",kernelFunc:dX};var ah=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/l[0]},
          ${c[1]/l[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var ih=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/l[0]},
          ${c[1]/l[1]},
          ${c[1]/l[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function hX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,c=F().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new ih(n.shape,p,u,s,a):new ah(n.shape,p,u,s,a);return e.runWebGLProgram(c,[n],"float32")}var W1={kernelName:Wn,backendName:"webgl",kernelFunc:hX};var ph=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],u=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/u[0],l=p[1]/u[1],m=1/c,f=1/l,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${l});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function gX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new ph(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var U1={kernelName:ri,backendName:"webgl",kernelFunc:gX};var uh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/l[0]},
          ${c[1]/l[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var ch=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,u]=t;this.outputShape=[a,e,o,u];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],l=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/l[0]},
          ${c[1]/l[1]},
          ${c[1]/l[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function xX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,c=F().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new ch(n.shape,p,u,s,a):new uh(n.shape,p,u,s,a);return e.runWebGLProgram(c,[n],n.dtype)}var H1={kernelName:zn,backendName:"webgl",kernelFunc:xX};var lh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],u=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/u[0],l=p[1]/u[1],m=1/c,f=1/l,d=Math.ceil(m)*2+2,h=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${l});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${u[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${u[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function yX(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new lh(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var K1={kernelName:ei,backendName:"webgl",kernelFunc:yX};var mh=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,p)=>n(p)).join(","),a=It(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var fh=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=ue("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=It(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(n.slice())};
          if(${s}){
            result.g = ${u(n.slice())};
          }
          if(${a}) {
            result.b = ${c(n.slice())};
            if(${s}) {
              result.a = ${l(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(d){return m(d)}function u(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function c(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let h=t.map((b,I)=>f(I,d)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function f(d,h){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${h[d]} - 1`:`${h[d]}`}}};function bX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return ce({inputs:{x:n},backend:e});let p=F().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new fh(n.shape,i):new mh(n.shape,i);return e.runWebGLProgram(p,[n],n.dtype)}var q1={kernelName:Hn,backendName:"webgl",kernelFunc:bX};var dh=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var j1={kernelName:ls,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=new dh(o.shape,s),[u,c]=S.getImageCenter(a,o.shape[1],o.shape[2]),l=[[u,c,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(p,[o],o.dtype,l)}};var IX=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,wX=ut({opSnippet:IX}),X1={kernelName:Kn,backendName:"webgl",kernelFunc:wX};var CX="return inversesqrt(x);",SX=ut({opSnippet:CX,cpuKernelImpl:kN}),Y1={kernelName:qn,backendName:"webgl",kernelFunc:SX};var Ti=class{constructor(t,e,o,n,s,a,i=!0,p=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let u=It(s.length),c=It(a.length),l="";o===1?l="i":o===2&&(l="i, j");let m=`getIndices(${l})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,h="";p&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${u} strides = ${u}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${g}, sum, float(found)));
        }
      `}};var hh=class{constructor(t,e,o,n,s,a,i=!0,p=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let u=It(s.length),c=It(a.length),l="";o===1?l="i":o===2&&(l="i, j");let m=`getIndices(${l})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,h="";p&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=e>1?"strides[j]":"strides",b=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${u} strides = ${u}(${s});

        void main() {
          ${c} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${b};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${g}, sum, found));
        }
      `}};function vX(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:u,strides:c,outputSize:l}=S.calculateShapes(s,n,a),m=[l/u,u];if(l===0)return e.makeTensorInfo(a,n.dtype);let f=j({inputs:{x:n},backend:e,attrs:{shape:[p,i]}}),d=j({inputs:{x:s},backend:e,attrs:{shape:[p,u]}}),h=e.makeTensorInfo([],"float32",new Float32Array([0])),g;F().getBool("WEBGL_PACK")?g=new hh(p,i,f.shape.length,d.shape.length,c,m):g=new Ti(p,i,f.shape.length,d.shape.length,c,m);let x=e.runWebGLProgram(g,[d,f,h],d.dtype),b=j({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(h),b}var Z1={kernelName:jn,backendName:"webgl",kernelFunc:vX};var gh=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=F().getNumber("WEBGL_VERSION")===2?s:a,p=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function NX(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new gh(n.shape[0],n.shape[1],s.shape[1],a),p=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",p)}var Q1={kernelName:Yn,backendName:"webgl",kernelFunc:NX};var xh=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],u=[];for(let c=0;c<e.length;c++)u.push(`${i[c]}`),c<t&&p.push(`${i[c]}`);n=p.join(),s=u.join()}let a=It(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function TX(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new xh(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],me(n.dtype,s.dtype))}var J1={kernelName:ca,backendName:"webgl",kernelFunc:TX};var kX=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${S.SELU_SCALEALPHA};
  float scale = ${S.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,EX=ut({opSnippet:kX}),tE={kernelName:Zn,backendName:"webgl",kernelFunc:EX};var $X=Yr+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,AX=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,_X=ut({opSnippet:$X,packedOpSnippet:AX,cpuKernelImpl:$N}),eE={kernelName:ts,backendName:"webgl",kernelFunc:_X};var DX=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,RX=ut({opSnippet:DX}),rE={kernelName:Jn,backendName:"webgl",kernelFunc:RX};var FX=Yr+`
  return sin(x);
`,OX=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${kr}
  return result;
`,PX=ut({opSnippet:FX,packedOpSnippet:OX}),oE={kernelName:"Sin",backendName:"webgl",kernelFunc:PX};var MX=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,BX=ut({opSnippet:MX}),nE={kernelName:Qn,backendName:"webgl",kernelFunc:BX};var LX=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,VX=ut({opSnippet:LX}),sE={kernelName:es,backendName:"webgl",kernelFunc:VX};var GX=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),p=[[0,0]];p.push(...a);for(let x=1+s.length;x<n.shape.length;++x)p.push([0,0]);let u=[],c=Lb({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),l=S.getReshaped(c.shape,s,i,!1),m=S.getPermuted(l.length,s.length,!1),f=S.getReshapedPermuted(c.shape,s,i,!1),d=j({inputs:{x:c},backend:e,attrs:{shape:l}}),h=Zt({inputs:{x:d},backend:e,attrs:{perm:m}}),g=j({inputs:{x:h},backend:e,attrs:{shape:f}});return u.push(c),u.push(d),u.push(h),u.forEach(x=>e.disposeIntermediateTensorInfo(x)),g},aE={kernelName:da,backendName:"webgl",kernelFunc:GX};function zX(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),p=e.readSync(n.dataId),u=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[l,m,f,d,h]=_N(i,o.shape,o.dtype,p,n.dtype,u,c);return[e.makeTensorInfo(m,o.dtype,l),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var iE={kernelName:ga,backendName:"webgl",kernelFunc:zX};function WX(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),p=Array.from(e.readSync(s.dataId)),[u,c,l]=DN(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,u),e.makeTensorInfo([l.length],s.dtype,new Int32Array(l))]}var pE={kernelName:ns,backendName:"webgl",kernelFunc:WX};function UX(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[u,c]=Qf(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,u)}var uE={kernelName:xa,backendName:"webgl",kernelFunc:UX};function HX(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[u,c]=Qf(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,u)}var cE={kernelName:ya,backendName:"webgl",kernelFunc:HX};function KX(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=S.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),I=y.decodeString(e.readSync(a.dataId)[0]),w=EN(x,b,i,m,c,u,p,l,I,f);return e.makeTensorInfo(i,w.dtype,w.values)}let d=new Ti(u,p,n.shape.length,s.shape.length,l,[m,1],f),h=e.runWebGLProgram(d,[s,n,a],s.dtype),g=j({inputs:{x:h},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(h),g}var lE={kernelName:ss,backendName:"webgl",kernelFunc:KX};function qX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=S.prepareSplitSize(n,s,i),u=n.shape.length,c=new Array(u).fill(0),l=n.shape.slice();return p.map(m=>{let f=[...l];f[i]=m;let d=To({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[i]+=m,d})}var mE={kernelName:ha,backendName:"webgl",kernelFunc:qX};var fE="return sqrt(x);",jX=ut({opSnippet:fE,packedOpSnippet:fE,cpuKernelImpl:RN}),dE={kernelName:rs,backendName:"webgl",kernelFunc:jX};var XX="return x * x;",YX=ut({opSnippet:XX}),hE={kernelName:Ji,backendName:"webgl",kernelFunc:YX};var gE="return (a - b) * (a - b);",ZX=Gt({opSnippet:gE,packedOpSnippet:gE}),xE={kernelName:as,backendName:"webgl",kernelFunc:ZX};function QX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(n.dataId),a=S.fromUint8ToStringArray(s),i=FN(a,"string",o);return e.makeTensorInfo(n.shape,"string",i)}var yE={kernelName:oi,backendName:"webgl",kernelFunc:QX};function JX({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=we+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new Fe(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var bE={kernelName:so,backendName:"webgl",kernelFunc:JX};var yh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=It(o.length),a=It(o.length),i="";if(n===1)i="coords * strides + begin";else{let p=0;i=o.map((u,c)=>(p++,o.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${p-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function t5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:u,ellipsisMask:c,newAxisMask:l,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:I,strides:w}=Yt.sliceInfo(n.shape,s,a,i,p,u,c,l,m),T;if(h)T=j({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let A=Yt.computeOutShape(b,I,w),D=To({inputs:{x:n},backend:e,attrs:{begin:b,size:A}});T=j({inputs:{x:D},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(D)}else if(e.shouldExecuteOnCPU([n])){let D=e.readSync(n.dataId),R=at(n.shape,n.dtype,D),O=ON(f,R,w,b);T=e.makeTensorInfo(d,n.dtype,O.values)}else{let D=new yh(b,w,f);T=e.runWebGLProgram(D,[n],n.dtype)}let $=j({inputs:{x:T},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(T),$}var IE={kernelName:is,backendName:"webgl",kernelFunc:t5};function e5(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:u}=o,{data:c,dataSplits:l}=t,m=e.readSync(c.dataId),f=e.readSync(l.dataId),[d,h]=PN(m,f,n,s,a,i,p,u);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(l.shape,"int32",h)]}var wE={kernelName:ba,backendName:"webgl",kernelFunc:e5};function r5(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[u,c,l]=MN(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",u),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(l))]}var CE={kernelName:Ia,backendName:"webgl",kernelFunc:r5};function o5(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=BN(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var SE={kernelName:wa,backendName:"webgl",kernelFunc:o5};var n5="return tan(x);",s5=ut({opSnippet:n5}),vE={kernelName:"Tan",backendName:"webgl",kernelFunc:s5};var a5=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,i5=ut({opSnippet:a5}),NE={kernelName:ps,backendName:"webgl",kernelFunc:i5};function p5(r){let{inputs:t,backend:e,attrs:o}=r,{tensor:n,indices:s,updates:a}=t,{}=o,{sliceRank:i,numUpdates:p,sliceSize:u,strides:c,outputSize:l}=S.calculateShapes(a,s,n.shape),m=[l/u,u];if(l===0)return e.makeTensorInfo(n.shape,s.dtype);let f=j({inputs:{x:s},backend:e,attrs:{shape:[p,i]}}),d=j({inputs:{x:a},backend:e,attrs:{shape:[p,u]}}),h=j({inputs:{x:n},backend:e,attrs:{shape:m}}),g=new Ti(p,i,f.shape.length,d.shape.length,c,m,!1,!0),x=e.runWebGLProgram(g,[d,f,h],h.dtype),b=j({inputs:{x},backend:e,attrs:{shape:n.shape}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(x),b}var TE={kernelName:Xn,backendName:"webgl",kernelFunc:p5};var bh=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=It(this.rank),s=u5(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function u5(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function Gb(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let p=e.readSync(n.dataId),u=n.dtype==="string"?p.map(m=>y.decodeString(m)):p,c=at(n.shape,n.dtype,u),l=VN(c,s);return e.makeTensorInfo(l.shape,l.dtype,l.values)}let a=new bh(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var kE={kernelName:Mr,backendName:"webgl",kernelFunc:Gb};var Ih=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},wh=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function iu(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function EE(r){let t=1;for(;t<r;)t*=2;return t}function c5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=F().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=F().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),u=n.shape,c=u[u.length-1];if(e.shouldExecuteOnCPU([n])||c<i||s>p){let O=e.readSync(n.dataId),[P,B]=GN(O,u,n.dtype,s,a);return[e.makeTensorInfo(P.shape,P.dtype,P.values),e.makeTensorInfo(B.shape,B.dtype,B.values)]}if(s===0)return u[u.length-1]=0,[e.makeTensorInfo(u,n.dtype,[]),e.makeTensorInfo(u,"int32",[])];if(c===1)return[n,Ka({attrs:{shape:u,dtype:"int32",value:0},backend:e})];let l=e.texData.get(n.dataId),m=l!==null&&l.isPacked,f=m?e.unpackTensor(n):n,h=y.sizeFromShape(u)/c,g=j({inputs:{x:f},attrs:{shape:[h,c]},backend:e});m&&iu(e,f);let x=EE(s),b=EE(c),I=null,w=()=>I===null?[g,g]:[g,I],T=(O,P,B)=>{let L=w(),G=new Ih(B),U=[[c],[I===null?1:0],[Number.NEGATIVE_INFINITY],[O],[P]],K=I;I=e.runWebGLProgram(G,L,"int32",U),iu(e,K)};for(let O=1;O<x;O*=2){let P=O*2;for(let B=O;B>=1;B/=2)T(P,B,[h,b])}for(let O=b;O>x;O/=2){let P=w(),B=new wh([h,O/2]),G=[[c],[I===null?1:0],[x]],V=I;I=e.runWebGLProgram(B,P,"int32",G),iu(e,V);let U=x/2,K=U*2;for(let W=U;W>=1;W/=2)T(K,W,I.shape)}let $=I;I=To({inputs:{x:I},backend:e,attrs:{begin:0,size:[h,s]}}),iu(e,$);let A=Fb({inputs:{x:g,indices:I},backend:e,attrs:{axis:1,batchDims:1}});iu(e,g);let D=u.slice(0,-1);D.push(s),$=I,I=j({inputs:{x:I},attrs:{shape:D},backend:e}),iu(e,$);let R=A;return A=j({inputs:{x:A},attrs:{shape:D},backend:e}),iu(e,R),[A,I]}var $E={kernelName:us,backendName:"webgl",kernelFunc:c5};var Ch=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,p;switch(n){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function l5(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:u}=o,[c,l,m,f]=n.shape,[d,h]=u??[l,m],g=[c,d,h,f],x=new Ch(l,m,a,i,p,g);return e.runWebGLProgram(x,[n,s],"float32")}var AE={kernelName:cs,backendName:"webgl",kernelFunc:l5};function m5(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;$s(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:p,indices:u}=zN(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([u.length],"int32",u)]}var _E={kernelName:va,backendName:"webgl",kernelFunc:m5};function f5(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,p=n.shape[s],u=new Array(i-1),c=0;for(let h=0;h<i;h++)h!==s&&(u[c++]=a.shape[h]);let l=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(p);for(let h=0;h<d.length;h++){m[s]=h;let g=To({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=j({inputs:{x:g},backend:e,attrs:{shape:u}});d[h]=x,l.push(g)}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var DE={kernelName:Na,backendName:"webgl",kernelFunc:f5};var Sh=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let p="0.0",u="sumValue",c=Math.floor(o/4)*4,l=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${l===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${u});
      }
    `}};function d5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,p=[],u=0,c=S.getAxesPermutation([u],i),l=n;c!=null&&(l=Zt({inputs:{x:n},backend:e,attrs:{perm:c}}),p.push(l),u=S.getInnerMostAxes(1,i)[0]);let m=S.segment_util.computeOutShape(l.shape,u,a),f=y.sizeFromShape([l.shape[u]]),d=j({inputs:{x:l},backend:e,attrs:{shape:[-1,f]}});p.push(d);let h=ii(n.dtype),g=(w,T,$,A,D)=>{let R=w.shape[0],O=w.shape[1],P=S.segment_util.segOpComputeOptimalWindowSize(O,D),B={windowSize:P,inSize:O,batchSize:R,numSegments:D},L=new Sh(B,T),G=e.compileAndRun(L,[w,$],A);if(p.push(G),G.shape[1]===D)return G;let V=Vb({backend:e,attrs:{start:0,stop:D,step:1,dtype:"float32"}}),U=Gb({inputs:{x:V},backend:e,attrs:{reps:[O/P]}});return p.push(V),p.push(U),g(G,T,U,A,D)},x=g(d,"unsortedSegmentSum",s,h,a),b=j({inputs:{x},backend:e,attrs:{shape:m}}),I=b;if(c!=null){p.push(b);let w=S.getUndoAxesPermutation(c);I=Zt({inputs:{x:I},backend:e,attrs:{perm:w}})}return p.forEach(w=>e.disposeIntermediateTensorInfo(w)),I}var RE={kernelName:tp,backendName:"webgl",kernelFunc:d5};var h5=[hT,xT,yT,bT,wT,CT,ST,vT,kT,ET,$T,AT,_T,DT,RT,FT,OT,PT,MT,BT,LT,GT,zT,WT,UT,jT,YT,ZT,sT,JT,ek,rk,ok,nk,sk,ak,ik,pk,uk,ck,fk,dk,hk,gk,xk,yk,bk,Ik,wk,Ck,Sk,vk,Nk,Tk,kk,Ek,Ak,_k,Dk,Rk,Ok,Pk,Mk,Bk,Lk,Vk,Gk,zk,Wk,nT,Uk,tk,Hk,Kk,qk,aT,jk,Xk,Yk,Zk,Qk,Jk,t1,e1,r1,o1,s1,a1,i1,p1,u1,c1,m1,d1,h1,g1,x1,y1,S1,uT,v1,N1,T1,k1,HT,E1,_1,D1,R1,F1,iT,O1,P1,M1,B1,L1,KT,b1,V1,G1,z1,lT,W1,U1,H1,K1,q1,j1,X1,Y1,Z1,Q1,J1,tE,eE,rE,oE,nE,VT,C1,sE,aE,iE,pE,uE,cE,lE,mE,dE,hE,xE,yE,bE,IE,wE,CE,SE,w1,fT,vE,NE,TE,kE,$E,AE,dT,_E,DE,RE,$1];for(let r of h5)ni(r);var g5=De.whereImpl,Jl=class r extends Pr{nextDataId(){return r.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Ao(this,lr())}write(t,e,o){this.firstUse&&(this.firstUse=!1,F().get("IS_NODE")&&S.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return S.mergeRealAndImagArrays(n,s)}return y.convertBackendValuesAndArrayBuffer(this.data.get(t).values,e)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return at(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return at(t.shape,t.dtype,e)}makeOutput(t,e,o){return lr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){H([t],"where");let e=this.readSync(t.dataId);return g5(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};Jl.nextDataId=0;Pp("cpu",()=>new Jl,1);var zb=ht("Elu",r=>r>=0?r:Math.exp(r)-1),FE={kernelName:"Elu",backendName:"cpu",kernelFunc:zb};function Wb(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;H([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,p=y.getTypedArrayFromDType("float32",a);for(let u=0;u<i.length;u++)p[u]=i[u]<0?s*i[u]:i[u];return e.makeTensorInfo(n.shape,"float32",p)}var OE={kernelName:xn,backendName:"cpu",kernelFunc:Wb};var x5=Nt((r,t)=>r<0?t*r:r);function Ub(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;H([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,p]=x5(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(p,"float32",i)}var PE={kernelName:Bn,backendName:"cpu",kernelFunc:Ub};var Hb=ht(Gn,r=>Math.max(0,r)),ME={kernelName:Gn,backendName:"cpu",kernelFunc:Hb};var Kb=ht(Un,r=>Math.min(Math.max(0,r),6)),BE={kernelName:Un,backendName:"cpu",kernelFunc:Kb};function pu(r,t,e,o,n){if(e==="linear")return Ve({inputs:{x:t},backend:r});if(e==="relu")return Hb({inputs:{x:t},backend:r});if(e==="elu")return zb({inputs:{x:t},backend:r});if(e==="relu6")return Kb({inputs:{x:t},backend:r});if(e==="prelu")return Ub({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return Wb({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return db({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function Tt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),p=y.sizeFromShape(i);y.assert(a===p,()=>`The new shape (${i}) has ${p} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let u=e.data.get(n.dataId);if(u.complexTensorInfos!=null){let c=u.complexTensorInfos.real,l=u.complexTensorInfos.imag;c.shape=i,l.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var LE={kernelName:ua,backendName:"cpu",kernelFunc:Tt};function qb(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;H([n,s],"matMul");let p=n.shape.length,u=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],l=i?s.shape[u-1]:s.shape[u-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[u-2]:s.shape[u-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=y.sizeFromShape(d),x=y.sizeFromShape(h),I=pr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(c===l,()=>`Error in matMul: inner shapes (${c}) and (${l}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let w=a?[g,c,m]:[g,m,c],T=i?[x,f,l]:[x,l,f],$=Tt({inputs:{x:n},backend:e,attrs:{shape:w}}),A=Tt({inputs:{x:s},backend:e,attrs:{shape:T}}),D=a?$.shape[1]:$.shape[2],R=a?$.shape[2]:$.shape[1],O=i?A.shape[1]:A.shape[2],P=Math.max(g,x),B=e.data.get($.dataId).values,L=e.data.get(A.dataId).values,G=y.computeStrides($.shape),V=y.computeStrides(A.shape),[U,K,W]=a?[G[0],1,G[1]]:[G[0],G[1],1],[q,X,Q]=i?[1,V[1],V[0]]:[V[1],1,V[0]],tt=R*O,Y=at([P,R,O],$.dtype),rt=Y.values,et=e.blockSize;for(let nt=0;nt<P;nt++){let mt=nt%g,xt=nt%x;for(let gt=0;gt<R;gt+=et){let kt=Math.min(gt+et,R);for(let Et=0;Et<O;Et+=et){let Wt=Math.min(Et+et,O);for(let qt=0;qt<D;qt+=et){let oe=Math.min(qt+et,D);for(let jt=gt;jt<kt;jt++)for(let Ht=Et;Ht<Wt;Ht++){let ne=0;for(let Qt=qt;Qt<oe;Qt++){let Qr=B[mt*U+jt*K+Qt*W],Ne=L[Qt*q+Ht*X+xt*Q];ne+=Qr*Ne}rt[nt*tt+(jt*O+Ht)]+=ne}}}}}return e.disposeIntermediateTensorInfo($),e.disposeIntermediateTensorInfo(A),e.makeTensorInfo(I,Y.dtype,Y.values)}var VE={kernelName:zo,backendName:"cpu",kernelFunc:qb};function y5(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:u,activation:c,leakyreluAlpha:l}=o,m,f,d,h=[];m=qb({inputs:{a:n,b:s},attrs:{transposeA:p,transposeB:u},backend:e}),a&&(f=As({inputs:{a:m,b:a},backend:e}),h.push(m),m=f),c&&(d=pu(e,m,c,i,l),h.push(m),m=d);for(let x of h)e.disposeIntermediateTensorInfo(x);return m}var GE={kernelName:ao,backendName:"cpu",kernelFunc:y5};var b5=ht(Ro,r=>Math.acos(r)),zE={kernelName:Ro,backendName:"cpu",kernelFunc:b5};var I5=ht(Fo,r=>Math.acosh(r)),WE={kernelName:Fo,backendName:"cpu",kernelFunc:I5};function w5(r){let{inputs:t,backend:e}=r,o=t;H(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=at(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let p=n[i];for(let u=0;u<a.length;u++)a[u]+=p[u]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var UE={kernelName:Oo,backendName:"cpu",kernelFunc:w5};function C5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;H(n,"all");let i=y.parseAxisParam(s,n.shape),p=i,u=S.getAxesPermutation(p,n.shape.length),c=n;u!=null&&(c=re({inputs:{x:n},backend:e,attrs:{perm:u}}),p=S.getInnerMostAxes(p.length,n.shape.length)),S.assertAxesAreInnerMostDims("all",p,c.shape.length);let[l,m]=S.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,I=h[b];for(let w=0;w<f;++w){let T=h[b+w];I=I&&T}d[x]=I}u!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(l,c.dtype,d);if(a){let x=S.expandShapeToKeepDim(l,i),b=Tt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var HE={kernelName:"All",backendName:"cpu",kernelFunc:C5};function S5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;H(n,"any");let i=y.parseAxisParam(s,n.shape),p=i,u=S.getAxesPermutation(p,n.shape.length),c=n;u!=null&&(c=re({inputs:{x:n},backend:e,attrs:{perm:u}}),p=S.getInnerMostAxes(p.length,n.shape.length)),S.assertAxesAreInnerMostDims("any",p,c.shape.length);let[l,m]=S.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,I=h[b];for(let w=0;w<f;++w){let T=h[b+w];I=I||T}d[x]=I}u!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(l,c.dtype,d);if(a){let x=S.expandShapeToKeepDim(l,i),b=Tt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var KE={kernelName:"Any",backendName:"cpu",kernelFunc:S5};function v5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;H(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=S.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=re({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=S.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],S.assertAxesAreInnerMostDims("argMax",a,p.shape.length);let[c,l]=S.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(l),h=e.data.get(p.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],I=0;for(let w=0;w<d;++w){let T=h[x+w];T>b&&(b=T,I=w)}f[g]=I}return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(c,"int32",f)}var qE={kernelName:Ms,backendName:"cpu",kernelFunc:v5};function N5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;H(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=S.getAxesPermutation(a,n.shape.length),p=n,u=[];i!=null&&(p=re({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(p),a=S.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],S.assertAxesAreInnerMostDims("argMin",a,p.shape.length);let[c,l]=S.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(l),h=e.data.get(p.dataId).values;for(let g=0;g<f.length;++g){let x=g*d,b=h[x],I=0;for(let w=0;w<d;++w){let T=h[x+w];T<b&&(b=T,I=w)}f[g]=I}return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(c,"int32",f)}var jE={kernelName:Bs,backendName:"cpu",kernelFunc:N5};var T5=ht(Po,r=>Math.asin(r)),XE={kernelName:Po,backendName:"cpu",kernelFunc:T5};var k5=ht(Mo,r=>Math.asinh(r)),YE={kernelName:Mo,backendName:"cpu",kernelFunc:k5};var E5=ht(Bo,r=>Math.atan(r)),ZE={kernelName:Bo,backendName:"cpu",kernelFunc:E5};var $5=Nt((r,t)=>Math.atan2(r,t)),A5=Dt(Vo,$5),QE={kernelName:Vo,backendName:"cpu",kernelFunc:A5};var _5=ht(Lo,r=>Math.atanh(r)),JE={kernelName:Lo,backendName:"cpu",kernelFunc:_5};function ic(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,p=n.dilationHeight,u=n.dilationWidth,c=n.effectiveFilterHeight,l=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,h=at(n.outShape,e),g=h.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],I=n.outShape[3];for(let w=0;w<n.batchSize;++w){let T=w*x,$=w*o[0];for(let A=0;A<n.inChannels;++A)for(let D=0;D<n.outHeight;++D){let R=D*a-m,O=Math.max(0,R),P=Math.min(n.inHeight,c+R),B=T+D*b;for(let L=0;L<n.outWidth;++L){let G=L*i-f,V=Math.max(0,G),U=Math.min(n.inWidth,l+G),K=d,W=0,q=0;for(let Q=O;Q<P;Q+=p){let tt=$+Q*o[1];for(let Y=V;Y<U;Y+=u){let rt=tt+Y*o[2],et=r[rt+A];s==="max"&&et>K?K=et:s==="avg"&&(W+=et,q++)}if(isNaN(K))break}let X=B+L*I+A;g[X]=s==="avg"?W/q:K}}}return h}function vh(r,t,e,o,n=!1,s=!1){let a=at(o.outShape,"int32"),i=o.strideHeight,p=o.strideWidth,u=o.dilationHeight,c=o.dilationWidth,l=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,h=at(t,e,r);for(let g=0;g<o.batchSize;++g)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let I=b*i-f,w=I;for(;w<0;)w+=u;let T=Math.min(o.inHeight,l+I);for(let $=0;$<o.outWidth;++$){let A=$*p-d,D=A;for(;D<0;)D+=c;let R=Math.min(o.inWidth,m+A),O=Number.NEGATIVE_INFINITY,P=-1;for(let B=w;B<T;B+=u){let L=B-I;for(let G=D;G<R;G+=c){let V=G-A,U=h.get(g,B,G,x);U>O&&(O=U,n?P=s?((g*o.inHeight+B)*o.inWidth+G)*o.inChannels+x:(B*o.inWidth+G)*o.inChannels+x:P=L*m+V)}}a.set(P,g,b,$,x)}}return a}function Nh(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,p=n.strideWidth,u=n.dilationDepth,c=n.dilationHeight,l=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,h=n.padInfo.front,g=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,I=at(n.outShape,e),w=I.values,T=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[2]*n.outShape[3]*n.outShape[4],A=n.outShape[3]*n.outShape[4],D=n.outShape[4];for(let R=0;R<n.batchSize;++R){let O=R*T,P=R*o[0];for(let B=0;B<n.inChannels;++B)for(let L=0;L<n.outDepth;++L){let G=L*a-h,V=G;for(;V<0;)V+=u;let U=Math.min(n.inDepth,m+G),K=O+L*$;for(let W=0;W<n.outHeight;++W){let q=W*i-g,X=q;for(;X<0;)X+=c;let Q=Math.min(n.inHeight,f+q),tt=K+W*A;for(let Y=0;Y<n.outWidth;++Y){let rt=Y*p-x,et=rt;for(;et<0;)et+=l;let nt=Math.min(n.inWidth,d+rt),mt=tt+Y*D,xt=b,gt=0,kt=0;for(let Wt=V;Wt<U;Wt+=u){let qt=P+Wt*o[1];for(let oe=X;oe<Q;oe+=c){let jt=qt+oe*o[2];for(let Ht=et;Ht<nt;Ht+=l){let ne=jt+Ht*o[3],Qt=r[ne+B];if(s==="max"&&Qt>xt?xt=Qt:s==="avg"&&(gt+=Qt,kt++),isNaN(xt))break}if(isNaN(xt))break}if(isNaN(xt))break}let Et=mt+B;w[Et]=s==="avg"?gt/Math.max(kt,1):xt}}}}return I}function t2(r,t){let e=at(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,p=t.dilationWidth,u=t.effectiveFilterDepth,c=t.effectiveFilterHeight,l=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let b=x*o-m,I=b;for(;I<0;)I+=a;let w=Math.min(t.inDepth,u+b);for(let T=0;T<t.outHeight;++T){let $=T*n-f,A=$;for(;A<0;)A+=i;let D=Math.min(t.inHeight,c+$);for(let R=0;R<t.outWidth;++R){let O=R*s-d,P=O;for(;P<0;)P+=p;let B=Math.min(t.inWidth,l+O),L=Number.NEGATIVE_INFINITY,G=-1;for(let V=I;V<w;V+=a){let U=V-b;for(let K=A;K<D;K+=i){let W=K-$;for(let q=P;q<B;q+=p){let X=q-O,Q=r.get(h,V,K,q,g);Q>=L&&(L=Q,G=U*c*l+W*c+X)}}}e.set(G,h,x,T,R,g)}}}return e}function D5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;H(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(S.eitherStridesOrDilationsAreOne(a,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=S.computePool2DInfo(n.shape,s,a,u,i,p),l;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))l=Ve({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=ic(m,n.shape,n.dtype,f,c,"avg");l=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return l}var e2={kernelName:Go,backendName:"cpu",kernelFunc:D5};function R5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o;H(n,"avgPool3d");let c=S.computePool3DInfo(n.shape,s,a,1,i,p,u),l=e.data.get(n.dataId).values,m=Nh(l,n.shape,n.dtype,y.computeStrides(n.shape),c,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var r2={kernelName:Ls,backendName:"cpu",kernelFunc:R5};function F5(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o;H([n,s],"avgPool3DGrad");let c=S.computePool3DInfo(s.shape,a,i,1,p,u),l=c.strideDepth,m=c.strideHeight,f=c.strideWidth,d=c.filterDepth,h=c.filterHeight,g=c.filterWidth,x=c.dilationDepth,b=c.dilationHeight,I=c.dilationWidth,w=c.effectiveFilterDepth,T=c.effectiveFilterHeight,$=c.effectiveFilterWidth,A=w-1-c.padInfo.front,D=$-1-c.padInfo.left,R=T-1-c.padInfo.top,O=at(s.shape,"float32"),P=1/(d*h*g),B=e.bufferSync(n);for(let L=0;L<c.batchSize;++L)for(let G=0;G<c.inChannels;++G)for(let V=0;V<c.inDepth;++V)for(let U=0;U<c.inHeight;++U)for(let K=0;K<c.inWidth;++K){let W=V-A,q=U-R,X=K-D,Q=0;for(let tt=0;tt<w;tt+=x){let Y=(W+tt)/l;if(!(Y<0||Y>=c.outDepth||Math.floor(Y)!==Y))for(let rt=0;rt<T;rt+=b){let et=(q+rt)/m;if(!(et<0||et>=c.outHeight||Math.floor(et)!==et))for(let nt=0;nt<$;nt+=I){let mt=(X+nt)/f;if(mt<0||mt>=c.outWidth||Math.floor(mt)!==mt)continue;let xt=B.get(L,Y,et,mt,G);Q+=xt}}}O.set(Q*P,L,V,U,K,G)}return e.makeTensorInfo(O.shape,O.dtype,O.values)}var o2={kernelName:Pi,backendName:"cpu",kernelFunc:F5};function O5(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;H([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:u}=o,c=S.computePool2DInfo(a.shape,i,p,1,u),l=c.strideHeight,m=c.strideWidth,f=c.filterHeight,d=c.filterWidth,h=c.dilationHeight,g=c.dilationWidth,x=c.effectiveFilterHeight,b=c.effectiveFilterWidth,I=b-1-c.padInfo.left,w=x-1-c.padInfo.top,T=at(a.shape,"float32"),$=1/(f*d),A=e.data.get(n.dataId).values,D=at(n.shape,"float32",A);for(let R=0;R<c.batchSize;++R)for(let O=0;O<c.inChannels;++O)for(let P=0;P<c.inHeight;++P)for(let B=0;B<c.inWidth;++B){let L=P-w,G=B-I,V=0;for(let U=0;U<x;U+=h){let K=(L+U)/l;if(!(K<0||K>=c.outHeight||Math.floor(K)!==K))for(let W=0;W<b;W+=g){let q=(G+W)/m;if(q<0||q>=c.outWidth||Math.floor(q)!==q)continue;let X=D.get(R,K,q,O);V+=X}}T.set(V*$,R,P,B,O)}return e.makeTensorInfo(T.shape,T.dtype,T.values)}var n2={kernelName:Oi,backendName:"cpu",kernelFunc:O5};function P5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:p}=t;y.assert(i.shape.length===p.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),H([n,i,p,s,a],"batchNorm");let{varianceEpsilon:u}=o;u==null&&(u=.001);let c=e.data.get(n.dataId).values,l=e.data.get(i.dataId).values,m=e.data.get(p.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),h=new Float32Array(c.length),g=d.length,x=f.length,b=m.length,I=l.length,w=0,T=0,$=0,A=0;for(let D=0;D<c.length;++D)h[D]=d[w++]+(c[D]-l[T++])*f[$++]/Math.sqrt(m[A++]+u),w>=g&&(w=0),T>=I&&(T=0),$>=x&&($=0),A>=b&&(A=0);return e.makeTensorInfo(n.shape,n.dtype,h)}var s2={kernelName:cn,backendName:"cpu",kernelFunc:P5};function M5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;H([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),p=S.getReshaped(n.shape,s,i),u=S.getPermuted(p.length,s.length),c=S.getReshapedPermuted(n.shape,s,i),l=S.getSliceBeginCoords(a,s.length),m=S.getSliceSize(c,a,s.length),f=Tt({inputs:{x:n},backend:e,attrs:{shape:p}}),d=re({inputs:{x:f},backend:e,attrs:{perm:u}}),h=Tt({inputs:{x:d},backend:e,attrs:{shape:c}}),g=Xr({inputs:{x:h},backend:e,attrs:{begin:l,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var a2={kernelName:Vs,backendName:"cpu",kernelFunc:M5};function B5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,u=Xu(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}var i2={kernelName:Wo,backendName:"cpu",kernelFunc:B5};function L5(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=S.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var p2={kernelName:Gs,backendName:"cpu",kernelFunc:L5};var V5=ht(oo,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),u2={kernelName:oo,backendName:"cpu",kernelFunc:V5};var G5=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values;for(let u=0;u<i.length;u++){let c=i[u],l=p[u];o[u]=Math.hypot(c,l)}return e.makeOutput(o,t.shape,"float32")},c2={kernelName:Bi,backendName:"cpu",kernelFunc:G5};function Ds(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var l2={kernelName:Ki,backendName:"cpu",kernelFunc:Ds};function ki(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(h=>h.shape);S.assertParamsConsistent(a,s);let i=S.computeOutShape(t.map(h=>h.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(h=>y.sizeFromShape(h.shape)>0);if(p.length===1)return Ve({inputs:{x:p[0]},backend:e});if(p[0].dtype==="complex64"){let h=p.map(w=>Kr({inputs:{input:w},backend:e})),g=p.map(w=>Ds({inputs:{input:w},backend:e})),x=ki({inputs:h,backend:e,attrs:{axis:s}}),b=ki({inputs:g,backend:e,attrs:{axis:s}}),I=ve({inputs:{real:x,imag:b},backend:e});return h.forEach(w=>e.disposeIntermediateTensorInfo(w)),g.forEach(w=>e.disposeIntermediateTensorInfo(w)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),I}let u=p.map(h=>{let x=[-1,y.sizeFromShape(h.shape.slice(s))];return Tt({inputs:{x:h},backend:e,attrs:{shape:x}})}),c=u.map(h=>({vals:e.data.get(h.dataId).values,shape:h.shape}));i=S.computeOutShape(u.map(h=>h.shape),1);let l=u[0].shape[0]===1,m=jp(c,i,t[0].dtype,l),f=S.computeOutShape(p.map(h=>h.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var m2={kernelName:zs,backendName:"cpu",kernelFunc:ki};function jb(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:u,dimRoundingMode:c}=o;H([n,s],"conv2d");let l=S.convertConv2DDataFormat(p),m=S.computeConv2DInfo(n.shape,s.shape,a,u,i,c,!1,l),f=m.filterHeight,d=m.filterWidth,h=m.dilationHeight,g=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,I=m.dataFormat==="channelsLast",w=new Pt(m.outShape,n.dtype),T=y.computeStrides(n.shape),$=y.computeStrides(s.shape),A=T[0],D=I?T[1]:T[2],R=I?T[2]:1,O=I?1:T[1],P=w.strides[0],B=I?w.strides[1]:w.strides[2],L=I?w.strides[2]:1,G=I?1:w.strides[1],V=e.data.get(n.dataId).values,U=e.data.get(s.dataId).values,K=w.values;for(let W=0;W<m.batchSize;++W){let q=W*A,X=W*P;for(let Q=0;Q<m.outHeight;++Q){let tt=X+Q*B,Y=Q*m.strideHeight-b;for(let rt=0;rt<f;++rt){let et=Y+rt*h;if(et<0||et>=m.inHeight)continue;let nt=rt*$[0],mt=q+et*D;for(let xt=0;xt<m.outWidth;++xt){let gt=tt+xt*L,kt=xt*m.strideWidth-x;for(let Et=0;Et<d;++Et){let Wt=kt+Et*g;if(Wt<0||Wt>=m.inWidth)continue;let qt=nt+Et*$[1],oe=mt+Wt*R,jt=qt;for(let Ht=0;Ht<m.inChannels;++Ht){let ne=V[oe+Ht*O];for(let Qt=0;Qt<m.outChannels;++Qt)K[gt+Qt*G]+=ne*U[jt+Qt];jt+=m.outChannels}}}}}}return e.makeTensorInfo(w.shape,w.dtype,K)}var f2={kernelName:Ko,backendName:"cpu",kernelFunc:jb};function z5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:u,filterShape:c}=o;H([n,s],"conv2dBackpropFilter");let l=S.convertConv2DDataFormat(p),m=S.computeConv2DInfo(n.shape,c,a,1,i,u,!1,l),{strideHeight:f,strideWidth:d,filterHeight:h,filterWidth:g}=m,x=m.dataFormat==="channelsLast",b=new Pt(m.filterShape,"float32"),I=m.padInfo.left,w=m.padInfo.top,T=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,A=new Pt(n.shape,n.dtype,T),D=new Pt(s.shape,s.dtype,$);for(let R=0;R<h;++R){let O=Math.max(0,Math.ceil((w-R)/f)),P=Math.min(m.outHeight,(m.inHeight+w-R)/f);for(let B=0;B<g;++B){let L=Math.max(0,Math.ceil((I-B)/d)),G=Math.min(m.outWidth,(m.inWidth+I-B)/d);for(let V=0;V<m.inChannels;++V)for(let U=0;U<m.outChannels;++U){let K=0;for(let W=0;W<m.batchSize;++W)for(let q=O;q<P;++q){let X=R+q*f-w;for(let Q=L;Q<G;++Q){let tt=B+Q*d-I;x?K+=A.get(W,X,tt,V)*D.get(W,q,Q,U):K+=A.get(W,V,X,tt)*D.get(W,U,q,Q)}}b.set(K,R,B,V,U)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var d2={kernelName:Li,backendName:"cpu",kernelFunc:z5};function W5(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:u,dimRoundingMode:c}=o;H([n,s],"conv2dBackpropInput");let l=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=S.convertConv2DDataFormat(u),d=S.computeConv2DInfo(a,s.shape,i,1,p,c,!1,f),h=new Pt(d.inShape,"float32"),g=h.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[I,w,T]=l,{batchSize:$,filterHeight:A,filterWidth:D,inChannels:R,inHeight:O,inWidth:P,outChannels:B,outHeight:L,outWidth:G,strideHeight:V,strideWidth:U}=d;f=d.dataFormat;let K=A-1-d.padInfo.top,W=D-1-d.padInfo.left,q=f==="channelsLast",X=h.strides[0],Q=q?h.strides[1]:h.strides[2],tt=q?h.strides[2]:1,Y=q?1:h.strides[1],rt=m[0],et=q?m[1]:m[2],nt=q?m[2]:1,mt=q?1:m[1];for(let xt=0;xt<$;++xt)for(let gt=0;gt<R;++gt)for(let kt=0;kt<O;++kt){let Et=kt-K,Wt=Math.max(0,Math.ceil(Et/V)),qt=Math.min(L,(A+Et)/V);for(let oe=0;oe<P;++oe){let jt=oe-W,Ht=Math.max(0,Math.ceil(jt/U)),ne=Math.min(G,(D+jt)/U),Qt=0;for(let Ne=Wt;Ne<qt;++Ne){let ko=Ne*V-Et;for(let rr=Ht;rr<ne;++rr){let or=rr*U-jt,nr=rt*xt+et*Ne+nt*rr,sr=I*(A-1-ko)+w*(D-1-or)+T*gt;for(let Eo=0;Eo<B;++Eo){let $o=x[nr+mt*Eo],br=b[sr+Eo];Qt+=$o*br}}}let Qr=X*xt+Q*kt+tt*oe+Y*gt;g[Qr]=Qt}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var h2={kernelName:qo,backendName:"cpu",kernelFunc:W5};function U5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;H([n,s],"conv3d");let u=S.computeConv3DInfo(n.shape,s.shape,a,p,i),{filterDepth:c,filterHeight:l,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:h,padInfo:g}=u,x=g.front,b=g.left,I=g.top,w=new Pt(u.outShape,n.dtype),T=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,A=w.values,D=y.computeStrides(n.shape),R=y.computeStrides(s.shape);for(let O=0;O<u.batchSize;++O){let P=O*D[0],B=O*w.strides[0];for(let L=0;L<u.outDepth;++L){let G=B+L*w.strides[1],V=L*u.strideDepth-x;for(let U=0;U<c;++U){let K=V+U*f;if(K<0||K>=u.inDepth)continue;let W=U*R[0],q=P+K*D[1];for(let X=0;X<u.outHeight;++X){let Q=G+X*w.strides[2],tt=X*u.strideHeight-I;for(let Y=0;Y<l;++Y){let rt=tt+Y*d;if(rt<0||rt>=u.inHeight)continue;let et=W+Y*R[1],nt=q+rt*D[2];for(let mt=0;mt<u.outWidth;++mt){let xt=Q+mt*u.outChannels,gt=mt*u.strideWidth-b;for(let kt=0;kt<m;++kt){let Et=gt+kt*h;if(Et<0||Et>=u.inWidth)continue;let Wt=et+kt*R[2],qt=nt+Et*u.inChannels,oe=Wt;for(let jt=0;jt<u.inChannels;++jt){let Ht=T[qt+jt];for(let ne=0;ne<u.outChannels;++ne)A[xt+ne]+=Ht*$[oe+ne];oe+=u.outChannels}}}}}}}}return e.makeTensorInfo(w.shape,w.dtype,w.values)}var g2={kernelName:jo,backendName:"cpu",kernelFunc:U5};function H5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;H([n,s],"conv3dBackpropFilterV2");let u=y.computeStrides(n.shape),c=y.computeStrides(s.shape),l=S.computeConv3DInfo(n.shape,p,a,1,i),m=l.strideDepth,f=l.strideHeight,d=l.strideWidth,h=l.filterDepth,g=l.filterHeight,x=l.filterWidth,b=new Pt(l.filterShape,"float32"),I=b.values,[w,T,$,A]=b.strides,D=e.data.get(s.dataId).values,[R,O,P,B]=c,L=e.data.get(n.dataId).values,[G,V,U,K]=u,W=l.padInfo.front,q=l.padInfo.left,X=l.padInfo.top;for(let Q=0;Q<h;++Q){let tt=Math.max(0,Math.ceil((W-Q)/m)),Y=Math.min(l.outDepth,(l.inDepth+W-Q)/m),rt=Q*w;for(let et=0;et<g;++et){let nt=Math.max(0,Math.ceil((X-et)/f)),mt=Math.min(l.outHeight,(l.inHeight+X-et)/f),xt=et*T+rt;for(let gt=0;gt<x;++gt){let kt=Math.max(0,Math.ceil((q-gt)/d)),Et=Math.min(l.outWidth,(l.inWidth+q-gt)/d),Wt=gt*$+xt;for(let qt=0;qt<l.inChannels;++qt){let oe=qt*A+Wt;for(let jt=0;jt<l.outChannels;++jt){let Ht=0;for(let ne=0;ne<l.batchSize;++ne){let Qt=ne*G,Qr=ne*R;for(let Ne=tt;Ne<Y;++Ne){let rr=(Q+Ne*m-W)*V+Qt,or=Ne*O+Qr;for(let nr=nt;nr<mt;++nr){let Eo=(et+nr*f-X)*U+rr,$o=nr*P+or;for(let br=kt;br<Et;++br){let cu=(gt+br*d-q)*K+Eo,ja=br*B+$o;Ht+=L[cu+qt]*D[ja+jt]}}}}I[oe+jt]=Ht}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var x2={kernelName:Za,backendName:"cpu",kernelFunc:H5};function K5(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;H([n],"conv3dBackpropInputV2");let u=y.computeStrides(n.shape),c=y.computeStrides(s.shape),l=S.computeConv3DInfo(p,s.shape,i,1,a),m=new Pt(l.inShape,"float32"),f=m.values,[d,h,g,x]=m.strides,b=e.data.get(n.dataId).values,[I,w,T,$]=u,A=e.data.get(s.dataId).values,[D,R,O,P]=c,{batchSize:B,filterDepth:L,filterHeight:G,filterWidth:V,inChannels:U,inDepth:K,inHeight:W,inWidth:q,outChannels:X,outDepth:Q,outHeight:tt,outWidth:Y,strideDepth:rt,strideHeight:et,strideWidth:nt}=l,mt=L-1-l.padInfo.front,xt=G-1-l.padInfo.top,gt=V-1-l.padInfo.left;for(let kt=0;kt<B;++kt)for(let Et=0;Et<U;++Et)for(let Wt=0;Wt<K;++Wt){let qt=Wt-mt,oe=Math.max(0,Math.ceil(qt/rt)),jt=Math.min(Q,(L+qt)/rt);for(let Ht=0;Ht<W;++Ht){let ne=Ht-xt,Qt=Math.max(0,Math.ceil(ne/et)),Qr=Math.min(tt,(G+ne)/et);for(let Ne=0;Ne<q;++Ne){let ko=Ne-gt,rr=Math.max(0,Math.ceil(ko/nt)),or=Math.min(Y,(V+ko)/nt),nr=0;for(let sr=oe;sr<jt;++sr){let Eo=sr*rt-qt;for(let $o=Qt;$o<Qr;++$o){let br=$o*et-ne;for(let $i=rr;$i<or;++$i){let cu=$i*nt-ko,ja=I*kt+w*sr+T*$o+$*$i,Ue=D*(L-1-Eo)+R*(G-1-br)+O*(V-1-cu)+P*Et;for(let Ai=0;Ai<X;++Ai){let Gh=b[ja+Ai],zh=A[Ue+Ai];nr+=Gh*zh}}}}f[d*kt+h*Wt+g*Ht+x*Ne+Et]=nr}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var y2={kernelName:Xo,backendName:"cpu",kernelFunc:K5};var q5=ht("Cos",r=>Math.cos(r)),b2={kernelName:"Cos",backendName:"cpu",kernelFunc:q5};var j5=ht(Yo,r=>Math.cosh(r)),I2={kernelName:Yo,backendName:"cpu",kernelFunc:j5};function X5(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:u}=o,[c,l,m,f]=n.shape,d=s.shape[0],[h,g]=i,x=at([d,h,g,f],"float32"),b=e.data.get(s.dataId).values,I=e.data.get(a.dataId).values,w=e.data.get(n.dataId).values,T=y.computeStrides(n.shape),$=y.computeStrides(x.shape);for(let A=0;A<d;A++){let D=A*4,R=b[D],O=b[D+1],P=b[D+2],B=b[D+3],L=I[A];if(L>=c)continue;let G=h>1?(P-R)*(l-1)/(h-1):0,V=g>1?(B-O)*(m-1)/(g-1):0;for(let U=0;U<h;U++){let K=h>1?R*(l-1)+U*G:.5*(R+P)*(l-1);if(K<0||K>l-1){for(let W=0;W<g;W++)for(let q=0;q<f;q++){let X=q+W*$[2]+U*$[1]+A*$[0];x.values[X]=u}continue}if(p==="bilinear"){let W=Math.floor(K),q=Math.ceil(K),X=K-W;for(let Q=0;Q<g;Q++){let tt=g>1?O*(m-1)+Q*V:.5*(O+B)*(m-1);if(tt<0||tt>m-1){for(let nt=0;nt<f;nt++){let mt=nt+Q*$[2]+U*$[1]+A*$[0];x.values[mt]=u}continue}let Y=Math.floor(tt),rt=Math.ceil(tt),et=tt-Y;for(let nt=0;nt<f;nt++){let mt=nt+Y*T[2]+W*T[1]+L*T[0],xt=w[mt];mt=nt+rt*T[2]+W*T[1]+L*T[0];let gt=w[mt];mt=nt+Y*T[2]+q*T[1]+L*T[0];let kt=w[mt];mt=nt+rt*T[2]+q*T[1]+L*T[0];let Et=w[mt],Wt=xt+(gt-xt)*et,qt=kt+(Et-kt)*et;mt=nt+Q*$[2]+U*$[1]+A*$[0],x.values[mt]=Wt+(qt-Wt)*X}}}else for(let W=0;W<g;++W){let q=g>1?O*(m-1)+W*V:.5*(O+B)*(m-1);if(q<0||q>m-1){for(let tt=0;tt<f;tt++){let Y=tt+W*$[2]+U*$[1]+A*$[0];x.values[Y]=u}continue}let X=Math.round(q),Q=Math.round(K);for(let tt=0;tt<f;tt++){let Y=tt+X*T[2]+Q*T[1]+L*T[0],rt=tt+W*$[2]+U*$[1]+A*$[0];x.values[rt]=w[Y]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var w2={kernelName:Jo,backendName:"cpu",kernelFunc:X5};function Y5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;H(n,"cumprod");let p=S.getAxesPermutation([s],n.shape.length),u=n;p!=null&&(u=re({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=S.getInnerMostAxes(1,n.shape.length)[0];if(c!==u.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${c}`);let l=me(u.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(u.shape),l),f=e.data.get(u.dataId).values,d=u.shape[u.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let I=h(x,b);if(b===0)m[I]=a?1:f[I];else{let w=h(x,b-1);m[I]=a?f[w]*m[w]:f[I]*m[w]}}let g=e.makeTensorInfo(u.shape,l,m);if(p!=null){let x=S.getUndoAxesPermutation(p),b=re({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(u),b}return g}var C2={kernelName:Zo,backendName:"cpu",kernelFunc:Y5};function Z5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;H(n,"cumsum");let p=S.getAxesPermutation([s],n.shape.length),u=n;p!=null&&(u=re({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=S.getInnerMostAxes(1,n.shape.length)[0];if(c!==u.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${c}`);let l=me(u.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(u.shape),l),f=e.data.get(u.dataId).values,d=u.shape[u.shape.length-1],h=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let I=h(x,b);if(b===0)m[I]=a?0:f[I];else{let w=h(x,b-1);m[I]=a?f[w]+m[w]:f[I]+m[w]}}let g=e.makeTensorInfo(u.shape,l,m);if(p!=null){let x=S.getUndoAxesPermutation(p),b=re({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(u),b}return g}var S2={kernelName:Qo,backendName:"cpu",kernelFunc:Z5};function Q5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,c=Xu(p,u,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),u=e.bufferSync(s),c=Mf(p,u,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var v2={kernelName:Us,backendName:"cpu",kernelFunc:Q5};function J5(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],p=n.shape[1],u=n.shape[2],c=n.shape[3],l=p*s,m=u*s,f=c/(s*s),d=e.data.get(n.dataId).values,h=new Float32Array(i*l*m*f),g=0;for(let x=0;x<i;++x)for(let b=0;b<l;++b){let I=Math.floor(b/s),w=b%s;for(let T=0;T<m;++T){let $=Math.floor(T/s),A=T%s,D=(w*s+A)*f;for(let R=0;R<f;++R){let P=R+D+c*($+u*(I+p*x));h[g++]=d[P]}}}return e.makeTensorInfo([i,l,m,f],n.dtype,h)}var N2={kernelName:tn,backendName:"cpu",kernelFunc:J5};function Xb(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:u}=o;H([n,s],"depthwiseConv2DNative");let c=y.computeStrides(n.shape),l=y.computeStrides(s.shape),m=p;m==null&&(m=[1,1]),y.assert(S.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=S.computeConv2DInfo(n.shape,s.shape,a,m,i,u,!0),{filterHeight:d,filterWidth:h,dilationHeight:g,dilationWidth:x,padInfo:b}=f,I=b.left,w=b.top,T=f.outChannels/f.inChannels,$=new Pt(f.outShape,n.dtype),A=e.data.get(n.dataId).values,D=e.data.get(s.dataId).values,R=$.values;for(let O=0;O<f.batchSize;++O){let P=O*c[0],B=O*$.strides[0];for(let L=0;L<f.outHeight;++L){let G=B+L*$.strides[1],V=L*f.strideHeight-w;for(let U=0;U<d;++U){let K=V+U*g;if(K<0||K>=f.inHeight)continue;let W=U*l[0],q=P+K*c[1];for(let X=0;X<f.outWidth;++X){let Q=G+X*$.strides[2],tt=X*f.strideWidth-I;for(let Y=0;Y<h;++Y){let rt=tt+Y*x;if(rt<0||rt>=f.inWidth)continue;let et=W+Y*l[1],nt=q+rt*f.inChannels,mt=Q,xt=et;for(let gt=0;gt<f.inChannels;++gt){let kt=A[nt+gt];for(let Et=0;Et<T;++Et)R[mt+Et]+=kt*D[xt+Et];mt+=T,xt+=T}}}}}}return e.makeTensorInfo($.shape,$.dtype,$.values)}var T2={kernelName:en,backendName:"cpu",kernelFunc:Xb};function t8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,filterShape:c}=o;H([n,s],"depthwiseConv2dNativeBackpropFilter");let l=S.computeConv2DInfo(n.shape,c,a,i,p,u,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:h}=l,g=new Pt(l.filterShape,"float32"),x=l.padInfo.left,b=l.padInfo.top,I=l.outChannels/l.inChannels,w=e.data.get(n.dataId).values,T=new Pt(n.shape,n.dtype,w),$=e.data.get(s.dataId).values,A=new Pt(s.shape,s.dtype,$);for(let D=0;D<d;++D){let R=Math.max(0,Math.ceil((b-D)/m)),O=Math.min(l.outHeight,(l.inHeight+b-D)/m);for(let P=0;P<h;++P){let B=Math.max(0,Math.ceil((x-P)/f)),L=Math.min(l.outWidth,(l.inWidth+x-P)/f);for(let G=0;G<l.outChannels;++G){let V=Math.trunc(G/I),U=G%I,K=0;for(let W=0;W<l.batchSize;++W)for(let q=R;q<O;++q){let X=D+q*m-b;for(let Q=B;Q<L;++Q){let tt=P+Q*f-x;K+=T.get(W,X,tt,V)*A.get(W,q,Q,G)}}g.set(K,D,P,V,U)}}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var k2={kernelName:Vi,backendName:"cpu",kernelFunc:t8};function e8(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:u,inputShape:c}=o;H([n,s],"depthwiseConv2DNativeBackpropInput");let l=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=S.computeConv2DInfo(c,s.shape,a,i,p,u,!0),d=new Pt(f.inShape,"float32"),h=d.values,[g,x,b]=d.strides,I=e.data.get(n.dataId).values,[w,T,$]=l,A=e.data.get(s.dataId).values,[D,R,O]=m,{batchSize:P,filterHeight:B,filterWidth:L,inChannels:G,inHeight:V,inWidth:U,outChannels:K,outHeight:W,outWidth:q,strideHeight:X,strideWidth:Q}=f,tt=B-1-f.padInfo.top,Y=L-1-f.padInfo.left,rt=K/G;for(let et=0;et<P;++et)for(let nt=0;nt<G;++nt)for(let mt=0;mt<V;++mt){let xt=mt-tt,gt=Math.max(0,Math.ceil(xt/X)),kt=Math.min(W,(B+xt)/X);for(let Et=0;Et<U;++Et){let Wt=Et-Y,qt=Math.max(0,Math.ceil(Wt/Q)),oe=Math.min(q,(L+Wt)/Q),jt=0;for(let Ht=gt;Ht<kt;++Ht){let ne=Ht*X-xt;for(let Qt=qt;Qt<oe;++Qt){let Qr=Qt*Q-Wt,Ne=w*et+T*Ht+$*Qt,ko=D*(B-1-ne)+R*(L-1-Qr)+O*nt;for(let rr=0;rr<rt;++rr){let or=nt*rt+rr,nr=I[Ne+or],sr=A[ko+rr];jt+=nr*sr}}}h[g*et+x*mt+b*Et+nt]=jt}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var E2={kernelName:Gi,backendName:"cpu",kernelFunc:e8};function r8(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=at([n,n],o.dtype),i=a.values;for(let u=0;u<s.length;u++)i[u*n+u]=s[u];let p=[...o.shape,...o.shape];return e.makeTensorInfo(p,a.dtype,a.values)}var $2={kernelName:Hs,backendName:"cpu",kernelFunc:r8};var A2={kernelName:rn,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,p=t,u=p.data.get(o.dataId).values,c=o.shape.length,l=p.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:h,inChannels:g,outHeight:x,outWidth:b,padInfo:I,strideHeight:w,strideWidth:T,filterHeight:$,filterWidth:A,dilationHeight:D,dilationWidth:R,outShape:O}=S.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),P=y.sizeFromShape(O),B=O.length,L=y.getArrayFromDType(o.dtype,P);for(let V=0;V<f;++V)for(let U=0;U<x;++U){let K=U*w-I.top;for(let W=0;W<b;++W){let q=W*T-I.left;for(let X=0;X<g;++X){let Q=Number.MIN_SAFE_INTEGER;for(let Y=0;Y<$;++Y){let rt=K+Y*D;if(rt>=0&&rt<d)for(let et=0;et<A;++et){let nt=q+et*R;if(nt>=0&&nt<h){let mt=y.locToIndex([V,rt,nt,X],c,y.computeStrides(o.shape)),xt=y.locToIndex([Y,et,X],m,y.computeStrides(n.shape)),gt=u[mt]+l[xt];gt>Q&&(Q=gt)}}}let tt=y.locToIndex([V,U,W,X],B,y.computeStrides(O));L[tt]=Q}}}return{dataId:p.write(y.toTypedArray(L,o.dtype),O,o.dtype),shape:O,dtype:o.dtype}}};var _2={kernelName:Wi,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,u=t,c=y.toNestedArray(o.shape,u.data.get(o.dataId).values),l=y.toNestedArray(n.shape,u.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:I,strideWidth:w,filterHeight:T,filterWidth:$,dilationHeight:A,dilationWidth:D,outShape:R}=S.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===R.length,()=>`Error in ${Wi}, dy must have the same rank as output ${R.length}, but got ${s.rank}`);let O=y.toNestedArray(R,u.data.get(s.dataId).values),P=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let L=0;L<m;++L)for(let G=0;G<g;++G){let V=G*I-b.top;for(let U=0;U<x;++U){let K=U*w-b.left;for(let W=0;W<h;++W){let q=Number.MIN_SAFE_INTEGER,X=0,Q=0;for(let tt=0;tt<T;++tt){let Y=V+tt*A;if(Y>=0&&Y<f)for(let rt=0;rt<$;++rt){let et=K+rt*D;if(et>=0&&et<d){let nt=c[L][Y][et][W]+l[tt][rt][W];nt>q&&(q=nt,X=tt,Q=rt)}}}P[X][Q][W]+=O[L][G][U][W]}}}return{dataId:u.write(y.toTypedArray(P,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var D2={kernelName:zi,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,u=t,c=y.toNestedArray(o.shape,u.data.get(o.dataId).values),l=y.toNestedArray(n.shape,u.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:b,strideHeight:I,strideWidth:w,filterHeight:T,filterWidth:$,dilationHeight:A,dilationWidth:D,outShape:R}=S.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===R.length,()=>`Error in ${zi}, dy must have the same rank as output ${R.length}, but got ${s.rank}`);let O=y.toNestedArray(R,u.data.get(s.dataId).values),P=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let L=0;L<m;++L)for(let G=0;G<g;++G){let V=G*I-b.top;for(let U=0;U<x;++U){let K=U*w-b.left;for(let W=0;W<h;++W){let q=Number.MIN_SAFE_INTEGER,X=V<0?0:V,Q=K<0?0:K;for(let tt=0;tt<T;++tt){let Y=V+tt*A;if(Y>=0&&Y<f)for(let rt=0;rt<$;++rt){let et=K+rt*D;if(et>=0&&et<d){let nt=c[L][Y][et][W]+l[tt][rt][W];nt>q&&(q=nt,X=Y,Q=et)}}}P[L][X][Q][W]+=O[L][G][U][W]}}}return{dataId:u.write(y.toTypedArray(P,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function o8(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{canvas:s,options:a}=o,{contextOptions:i,imageOptions:p}=a||{},u=p?.alpha||1,c=i?.contextType||"2d";if(c!=="2d")throw new Error(`Context type ${i.contextType} is not supported by the CPU backend.`);let l=s.getContext(c,i?.contextAttributes||{});if(l==null)throw new Error(`Could not get the context with ${c} type.`);let[m,f]=n.shape.slice(0,2),d=n.shape.length===2?1:n.shape[2],h=e.data.get(n.dataId).values,g=n.dtype==="float32"?255:1,x=new Uint8ClampedArray(f*m*4);for(let I=0;I<m*f;++I){let w=[0,0,0,255*u];for(let $=0;$<d;$++){let A=h[I*d+$];if(n.dtype==="float32"){if(A<0||A>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${A}.`)}else if(n.dtype==="int32"&&(A<0||A>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${A}.`);d===1?(w[0]=A*g,w[1]=A*g,w[2]=A*g):w[$]=A*g}let T=I*4;x[T+0]=Math.round(w[0]),x[T+1]=Math.round(w[1]),x[T+2]=Math.round(w[2]),x[T+3]=Math.round(w[3])}s.width=f,s.height=m;let b=new ImageData(x,f,m);return l.putImageData(b,0,0),n}var R2={kernelName:xu,backendName:"cpu",kernelFunc:o8};function qa(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;H(n,"sum");let i;n.dtype==="bool"?i=qr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=Ve({inputs:{x:n},backend:e});let p=i.shape.length,u=y.parseAxisParam(s,i.shape),c=S.getAxesPermutation(u,p),l=u,m=i;c!=null&&(m=re({inputs:{x:i},backend:e,attrs:{perm:c}}),l=S.getInnerMostAxes(l.length,p)),S.assertAxesAreInnerMostDims("sum",l,m.shape.length);let[f,d]=S.computeOutAndReduceShapes(m.shape,l),h=S.upcastType(m.dtype,"int32"),g=qu(e,f,h),x=y.sizeFromShape(d),b=e.data.get(g.dataId).values,I=e.data.get(m.dataId).values;for(let w=0;w<b.length;++w){let T=w*x,$=0;for(let A=0;A<x;++A)$+=I[T+A];b[w]=$}if(a){let w=S.expandShapeToKeepDim(g.shape,u),T=g;g=Tt({inputs:{x:g},backend:e,attrs:{shape:w}}),e.disposeIntermediateTensorInfo(T)}return e.disposeIntermediateTensorInfo(i),c!=null&&e.disposeIntermediateTensorInfo(m),g}var F2={kernelName:"Sum",backendName:"cpu",kernelFunc:qa};function n8(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=S.decodeEinsumEquation(n,s.length);S.checkEinsumDimSizes(a.length,p,s);let{path:u,steps:c}=S.getEinsumComputePath(i,p),l=c.length,m=null,f=a.length,d=[];for(let h=0;h<l;++h){for(let g of c[h]){let{permutationIndices:x,expandDims:b}=S.getEinsumPermutation(f,p[g]),I;S.isIdentityPermutation(x)?I=s[g]:(I=re({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(I));let w=I.shape.slice();for(let T=0;T<b.length;++T)w.splice(b[T],0,1);y.arraysEqual(I.shape,w)||(I=Tt({inputs:{x:I},backend:e,attrs:{shape:w}}),d.push(I)),m===null?m=I:(m=Xp({inputs:{a:I,b:m},backend:e}),d.push(m))}h<l-1&&(u[h]>=0&&(m=qa({inputs:{x:m},backend:e,attrs:{axis:u[h]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let h of d)h!==m&&e.disposeIntermediateTensorInfo(h);return m}var O2={kernelName:Ui,backendName:"cpu",kernelFunc:n8};function s8(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;H([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let p=0;p<a.length;++p){let u=a[p];u>=0?s[p]=i[p]:s[p]=i[p]*(u+1)}return e.makeTensorInfo(n.shape,"float32",s)}var P2={kernelName:Qa,backendName:"cpu",kernelFunc:s8};var a8=S.ERF_P,i8=S.ERF_A1,p8=S.ERF_A2,u8=S.ERF_A3,c8=S.ERF_A4,l8=S.ERF_A5,m8=ht("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+a8*e);return t*(1-((((l8*o+c8)*o+u8)*o+p8)*o+i8)*o*Math.exp(-e*e))}),M2={kernelName:"Erf",backendName:"cpu",kernelFunc:m8};function pc(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),Tt({inputs:{x:n},backend:e,attrs:{shape:i}})}var B2={kernelName:Xs,backendName:"cpu",kernelFunc:pc};var f8=Nt((r,t)=>r/t),tm=Dt(on,f8),em={kernelName:on,backendName:"cpu",kernelFunc:tm};function Th(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,p=a.complexTensorInfos.imag,u=[n,s],c=y.sizeFromShape(u),l=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c);for(let g=0;g<n;g++){let x=Xr({inputs:{x:i},backend:e,attrs:{begin:[g,0],size:[1,s]}}),b=Xr({inputs:{x:p},backend:e,attrs:{begin:[g,0],size:[1,s]}}),I=ve({inputs:{real:x,imag:b},backend:e}),{real:w,imag:T}=d8(I,t,e),$=S.mergeRealAndImagArrays(w,T);for(let A=0;A<s;A++){let D=S.getComplexWithIndex($,A);l[g*s+A]=D.real,m[g*s+A]=D.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(I)}let f=e.makeTensorInfo(u,"float32",l),d=e.makeTensorInfo(u,"float32",m),h=ve({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),h}function d8(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(h8(o)){let i=Yb(s,a,o,t,e),p=[r.shape[0],r.shape[1]];if(t){let u=e.makeTensorInfo(p,"float32",i.real),c=e.makeTensorInfo(p,"float32",i.imag),l=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=Ve({inputs:{x:l},backend:e}),f=em.kernelFunc({inputs:{a:u,b:l},backend:e}),d=em.kernelFunc({inputs:{a:c,b:m},backend:e}),h=e.data.get(f.dataId).values,g=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:h,imag:g}}return i}else{let i=S.mergeRealAndImagArrays(s,a),p=g8(i,o,t);return S.splitRealAndImagArrays(p)}}function h8(r){return(r&r-1)===0}function Yb(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=S.mergeRealAndImagArrays(r,t),a=e/2,i=S.complexWithEvenIndex(s),p=i.real,u=i.imag,c=[p.length],l=n.makeTensorInfo(c,"float32",p),m=n.makeTensorInfo(c,"float32",u),f=ve({inputs:{real:l,imag:m},backend:n}),d=S.complexWithOddIndex(s),h=d.real,g=d.imag,x=[h.length],b=n.makeTensorInfo(x,"float32",h),I=n.makeTensorInfo(x,"float32",g),w=ve({inputs:{real:b,imag:I},backend:n}),T=Yb(p,u,a,o,n),$=T.real,A=T.imag,D=[$.length],R=n.makeTensorInfo(D,"float32",$),O=n.makeTensorInfo(D,"float32",A),P=ve({inputs:{real:R,imag:O},backend:n}),B=Yb(h,g,a,o,n),L=B.real,G=B.imag,V=[L.length],U=n.makeTensorInfo(V,"float32",L),K=n.makeTensorInfo(V,"float32",G),W=ve({inputs:{real:U,imag:K},backend:n}),q=S.exponents(e,o),X=[q.real.length],Q=n.makeTensorInfo(X,"float32",q.real),tt=n.makeTensorInfo(X,"float32",q.imag),Y=ve({inputs:{real:Q,imag:tt},backend:n}),rt=Xp({inputs:{a:Y,b:W},backend:n}),et=As({inputs:{a:P,b:rt},backend:n}),nt=Ul({inputs:{a:P,b:rt},backend:n}),mt=Kr({inputs:{input:et},backend:n}),xt=Kr({inputs:{input:nt},backend:n}),gt=Ds({inputs:{input:et},backend:n}),kt=Ds({inputs:{input:nt},backend:n}),Et=ki({inputs:[mt,xt],backend:n,attrs:{axis:0}}),Wt=ki({inputs:[gt,kt],backend:n,attrs:{axis:0}}),qt=n.data.get(Et.dataId).values,oe=n.data.get(Wt.dataId).values;return n.disposeIntermediateTensorInfo(l),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(I),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(R),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(P),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(K),n.disposeIntermediateTensorInfo(W),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(tt),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(rt),n.disposeIntermediateTensorInfo(et),n.disposeIntermediateTensorInfo(nt),n.disposeIntermediateTensorInfo(mt),n.disposeIntermediateTensorInfo(gt),n.disposeIntermediateTensorInfo(xt),n.disposeIntermediateTensorInfo(kt),n.disposeIntermediateTensorInfo(Et),n.disposeIntermediateTensorInfo(Wt),{real:qt,imag:oe}}function g8(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let p=S.exponent(n*i,t,e),u=S.getComplexWithIndex(r,i);s+=u.real*p.real-u.imag*p.imag,a+=u.real*p.imag+u.imag*p.real}e&&(s/=t,a/=t),S.assignToTypedArray(o,s,a,n)}return o}function x8(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=Tt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Th(i,!1,e),u=Tt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),u}var L2={kernelName:"FFT",backendName:"cpu",kernelFunc:x8};function rm(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return y8(i,n,a),t.makeTensorInfo(o,a,i)}var V2={kernelName:Ys,backendName:"cpu",kernelFunc:rm};function y8(r,t,e){r.fill(t)}var G2={kernelName:an,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,p,u]=o.shape,c=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*p*i*u;for(let d=0;d<i;d++){let h=d*(p*u);for(let g=0;g<p;g++){let x=g*u;for(let b=0;b<u;b++){let I=Math.round(p-g-1),w=f+h+x+b,T=c[w];if(I>=0&&I<p){let $=I*u,A=f+h+$+b;T=c[A]}s[w]=T}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function b8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=jb({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m}});if(a){let g=h;if(c==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=Tt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});h=As({inputs:{a:h,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else h=As({inputs:{a:h,b:a},backend:e});e.disposeIntermediateTensorInfo(g)}if(f){let g=h;if(c==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=Tt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});h=pu(e,h,f,x,d),e.disposeIntermediateTensorInfo(x)}else h=pu(e,h,f,i,d);e.disposeIntermediateTensorInfo(g)}return h}var z2={kernelName:io,backendName:"cpu",kernelFunc:b8};function I8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,h=Xb({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:u,dataFormat:c,dilations:l,dimRoundingMode:m}});if(a){let g=h;h=As({inputs:{a:h,b:a},backend:e}),e.disposeIntermediateTensorInfo(g)}if(f){let g=h;h=pu(e,h,f,i,d),e.disposeIntermediateTensorInfo(g)}return h}var W2={kernelName:po,backendName:"cpu",kernelFunc:I8};function w8(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[p,u,c,l]=S.prepareAndValidate(o,n);if(u===0)return e.makeTensorInfo(p,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=Bf(m,f,o.dtype,u,i,c,l,o.shape,s);return e.makeTensorInfo(p,o.dtype,d.values)}var U2={kernelName:ln,backendName:"cpu",kernelFunc:w8};function C8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;H([n,s],"gatherV2");let p=y.parseAxisParam(a,n.shape)[0],u=e.data.get(s.dataId).values,c=n.shape[p];for(let w=0;w<u.length;++w){let T=u[w];y.assert(T<=c-1&&T>=0,()=>`GatherV2: the index value ${T} is not in [0, ${c-1}]`)}let l=i;i==null&&(l=0);let m=y.sizeFromShape(s.shape),f=S.segment_util.collectGatherOpShapeInfo(n,s,p,l),d=Tt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),h=Tt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),g=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(h),b=e.bufferSync(d),I=Lf(b,x,g);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.makeTensorInfo(f.outputShape,I.dtype,I.values)}var H2={kernelName:Zs,backendName:"cpu",kernelFunc:C8};function S8(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=Tt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Th(i,!0,e),u=Tt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),u}var K2={kernelName:Hi,backendName:"cpu",kernelFunc:S8};var v8=ht(dn,r=>Number.isFinite(r)?1:0,"bool"),q2={kernelName:dn,backendName:"cpu",kernelFunc:v8};var N8=ht(hn,r=>Math.abs(r)===1/0?1:0,"bool"),j2={kernelName:hn,backendName:"cpu",kernelFunc:N8};var T8=ht(gn,r=>Number.isNaN(r)?1:0,"bool"),X2={kernelName:gn,backendName:"cpu",kernelFunc:T8};function k8(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=Vf(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var Y2={kernelName:In,backendName:"cpu",kernelFunc:k8};var E8=ht(wn,r=>Math.log1p(r)),Z2={kernelName:wn,backendName:"cpu",kernelFunc:E8};var $8=Nt((r,t)=>r&&t),A8=Dt(Cn,$8,null,"bool"),Q2={kernelName:Cn,backendName:"cpu",kernelFunc:A8};var _8=ht(Sn,r=>r?0:1,"bool"),J2={kernelName:Sn,backendName:"cpu",kernelFunc:_8};var D8=Nt((r,t)=>r||t),R8=Dt(vn,D8,null,"bool"),t$={kernelName:vn,backendName:"cpu",kernelFunc:R8};function F8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;H(n,"LRN");let u=n.shape[3],c=u-1,l=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(h){let g=h%u,x=h-g+Math.max(0,g-s),b=h-g+Math.min(g+s,c),I=0;for(;x<=b;x++){let w=l[x];I+=w*w}return I}for(let h=0;h<m;h++){let g=d(h),x=l[h]*Math.pow(a+i*g,-p);f[h]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var e$={kernelName:"LRN",backendName:"cpu",kernelFunc:F8};function O8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:u,beta:c}=o;H(a,"LRNGrad");let l=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,h=e.data.get(s.dataId).values,g=new Float32Array(l),x=l;for(let b=0;b<x;b++){let I=b%m,w=b-I+Math.max(0,I-i),T=b-I+Math.min(m,I+i+1),$=0;for(let A=w;A<T;A++)$+=Math.pow(d[A],2);$=u*$+p;for(let A=w;A<T;A++){let D=-2*u*c*d[A]*h[b]/$;b===A&&(D+=Math.pow($,-c)),D*=f[b],g[A]+=D}}return e.makeTensorInfo(a.shape,n.dtype,g)}var r$={kernelName:Ja,backendName:"cpu",kernelFunc:O8};function Zb(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,p=n.shape,u=p.length,c=y.parseAxisParam(s,p),l=c,m=S.getAxesPermutation(l,u),f=i.data.get(n.dataId).values;if(m!=null){let w=new Array(u);for(let T=0;T<w.length;T++)w[T]=p[m[T]];f=Yu(f,p,n.dtype,m,w),l=S.getInnerMostAxes(l.length,u),p=w}H(n,"max"),S.assertAxesAreInnerMostDims("max",l,u);let[d,h]=S.computeOutAndReduceShapes(p,l),g=y.sizeFromShape(h),x=Gf(f,g,d,n.dtype),b=i.write(x,d,n.dtype),I=d;return a&&(I=S.expandShapeToKeepDim(d,c)),{dataId:b,shape:I,dtype:n.dtype}}var o$={kernelName:"Max",backendName:"cpu",kernelFunc:Zb};function P8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;H(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,u=1;y.assert(S.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=S.computePool2DInfo(n.shape,s,a,u,i,p),l;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))l=Ve({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=ic(m,n.shape,n.dtype,f,c,"max");l=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return l}var n$={kernelName:Tn,backendName:"cpu",kernelFunc:P8};function M8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o;H(n,"maxPool3d");let c=S.computePool3DInfo(n.shape,s,a,1,i,p,u),l=e.data.get(n.dataId).values,m=Nh(l,n.shape,n.dtype,y.computeStrides(n.shape),c,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var s$={kernelName:ea,backendName:"cpu",kernelFunc:M8};function B8(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o;H([n,s],"maxPool3DGrad");let c=S.computePool3DInfo(s.shape,a,i,1,p,u),l=e.bufferSync(s),m=t2(l,c),f=c.strideDepth,d=c.strideHeight,h=c.strideWidth,g=c.dilationDepth,x=c.dilationHeight,b=c.dilationWidth,I=c.effectiveFilterDepth,w=c.effectiveFilterHeight,T=c.effectiveFilterWidth,$=I-1-c.padInfo.front,A=T-1-c.padInfo.left,D=w-1-c.padInfo.top,R=at(s.shape,"float32"),O=e.bufferSync(n);for(let P=0;P<c.batchSize;++P)for(let B=0;B<c.inChannels;++B)for(let L=0;L<c.inDepth;++L)for(let G=0;G<c.inHeight;++G)for(let V=0;V<c.inWidth;++V){let U=L-$,K=G-D,W=V-A,q=0;for(let X=0;X<I;X+=g){let Q=(U+X)/f;if(!(Q<0||Q>=c.outDepth||Math.floor(Q)!==Q))for(let tt=0;tt<w;tt+=x){let Y=(K+tt)/d;if(!(Y<0||Y>=c.outHeight||Math.floor(Y)!==Y))for(let rt=0;rt<T;rt+=b){let et=(W+rt)/h;if(et<0||et>=c.outWidth||Math.floor(et)!==et)continue;let nt=I*w*T-1-m.get(P,Q,Y,et,B),mt=X*w*T+tt*T+rt,xt=nt===mt?1:0;if(xt===0)continue;let gt=O.get(P,Q,Y,et,B);q+=gt*xt}}}R.set(q,P,L,G,V,B)}return e.makeTensorInfo(R.shape,R.dtype,R.values)}var a$={kernelName:ji,backendName:"cpu",kernelFunc:B8};function L8(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;H([s,a],"maxPoolGrad");let{filterSize:p,strides:u,pad:c,dimRoundingMode:l}=o,m=S.computePool2DInfo(i.shape,p,u,1,c,l),f=e.data.get(i.dataId).values,d=at(m.outShape,i.dtype,vh(f,i.shape,i.dtype,m).values),h=m.strideHeight,g=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,I=m.effectiveFilterHeight,w=m.effectiveFilterWidth,T=w-1-m.padInfo.left,$=I-1-m.padInfo.top,A=at(i.shape,"float32"),D=e.data.get(n.dataId).values,R=at(n.shape,"float32",D);for(let O=0;O<m.batchSize;++O)for(let P=0;P<m.inChannels;++P)for(let B=0;B<m.inHeight;++B)for(let L=0;L<m.inWidth;++L){let G=B-$,V=L-T,U=0;for(let K=0;K<I;K+=x){let W=(G+K)/h;if(!(W<0||W>=m.outHeight||Math.floor(W)!==W))for(let q=0;q<w;q+=b){let X=(V+q)/g;if(X<0||X>=m.outWidth||Math.floor(X)!==X)continue;let Q=I*w-1-d.get(O,W,X,P),tt=K*w+q,Y=Q===tt?1:0;if(Y===0)continue;let rt=R.get(O,W,X,P);U+=rt*Y}}A.set(U,O,B,L,P)}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var i$={kernelName:qi,backendName:"cpu",kernelFunc:L8};function p$(r,t,e,o,n){let s=y.computeStrides(t),a=ic(r,t,e,s,n,"max"),i=vh(r,t,e,n,!0,o);return[a.values,i.values]}var u$={kernelName:ra,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;H(o,"MaxPoolWithArgmax");let u=p.data.get(o.dataId).values,c=S.computePool2DInfo(o.shape,n,s,[1,1],a),[l,m]=p$(u,o.shape,o.dtype,i,c),f=p.write(l,c.outShape,o.dtype),d=p.write(m,c.outShape,o.dtype);return[{dataId:f,shape:c.outShape,dtype:o.dtype},{dataId:d,shape:c.outShape,dtype:"int32"}]}};function V8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),u=S.computeOutAndReduceShapes(n.shape,i)[1],c=y.sizeFromShape(u),l=[],m=e.makeTensorInfo([],"float32",new Float32Array([c]));l.push(m);let f=qr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});l.push(f);let d=tm({inputs:{a:f,b:m},backend:e});l.push(d);let h=qa({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var c$={kernelName:kn,backendName:"cpu",kernelFunc:V8};function G8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;H(n,"min");let i=y.parseAxisParam(s,n.shape),p=i,u=S.getAxesPermutation(p,n.shape.length),c=n;u!=null&&(c=re({inputs:{x:n},backend:e,attrs:{perm:u}}),p=S.getInnerMostAxes(p.length,n.shape.length)),S.assertAxesAreInnerMostDims("min",p,c.shape.length);let[l,m]=S.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(l),c.dtype),h=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,I=h[b];for(let w=0;w<f;++w){let T=h[b+w];(Number.isNaN(T)||T<I)&&(I=T)}d[x]=I}u!=null&&e.disposeIntermediateTensorInfo(c);let g=e.makeTensorInfo(l,c.dtype,d);if(a){let x=S.expandShapeToKeepDim(l,i),b=Tt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),b}return g}var l$={kernelName:"Min",backendName:"cpu",kernelFunc:G8};function z8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;H(n,"mirrorPad");let i=s.map((I,w)=>I[0]+n.shape[w]+I[1]),p=s.map(I=>I[0]),u=s.map((I,w)=>I[0]+n.shape[w]),c=a==="reflect"?0:1,l=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),h=i.length,g=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let I=0;I<d;I++){let w=y.indexToLoc(I,h,g);for(let $=0;$<h;$++)w[$]<p[$]?w[$]=p[$]*2-w[$]-c:w[$]>=u[$]&&(w[$]=(u[$]-1)*2-w[$]+c);w=w.map(($,A)=>$-p[A]);let T=y.locToIndex(w,m,f);x[I]=l[T]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var m$={kernelName:$n,backendName:"cpu",kernelFunc:z8};var W8=Nt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),U8=Dt("Mod",W8),f$={kernelName:"Mod",backendName:"cpu",kernelFunc:U8};var h$=fm(ax());function Qb(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let p=y.parseAxisParam([i],n.shape),u=Zb({inputs:{x:n},backend:e,attrs:{reductionIndices:p,keepDims:!1}}),c=S.expandShapeToKeepDim(u.shape,p),l=Tt({inputs:{x:u},backend:e,attrs:{shape:c}}),m=Ul({inputs:{a:n,b:l},backend:e}),f=Qy({inputs:{x:m},backend:e}),d=qa({inputs:{x:f},backend:e,attrs:{axis:p,keepDims:!1}}),h=Tt({inputs:{x:d},backend:e,attrs:{shape:c}}),g=tm({inputs:{a:f,b:h},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var d$={kernelName:os,backendName:"cpu",kernelFunc:Qb};function H8(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;H(n,"multinomial");let p=i?n:Qb({inputs:{logits:n},backend:e,attrs:{dim:-1}}),u=p.shape[0],c=p.shape[1],l=e.data.get(p.dataId).values,m=[u,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<u;++d){let h=d*c,g=new Float32Array(c-1);g[0]=l[h];for(let I=1;I<g.length;++I)g[I]=g[I-1]+l[h+I];let x=h$.alea(a.toString()),b=d*s;for(let I=0;I<s;++I){let w=x();f[b+I]=g.length;for(let T=0;T<g.length;T++)if(w<g[T]){f[b+I]=T;break}}}return i||e.disposeIntermediateTensorInfo(p),e.makeTensorInfo(m,"int32",f)}var g$={kernelName:An,backendName:"cpu",kernelFunc:H8};var K8=De.nonMaxSuppressionV3Impl;function q8(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o;H(n,"NonMaxSuppression");let u=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,{selectedIndices:l}=K8(u,c,a,i,p);return e.makeTensorInfo([l.length],"int32",new Int32Array(l))}var x$={kernelName:Rn,backendName:"cpu",kernelFunc:q8};var j8=De.nonMaxSuppressionV4Impl;function X8(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:u}=o;H(n,"NonMaxSuppressionPadded");let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=j8(c,l,a,i,p,u);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var y$={kernelName:Fn,backendName:"cpu",kernelFunc:X8};var Y8=De.nonMaxSuppressionV5Impl;function Z8(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:u}=o;H(n,"NonMaxSuppressionWithScore");let c=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,m=a,f=i,d=p,h=u,{selectedIndices:g,selectedScores:x}=Y8(c,l,m,f,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var b$={kernelName:On,backendName:"cpu",kernelFunc:Z8};function Q8(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o;H(n,"oneHot");let u=y.sizeFromShape(n.shape),c=new Float32Array(u*a);c.fill(p);let l=e.data.get(n.dataId).values;for(let m=0;m<u;++m)l[m]>=0&&l[m]<a&&(c[m*a+l[m]]=i);return e.makeTensorInfo([...n.shape,a],s,c)}var I$={kernelName:Pn,backendName:"cpu",kernelFunc:Q8};function om(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=Kr({inputs:{input:o},backend:e}),s=om({inputs:{x:n},backend:e}),a=Ds({inputs:{input:o},backend:e}),i=om({inputs:{x:a},backend:e}),p=ve({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return rm({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var w$={kernelName:Ta,backendName:"cpu",kernelFunc:om};function C$(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=Kr({inputs:{input:o},backend:e}),s=C$({inputs:{x:n},backend:e}),a=Ds({inputs:{input:o},backend:e}),i=om({inputs:{x:a},backend:e}),p=ve({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return rm({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var S$={kernelName:sa,backendName:"cpu",kernelFunc:C$};function Jb(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return pc({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let l=pc({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(l),l}),u=ki({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),u}var v$={kernelName:aa,backendName:"cpu",kernelFunc:Jb};function J8(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;H(n,"pad");let i=s.map((b,I)=>b[0]+n.shape[I]+b[1]),p=s.map(b=>b[0]),u=e.data.get(n.dataId).values,c=y.sizeFromShape(n.shape),l=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,h=y.computeStrides(i),g=y.getTypedArrayFromDType(n.dtype,f);a!==0&&g.fill(a);for(let b=0;b<c;b++){let w=y.indexToLoc(b,l,m).map(($,A)=>$+p[A]),T=y.locToIndex(w,d,h);g[T]=u[b]}return{dataId:e.write(g,i,n.dtype),shape:i,dtype:n.dtype}}var kh={kernelName:Mn,backendName:"cpu",kernelFunc:J8};var tY=Nt((r,t)=>Math.pow(r,t)),eY=Dt("Pow",tY),N$={kernelName:"Pow",backendName:"cpu",kernelFunc:eY};function rY(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.data.get(x.dataId).values),u=n.map(x=>x.shape),c=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values,[m,f,d]=zf(p,u,c,s.shape,s.dtype,l,a.shape,i),h=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,f);return h.concat([g])}var T$={kernelName:Xi,backendName:"cpu",kernelFunc:rY};function oY(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[u,c]=Wf(a,o.shape,o.dtype,i,n.shape,p,s.shape),l=e.makeTensorInfo([u.length],"int32",u),m=e.makeTensorInfo([c.length],o.dtype,c);return[l,m]}var k$={kernelName:Yi,backendName:"cpu",kernelFunc:oY};function nY(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,u=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values,m=i.map(g=>e.data.get(g.dataId).values),f=i.map(g=>g.shape),[d,h]=Uf(u,n.shape,c,s.shape,s.dtype,l,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,h)}var E$={kernelName:Zi,backendName:"cpu",kernelFunc:nY};function sY(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=Yp(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var $$={kernelName:pa,backendName:"cpu",kernelFunc:sY};var aY=ht(Vn,r=>1/r),A$={kernelName:Vn,backendName:"cpu",kernelFunc:aY};function iY(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;H(n,"resizeBilinear");let p=y.computeStrides(n.shape),[u,c]=i,[l,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(y.sizeFromShape([l,u,c,d])),x=[s&&u>1?m-1:m,s&&c>1?f-1:f],b=[s&&u>1?u-1:u,s&&c>1?c-1:c],I=0,w=x[0]/b[0],T=x[1]/b[1];for(let $=0;$<l;$++)for(let A=0;A<u;A++){let D;a?D=w*(A+.5)-.5:D=w*A;let R=Math.max(0,Math.floor(D)),O=D-R,P=Math.min(m-1,Math.ceil(D)),B=$*p[0]+R*p[1],L=$*p[0]+P*p[1];for(let G=0;G<c;G++){let V;a?V=T*(G+.5)-.5:V=T*G;let U=Math.max(0,Math.floor(V)),K=V-U,W=Math.min(f-1,Math.ceil(V)),q=B+U*p[2],X=L+U*p[2],Q=B+W*p[2],tt=L+W*p[2];for(let Y=0;Y<d;Y++){let rt=h[q+Y],et=h[X+Y],nt=h[Q+Y],mt=h[tt+Y],xt=rt+(nt-rt)*K,gt=et+(mt-et)*K,kt=xt+(gt-xt)*O;g[I++]=kt}}}return e.makeTensorInfo([l,u,c,d],"float32",g)}var _$={kernelName:Wn,backendName:"cpu",kernelFunc:iY};function pY(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;H([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[p,u,c,l]=n.shape,[,m,f]=s.shape,d=new Float32Array(p*u*c*l),h=[a&&m>1?u-1:u,a&&f>1?c-1:c],g=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=h[0]/g[0],b=h[1]/g[1],I=e.data.get(s.dataId).values,w=0;for(let T=0;T<p;T++){let $=T*i[0];for(let A=0;A<m;A++){let D=A*x,R=Math.floor(D),O=Math.min(Math.ceil(D),u-1),P=$+R*i[1],B=$+O*i[1],L=D-R,G=1-L;for(let V=0;V<f;V++){let U=V*b,K=Math.floor(U),W=Math.min(Math.ceil(U),c-1),q=U-K,X=1-q,Q=P+K*i[2],tt=P+W*i[2],Y=B+K*i[2],rt=B+W*i[2],et=G*X,nt=G*q,mt=L*X,xt=L*q;for(let gt=0;gt<l;gt++){let kt=I[w++];d[Q+gt]+=kt*et,d[tt+gt]+=kt*nt,d[Y+gt]+=kt*mt,d[rt+gt]+=kt*xt}}}}return e.makeTensorInfo([p,c,u,l],"float32",d)}var D$={kernelName:ri,backendName:"cpu",kernelFunc:pY};function uY(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;H(n,"resizeNearestNeighbor");let p=y.computeStrides(n.shape),[u,c]=i,[l,m,f,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(l*u*c*d),x=[s&&u>1?m-1:m,s&&c>1?f-1:f],b=[s&&u>1?u-1:u,s&&c>1?c-1:c],I=x[0]/b[0],w=x[1]/b[1],T=0;for(let $=0;$<l;$++){let A=$*p[0];for(let D=0;D<u;D++){let R=a?I*(D+.5):I*D,O=Math.min(m-1,s?Math.round(R):Math.floor(R));a&&(O=Math.max(0,O));let P=A+O*p[1];for(let B=0;B<c;B++){let L=a?w*(B+.5):w*B,G=Math.min(f-1,s?Math.round(L):Math.floor(L));a&&(G=Math.max(0,G));let V=P+G*p[2];for(let U=0;U<d;U++){let K=h[V+U];g[T++]=K}}}}return e.makeTensorInfo([l,u,c,d],n.dtype,g)}var R$={kernelName:zn,backendName:"cpu",kernelFunc:uY};function cY(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;H([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),p=y.computeStrides(s.shape),[u,c,l,m]=n.shape,[,f,d]=s.shape,h=new Float32Array(u*c*l*m),g=e.data.get(s.dataId).values,x=[a&&f>1?c-1:c,a&&d>1?l-1:l],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],I=x[0]/b[0],w=x[1]/b[1],T=1/I,$=1/w,A=Math.ceil(T)*2+2,D=Math.ceil($)*2+2;for(let R=0;R<u;R++){let O=R*i[0];for(let P=0;P<c;P++){let B=O+P*i[1],L=Math.floor(P*T),G=Math.floor(L-A/2);for(let V=0;V<l;V++){let U=B+V*i[2],K=Math.floor(V*$),W=Math.floor(K-D/2);for(let q=0;q<m;q++){let X=0;for(let Q=0;Q<A;Q++){let tt=Q+G;if(tt<0||tt>=f)continue;let Y=O+tt*p[1],rt=tt*I,et=Math.min(c-1,a?Math.round(rt):Math.floor(rt));if(P===et)for(let nt=0;nt<D;nt++){let mt=nt+W;if(mt<0||mt>=d)continue;let xt=Y+mt*p[2],gt=mt*w,kt=Math.min(l-1,a?Math.round(gt):Math.floor(gt));V===kt&&(X+=g[xt+q])}}h[U+q]=X}}}}return e.makeTensorInfo(n.shape,n.dtype,h)}var F$={kernelName:ei,backendName:"cpu",kernelFunc:cY};function lY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;H(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return Ve({inputs:{x:n},backend:e});let p=new Pt(n.shape,n.dtype),u=e.bufferSync(n);for(let c=0;c<p.size;c++){let l=p.indexToLoc(c),m=l.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),p.set(u.get(...m),...l)}return e.makeTensorInfo(p.shape,p.dtype,p.values)}var O$={kernelName:Hn,backendName:"cpu",kernelFunc:lY};var P$={kernelName:ls,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[u,c,l,m]=o.shape,[f,d]=S.getImageCenter(a,c,l),h=255,g=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let w=0;w<u;w++){let T=w*l*c*m;for(let $=0;$<c;$++){let A=$*(l*m);for(let D=0;D<l;D++){let R=D*m;for(let O=0;O<m;O++){let P=[u,$,D,O],B=P[2],L=P[1],G=(B-f)*x-(L-d)*g,V=(B-f)*g+(L-d)*x;G=Math.round(G+f),V=Math.round(V+d);let U=s;if(typeof s!="number"&&(O===3?U=h:U=s[O]),G>=0&&G<l&&V>=0&&V<c){let W=V*(l*m),q=G*m,X=T+W+q+O;U=b[X]}let K=T+A+R+O;p[K]=U}}}}return{dataId:i.write(p,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var mY=ht(Kn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),M$={kernelName:Kn,backendName:"cpu",kernelFunc:mY};function fY(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:u,strides:c,outputSize:l}=S.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),h=vo(f,d,a,l,u,p,i,c,0,m);return e.makeTensorInfo(a,h.dtype,h.values)}var B$={kernelName:jn,backendName:"cpu",kernelFunc:fY};function dY(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function hY(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function L$(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let p=r.slice(i*o,(i+1)*o),u=i*n;for(let c=0;c<n;++c)a[u+c]=s==="left"?dY(p,t[c+u]):hY(p,t[c+u])}return a}function gY(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,u=L$(i,p,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",u)}var V$={kernelName:Yn,backendName:"cpu",kernelFunc:gY};function xY(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;H([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,c=me(n.dtype,s.dtype),l=y.makeZerosTypedArray(y.sizeFromShape(n.shape),c),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let h=0;h<f;h++)i[d]===1?l[m++]=p[d]:l[m++]=u[d];return e.makeTensorInfo(n.shape,c,l)}var G$={kernelName:ca,backendName:"cpu",kernelFunc:xY};var yY=S.SELU_SCALEALPHA,bY=S.SELU_SCALE,IY=ht(Zn,r=>r>=0?bY*r:yY*(Math.exp(r)-1)),z$={kernelName:Zn,backendName:"cpu",kernelFunc:IY};var wY=ht(Jn,r=>r<0?-1:r>0?1:0),W$={kernelName:Jn,backendName:"cpu",kernelFunc:wY};var CY=ht("Sin",r=>Math.sin(r)),U$={kernelName:"Sin",backendName:"cpu",kernelFunc:CY};var SY=ht(Qn,r=>Math.sinh(r)),H$={kernelName:Qn,backendName:"cpu",kernelFunc:SY};var vY=11920928955078125e-23,K$=Math.log(vY)+2,NY=ht(es,r=>{let t=r>-K$,e=r<K$,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),q$={kernelName:es,backendName:"cpu",kernelFunc:NY};function TY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;H([n],"spaceToBatchND");let i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let $=1+s.length;$<n.shape.length;++$)p.push([0,0]);let u=kh.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=S.getReshaped(u.shape,s,i,!1),l=S.getPermuted(c.length,s.length,!1),m=S.getReshapedPermuted(u.shape,s,i,!1),h=Tt({inputs:{x:u},backend:e,attrs:{shape:c}}),b=re({inputs:{x:h},backend:e,attrs:{perm:l}}),T=Tt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(b),T}var j$={kernelName:da,backendName:"cpu",kernelFunc:TY};function kY(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[l,m,f,d,h]=Hf(i,o.shape,o.dtype,p,n.dtype,u,c);return[e.makeTensorInfo(m,o.dtype,l),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var X$={kernelName:ga,backendName:"cpu",kernelFunc:kY};function EY(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,p=Array.from(e.data.get(s.dataId).values),[u,c,l]=Kf(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,u),e.makeTensorInfo([l.length],s.dtype,new Int32Array(l))]}var Y$={kernelName:ns,backendName:"cpu",kernelFunc:EY};function $Y(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[u,c]=Zu(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,u)}var Z$={kernelName:xa,backendName:"cpu",kernelFunc:$Y};function AY(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[u,c]=Zu(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,u)}var Q$={kernelName:ya,backendName:"cpu",kernelFunc:AY};function _Y(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=S.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),h;switch(s.dtype){case"bool":{let g=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];h=vo(d,g,i,m,c,u,p,l,x,f);break}case"float32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=vo(d,g,i,m,c,u,p,l,x,f);break}case"int32":{let g=e.bufferSync(s),x=e.data.get(a.dataId).values[0];h=vo(d,g,i,m,c,u,p,l,x,f);break}case"string":{let g=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);h=vo(d,g,i,m,c,u,p,l,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,h.dtype,h.values)}var J$={kernelName:ss,backendName:"cpu",kernelFunc:_Y};function DY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=S.prepareSplitSize(n,s,i),u=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(l=>{let m=[...c];m[i]=l;let f=Xr({inputs:{x:n},backend:e,attrs:{begin:u,size:m}});return u[i]+=l,f})}var tA={kernelName:ha,backendName:"cpu",kernelFunc:DY};var eA={kernelName:Ji,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;H(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let p=n[i];s[i]=p*p}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var RY=ht(so,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),rA={kernelName:so,backendName:"cpu",kernelFunc:RY};function FY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:u,ellipsisMask:c,newAxisMask:l,shrinkAxisMask:m}=o;H(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:I,strides:w}=Yt.sliceInfo(n.shape,s,a,i,p,u,c,l,m),T;if(h)T=Tt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=Yt.computeOutShape(b,I,w),A=Xr({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});T=Tt({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else{let $=e.bufferSync(n),A=qf(f,$,w,b);T=e.makeTensorInfo(d,A.dtype,A.values)}return T}var oA={kernelName:is,backendName:"cpu",kernelFunc:FY};function OY(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:u}=o,{data:c,dataSplits:l}=t,m=e.data.get(c.dataId).values,f=e.data.get(l.dataId).values,[d,h]=Qp(m,f,n,s,a,i,p,u);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(l.shape,"int32",h)]}var nA={kernelName:ba,backendName:"cpu",kernelFunc:OY};function PY(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values[0],[u,c,l]=Jp(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",u),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(l))]}var sA={kernelName:Ia,backendName:"cpu",kernelFunc:PY};function MY(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=tu(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var aA={kernelName:wa,backendName:"cpu",kernelFunc:MY};var BY=ht("Tan",r=>Math.tan(r)),iA={kernelName:"Tan",backendName:"cpu",kernelFunc:BY};var LY=ht(ps,r=>Math.tanh(r)),pA={kernelName:ps,backendName:"cpu",kernelFunc:LY};function VY(r){let{inputs:t,backend:e}=r,{tensor:o,indices:n,updates:s}=t,{sliceRank:a,numUpdates:i,sliceSize:p,strides:u,outputSize:c}=S.calculateShapes(s,n,o.shape),l=!1,m=e.bufferSync(n),f=e.bufferSync(s),d=e.bufferSync(o),h=vo(m,f,o.shape,c,p,i,a,u,d,l);return e.makeTensorInfo(o.shape,h.dtype,h.values)}var uA={kernelName:Xn,backendName:"cpu",kernelFunc:VY};function GY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;H(n,"tile");let a=jf(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var cA={kernelName:Mr,backendName:"cpu",kernelFunc:GY};function zY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;H(n,"topk");let i=e.data.get(n.dataId).values,[p,u]=Xf(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(p.shape,p.dtype,p.values),e.makeTensorInfo(u.shape,u.dtype,u.values)]}var lA={kernelName:us,backendName:"cpu",kernelFunc:zY};function WY(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:u}=e,[c,l,m,f]=n.shape,[d,h]=u??[l,m],g=[c,d,h,f],x=y.computeStrides(n.shape),b=x[0],I=x[1],w=x[2],T=y.computeStrides(g),$=T[0],A=T[1],D=T[2],R=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(g));R.fill(p);let O=o.data.get(n.dataId).values,P=o.data.get(s.dataId).values;for(let L=0;L<c;++L){let G=s.shape[0]===1?P:P.subarray(L*8,L*8+8);for(let V=0;V<d;++V)for(let U=0;U<h;++U)for(let K=0;K<f;++K){let W,q=G[6]*U+G[7]*V+1;if(q===0)continue;let X=(G[0]*U+G[1]*V+G[2])/q,Q=(G[3]*U+G[4]*V+G[5])/q,tt=mA(X,m,i),Y=mA(Q,l,i);switch(a){case"nearest":W=jY(O,l,m,b,I,w,L,Y,tt,K,p);break;case"bilinear":W=XY(O,l,m,b,I,w,L,Y,tt,K,p);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let rt=L*$+V*A+U*D+K;R[rt]=W}return o.makeTensorInfo(g,n.dtype,R)}return{dataId:o.write(R,g,n.dtype),shape:n.shape,dtype:n.dtype}}var fA={kernelName:cs,backendName:"cpu",kernelFunc:WY};function mA(r,t,e){switch(e){case"reflect":return UY(r,t);case"wrap":return HY(r,t);case"nearest":return qY(r,t);default:return KY(r,t)}}function UY(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function HY(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function KY(r,t){return r}function qY(r,t){return y.clamp(0,r,t-1)}function nm(r,t,e,o,n,s,a,i,p,u,c){let l=a*o+i*n+p*s+u;return 0<=i&&i<t&&0<=p&&p<e?r[l]:c}function jY(r,t,e,o,n,s,a,i,p,u,c){let l=Math.round(i),m=Math.round(p);return nm(r,t,e,o,n,s,a,l,m,u,c)}function XY(r,t,e,o,n,s,a,i,p,u,c){let l=Math.floor(i),m=Math.floor(p),f=l+1,d=m+1,h=(d-p)*nm(r,t,e,o,n,s,a,l,m,u,c)+(p-m)*nm(r,t,e,o,n,s,a,l,d,u,c),g=(d-p)*nm(r,t,e,o,n,s,a,f,m,u,c)+(p-m)*nm(r,t,e,o,n,s,a,f,d,u,c);return(f-i)*h+(i-l)*g}function YY(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;H(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:p,indices:u}=eu(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([u.length],"int32",u)]}var dA={kernelName:va,backendName:"cpu",kernelFunc:YY};function ZY(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],p=new Array(a-1),u=0;for(let f=0;f<a;f++)f!==s&&(p[u++]=n.shape[f]);let c=new Array(a).fill(0),l=n.shape.slice();l[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){c[s]=f;let d=Xr({inputs:{x:n},backend:e,attrs:{begin:c,size:l}});m[f]=Tt({inputs:{x:d},backend:e,attrs:{shape:p}}),e.disposeIntermediateTensorInfo(d)}return m}var hA={kernelName:Na,backendName:"cpu",kernelFunc:ZY};function QY(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;H(n,"unsortedSegmentSum");let i=n.shape.length,p=s.shape.length,u=[],c=[],l=i-p,m=s;for(let d=0;d<l;++d){let h=pc({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=h,c.push(h)}for(let d=0;d<a;++d){let h=y.createScalarValue(d,"int32"),g=e.makeTensorInfo([],"int32",h),x=Yy({inputs:{a:g,b:m},backend:e}),b=qr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),I=Xp({inputs:{a:b,b:n},backend:e}),w=qa({inputs:{x:I},backend:e,attrs:{axis:0,keepDims:!1}});u.push(w),c.push(g),c.push(x),c.push(b),c.push(I),c.push(w)}let f=Jb({inputs:u,backend:e,attrs:{axis:0}});return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var gA={kernelName:tp,backendName:"cpu",kernelFunc:QY};var JY=[GE,fv,zE,WE,yv,UE,HE,KE,qE,jE,XE,YE,ZE,QE,JE,e2,r2,o2,n2,VE,s2,a2,i2,bv,p2,xv,Iv,u2,dv,c2,m2,f2,d2,h2,g2,x2,y2,b2,I2,w2,C2,S2,v2,N2,T2,k2,E2,$2,A2,_2,D2,R2,O2,FE,P2,wv,M2,Cv,B2,Sv,L2,V2,G2,vv,Nv,z2,W2,U2,H2,Tv,kv,hv,K2,l2,q2,j2,X2,OE,Ev,$v,Y2,Av,Z2,Q2,J2,t$,e$,r$,o$,_v,n$,s$,a$,i$,u$,c$,l$,Dv,m$,f$,g$,Rv,Fv,x$,y$,b$,Ov,I$,S$,v$,kh,N$,PE,Mv,T$,k$,E$,$$,gv,em,A$,ME,BE,LE,_$,D$,R$,F$,O$,P$,M$,zv,B$,V$,G$,z$,Uv,W$,U$,H$,Hv,d$,q$,j$,X$,Y$,Z$,Q$,J$,tA,qv,eA,jv,Xv,rA,oA,nA,sA,aA,Yv,F2,iA,pA,uA,cA,lA,fA,Pv,dA,hA,gA,w$];for(let r of JY)ni(r);var tI={contours:"Identity",onsets:"Identity_2",frames:"Identity_1"},xA=1,sm=22050,eI=256,t7=Math.floor(sm/eI),e7=2,bA=sm*e7-eI,IA=30,yA=Math.floor(IA/2),$h=IA*eI,r7=bA-$h,am=class{constructor(t){if($h%2!==0)throw new Error(`OVERLAP_LENGTH_FRAMES is not divisible by 2! Is ${$h}`);this.model=typeof t=="string"?Ol(t):t}adjustNoteStart(t,e){return t.map(o=>({startTimeSeconds:o.startTimeSeconds+e,durationSeconds:o.durationSeconds,pitch_midi:o.pitchMidi,amplitude:o.amplitude,pitchBends:o.pitchBends}))}async evaluateSingleFrame(t,e){let o=await this.model,n=St(t,e,1),s=o.execute(n,[tI.frames,tI.onsets,tI.contours]);return[s[0],s[1],s[2]]}async prepareData(t){let e=Pc([cr([Math.floor($h/2)],"float32"),Se(t)]);return[Ye(qm.frame(e,bA,r7,!0,0),-1),t.length]}unwrapOutput(t){let e=t;e=t.slice([0,yA,0],[-1,t.shape[1]-2*yA,-1]);let o=e.shape;return e.reshape([o[0]*o[1],o[2]])}async evaluateModel(t,e,o){let n;if(t instanceof Float32Array)n=t;else{if(t.sampleRate!==sm)throw new Error(`Input audio buffer is not at correct sample rate! Is ${t.sampleRate}. Should be ${sm}`);if(t.numberOfChannels!==xA)throw new Error(`Input audio buffer is not mono! Number of channels is ${t.numberOfChannels}. Should be ${xA}`);n=t.getChannelData(0)}let[s,a]=await this.prepareData(n),i=Math.floor(a*(t7/sm)),p=0;for(let u=0;u<s.shape[0];++u){o(u/s.shape[0]);let[c,l,m]=await this.evaluateSingleFrame(s,u),f=this.unwrapOutput(c),d=this.unwrapOutput(l),h=this.unwrapOutput(m),g=f.shape[0];if(!(p>=i)){if(g+p>=i){let x=i-p;f=f.slice([0,0],[x,-1]),d=d.slice([0,0],[x,-1]),h=h.slice([0,0],[x,-1])}p+=g,e(await f.array(),await d.array(),await h.array())}}o(1)}};var Ah=21,_h=22050,SA=2,im=256,o7=Math.floor(_h/im),vA=o7*SA,n7=_h*SA-im,s7=im/_h*(vA-n7/im)+.0018,rI=87,NA=3,a7=27.5,i7=88,wA=i7*NA,CA=r=>12*(Math.log2(r)-Math.log2(440))+69,p7=r=>440*2**((r-69)/12),oI=r=>r*im/_h-s7*Math.floor(r/vA);function TA(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}var u7=r=>r.map(t=>TA(t));function c7(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function l7(r){let[t,e,o]=r.reduce((a,i)=>{let[p,u,c]=i.reduce((l,m)=>[l[0]+m,l[1]+m*m,l[2]+1],[0,0,0]);return[a[0]+p,a[1]+u,a[2]+c]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function nI(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function m7(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function f7(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function d7(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function h7(r){return r!==null}function g7(r,t,e,o){if(e){let n=CA(e)-Ah;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=CA(o)-Ah;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function x7(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let p=Array(i).fill(Array(t[0].length).fill(0)).concat(t),u=p.slice(i),c=p.slice(0,-i);if(u.length!==c.length)throw new Error(`nPlus length !== minusN length: ${u.length} !== ${c.length}`);return u.map((l,m)=>l.map((f,d)=>f-c[m][d]))}),n=m7(o);n=n.map(i=>i.map(p=>Math.max(p,0))),n=n.map((i,p)=>p<e?i.fill(0):i);let s=nI(r),a=nI(n);return n=n.map(i=>i.map(p=>s*p/a)),d7([r,n])}function sI(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,p=!0,u=11){let c=o;if(c===null){let[b,I]=l7(r);c=b+I}let l=r.length;g7(t,r,a,i);let m=t;s&&(m=x7(t,r));let f=m.map(b=>b.map(()=>0));f7(m).forEach(([b,I])=>{f[b][I]=m[b][I]});let[d,h]=c7(f,e);d.reverse(),h.reverse();let g=r.map(b=>b.slice()),x=d.map((b,I)=>{let w=h[I];if(b>=l-1)return null;let T=b+1,$=0;for(;T<l-1&&$<u;)g[T][w]<c?$+=1:$=0,T+=1;if(T-=$,T-b<=n)return null;for(let D=b;D<T;++D)g[D][w]=0,w<rI&&(g[D][w+1]=0),w>0&&(g[D][w-1]=0);let A=r.slice(b,T).reduce((D,R)=>D+R[w],0)/(T-b);return{startFrame:b,durationFrames:T-b,pitchMidi:w+Ah,amplitude:A}}).filter(h7);if(p===!0)for(;nI(g)>c;){let[b,I]=g.reduce((R,O,P)=>{let B=TA(O);return O[B]>g[R[0]][R[1]]?[P,B]:R},[0,0]);g[b][I]=0;let w=b+1,T=0;for(;w<l-1&&T<u;)g[w][I]<c?T+=1:T=0,g[w][I]=0,I<rI&&(g[w][I+1]=0),I>0&&(g[w][I-1]=0),w+=1;let $=w-1-T;for(w=b-1,T=0;w>0&&T<u;)g[w][I]<c?T+=1:T=0,g[w][I]=0,I<rI&&(g[w][I+1]=0),I>0&&(g[w][I-1]=0),w-=1;let A=w+1+T;if(A<0)throw new Error(`iStart is not positive! value: ${A}`);if($>=l)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${$}, ${l})`);let D=r.slice(A,$).reduce((R,O)=>R+O[I],0)/($-A);$-A<=n||x.push({startFrame:A,durationFrames:$-A,pitchMidi:I+Ah,amplitude:D})}return x}var y7=(r,t)=>Array.from(Array(r).keys()).map(e=>Math.exp(-1*(e-(r-1)/2)**2/(2*t**2))),b7=r=>12*NA*Math.log2(p7(r)/a7);function aI(r,t,e=25){let o=e*2+1,n=y7(o,5);return t.map(s=>{let a=Math.floor(Math.round(b7(s.pitchMidi))),i=Math.max(a-e,0),p=Math.min(wA,a+e+1),u=n.slice(Math.max(0,e-a),o-Math.max(0,a-(wA-e-1))),c=r.slice(s.startFrame,s.startFrame+s.durationFrames).map(f=>f.slice(i,p).map((d,h)=>d*u[h])),l=e-Math.max(0,e-a),m=u7(c).map(f=>f-l);return Object.assign(Object.assign({},s),{pitchBends:m})})}var iI=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:oI(t.startFrame),durationSeconds:oI(t.startFrame+t.durationFrames)-oI(t.startFrame)}));var pI=F();pI.registerFlag("WASM_HAS_SIMD_SUPPORT",async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}});pI.registerFlag("WASM_HAS_MULTITHREAD_SUPPORT",async()=>{if(pI.get("IS_NODE"))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var ct;(function(r){r[r.float32=0]="float32",r[r.int32=1]="int32",r[r.bool=2]="bool",r[r.string=3]="string",r[r.complex64=4]="complex64"})(ct||(ct={}));var Ei;(function(r){r[r.linear=0]="linear",r[r.relu=1]="relu",r[r.relu6=2]="relu6",r[r.prelu=3]="prelu",r[r.leakyrelu=4]="leakyrelu",r[r.sigmoid=5]="sigmoid",r[r.elu=6]="elu"})(Ei||(Ei={}));var kA;function I7(r){kA=r.wasm.cwrap(ao,null,["number","array","number","number","array","number","number","number","number","number","number","number","number"])}function w7(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t;if(n.dtype!=="float32"||s.dtype!=="float32")throw new Error("_FusedMatMul for non non-float32 tensors not yet supported.");let{transposeA:p,transposeB:u,activation:c,leakyreluAlpha:l}=o,m=e.dataIdMap.get(n.dataId).id,f=e.dataIdMap.get(s.dataId).id,d=0;if(a!=null){let D=e.dataIdMap.get(a.dataId);if(D.shape.length!==1)throw new Error(`_FusedMatMul only supports rank-1 bias but got rank ${D.shape.length}.`);d=D.id}let h=i==null?0:e.dataIdMap.get(i.dataId).id,g=Ei[c];if(g==null)throw new Error(`${c} activation not yet supported for FusedConv2D in the wasm backend.`);let x=p?n.shape[2]:n.shape[1],b=u?s.shape[1]:s.shape[2],I=pr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)),w=e.makeOutput([...I,x,b],n.dtype),T=e.dataIdMap.get(w.dataId).id,$=new Uint8Array(new Int32Array(n.shape).buffer),A=new Uint8Array(new Int32Array(s.shape).buffer);return kA(m,$,n.shape.length,f,A,s.shape.length,p,u,g,d,h,l||0,T),w}var EA={kernelName:ao,backendName:"wasm",setupFunc:I7,kernelFunc:w7};function it(r,t){let e;function o(s){e=s.wasm.cwrap(r,null,["number","number","number"])}function n(s){let{backend:a,inputs:{x:i}}=s,p=a.dataIdMap.get(i.dataId).id,u=a.makeOutput(i.shape,t||i.dtype),c=a.dataIdMap.get(u.dataId).id;return y.sizeFromShape(u.shape)===0||e(p,ct[i.dtype],c),u}return{kernelName:r,backendName:"wasm",setupFunc:o,kernelFunc:n}}var $A=it("Abs");var AA=it(Ro);var _A=it(Fo);function At(r,t,e){let o;function n(a){o=a.wasm.cwrap(r,null,["number","array","number","number","array","number","number","number"])}function s(a){let{backend:i,inputs:p}=a,{a:u,b:c}=p,l=i.dataIdMap.get(u.dataId).id,m=i.dataIdMap.get(c.dataId).id,f=e??u.dtype,d=S.assertAndGetBroadcastShape(u.shape,c.shape),h=i.makeOutput(d,f);if(y.sizeFromShape(d)===0)return h;let g=new Uint8Array(new Int32Array(u.shape).buffer),x=new Uint8Array(new Int32Array(c.shape).buffer),b=i.dataIdMap.get(h.dataId).id;return o(l,g,u.shape.length,m,x,c.shape.length,ct[u.dtype],b),h}return{kernelName:r,backendName:"wasm",setupFunc:n,kernelFunc:s}}var C7=!0,DA=At("Add",C7);var RA;function S7(r){RA=r.wasm.cwrap(Oo,null,["array","number","number","number"])}function v7(r){let{inputs:t,backend:e}=r,o=e.makeOutput(t[0].shape,t[0].dtype);if(y.sizeFromShape(o.shape)===0)return o;let n=t.map(i=>e.dataIdMap.get(i.dataId).id),s=new Uint8Array(new Int32Array(n).buffer),a=e.dataIdMap.get(o.dataId).id;return RA(s,n.length,ct[o.dtype],a),o}var FA={kernelName:Oo,backendName:"wasm",setupFunc:S7,kernelFunc:v7};function uu(r){let{inputs:{x:t},backend:e}=r;if(t.dtype==="string")return Se(e.readSync(t.dataId),t.shape,t.dtype);let o=e.makeOutput(t.shape,t.dtype),n=e.typedArrayFromHeap(t);return e.typedArrayFromHeap(o).set(n),o}var OA={kernelName:no,backendName:"wasm",kernelFunc:uu};var PA;function N7(r){PA=r.wasm.cwrap(Br,null,["number","array","number","number","number","array","number"])}function Fr(r){let{inputs:t,backend:e,attrs:o}=r,[n,s]=k7(t.x.shape,o.perm),a=!0;for(let d=0;d<s.length;d++)s[d]!==d&&(a=!1);let i=T7(t.x.shape,o.perm),p={dataId:t.x.dataId,shape:n,dtype:t.x.dtype};if(a){let d=uu({inputs:t,backend:e});return d.shape=i,d}let u=e.makeOutput(i,p.dtype),c=e.dataIdMap.get(p.dataId).id,l=e.dataIdMap.get(u.dataId).id,m=new Uint8Array(new Int32Array(s).buffer),f=new Uint8Array(new Int32Array(p.shape).buffer);return PA(c,f,p.shape.length,ct[p.dtype],l,m,s.length),u}function T7(r,t){let e=new Array(r.length);for(let o=0;o<e.length;o++)e[o]=r[t[o]];return e}function k7(r,t){let e=[],o=[];for(let n=0;n<r.length;++n)r[n]!==1&&e.push(r[n]),r[t[n]]!==1&&o.push(t[n]);for(let n=0;n<o.length;++n){let s=-1;for(let a=0;a<o.length;++a)o[a]>=n&&(s===-1||o[s]>o[a])&&(s=a);o[s]=n}return[e,o]}var MA={kernelName:Br,backendName:"wasm",kernelFunc:Fr,setupFunc:N7};function er(r,t,e){let o=r.shape,n=r.shape.length,s=y.parseAxisParam(t,o),a=s,i=S.getAxesPermutation(a,n),p=null,u=!1;if(i!=null){let c=new Array(n);for(let f=0;f<c.length;f++)c[f]=o[i[f]];a=S.getInnerMostAxes(a.length,n),p=Fr({inputs:{x:r},attrs:{perm:i},backend:e});let l=e.dataIdMap.get(r.dataId).id;e.dataIdMap.get(p.dataId).id!==l&&(u=!0)}return{transposed:p,originalAxes:s,axes:a,inputWasTransposed:u}}var BA;function E7(r){BA=r.wasm.cwrap("All",null,["number, number, number"])}function $7(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t);if(f){let I=t.dataIdMap.get(c.dataId).id;u=c,p=I}let d=u.shape.length;S.assertAxesAreInnerMostDims("all",l,d);let[h,g]=S.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,a.dtype);if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(b.dataId).id;BA(p,x,I)}if(f&&t.disposeData(c.dataId),s){let I=S.expandShapeToKeepDim(b.shape,m);b.shape=I}return b}var LA={kernelName:"All",backendName:"wasm",setupFunc:E7,kernelFunc:$7};var VA;function A7(r){VA=r.wasm.cwrap("Any",null,["number, number, number"])}function _7(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t);if(f){let I=t.dataIdMap.get(c.dataId).id;u=c,p=I}let d=u.shape.length;S.assertAxesAreInnerMostDims("any",l,d);let[h,g]=S.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,a.dtype);if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(b.dataId).id;VA(p,x,I)}if(f&&t.disposeData(c.dataId),s){let I=S.expandShapeToKeepDim(b.shape,m);b.shape=I}return b}var GA={kernelName:"Any",backendName:"wasm",setupFunc:A7,kernelFunc:_7};function Dh(r){let t;function e(n){t=n.wasm.cwrap(r,null,["number","number","number","number","number"])}function o(n){let{backend:s,inputs:a,attrs:i}=n,{axis:p}=i,{x:u}=a,c=s.dataIdMap.get(u.dataId).id,l=c,m=u,{transposed:f,axes:d,inputWasTransposed:h}=er(u,p,s);if(h){let T=s.dataIdMap.get(f.dataId).id;T!==c&&(m=f,l=T)}let g=m.shape.slice(0,-1),x=s.makeOutput(g,"int32"),b=s.dataIdMap.get(x.dataId).id,I=y.sizeFromShape(x.shape),w=m.shape[d[0]];return t(l,ct[m.dtype],I,w,b),h&&s.disposeData(f.dataId),x}return{kernelName:r,backendName:"wasm",setupFunc:e,kernelFunc:o}}var zA=Dh(Ms);var WA=Dh(Bs);var UA=it(Po);var HA=it(Mo);var KA=it(Bo);var qA=At(Vo,!1);var jA=it(Lo);var XA;function D7(r){XA=r.wasm.cwrap(Go,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function R7(r){let{inputs:t,attrs:e,backend:o}=r,n=t.x,s=o.dataIdMap.get(n.dataId).id,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=e,c=S.computePool2DInfo(n.shape,a,i,1,p,u),l=c.filterHeight,m=c.filterWidth,f=c.padInfo.top,d=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.strideHeight,b=c.strideWidth,I=c.inChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);if(c.dilationWidth!==1||c.dilationHeight!==1)throw new Error(`was backend only supports average pooling with dilation = [1, 1], got [${c.dilationHeight}, ${c.dilationWidth}].`);let w=o.makeOutput(c.outShape,"float32"),T=o.dataIdMap.get(w.dataId).id;return XA(s,n.shape[0],n.shape[1],n.shape[2],l,m,f,d,h,g,x,b,I,T),w}var YA={kernelName:Go,backendName:"wasm",setupFunc:D7,kernelFunc:R7};var ZA;function F7(r){ZA=r.wasm.cwrap("AvgPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function O7(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o,c=S.computePool3DInfo(n.shape,s,a,1,i,p,u),l=e.makeOutput(c.outShape,n.dtype);return ZA(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(l.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),l}var QA={kernelName:Ls,backendName:"wasm",setupFunc:F7,kernelFunc:O7};var JA;function P7(r){JA=r.wasm.cwrap("AvgPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function M7(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o,c=S.computePool3DInfo(s.shape,a,i,1,p,u),l=e.makeOutput(s.shape,s.dtype);return JA(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(l.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left,c.filterDepth,c.filterHeight,c.filterWidth),l}var t_={kernelName:Pi,backendName:"wasm",setupFunc:P7,kernelFunc:M7};var e_;function B7(r){e_=r.wasm.cwrap("AvgPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function L7(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p}=o,u=S.computePool2DInfo(s.shape,a,i,1,p),c=e.makeOutput(s.shape,s.dtype);return e_(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(c.dataId).id,u.batchSize,u.inChannels,u.inHeight,u.inWidth,u.outHeight,u.outWidth,u.strideHeight,u.strideWidth,u.dilationHeight,u.dilationWidth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.top,u.padInfo.left,u.filterHeight,u.filterWidth),c}var r_={kernelName:Oi,backendName:"wasm",setupFunc:B7,kernelFunc:L7};function ye(r){let{inputs:t,attrs:e}=r,{x:o}=t,{shape:n}=e,s=y.sizeFromShape(o.shape),a=y.inferFromImplicitShape(n,s);return y.assert(s===y.sizeFromShape(a),()=>`new shape: ${a}, old shape: ${o.shape}. New shape and old shape must have the same number of elements.`),r.backend.incRef(o.dataId),{dataId:o.dataId,shape:a,dtype:o.dtype}}var o_={kernelName:ua,backendName:"wasm",kernelFunc:ye};var n_;function V7(r){n_=r.wasm.cwrap(zo,null,["number","array","number","number","array","number","number","number","number"])}function G7(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;if(n.dtype!=="float32"||s.dtype!=="float32")throw new Error("BatchMatMul for non non-float32 tensors not yet supported.");let p=n.shape.length,u=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],l=i?s.shape[u-1]:s.shape[u-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[u-2]:s.shape[u-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=y.sizeFromShape(d),x=y.sizeFromShape(h),I=pr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(c===l,()=>`Error in matMul: inner shapes (${c}) and (${l}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let w=a?[g,c,m]:[g,m,c],T=i?[x,f,l]:[x,l,f],$=ye({inputs:{x:n},backend:e,attrs:{shape:w}}),A=ye({inputs:{x:s},backend:e,attrs:{shape:T}}),D=e.dataIdMap.get($.dataId).id,R=e.dataIdMap.get(A.dataId).id,O=a?$.shape[2]:$.shape[1],P=i?A.shape[1]:A.shape[2],B=Math.max(g,x),L=e.makeOutput([B,O,P],$.dtype),G=e.dataIdMap.get(L.dataId).id,V=new Uint8Array(new Int32Array($.shape).buffer),U=new Uint8Array(new Int32Array(A.shape).buffer);return n_(D,V,$.shape.length,R,U,A.shape.length,a,i,G),e.disposeData($.dataId),e.disposeData(A.dataId),L.shape=I,L}var s_={kernelName:zo,backendName:"wasm",setupFunc:V7,kernelFunc:G7};function Zr(r){let{inputs:{x:t},attrs:{begin:e,size:o},backend:n}=r,[s,a]=Yt.parseSliceParams(t,e,o),i=Yt.isSliceContinous(t.shape,s,a),p=n.readSync(t.dataId),u=n.makeOutput(a,t.dtype),c=y.computeStrides(t.shape),l=n.dataIdMap.get(u.dataId);if(i){let d=Yt.computeFlatOffset(s,c);return t.dtype==="string"?l.stringBytes=p.slice(d,d+y.sizeFromShape(a)):n.typedArrayFromHeap(u).set(p.subarray(d,d+y.sizeFromShape(a))),u}if(t.dtype==="string"){let d=Zp(p,s,a,t.shape,t.dtype);return l.stringBytes=d,u}let m=n.typedArrayFromHeap(u),f=t.shape.length;if(f===2)z7(p,c[0],m,s,a);else if(f===3)W7(p,c[0],c[1],m,s,a);else if(f===4)U7(p,c[0],c[1],c[2],m,s,a);else{let d=Zp(p,s,a,t.shape,t.dtype);m.set(d)}return u}function z7(r,t,e,o,n){let s=0,a=o[0],i=o[1],p=a+n[0];for(let u=a;u<p;u++){let c=u*t+i;e.set(r.subarray(c,c+n[1]),s),s+=n[1]}}function W7(r,t,e,o,n,s){let a=0,i=n[0],p=n[1],u=n[2],c=i+s[0],l=p+s[1];for(let m=i;m<c;m++)for(let f=p;f<l;f++){let d=m*t+f*e+u;o.set(r.subarray(d,d+s[2]),a),a+=s[2]}}function U7(r,t,e,o,n,s,a){let i=0,p=s[0],u=s[1],c=s[2],l=p+a[0],m=u+a[1],f=c+a[2],d=s[3];for(let h=p;h<l;h++)for(let g=u;g<m;g++)for(let x=c;x<f;x++){let b=h*t+g*e+x*o+d;n.set(r.subarray(b,b+a[3]),i),i+=a[3]}}var a_={kernelName:la,backendName:"wasm",kernelFunc:Zr};function H7(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o,i=s.reduce((x,b)=>x*b),p=S.getReshaped(n.shape,s,i),u=S.getPermuted(p.length,s.length),c=S.getReshapedPermuted(n.shape,s,i),l=S.getSliceBeginCoords(a,s.length),m=S.getSliceSize(c,a,s.length),f=ye({inputs:{x:n},backend:e,attrs:{shape:p}}),d=Fr({inputs:{x:f},backend:e,attrs:{perm:u}}),h=ye({inputs:{x:d},backend:e,attrs:{shape:c}}),g=Zr({inputs:{x:h},backend:e,attrs:{begin:l,size:m}});return e.disposeData(f.dataId),e.disposeData(d.dataId),e.disposeData(h.dataId),g}var i_={kernelName:Vs,backendName:"wasm",kernelFunc:H7};var p_;function K7(r){p_=r.wasm.cwrap(Wo,null,["number","number","boolean","number","number","number"])}function q7(r){let{backend:t,inputs:e,attrs:o}=r,{x:n,weights:s}=e,{size:a}=o,i=s.shape.reduce((l,m)=>l*m,1)!==0,p=n.shape.length===1?[a]:[n.shape[0],a],u=t.makeOutput(p,s.dtype);function c(l){return t.dataIdMap.get(l.dataId).id}return p_(c(n),a,i,c(s),ct[s.dtype],c(u)),u}var u_={kernelName:Wo,backendName:"wasm",setupFunc:K7,kernelFunc:q7};var j7=!0,c_=At(Uo,j7);function X7(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.typedArrayFromHeap(o),a=e.typedArrayFromHeap(n),i=S.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeOutput([i.length],"int32",void 0,new Int32Array(i))}var l_={kernelName:Gs,backendName:"wasm",kernelFunc:X7};function yr(r){let{inputs:{x:t},attrs:{dtype:e},backend:o}=r,n=o.makeOutput(t.shape,e),s=o.typedArrayFromHeap(t);return o.typedArrayFromHeap(n).set(s),n}var m_={kernelName:ro,backendName:"wasm",kernelFunc:yr};var f_=it(Ho);var d_;function Y7(r){d_=r.wasm.cwrap(oo,null,["number","number","number","number"])}function Z7(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i=e.dataIdMap.get(n.dataId).id,p=e.makeOutput(n.shape,n.dtype),u=e.dataIdMap.get(p.dataId).id;return d_(i,s,a,u),p}var h_={kernelName:oo,backendName:"wasm",setupFunc:Y7,kernelFunc:Z7};function uI(r){let{inputs:t,backend:e}=r,o=y.parseAxisParam(r.attrs.axis,t[0].shape)[0],n=t.map(f=>f.shape);S.assertParamsConsistent(n,o);let s=S.computeOutShape(t.map(f=>f.shape),o),a=t.filter(f=>y.sizeFromShape(f.shape)>0);if(a.length===1)return uu({inputs:{x:a[0]},backend:e});let i=e.makeOutput(s,t[0].dtype);if(y.sizeFromShape(s)===0)return i;if(a[0].dtype==="string"){let f=a.map(I=>{let T=[-1,y.sizeFromShape(I.shape.slice(o))];return ye({inputs:{x:I},backend:e,attrs:{shape:T}})}),d=f.map(I=>({vals:e.readSync(I.dataId),shape:I.shape}));s=S.computeOutShape(f.map(I=>I.shape),1);let h=f[0].shape[0]===1,g=jp(d,s,t[0].dtype,h),x=S.computeOutShape(a.map(I=>I.shape),o);i.shape=x;let b=e.dataIdMap.get(i.dataId);return b.stringBytes=S.fromStringArrayToUint8(g),f.forEach(I=>e.disposeData(I.dataId)),i}let p=y.sizeFromShape(a[0].shape.slice(0,o)),u=0,c=a.map(f=>{let d=y.sizeFromShape(f.shape.slice(o));return u+=d,d}),l=a.map(f=>e.typedArrayFromHeap(f)),m=e.typedArrayFromHeap(i);for(let f=0;f<p;f++){let d=f*u;for(let h=0;h<l.length;h++){let g=c[h],x=f*g,b=l[h].subarray(x,x+g);m.set(b,d),d+=g}}return i}var g_={kernelName:zs,backendName:"wasm",kernelFunc:uI};var x_;function Q7(r){x_=r.wasm.cwrap(Ko,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function J7(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s}=t,a=o.dataIdMap.get(n.dataId).id,i=o.dataIdMap.get(s.dataId).id,{strides:p,dilations:u,pad:c,dimRoundingMode:l,dataFormat:m}=e,f=S.convertConv2DDataFormat(m),d=S.computeConv2DInfo(n.shape,s.shape,p,u,c,l,!1,f),h=d.filterHeight,g=d.filterWidth,x=d.padInfo.top,b=d.padInfo.right,I=d.padInfo.bottom,w=d.padInfo.left,T=d.dilationHeight,$=d.dilationWidth,A=d.strideHeight,D=d.strideWidth,R=d.inChannels,O=d.outChannels,P=d.padInfo.type==="SAME"?1:0;if(d.dataFormat!=="channelsLast")throw new Error(`wasm backend Conv2D does not support dataFormat:'${d.dataFormat}'. Please use 'channelsLast'.`);let B=o.makeOutput(d.outShape,"float32"),L=o.dataIdMap.get(B.dataId).id;return x_(a,n.shape[0],n.shape[1],n.shape[2],i,h,g,x,b,I,w,P,T,$,A,D,R,O,L),B}var y_={kernelName:Ko,backendName:"wasm",setupFunc:Q7,kernelFunc:J7};var b_;function tZ(r){b_=r.wasm.cwrap(qo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function eZ(r){let{backend:t,inputs:e,attrs:o}=r,{dy:n,filter:s}=e,{strides:a,pad:i,dataFormat:p,dimRoundingMode:u,inputShape:c}=o,l=1,m=S.convertConv2DDataFormat(p),f=S.computeConv2DInfo(c,s.shape,a,l,i,u,!1,m),{batchSize:d,filterHeight:h,filterWidth:g,inChannels:x,inHeight:b,inWidth:I,outChannels:w,outHeight:T,outWidth:$,strideHeight:A,strideWidth:D}=f,R=h-1-f.padInfo.top,O=g-1-f.padInfo.left,P=f.dataFormat==="channelsLast",B=y.computeStrides(f.inShape),L=y.computeStrides(n.shape),[G,V,U]=y.computeStrides(s.shape),K=B[0],W=P?B[1]:B[2],q=P?B[2]:1,X=P?1:B[1],Q=L[0],tt=P?L[1]:L[2],Y=P?L[2]:1,rt=P?1:L[1],et=t.makeOutput(f.inShape,"float32"),nt=t.dataIdMap.get(et.dataId).id,mt=t.dataIdMap.get(n.dataId).id,xt=t.dataIdMap.get(s.dataId).id;return b_(mt,xt,d,h,g,b,I,x,T,$,w,A,D,R,O,G,V,U,K,W,q,X,Q,tt,Y,rt,nt),et}var I_={kernelName:qo,backendName:"wasm",setupFunc:tZ,kernelFunc:eZ};var w_;function rZ(r){w_=r.wasm.cwrap(jo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function oZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;if(n.dtype!=="float32")throw new Error(`Tensor x must have dtype float32, got ${n.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let u=S.computeConv3DInfo(n.shape,s.shape,a,p,i),c=e.makeOutput(u.outShape,n.dtype);return w_(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(c.dataId).id,u.batchSize,u.inDepth,u.inHeight,u.inWidth,u.inChannels,u.outDepth,u.outHeight,u.outWidth,u.outChannels,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.filterDepth,u.filterHeight,u.filterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left),c}var C_={kernelName:jo,backendName:"wasm",setupFunc:rZ,kernelFunc:oZ};var S_;function nZ(r){S_=r.wasm.cwrap(Za,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function sZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;if(n.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${n.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let u=S.computeConv3DInfo(n.shape,p,a,1,i),c=e.makeOutput(u.filterShape,s.dtype);return S_(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(c.dataId).id,u.batchSize,u.inDepth,u.inHeight,u.inWidth,u.inChannels,u.outDepth,u.outHeight,u.outWidth,u.outChannels,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.filterDepth,u.filterHeight,u.filterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left),c}var v_={kernelName:Za,backendName:"wasm",setupFunc:nZ,kernelFunc:sZ};var N_;function aZ(r){N_=r.wasm.cwrap(Xo,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function iZ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;if(n.dtype!=="float32")throw new Error(`Tensor dy must have dtype float32, got ${n.dtype}`);if(s.dtype!=="float32")throw new Error(`Tensor filter must have dtype float32, got ${s.dtype}`);let u=S.computeConv3DInfo(p,s.shape,i,1,a),c=e.makeOutput(u.inShape,n.dtype);return N_(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(c.dataId).id,u.batchSize,u.inDepth,u.inHeight,u.inWidth,u.inChannels,u.outDepth,u.outHeight,u.outWidth,u.outChannels,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.filterDepth,u.filterHeight,u.filterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left),c}var T_={kernelName:Xo,backendName:"wasm",setupFunc:aZ,kernelFunc:iZ};var k_=it("Cos");var E_=it(Yo);var cI;(function(r){r[r.bilinear=0]="bilinear",r[r.nearest=1]="nearest"})(cI||(cI={}));var $_;function pZ(r){$_=r.wasm.cwrap(Jo,null,["number","number","number","number","array","number","number","number","number","number"])}function uZ(r){let{backend:t,inputs:e,attrs:o}=r,{method:n,extrapolationValue:s,cropSize:a}=o,{image:i,boxes:p,boxInd:u}=e,c=p.shape[0],[l,m]=a,f=[c,l,m,i.shape[3]],d=t.dataIdMap.get(i.dataId),h;i.dtype!=="float32"&&(h=yr({backend:t,inputs:{x:i},attrs:{dtype:"float32"}}),d=t.dataIdMap.get(h.dataId));let g=d.id,x=t.dataIdMap.get(p.dataId).id,b=t.dataIdMap.get(u.dataId).id,I=t.makeOutput(f,"float32"),w=t.dataIdMap.get(I.dataId).id,T=new Uint8Array(new Int32Array(i.shape).buffer);return $_(g,x,b,c,T,l,m,cI[n],s,w),h!=null&&t.disposeData(h.dataId),I}var A_={kernelName:Jo,backendName:"wasm",setupFunc:pZ,kernelFunc:uZ};var __;function cZ(r){__=r.wasm.cwrap(Zo,null,["number","number","number","number","number","number"])}function lZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o,p=n.shape.length;y.assert(n.dtype==="float32"||n.dtype==="int32",()=>`cumprod does not support ${n.dtype} tensors in the WASM backend`);let u=S.getAxesPermutation([s],p),c=n;u!==null&&(c=Fr({inputs:{x:n},attrs:{perm:u},backend:e}));let l=S.getInnerMostAxes(1,p)[0];S.assertAxesAreInnerMostDims("cumprod",[l],p);let m=e.makeOutput(c.shape,c.dtype),f=c.shape[l],d=e.dataIdMap.get(c.dataId).id,h=e.dataIdMap.get(m.dataId).id;__(d,a?1:0,i?1:0,f,h,ct[n.dtype]);let g=m;if(u!==null){let x=S.getUndoAxesPermutation(u);g=Fr({inputs:{x:m},attrs:{perm:x},backend:e}),e.disposeData(c.dataId),e.disposeData(m.dataId)}return g}var D_={kernelName:Zo,backendName:"wasm",setupFunc:cZ,kernelFunc:lZ};var R_;function mZ(r){R_=r.wasm.cwrap(Qo,null,["number","number","number","number","number","number"])}function fZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o,p=n.shape.length;y.assert(n.dtype==="float32"||n.dtype==="int32",()=>`cumsum does not support ${n.dtype} tensors in the WASM backend`);let u=S.getAxesPermutation([s],p),c=n;u!==null&&(c=Fr({inputs:{x:n},attrs:{perm:u},backend:e}));let l=S.getInnerMostAxes(1,p)[0];S.assertAxesAreInnerMostDims("cumsum",[l],p);let m=e.makeOutput(c.shape,c.dtype),f=c.shape[l],d=e.dataIdMap.get(c.dataId).id,h=e.dataIdMap.get(m.dataId).id;R_(d,a?1:0,i?1:0,f,h,ct[n.dtype]);let g=m;if(u!==null){let x=S.getUndoAxesPermutation(u);g=Fr({inputs:{x:m},attrs:{perm:x},backend:e}),e.disposeData(c.dataId),e.disposeData(m.dataId)}return g}var F_={kernelName:Qo,backendName:"wasm",setupFunc:mZ,kernelFunc:fZ};var O_;function dZ(r){O_=r.wasm.cwrap("DenseBincount",null,["number","array","number","number","boolean","number","number","boolean","number"])}function hZ(r){let{backend:t,inputs:e,attrs:o}=r,{x:n,weights:s}=e,{size:a,binaryOutput:i}=o,p=s.shape.reduce((m,f)=>m*f,1)!==0,u=n.shape.length===1?[a]:[n.shape[0],a],c=t.makeOutput(u,s.dtype);function l(m){return t.dataIdMap.get(m.dataId).id}return O_(l(n),new Uint8Array(new Int32Array(n.shape).buffer),n.shape.length,a,p,l(s),ct[s.dtype],i,l(c)),c}var P_={kernelName:Us,backendName:"wasm",setupFunc:dZ,kernelFunc:hZ};var M_;function gZ(r){M_=r.wasm.cwrap(tn,null,["number","number","number","array","number","array","array","number","number"])}function xZ(r){let{backend:t,inputs:e,attrs:o}=r,{x:n}=e,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],u=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],l=p*s,m=u*s,f=c/(s*s),d=a==="NHWC"?[i,l,m,f]:[i,f,l,m],h=t.makeOutput(d,"float32"),x=t.dataIdMap.get(n.dataId).id,b=new Uint8Array(new Int32Array(y.computeStrides(n.shape)).buffer),I=new Uint8Array(new Int32Array(d).buffer),w=new Uint8Array(new Int32Array(y.computeStrides(d)).buffer),T=t.dataIdMap.get(h.dataId).id;return M_(x,s,a==="NHWC"?1:0,b,n.shape.length-1,I,w,d.length,T),h}var B_={kernelName:tn,backendName:"wasm",setupFunc:gZ,kernelFunc:xZ};var L_;function yZ(r){L_=r.wasm.cwrap(en,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function bZ(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s}=t,a=o.dataIdMap.get(n.dataId).id,i=o.dataIdMap.get(s.dataId).id,{strides:p,dilations:u,pad:c,dimRoundingMode:l}=e,m=u??[1,1],f=S.computeConv2DInfo(n.shape,s.shape,p,m,c,l,!0),d=f.filterHeight,h=f.filterWidth,g=f.padInfo.top,x=f.padInfo.right,b=f.padInfo.bottom,I=f.padInfo.left,w=f.dilationHeight,T=f.dilationWidth,$=f.strideHeight,A=f.strideWidth,D=f.inChannels,R=f.outChannels,O=f.padInfo.type==="SAME"?1:0;if(f.dataFormat!=="channelsLast")throw new Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${f.dataFormat}'. Please use 'channelsLast'.`);let P=o.makeOutput(f.outShape,"float32"),B=o.dataIdMap.get(P.dataId).id;return L_(a,n.shape[0],n.shape[1],n.shape[2],i,d,h,g,x,b,I,O,w,T,$,A,D,R,B),P}var V_={kernelName:en,backendName:"wasm",setupFunc:yZ,kernelFunc:bZ};var G_;function IZ(r){G_=r.wasm.cwrap("Diag",null,["number","number","number","number"])}function wZ(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.makeOutput([...o.shape,...o.shape],o.dtype);return G_(e.dataIdMap.get(o.dataId).id,ct[o.dtype],n,e.dataIdMap.get(s.dataId).id),s}var z_={kernelName:Hs,backendName:"wasm",setupFunc:IZ,kernelFunc:wZ};var W_;function CZ(r){W_=r.wasm.cwrap(rn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function SZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;if(n.dtype!==s.dtype)throw new Error(`Dilation2D error: x must have the same dtype as filter. Got ${n.dtype} and ${s.dtype}`);let u=S.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),c=e.makeOutput(u.outShape,n.dtype);return W_(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(c.dataId).id,ct[n.dtype],u.batchSize,u.inChannels,u.inHeight,u.inWidth,u.outHeight,u.outWidth,u.strideHeight,u.strideWidth,u.dilationHeight,u.dilationWidth,u.filterHeight,u.filterWidth,u.padInfo.top,u.padInfo.left),c}var U_={kernelName:rn,backendName:"wasm",setupFunc:CZ,kernelFunc:SZ};var H_;function vZ(r){H_=r.wasm.cwrap(Wi,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function NZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,dy:a}=t,{strides:i,pad:p,dilations:u}=o;if(n.dtype!==s.dtype||n.dtype!==a.dtype)throw new Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${n.dtype}, ${s.dtype}, and ${a.dtype}`);let c=S.computeDilation2DInfo(n.shape,s.shape,i,p,"NHWC",u),l=e.makeOutput(s.shape,s.dtype);return H_(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(l.dataId).id,ct[n.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),l}var K_={kernelName:Wi,backendName:"wasm",setupFunc:vZ,kernelFunc:NZ};var q_;function TZ(r){q_=r.wasm.cwrap(zi,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function kZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,dy:a}=t,{strides:i,pad:p,dilations:u}=o;if(n.dtype!==s.dtype||n.dtype!==a.dtype)throw new Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${n.dtype}, ${s.dtype}, and ${a.dtype}`);let c=S.computeDilation2DInfo(n.shape,s.shape,i,p,"NHWC",u),l=e.makeOutput(n.shape,n.dtype);return q_(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(l.dataId).id,ct[n.dtype],c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.filterHeight,c.filterWidth,c.padInfo.top,c.padInfo.left),l}var j_={kernelName:zi,backendName:"wasm",setupFunc:TZ,kernelFunc:kZ};var X_=it("Elu");var Y_;function EZ(r){Y_=r.wasm.cwrap(Qa,null,["number","number","number"])}function $Z(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=e.makeOutput(n.shape,"float32"),a=i=>e.dataIdMap.get(i.dataId).id;return Y_(a(n),a(o),a(s)),s}var Z_={kernelName:Qa,backendName:"wasm",setupFunc:EZ,kernelFunc:$Z};var AZ=!1,Q_=At(nn,AZ,"bool");var J_=it("Erf");var tD=it("Exp","float32");function Rh(r){let{inputs:t,attrs:e,backend:o}=r,{input:n}=t,{dim:s}=e,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),ye({inputs:{x:n},backend:o,attrs:{shape:i}})}var eD={kernelName:Xs,backendName:"wasm",kernelFunc:Rh};var rD=it(sn,"float32");function lI(r){let{attrs:{shape:t,value:e},backend:o}=r,{attrs:{dtype:n}}=r;n=n||y.inferDtype(e);let s=o.makeOutput(t,n);return o.typedArrayFromHeap(s).fill(e),s}var oD={kernelName:Ys,backendName:"wasm",kernelFunc:lI};var nD;function _Z(r){nD=r.wasm.cwrap(an,null,["number","number","number","number","number","number"])}function DZ(r){let{inputs:t,backend:e}=r,{image:o}=t,n=e.makeOutput(o.shape,o.dtype),s=e.dataIdMap.get(o.dataId).id,a=e.dataIdMap.get(n.dataId).id,[i,p,u,c]=o.shape;return nD(s,i,p,u,c,a),n}var sD={kernelName:an,backendName:"wasm",kernelFunc:DZ,setupFunc:_Z};var aD=it(pn);var RZ=!1,iD=At(un,RZ);var pD;function FZ(r){pD=r.wasm.cwrap(cn,null,["number","number","number","number","number","number","number"])}function OZ(r){let{backend:t,inputs:e,attrs:o}=r,{varianceEpsilon:n}=o,{x:s,mean:a,variance:i,offset:p,scale:u}=e,c=t.dataIdMap.get(s.dataId).id,l=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(i.dataId).id,f=p!=null?t.dataIdMap.get(p.dataId).id:0,d=u!=null?t.dataIdMap.get(u.dataId).id:0,h=t.makeOutput(s.shape,s.dtype);if(y.sizeFromShape(s.shape)===0)return h;let g=t.dataIdMap.get(h.dataId).id;return pD(c,l,m,f,d,n,g),h}var uD={kernelName:cn,backendName:"wasm",setupFunc:FZ,kernelFunc:OZ};var cD;function PZ(r){cD=r.wasm.cwrap(io,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function MZ(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dilations:c,dataFormat:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=e,h=S.computeConv2DInfo(n.shape,s.shape,p,c,u,m),g=Ei[f];if(g==null)throw new Error(`${f} activation not yet supported for FusedConv2D in the wasm backend.`);let x=o.dataIdMap.get(n.dataId).id,b=o.dataIdMap.get(s.dataId).id,I=h.outChannels,w=0;if(a!=null){let Y=o.dataIdMap.get(a.dataId);if(Y.shape.length!==1)throw new Error(`FusedConv2D only supports rank-1 bias but got rank ${Y.shape.length}.`);if(Y.shape[0]!==I)throw new Error(`FusedConv2D bias shape (${Y.shape}) does not match the number of output channels (${I})`);w=Y.id}let T=h.filterHeight,$=h.filterWidth,A=h.padInfo.top,D=h.padInfo.right,R=h.padInfo.bottom,O=h.padInfo.left,P=h.dilationHeight,B=h.dilationWidth,L=h.strideHeight,G=h.strideWidth,V=h.inChannels,U=h.padInfo.type==="SAME"?1:0,K=h.batchSize,W=h.inHeight,q=h.inWidth;if(l!=="NHWC")throw new Error(`wasm backend FusedConv2D does not support dataFormat:'${l}'. Please use 'NHWC'.`);let X=o.makeOutput(h.outShape,"float32"),Q=o.dataIdMap.get(X.dataId).id,tt=i==null?0:o.dataIdMap.get(i.dataId).id;return cD(x,K,W,q,b,T,$,w,A,D,R,O,U,P,B,L,G,V,I,g,tt,d||0,Q),X}var lD={kernelName:io,backendName:"wasm",setupFunc:PZ,kernelFunc:MZ};var mD;function BZ(r){mD=r.wasm.cwrap(po,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function LZ(r){let{inputs:t,attrs:e,backend:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:u,dilations:c,dataFormat:l,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=e,h=S.computeConv2DInfo(n.shape,s.shape,p,c,u,m,!0),g=Ei[f];if(g==null)throw new Error(`${f} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let x=o.dataIdMap.get(n.dataId).id,b=o.dataIdMap.get(s.dataId).id,I=h.outChannels,w=0;if(a!=null){let Y=o.dataIdMap.get(a.dataId);if(Y.shape.length!==1)throw new Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${Y.shape.length}.`);if(Y.shape[0]!==I)throw new Error(`FusedDepthwiseConv2D bias shape (${Y.shape}) does not match the number of output channels (${I})`);w=Y.id}let T=h.filterHeight,$=h.filterWidth,A=h.padInfo.top,D=h.padInfo.right,R=h.padInfo.bottom,O=h.padInfo.left,P=h.dilationHeight,B=h.dilationWidth,L=h.strideHeight,G=h.strideWidth,V=h.inChannels,U=h.padInfo.type==="SAME"?1:0,K=h.batchSize,W=h.inHeight,q=h.inWidth;if(l!=="NHWC")throw new Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${l}'. Please use 'NHWC'.`);let X=o.makeOutput(h.outShape,"float32"),Q=o.dataIdMap.get(X.dataId).id,tt=i==null?0:o.dataIdMap.get(i.dataId).id;return mD(x,K,W,q,b,T,$,w,A,D,R,O,U,P,B,L,G,V,I,g,tt,d||0,Q),X}var fD={kernelName:po,backendName:"wasm",setupFunc:BZ,kernelFunc:LZ};var dD;function VZ(r){dD=r.wasm.cwrap(ln,null,["number","number","number","number","number","number","array","number"])}function GZ(r){let{backend:t,inputs:e}=r,{params:o,indices:n}=e,[s,a,i,p]=Al.prepareAndValidate(o,n),u=t.makeOutput(s,o.dtype);if(a===0)return u;let c=n.shape,l=c[c.length-1],f=t.dataIdMap.get(o.dataId).id,h=t.dataIdMap.get(n.dataId).id,g=new Uint8Array(new Int32Array(p).buffer),x=t.dataIdMap.get(u.dataId).id;return dD(f,ct[o.dtype],h,a,l,i,g,x),u}var hD={kernelName:ln,backendName:"wasm",setupFunc:VZ,kernelFunc:GZ};var gD;function zZ(r){gD=r.wasm.cwrap("Gather",null,["number","number","array","number","number","number","array","number"])}function WZ(r){let{backend:t,inputs:e,attrs:o}=r,{x:n,indices:s}=e,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0],u=t.readSync(s.dataId),c=n.shape[p];for(let R=0;R<u.length;++R){let O=u[R];y.assert(O<=c-1&&O>=0,()=>`GatherV2: the index value ${O} is not in [0, ${c-1}]`)}let l=S.segment_util.collectGatherOpShapeInfo(n,s,p,i),m=ye({inputs:{x:n},attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]},backend:t}),f=y.sizeFromShape(s.shape),d=ye({inputs:{x:s},attrs:{shape:[l.batchSize,f/l.batchSize]},backend:t}),h=[l.batchSize,l.outerSize,f/l.batchSize,l.sliceSize],g=t.makeOutput(h,n.dtype);if(y.sizeFromShape(n.shape)===0)return g;let x=m.shape.length-1,I=t.dataIdMap.get(m.dataId).id,T=t.dataIdMap.get(d.dataId).id,$=t.dataIdMap.get(g.dataId).id,A=new Uint8Array(new Int32Array(y.computeStrides(m.shape)).buffer),D=new Uint8Array(new Int32Array(y.computeStrides(h)).buffer);return gD(I,ct[n.dtype],A,x,T,l.batchSize,D,$),t.disposeData(m.dataId),t.disposeData(d.dataId),g.shape=l.outputShape,g}var xD={kernelName:Zs,backendName:"wasm",setupFunc:zZ,kernelFunc:WZ};var UZ=!1,yD=At(mn,UZ,"bool");var HZ=!1,bD=At(fn,HZ,"bool");var ID=it(dn,"bool");var wD=it(hn,"bool");var CD=it(gn,"bool");var SD;function KZ(r){SD=r.wasm.cwrap(xn,null,["number","number","number","number"])}function qZ(r){let{inputs:{x:t},attrs:{alpha:e},backend:o}=r,n=o.dataIdMap.get(t.dataId).id,s=o.makeOutput(t.shape,"float32");if(y.sizeFromShape(t.shape)!==0){let a=o.dataIdMap.get(s.dataId).id;SD(n,ct[t.dtype],e,a)}return s}var vD={kernelName:xn,backendName:"wasm",setupFunc:KZ,kernelFunc:qZ};var jZ=!1,ND=At(yn,jZ,"bool");var XZ=!1,TD=At(bn,XZ,"bool");var kD;function YZ(r){kD=r.wasm.cwrap(In,null,["number","number","number","number"])}function ZZ(r){let{attrs:t,backend:e}=r,{start:o,stop:n,num:s}=t,a=Math.floor(s),i=e.makeOutput([a],"float32");return kD(e.dataIdMap.get(i.dataId).id,o,n,a),i}var ED={kernelName:In,backendName:"wasm",setupFunc:YZ,kernelFunc:ZZ};var $D=it("Log");var AD=it(wn);var QZ=!1,_D=At(Cn,QZ,"bool");var DD=it(Sn);var JZ=!1,RD=At(vn,JZ,"bool");var t9=!1,FD=At(eg,t9,"bool");var OD;function e9(r){OD=r.wasm.cwrap("LRN",null,["number","number","number","number","number","number","number"])}function r9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;if(n.dtype!=="float32")throw new Error("LRN error: x must have dtype float32");let u=e.makeOutput(n.shape,n.dtype);return OD(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(u.dataId).id,n.shape[3],s,a,i,p),u}var PD={kernelName:"LRN",backendName:"wasm",setupFunc:e9,kernelFunc:r9};var MD;function o9(r){MD=r.wasm.cwrap(Ja,null,["number","number","number","number","number","number","number","number","number"])}function n9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:u,beta:c}=o;if(n.dtype!=="float32"||s.dtype!=="float32"||a.dtype!=="float32")throw new Error("LRNGrad error: x, y, and dy must have dtype float32");let l=e.makeOutput(n.shape,n.dtype);return MD(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(a.dataId).id,e.dataIdMap.get(l.dataId).id,a.shape[3],i,p,u,c),l}var BD={kernelName:Ja,backendName:"wasm",setupFunc:o9,kernelFunc:n9};var LD;function s9(r){LD=r.wasm.cwrap("Max",null,["number","number","number","number"])}function a9(r){let{backend:t,inputs:e,attrs:o}=r,{reductionIndices:n,keepDims:s}=o,{x:a}=e,p=t.dataIdMap.get(a.dataId).id,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t);if(f){let I=t.dataIdMap.get(c.dataId).id;u=c,p=I}let d=u.shape.length;S.assertAxesAreInnerMostDims("max",l,d);let[h,g]=S.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,a.dtype);if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(b.dataId).id;LD(p,ct[a.dtype],x,I)}if(f&&t.disposeData(c.dataId),s){let I=S.expandShapeToKeepDim(b.shape,m);b.shape=I}return b}var VD={kernelName:"Max",backendName:"wasm",setupFunc:s9,kernelFunc:a9};var i9=!1,GD=At(Nn,i9);var zD;function p9(r){zD=r.wasm.cwrap(Tn,null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function u9(r){let{inputs:t,attrs:e,backend:o}=r,n=t.x,s=o.dataIdMap.get(n.dataId).id;y.assert(n.dtype==="float32",()=>`Error in MaxPool: only float32 input is supported. Got ${n.dtype}.`);let{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=e,c=S.computePool2DInfo(n.shape,a,i,1,p,u),l=c.filterHeight,m=c.filterWidth,f=c.padInfo.top,d=c.padInfo.right,h=c.padInfo.bottom,g=c.padInfo.left,x=c.dilationHeight,b=c.dilationWidth,I=c.strideHeight,w=c.strideWidth,T=c.inChannels,$=c.outChannels;if(c.dataFormat!=="channelsLast")throw new Error(`wasm backend does not support dataFormat:'${c.dataFormat}'. Please use 'channelsLast'.`);let A=o.makeOutput(c.outShape,"float32"),D=o.dataIdMap.get(A.dataId).id;return zD(s,n.shape[0],n.shape[1],n.shape[2],l,m,f,d,h,g,x,b,I,w,T,$,D),A}var WD={kernelName:Tn,backendName:"wasm",setupFunc:p9,kernelFunc:u9};var UD;function c9(r){UD=r.wasm.cwrap("MaxPool3D",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function l9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:u}=o,c=S.computePool3DInfo(n.shape,s,a,1,i,p,u),l=e.makeOutput(c.outShape,n.dtype);return UD(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(l.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),l}var HD={kernelName:ea,backendName:"wasm",setupFunc:c9,kernelFunc:l9};var KD;function m9(r){KD=r.wasm.cwrap("MaxPool3DGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function f9(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o,c=S.computePool3DInfo(s.shape,a,i,1,p,u),l=e.makeOutput(s.shape,s.dtype);return KD(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(l.dataId).id,c.batchSize,c.inChannels,c.inDepth,c.inHeight,c.inWidth,c.outDepth,c.outHeight,c.outWidth,c.strideDepth,c.strideHeight,c.strideWidth,c.dilationDepth,c.dilationHeight,c.dilationWidth,c.effectiveFilterDepth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.front,c.padInfo.top,c.padInfo.left),l}var qD={kernelName:ji,backendName:"wasm",setupFunc:m9,kernelFunc:f9};var jD;function d9(r){jD=r.wasm.cwrap("MaxPoolGrad",null,["number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function h9(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:u}=o,c=S.computePool2DInfo(s.shape,a,i,1,p,u),l=e.makeOutput(s.shape,s.dtype);return jD(e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(l.dataId).id,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),l}var XD={kernelName:qi,backendName:"wasm",setupFunc:d9,kernelFunc:h9};var YD;function g9(r){YD=r.wasm.cwrap("MaxPoolWithArgmax",null,["number","number","number","number","boolean","number","number","number","number","number","number","number","number","number","number","number","number","number","number"])}function x9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,includeBatchInIndex:p}=o;y.assert(n.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${n.shape.length}.`);let u=[1,1];y.assert(S.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=S.computePool2DInfo(n.shape,s,a,[1,1],i),l=e.makeOutput(c.outShape,n.dtype),m=e.makeOutput(c.outShape,"int32");return YD(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(l.dataId).id,e.dataIdMap.get(m.dataId).id,ct[n.dtype],p,c.batchSize,c.inChannels,c.inHeight,c.inWidth,c.outHeight,c.outWidth,c.strideHeight,c.strideWidth,c.dilationHeight,c.dilationWidth,c.effectiveFilterHeight,c.effectiveFilterWidth,c.padInfo.top,c.padInfo.left),[l,m]}var ZD={kernelName:ra,backendName:"wasm",setupFunc:g9,kernelFunc:x9};var QD;function y9(r){QD=r.wasm.cwrap(kn,null,["number, number, number"])}function b9(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t),d=l;if(f){let w=t.dataIdMap.get(c.dataId).id;w!==i&&(u=c,p=w,d=S.getInnerMostAxes(d.length,u.shape.length))}S.assertAxesAreInnerMostDims("mean",d,u.shape.length);let[h,g]=S.computeOutAndReduceShapes(u.shape,d),x=y.sizeFromShape(g),b=u;u.dtype!=="float32"&&(b=yr({backend:t,inputs:{x:u},attrs:{dtype:"float32"}}),p=t.dataIdMap.get(b.dataId).id);let I=t.makeOutput(h,"float32");if(y.sizeFromShape(u.shape)!==0){let w=t.dataIdMap.get(I.dataId).id;QD(p,x,w)}if(f&&t.disposeData(c.dataId),s){let w=S.expandShapeToKeepDim(I.shape,m);I.shape=w}return u.dtype!=="float32"&&t.disposeData(b.dataId),I}var JD={kernelName:kn,backendName:"wasm",setupFunc:y9,kernelFunc:b9};var tR;function I9(r){tR=r.wasm.cwrap("Min",null,["number","number","number","number"])}function w9(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t);if(f){let I=t.dataIdMap.get(c.dataId).id;I!==i&&(u=c,p=I)}let d=u.shape.length;S.assertAxesAreInnerMostDims("min",l,d);let[h,g]=S.computeOutAndReduceShapes(u.shape,l),x=y.sizeFromShape(g),b=t.makeOutput(h,u.dtype);if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(b.dataId).id;tR(p,ct[a.dtype],x,I)}if(f&&t.disposeData(c.dataId),s){let I=S.expandShapeToKeepDim(b.shape,m);b.shape=I}return b}var eR={kernelName:"Min",backendName:"wasm",setupFunc:I9,kernelFunc:w9};var C9=!1,rR=At(En,C9);var mI;(function(r){r[r.reflect=0]="reflect",r[r.symmetric=1]="symmetric"})(mI||(mI={}));var oR;function S9(r){oR=r.wasm.cwrap($n,null,["number","array","number","number","array","array","number","number"])}function v9(r){let{inputs:{x:t},backend:e,attrs:{paddings:o,mode:n}}=r,s=o.map((d,h)=>d[0]+t.shape[h]+d[1]),a=e.dataIdMap.get(t.dataId).id,i=e.makeOutput(s,t.dtype),p=e.dataIdMap.get(i.dataId).id,u=new Uint8Array(new Int32Array(t.shape).buffer),c=o.map(d=>d[0]),l=o.map(d=>d[1]),m=new Uint8Array(new Int32Array(c).buffer),f=new Uint8Array(new Int32Array(l).buffer);return oR(a,u,t.shape.length,ct[t.dtype],m,f,mI[n],p),i}var nR={kernelName:$n,backendName:"wasm",kernelFunc:v9,setupFunc:S9};var sR;function N9(r){sR=r.wasm.cwrap(os,null,["number","number","number","number"])}function fI(r){let{backend:t,inputs:{logits:e},attrs:{dim:o}}=r,n=t.dataIdMap.get(e.dataId).id,s=t.makeOutput(e.shape,e.dtype),a=t.dataIdMap.get(s.dataId).id,i=e.shape[o],p=y.sizeFromShape(e.shape)/i;return y.sizeFromShape(s.shape)===0||sR(n,a,i,p),s}var aR={kernelName:os,backendName:"wasm",setupFunc:N9,kernelFunc:fI};var iR;function T9(r){iR=r.wasm.cwrap(An,null,["number","number","number","number","number","number"])}function k9(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;if(n.dtype!=="float32")throw new Error(`Tensor logits must have dtype float32, got ${n.dtype}`);let p=i?n:fI({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),[u,c]=p.shape,l=e.makeOutput([u,s],"int32");return iR(e.dataIdMap.get(p.dataId).id,u,c,s,a,e.dataIdMap.get(l.dataId).id),i||e.disposeData(p.dataId),l}var pR={kernelName:An,backendName:"wasm",setupFunc:T9,kernelFunc:k9};var uR=At("Mod",!0);var E9=!0,cR=At(_n,E9);var lR=it("Neg");function uc(r,t){let e=new Int32Array(r.wasm.HEAPU8.buffer,t,4),o=e[0],n=e[1],s=e[2],a=e[3];return r.wasm._free(t),{pSelectedIndices:o,selectedSize:n,pSelectedScores:s,pValidOutputs:a}}var mR;function $9(r){mR=r.wasm.cwrap(Rn,"number",["number","number","number","number","number"])}function A9(r){let{backend:t,inputs:e,attrs:o}=r,{iouThreshold:n,maxOutputSize:s,scoreThreshold:a}=o,{boxes:i,scores:p}=e,u=t.dataIdMap.get(i.dataId).id,c=t.dataIdMap.get(p.dataId).id,l=mR(u,c,s,n,a),{pSelectedIndices:m,selectedSize:f,pSelectedScores:d,pValidOutputs:h}=uc(t,l);return t.wasm._free(d),t.wasm._free(h),t.makeOutput([f],"int32",m)}var fR={kernelName:Rn,backendName:"wasm",setupFunc:$9,kernelFunc:A9};var dR;function _9(r){dR=r.wasm.cwrap(Fn,"number",["number","number","number","number","number","bool"])}function D9(r){let{backend:t,inputs:e,attrs:o}=r,{iouThreshold:n,maxOutputSize:s,scoreThreshold:a,padToMaxOutputSize:i}=o,{boxes:p,scores:u}=e,c=t.dataIdMap.get(p.dataId).id,l=t.dataIdMap.get(u.dataId).id,m=dR(c,l,s,n,a,i),{pSelectedIndices:f,selectedSize:d,pSelectedScores:h,pValidOutputs:g}=uc(t,m);t.wasm._free(h);let x=t.makeOutput([d],"int32",f),b=t.makeOutput([],"int32",g);return[x,b]}var hR={kernelName:Fn,backendName:"wasm",setupFunc:_9,kernelFunc:D9};var gR;function R9(r){gR=r.wasm.cwrap(On,"number",["number","number","number","number","number","number"])}function F9(r){let{backend:t,inputs:e,attrs:o}=r,{iouThreshold:n,maxOutputSize:s,scoreThreshold:a,softNmsSigma:i}=o,{boxes:p,scores:u}=e,c=t.dataIdMap.get(p.dataId).id,l=t.dataIdMap.get(u.dataId).id,m=gR(c,l,s,n,a,i),{pSelectedIndices:f,selectedSize:d,pSelectedScores:h,pValidOutputs:g}=uc(t,m);t.wasm._free(g);let x=t.makeOutput([d],"int32",f),b=t.makeOutput([d],"float32",h);return[x,b]}var xR={kernelName:On,backendName:"wasm",setupFunc:R9,kernelFunc:F9};var O9=!1,yR=At(Dn,O9,"bool");var bR;function P9(r){bR=r.wasm.cwrap(Pn,null,["number","number","number","number","number"])}function M9(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,u=e.makeOutput([...n.shape,a],s),c=e.dataIdMap.get(u.dataId).id,m=e.dataIdMap.get(n.dataId).id;return bR(m,a,i,p,c),u}var IR={kernelName:Pn,backendName:"wasm",setupFunc:P9,kernelFunc:M9};function B9(r){let{inputs:{x:t},backend:e}=r,o=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(o).fill(1),o}var wR={kernelName:sa,backendName:"wasm",kernelFunc:B9};function L9(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Rh({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let l=Rh({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(l),l}),u=uI({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeData(c.dataId)),u}var CR={kernelName:aa,backendName:"wasm",kernelFunc:L9};var SR;function V9(r){SR=r.wasm.cwrap(Mn,null,["number","array","number","number","array","array","number","number"])}function G9(r){let{inputs:{x:t},backend:e,attrs:{paddings:o,constantValue:n}}=r,s=o.map((h,g)=>h[0]+t.shape[g]+h[1]);if(y.sizeFromShape(t.shape)===0)return lI({backend:e,attrs:{shape:s,value:n,dtype:t.dtype}});let a=e.dataIdMap.get(t.dataId).id,i=e.makeOutput(s,t.dtype),u=e.dataIdMap.get(i.dataId).id,c=new Uint8Array(new Int32Array(t.shape).buffer),l=o.map(h=>h[0]),m=o.map(h=>h[1]),f=new Uint8Array(new Int32Array(l).buffer),d=new Uint8Array(new Int32Array(m).buffer);return SR(a,c,t.shape.length,ct[t.dtype],f,d,n,u),i}var Fh={kernelName:Mn,backendName:"wasm",kernelFunc:G9,setupFunc:V9};var z9=!1,vR=At("Pow",z9);var NR;function W9(r){NR=r.wasm.cwrap(Bn,null,["number","number","number"])}function U9(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=e.dataIdMap.get(o.dataId).id,a=e.dataIdMap.get(n.dataId).id,i=s,p=o,u=p;p.dtype!=="float32"&&(u=yr({backend:e,inputs:{x:o},attrs:{dtype:"float32"}}),i=e.dataIdMap.get(u.dataId).id);let c=e.makeOutput(o.shape,"float32"),l=e.dataIdMap.get(c.dataId).id;return NR(i,a,l),p.dtype!=="float32"&&e.disposeData(u.dataId),c}var TR={kernelName:Bn,backendName:"wasm",setupFunc:W9,kernelFunc:U9};var kR;function H9(r){kR=r.wasm.cwrap(Ln,null,["number","number","number","number"])}function K9(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t),d=l;if(f){let I=t.dataIdMap.get(c.dataId).id;I!==i&&(u=c,p=I,d=S.getInnerMostAxes(d.length,u.shape.length))}S.assertAxesAreInnerMostDims("prod",d,u.shape.length);let[h,g]=S.computeOutAndReduceShapes(u.shape,d),x=y.sizeFromShape(g),b=t.makeOutput(h,u.dtype);if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(b.dataId).id;kR(p,x,ct[b.dtype],I)}if(f&&t.disposeData(c.dataId),s){let I=S.expandShapeToKeepDim(b.shape,m);b.shape=I}return b}var ER={kernelName:Ln,backendName:"wasm",setupFunc:H9,kernelFunc:K9};var q9=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=Yp(o,n,s,a),p=t.makeOutput([i.length],a);return t.typedArrayFromHeap(p).set(i),p},$R={kernelName:pa,backendName:"wasm",kernelFunc:q9};var j9=!0,AR=At(on,j9);var _R=it(Vn);var DR=it(Gn);var RR=it(Un);var FR;function X9(r){FR=r.wasm.cwrap(Wn,null,["number","number","number","number","number","number","number","number","number","number"])}function Y9(r){let{backend:t,inputs:e,attrs:o}=r,{images:n}=e,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,[c,l,m,f]=n.shape,d=[c,p,u,f],h=t.dataIdMap.get(n.dataId),g;h.dtype!=="float32"&&(g=yr({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),h=t.dataIdMap.get(g.dataId));let x=h.id,b=t.makeOutput(d,"float32");if(y.sizeFromShape(n.shape)===0)return b;let I=t.dataIdMap.get(b.dataId).id;return FR(x,c,l,m,f,p,u,s?1:0,a?1:0,I),g!=null&&t.disposeData(g.dataId),b}var OR={kernelName:Wn,backendName:"wasm",setupFunc:X9,kernelFunc:Y9};var PR;function Z9(r){PR=r.wasm.cwrap(ri,null,["number","number","number","array","array","boolean"])}function Q9(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=e.makeOutput(n.shape,"float32"),p=e.dataIdMap.get(n.dataId),u;return p.dtype!=="float32"&&(u=yr({backend:e,inputs:{x:n},attrs:{dtype:"float32"}}),p=e.dataIdMap.get(u.dataId)),PR(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(i.dataId).id,new Uint8Array(new Int32Array(n.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),u!=null&&e.disposeData(u.dataId),i}var MR={kernelName:ri,backendName:"wasm",setupFunc:Z9,kernelFunc:Q9};var BR;function J9(r){BR=r.wasm.cwrap(zn,null,["number","number","number","number","number","number","number","number","number","number"])}function tQ(r){let{backend:t,inputs:e,attrs:o}=r,{images:n}=e,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,u]=i,[c,l,m,f]=n.shape,d=[c,p,u,f],h=t.makeOutput(d,"float32");if(y.sizeFromShape(n.shape)===0)return h;let g=t.dataIdMap.get(n.dataId),x;g.dtype!=="float32"&&(x=yr({backend:t,inputs:{x:n},attrs:{dtype:"float32"}}),g=t.dataIdMap.get(x.dataId));let b=g.id,I=t.dataIdMap.get(h.dataId).id;return BR(b,c,l,m,f,p,u,s?1:0,a?1:0,I),x!=null&&t.disposeData(x.dataId),h}var LR={kernelName:zn,backendName:"wasm",setupFunc:J9,kernelFunc:tQ};var VR;function eQ(r){VR=r.wasm.cwrap(ei,null,["number","number","number","array","array","boolean"])}function rQ(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=e.makeOutput(n.shape,"float32"),p=e.dataIdMap.get(n.dataId),u;return p.dtype!=="float32"&&(u=yr({backend:e,inputs:{x:n},attrs:{dtype:"float32"}}),p=e.dataIdMap.get(u.dataId)),VR(e.dataIdMap.get(n.dataId).id,e.dataIdMap.get(s.dataId).id,e.dataIdMap.get(i.dataId).id,new Uint8Array(new Int32Array(n.shape).buffer),new Uint8Array(new Int32Array(s.shape).buffer),a),u!=null&&e.disposeData(u.dataId),i}var GR={kernelName:ei,backendName:"wasm",setupFunc:eQ,kernelFunc:rQ};var zR;function oQ(r){zR=r.wasm.cwrap(Hn,null,["number","array","number","array","number","number"])}function nQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=y.parseAxisParam(s,n.shape);if(n.shape.length===0)return uu({inputs:{x:n},backend:e});let i=e.makeOutput(n.shape,n.dtype),p=e.dataIdMap.get(n.dataId).id,u=e.dataIdMap.get(i.dataId).id,c=new Uint8Array(new Int32Array(a).buffer),l=new Uint8Array(new Int32Array(n.shape).buffer);zR(p,c,a.length,l,n.shape.length,u);let m=ye({inputs:{x:i},attrs:{shape:n.shape},backend:e});return e.disposeData(i.dataId),m}var WR={kernelName:Hn,backendName:"wasm",kernelFunc:nQ,setupFunc:oQ};var UR;function sQ(r){UR=r.wasm.cwrap(ls,null,["number","number","number","number","number","number","number","number","array","number","number"])}function aQ(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{radians:s,fillValue:a,center:i}=o,p=e.makeOutput(n.shape,n.dtype),u=e.dataIdMap.get(n.dataId).id,c=e.dataIdMap.get(p.dataId).id,[l,m,f,d]=n.shape,[h,g]=S.getImageCenter(i,m,f),x=a===0,b=255,I=typeof a=="number"?[a,a,a,x?0:b]:[...a,b],w=new Uint8Array(new Int32Array(I).buffer);return UR(u,l,m,f,d,s,h,g,w,I.length,c),p}var HR={kernelName:ls,backendName:"wasm",kernelFunc:aQ,setupFunc:sQ};var KR=it(Kn);var qR=it(qn);var jR;function iQ(r){jR=r.wasm.cwrap(jn,null,["number","number","number","number","number","number","array","number","number"])}function pQ(r){let{backend:t,inputs:e,attrs:o}=r,{indices:n,updates:s}=e,{shape:a}=o,i=t.makeOutput(a,s.dtype);if(y.sizeFromShape(a)===0)return i;let{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=Ba.calculateShapes(s,n,a),d=t.dataIdMap.get(n.dataId).id,g=t.dataIdMap.get(s.dataId).id,x=new Uint8Array(new Int32Array(l).buffer),b=t.dataIdMap.get(i.dataId).id;return jR(d,g,ct[s.dtype],p,u,c,x,m,b),i}var XR={kernelName:jn,backendName:"wasm",setupFunc:iQ,kernelFunc:pQ};var YR;function uQ(r){YR=r.wasm.cwrap(Yn,null,["number","number","number","number","number","number","bool","number"])}function cQ(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o;if(n.dtype!==s.dtype)throw new Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${n.dtype} and ${s.dtype}`);let i=e.makeOutput(s.shape,"int32");function p(u){return e.dataIdMap.get(u.dataId).id}return YR(p(n),p(s),n.shape[0],n.shape[1],s.shape[1],ct[n.dtype],a==="left",p(i)),i}var ZR={kernelName:Yn,backendName:"wasm",setupFunc:uQ,kernelFunc:cQ};var QR;function lQ(r){QR=r.wasm.cwrap("SelectV2",null,["number","number","number","number","number"])}function mQ(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=e.dataIdMap.get(o.dataId).id,i=e.dataIdMap.get(n.dataId).id,p=e.dataIdMap.get(s.dataId).id,u=e.makeOutput(n.shape,n.dtype),c=e.dataIdMap.get(u.dataId).id,l=o.shape.length,m=n.shape.length,f=l===0||l>1||m===1?1:y.sizeFromShape(n.shape.slice(1));return QR(a,i,p,f,c),u}var JR={kernelName:ca,backendName:"wasm",kernelFunc:mQ,setupFunc:lQ};var tF=it(Zn);var eF;function fQ(r){eF=r.wasm.cwrap(ts,null,["number","number"])}function dQ(r){let{backend:t,inputs:{x:e}}=r,o=t.dataIdMap.get(e.dataId).id,n=t.makeOutput(e.shape,e.dtype),s=t.dataIdMap.get(n.dataId).id;return y.sizeFromShape(n.shape)===0||eF(o,s),n}var rF={kernelName:"Sigmoid",backendName:"wasm",setupFunc:fQ,kernelFunc:dQ};var oF=it(Jn);var nF=it("Sin");var sF=it(Qn);var aF=it(es);function hQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o,i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let $=1+s.length;$<n.shape.length;++$)p.push([0,0]);let u=Fh.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=S.getReshaped(u.shape,s,i,!1),l=S.getPermuted(c.length,s.length,!1),m=S.getReshapedPermuted(u.shape,s,i,!1),h=ye({inputs:{x:u},backend:e,attrs:{shape:c}}),b=Fr({inputs:{x:h},backend:e,attrs:{perm:l}}),T=ye({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeData(u.dataId),e.disposeData(h.dataId),e.disposeData(b.dataId),T}var iF={kernelName:da,backendName:"wasm",kernelFunc:hQ};var pF;function gQ(r){pF=r.wasm.cwrap("SparseFillEmptyRows","number",["number","number","number","number","number","number","number","number","number","number","number","number"])}function xQ(r){let{backend:t,inputs:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=e,i=o.shape[0],p=o.shape[1],u=t.readSync(s.dataId)[0],c=[i+u,p],l=t.dataIdMap.get(o.dataId).id,m=t.dataIdMap.get(n.dataId).id,f=t.dataIdMap.get(a.dataId).id,d=t.makeOutput(c,o.dtype),h=t.dataIdMap.get(d.dataId).id,g=t.makeOutput(c.slice(0,1),n.dtype),x=t.dataIdMap.get(g.dataId).id,b=t.makeOutput([u],"bool"),I=t.dataIdMap.get(b.dataId).id,w=t.makeOutput([i],o.dtype),T=t.dataIdMap.get(w.dataId).id,$=t.makeOutput([4],"int32"),A=t.dataIdMap.get($.dataId).id,D=pF(l,m,ct[n.dtype],i,u,p,f,h,x,I,T,A),R=t.readSync($.dataId),O;switch(R[0]){case 1:{O=S.getSparseFillEmptyRowsIndicesDenseShapeMismatch(R[1]);break}case 2:{O=S.getSparseFillEmptyRowsNegativeIndexErrorMessage(R[1],R[2]);break}case 3:O=S.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(R[1],R[2],R[3]);break;default:O=""}if(t.disposeData($.dataId),O)throw t.disposeData(d.dataId),t.disposeData(g.dataId),t.disposeData(b.dataId),t.disposeData(w.dataId),new Error(O);let P=d,B=g;return D!==c[0]&&(P=Zr({inputs:{x:d},attrs:{begin:0,size:[D,p]},backend:t}),B=Zr({inputs:{x:g},attrs:{begin:0,size:D},backend:t}),t.disposeData(d.dataId),t.disposeData(g.dataId)),[P,B,b,w]}var uF={kernelName:ga,backendName:"wasm",setupFunc:gQ,kernelFunc:xQ};var cF;function yQ(r){cF=r.wasm.cwrap(ns,null,["number","number","number","number","number","number","number"])}function bQ(r){let{backend:t,inputs:e}=r,{inputIndices:o,inputShape:n,newShape:s}=e;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=t.dataIdMap.get(o.dataId).id,i=t.dataIdMap.get(n.dataId).id,p=t.dataIdMap.get(s.dataId).id,u=o.shape[0],c=y.sizeFromShape(s.shape),l=t.makeOutput([u,c],o.dtype),m=t.dataIdMap.get(l.dataId).id,f=t.makeOutput([c],s.dtype),d=t.dataIdMap.get(f.dataId).id,h=t.makeOutput([3],"int32"),g=t.dataIdMap.get(h.dataId).id;cF(a,i,p,u,m,d,g);let x=t.readSync(h.dataId),b;switch(x[0]){case 0:{b=S.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(x[1],x[2]);break}case 1:{b=S.getSparseReshapeNegativeOutputDimErrorMessage(x[1],x[2]);break}case 2:b=S.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage();break;case 3:{let I=Array.from(t.readSync(n.dataId)),w=Array.from(t.readSync(f.dataId));b=S.getSparseReshapeInputOutputMultipleErrorMessage(I,w);break}case 4:{let I=Array.from(t.readSync(n.dataId)),w=Array.from(t.readSync(f.dataId));b=S.getSparseReshapeInputOutputMismatchErrorMessage(I,w);break}default:b=""}if(t.disposeData(h.dataId),b)throw t.disposeData(l.dataId),t.disposeData(f.dataId),new Error(b);return[l,f]}var lF={kernelName:ns,backendName:"wasm",setupFunc:yQ,kernelFunc:bQ};var mF;function Oh(r){mF=r.wasm.cwrap("SparseSegmentReduction",null,["number","number","number","number","number","number","number","number","number"])}function Ph(r,t){let{backend:e,inputs:o}=r,{data:n,indices:s,segmentIds:a}=o,i=s.shape[0],p=e.readSync(a.dataId,i-1,i)[0],c=i>0?p+1:0;if(c<0)throw new Error(S.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let l=n.shape.slice();l[0]=c;let m=e.dataIdMap.get(n.dataId).id,f=e.dataIdMap.get(s.dataId).id,d=e.dataIdMap.get(a.dataId).id,h=e.makeOutput(l,n.dtype),g=e.dataIdMap.get(h.dataId).id,x=e.makeOutput([4],"int32"),b=e.dataIdMap.get(x.dataId).id;mF(m,ct[n.dtype],n.shape[0],f,d,g,b,t,0);let I=e.readSync(x.dataId),w;switch(I[0]){case 0:{w=S.getSparseSegmentReductionNegativeSegmentIdsErrorMessage();break}case 1:{w=S.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage();break}case 2:w=S.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(I[1],I[2]);break;case 3:w=S.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I[1],I[2],I[3]);break;default:w=""}if(e.disposeData(x.dataId),w)throw e.disposeData(h.dataId),new Error(w);return h}function IQ(r){return Ph(r,!0)}var fF={kernelName:xa,backendName:"wasm",setupFunc:Oh,kernelFunc:IQ};function wQ(r){return Ph(r,!1)}var dF={kernelName:ya,backendName:"wasm",setupFunc:Oh,kernelFunc:wQ};var hF;function CQ(r){hF=r.wasm.cwrap(ss,null,["number","number","number","number","number","number","number","number","array","number","number"])}function SQ(r){let{backend:t,inputs:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=e,{outputShape:i}=o,p=t.makeOutput(i,a.dtype);if(y.sizeFromShape(i)===0)return p;let{sliceRank:u,numUpdates:c,sliceSize:l,strides:m,outputSize:f}=S.calculateShapes(s,n,i),d=t.dataIdMap.get(n.dataId).id,h=t.dataIdMap.get(s.dataId).id,g=t.dataIdMap.get(a.dataId).id,x=new Uint8Array(new Int32Array(m).buffer),b=t.dataIdMap.get(p.dataId).id;return hF(d,h,s.shape.length,g,ct[a.dtype],u,c,l,x,f,b),p}var gF={kernelName:ss,backendName:"wasm",setupFunc:CQ,kernelFunc:SQ};function vQ(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=e,i=y.parseAxisParam(a,n.shape)[0],p=S.prepareSplitSize(n,s,i),u=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(l=>{let m=[...c];m[i]=l;let f=Zr({inputs:{x:n},attrs:{begin:u,size:m},backend:o});return u[i]+=l,f})}var xF={kernelName:ha,backendName:"wasm",kernelFunc:vQ};var yF=it(rs);var bF=it(Ji);var NQ=!0,IF=At(as,NQ);var wF;function TQ(r){wF=r.wasm.cwrap(so,null,["number","number","number","number"])}function kQ(r){let{backend:t,inputs:e,attrs:o}=r,{alpha:n}=o,{x:s}=e,a=t.dataIdMap.get(s.dataId).id,i=t.makeOutput(s.shape,s.dtype),p=t.dataIdMap.get(i.dataId).id;return wF(a,n,ct[s.dtype],p),i}var CF={kernelName:so,backendName:"wasm",setupFunc:TQ,kernelFunc:kQ};var SF;function EQ(r){SF=r.wasm.cwrap(is,null,["number","array","number","array","array","array","array","array","number","number"])}function $Q(r){let{backend:t,inputs:e,attrs:o}=r,{x:n}=e,{begin:s,end:a,strides:i,beginMask:p,endMask:u,ellipsisMask:c,newAxisMask:l,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:b,end:I,strides:w}=Yt.sliceInfo(n.shape,s,a,i,p,u,c,l,m),T;if(h)T=ye({inputs:{x:n},backend:t,attrs:{shape:d}});else if(g||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=Yt.computeOutShape(b,I,w),A=Zr({inputs:{x:n},backend:t,attrs:{begin:b,size:$}});T=ye({inputs:{x:A},backend:t,attrs:{shape:d}}),t.disposeData(A.dataId)}else{let $=t.makeOutput(f,"float32"),A=t.dataIdMap.get(n.dataId).id,D=new Uint8Array(new Int32Array(y.computeStrides(n.shape)).buffer),R=new Uint8Array(new Int32Array(b).buffer),O=new Uint8Array(new Int32Array(I).buffer),P=new Uint8Array(new Int32Array(w).buffer),B=new Uint8Array(new Int32Array(f).buffer),L=new Uint8Array(new Int32Array(y.computeStrides(f)).buffer),G=t.dataIdMap.get($.dataId).id;SF(A,D,n.shape.length,R,O,P,B,L,f.length,G),T=ye({inputs:{x:$},backend:t,attrs:{shape:d}}),t.disposeData($.dataId)}return T}var vF={kernelName:is,backendName:"wasm",setupFunc:EQ,kernelFunc:$Q};function AQ(r){let{backend:t,inputs:e,attrs:o}=r,{data:n,dataSplits:s}=e,{separator:a,nGramWidths:i,leftPad:p,rightPad:u,padWidth:c,preserveShortSequences:l}=o,m=t.readSync(n.dataId),f=t.readSync(s.dataId),[d,h]=Qp(m,f,a,i,p,u,c,l),g=t.makeOutput([d.length],"string"),x=t.dataIdMap.get(g.dataId);x.stringBytes=d;let b=t.makeOutput(s.shape,"int32");return t.typedArrayFromHeap(b).set(h),[g,b]}var NF={kernelName:ba,backendName:"wasm",kernelFunc:AQ};function _Q(r){let{backend:t,inputs:e,attrs:o}=r,{input:n,delimiter:s}=e,{skipEmpty:a}=o,i=t.readSync(n.dataId),p=t.readSync(s.dataId),[u,c,l]=Jp(i,p[0],a),m=c.length,f=t.makeOutput([m,2],"int32");t.typedArrayFromHeap(f).set(u);let h=t.makeOutput([m],"string"),g=t.dataIdMap.get(h.dataId);g.stringBytes=c;let x=t.makeOutput([2],"int32");return t.typedArrayFromHeap(x).set(l),[f,h,x]}var TF={kernelName:Ia,backendName:"wasm",kernelFunc:_Q};function DQ(r){let{backend:t,inputs:e,attrs:o}=r,{input:n}=e,{numBuckets:s}=o,a=t.readSync(n.dataId),i=tu(a,s),p=t.makeOutput(n.shape,"int32");return t.typedArrayFromHeap(p).set(i),p}var kF={kernelName:wa,backendName:"wasm",kernelFunc:DQ};var RQ=!0,EF=At("Sub",RQ);var $F;function FQ(r){$F=r.wasm.cwrap("Sum",null,["number","number","number","number"])}function OQ(r){let{backend:t,inputs:e,attrs:o}=r,{axis:n,keepDims:s}=o,{x:a}=e,i=t.dataIdMap.get(a.dataId).id,p=i,u=a,{transposed:c,axes:l,originalAxes:m,inputWasTransposed:f}=er(a,n,t),d=l;if(f){let I=t.dataIdMap.get(c.dataId).id;I!==i&&(u=c,p=I,d=S.getInnerMostAxes(d.length,u.shape.length))}S.assertAxesAreInnerMostDims("sum",d,u.shape.length);let[h,g]=S.computeOutAndReduceShapes(u.shape,d),x=y.sizeFromShape(g),b=t.makeOutput(h,u.dtype);if(y.sizeFromShape(u.shape)!==0){let I=t.dataIdMap.get(b.dataId).id;$F(p,x,ct[b.dtype],I)}if(f&&t.disposeData(c.dataId),s){let I=S.expandShapeToKeepDim(b.shape,m);b.shape=I}return b}var AF={kernelName:"Sum",backendName:"wasm",setupFunc:FQ,kernelFunc:OQ};var _F=it("Tan");var DF=it(ps);var RF;function PQ(r){RF=r.wasm.cwrap(Xn,null,["number","number","number","number","number","number","array","number","number","number"])}function MQ(r){let{backend:t,inputs:e,attrs:o}=r,{tensor:n,indices:s,updates:a}=e,{}=o,i=t.makeOutput(n.shape,n.dtype);if(y.sizeFromShape(n.shape)===0)return i;let{sliceRank:p,numUpdates:u,sliceSize:c,strides:l,outputSize:m}=Ba.calculateShapes(a,s,n.shape),d=t.dataIdMap.get(s.dataId).id,g=t.dataIdMap.get(a.dataId).id,b=t.dataIdMap.get(n.dataId).id,I=new Uint8Array(new Int32Array(l).buffer),w=t.dataIdMap.get(i.dataId).id;return RF(d,g,ct[a.dtype],p,u,c,I,m,w,b),i}var FF={kernelName:Xn,backendName:"wasm",setupFunc:PQ,kernelFunc:MQ};var OF;function BQ(r){OF=r.wasm.cwrap(Mr,null,["number","array","number","array","number","number"])}function LQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,s=e.dataIdMap.get(n.dataId).id,{reps:a}=o,i=new Array(n.shape.length);for(let m=0;m<i.length;m++)i[m]=n.shape[m]*a[m];let p=new Uint8Array(new Int32Array(n.shape).buffer),u=new Uint8Array(new Int32Array(i).buffer),c=e.makeOutput(i,n.dtype),l=e.dataIdMap.get(c.dataId).id;return OF(s,p,n.shape.length,u,i.length,ct[c.dtype],l),c}var PF={kernelName:Mr,backendName:"wasm",setupFunc:BQ,kernelFunc:LQ};var MF;function VQ(r){MF=r.wasm.cwrap(us,null,["number","array","number","number","number","bool","number","number"])}var GQ=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{k:n,sorted:s}=e,a=t.dataIdMap.get(o.dataId).id,i=new Uint8Array(new Int32Array(o.shape).buffer),p=o.shape.slice();p[p.length-1]=n;let u=t.makeOutput(p,o.dtype),c=t.dataIdMap.get(u.dataId).id,l=t.makeOutput(p,"int32"),m=t.dataIdMap.get(l.dataId).id;return MF(a,i,o.shape.length,ct[o.dtype],n,s,c,m),[u,l]},BF={kernelName:us,backendName:"wasm",setupFunc:VQ,kernelFunc:GQ};var LF;function zQ(r){LF=r.wasm.cwrap(cs,null,["number","number","bool","number","number","number","number","number","number","array","number","array","number","number","number","number","number"])}function WQ(r){let{backend:t,inputs:e,attrs:o}=r,{image:n,transforms:s}=e,{interpolation:a,fillMode:i,fillValue:p,outputShape:u}=o,[c,l,m,f]=n.shape,[d,h]=u??[l,m],g=[c,d,h,f],x=new Uint8Array(new Int32Array(y.computeStrides(n.shape)).buffer),b=new Uint8Array(new Int32Array(y.computeStrides(g)).buffer),I=t.makeOutput(g,n.dtype),w=t.dataIdMap.get(I.dataId).id,$=t.dataIdMap.get(n.dataId).id,D=t.dataIdMap.get(s.dataId).id,R=a==="nearest"?1:2,O;switch(i){case"constant":O=1;break;case"reflect":O=2;break;case"wrap":O=3;break;case"nearest":O=4;break;default:O=1;break}return LF($,D,s.shape[0]>1,c,d,h,f,m,l,x,n.shape.length-1,b,g.length-1,R,O,p,w),I}var VF={kernelName:cs,backendName:"wasm",setupFunc:zQ,kernelFunc:WQ};function UQ(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t,{outputValues:a,outputShape:i,indices:p}=eu(o.readSync(s.dataId),n,s.shape,s.dtype);return[o.makeOutput(i,s.dtype,void 0,a),o.makeOutput([p.length],"int32",void 0,p)]}var GF={kernelName:va,backendName:"wasm",kernelFunc:UQ};function HQ(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape[s],i=n.shape.length,p=new Array(i-1),u=0;for(let f=0;f<i;f++)f!==s&&(p[u++]=n.shape[f]);let c=new Array(a),l=new Array(i).fill(0),m=n.shape.slice();m[s]=1;for(let f=0;f<c.length;f++)l[s]=f,c[f]=Zr({inputs:{x:n},attrs:{begin:l,size:m},backend:e});return c.map(({dataId:f,dtype:d})=>({dataId:f,dtype:d,shape:p}))}var zF={kernelName:Na,backendName:"wasm",kernelFunc:HQ};function KQ(r){let{inputs:{x:t},backend:e}=r,o=e.makeOutput(t.shape,t.dtype);return e.typedArrayFromHeap(o).fill(0),o}var WF={kernelName:Ta,backendName:"wasm",kernelFunc:KQ};var qQ=[EA,$A,AA,_A,DA,FA,LA,GA,zA,WA,UA,HA,KA,qA,jA,YA,r_,QA,t_,s_,i_,u_,c_,l_,m_,f_,h_,g_,y_,I_,C_,v_,T_,k_,E_,A_,D_,F_,P_,B_,V_,z_,U_,K_,j_,X_,Z_,Q_,J_,tD,eD,rD,oD,sD,aD,iD,uD,lD,fD,hD,xD,yD,bD,OA,ID,wD,CD,vD,ND,TD,ED,AD,$D,_D,DD,RD,FD,PD,BD,VD,GD,WD,HD,qD,XD,ZD,JD,eR,rR,nR,pR,uR,cR,lR,fR,hR,xR,yR,IR,wR,CR,Fh,vR,TR,ER,$R,AR,_R,DR,RR,o_,OR,MR,LR,GR,WR,HR,KR,qR,XR,ZR,JR,tF,rF,oF,nF,sF,a_,aR,aF,iF,uF,lF,fF,dF,gF,xF,yF,bF,IF,CF,vF,NF,TF,kF,EF,AF,_F,DF,FF,PF,BF,VF,MA,GF,zF,WF];for(let r of qQ)ni(r);var yI=fm(KF());var YQ=yI.default||yI,Vh=class extends Pr{constructor(t){super(),this.wasm=t,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(YF),tJ=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new Ao(this,lr())}write(t,e,o){let n={id:this.dataIdNextNumber++};return this.move(n,t,e,o,1),n}numDataIds(){return this.dataIdMap.numDataIds()}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}move(t,e,o,n,s){let a=this.dataIdNextNumber++;if(n==="string"){let c=e;this.dataIdMap.set(t,{id:a,stringBytes:c,shape:o,dtype:n,memoryOffset:null,refCount:s});return}let i=y.sizeFromShape(o),p=i*y.bytesPerElement(n),u=this.wasm._malloc(p)>>>0;this.dataIdMap.set(t,{id:a,memoryOffset:u,shape:o,dtype:n,refCount:s}),this.wasm.tfjs.registerTensor(a,i,u),e!=null&&this.wasm.HEAPU8.set(new Uint8Array(e.buffer,e.byteOffset,p),u)}async read(t){return this.readSync(t)}readSync(t,e,o){let{memoryOffset:n,dtype:s,shape:a,stringBytes:i}=this.dataIdMap.get(t);if(s==="string")return(e==null||e===0)&&(o==null||o>=i.length)?i:i.slice(e,o);e=e||0,o=o||y.sizeFromShape(a);let p=y.bytesPerElement(s),u=this.wasm.HEAPU8.slice(n+e*p,n+o*p);return QQ(u.buffer,s)}disposeData(t,e=!1){if(this.dataIdMap.has(t)){let o=this.dataIdMap.get(t);if(o.refCount--,!e&&o.refCount>0)return!1;this.wasm._free(o.memoryOffset),this.wasm.tfjs.disposeData(o.id),this.dataIdMap.delete(t)}return!0}refCount(t){return this.dataIdMap.has(t)?this.dataIdMap.get(t).refCount:0}incRef(t){let e=this.dataIdMap.get(t);e!=null&&e.refCount++}floatPrecision(){return 32}getMemoryOffset(t){return this.dataIdMap.get(t).memoryOffset}dispose(){this.wasm.tfjs.dispose(),"PThread"in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(t,e,o,n){let s;if(o==null)s=this.write(n??null,t,e);else{let a=this.dataIdNextNumber++;s={id:a},this.dataIdMap.set(s,{id:a,memoryOffset:o,shape:t,dtype:e,refCount:1});let i=y.sizeFromShape(t);this.wasm.tfjs.registerTensor(a,i,o)}return{dataId:s,shape:t,dtype:e}}typedArrayFromHeap({shape:t,dtype:e,dataId:o}){let n=this.wasm.HEAPU8.buffer,{memoryOffset:s}=this.dataIdMap.get(o),a=y.sizeFromShape(t);switch(e){case"float32":return new Float32Array(n,s,a);case"int32":return new Int32Array(n,s,a);case"bool":return new Uint8Array(n,s,a);default:throw new Error(`Unknown dtype ${e}`)}}};function ZQ(r){return(t,e)=>(y.fetch(r,{credentials:"same-origin"}).then(o=>{o.ok||t.env.a(`failed to load wasm binary file at '${r}'`),o.arrayBuffer().then(n=>{WebAssembly.instantiate(n,t).then(s=>{e(s.instance,s.module)})})}),{})}function qF(r,t,e){if(jF!=null)return jF;let o="tfjs-backend-wasm.wasm";return r&&t?o="tfjs-backend-wasm-threaded-simd.wasm":r&&(o="tfjs-backend-wasm-simd.wasm"),gI!=null&&gI[o]!=null?gI[o]:e+o}async function XF(){let[r,t]=await Promise.all([F().getAsync("WASM_HAS_SIMD_SUPPORT"),F().getAsync("WASM_HAS_MULTITHREAD_SUPPORT")]);return new Promise((e,o)=>{let n={};n.locateFile=(i,p)=>{if(i.endsWith(".worker.js")){let u="".replace(/\n/g,"\\n"),c=new Blob([u],{type:"application/javascript"});return URL.createObjectURL(c)}return i.endsWith(".wasm")?qF(r,t,Bh??p):p+i},Lh?n.instantiateWasm=(i,p)=>(WebAssembly.instantiate(Lh,i).then(u=>p(u,Lh),u=>{console.warn(u),n.onAbort()}),{}):JQ&&(n.instantiateWasm=ZQ(qF(r,t,Bh??"")));let s=!1;n.onAbort=()=>{if(s||xI)return;xI=!0,o({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"})};let a;a=YQ(n),a.then(i=>{s=!0,xI=!1;let p=null;i.tfjs={init:i.cwrap("init",null,[]),initWithThreadsCount:i.cwrap("init_with_threads_count",null,["number"]),getThreadsCount:i.cwrap("get_threads_count","number",[]),registerTensor:i.cwrap("register_tensor",null,["number","number","number"]),disposeData:i.cwrap("dispose_data",p,["number"]),dispose:i.cwrap("dispose",p,[])},e({wasm:i})}).catch(o)})}function QQ(r,t){switch(t){case"float32":return new Float32Array(r);case"int32":return new Int32Array(r);case"bool":return new Uint8Array(r);default:throw new Error(`Unknown dtype ${t}`)}}var jF=null,Bh=null,gI={},xI=!1,JQ=!1;var YF=-1,tJ=-1;function ZF(r){YF=r}var Lh=null;function QF(r){Lh=r}var JF="4.22.0";var pm=typeof window<"u"?window:globalThis,bI=typeof document<"u"&&document.currentScript&&document.currentScript.src,tO=bI?bI.slice(0,bI.lastIndexOf("/")+1):"",Or={ok:null,simd:null,error:null,module:null},um=null;function eJ(r){return new Promise((t,e)=>{let o=document.createElement("script");o.src=r,o.onload=t,o.onerror=()=>e(new Error("could not load "+r)),document.head.appendChild(o)})}function rJ(r){let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<e.length;o++)e[o]=t.charCodeAt(o);return e}async function oJ(r){if(typeof WebAssembly!="object"||typeof WebAssembly.compile!="function")throw new Error("WebAssembly is not available");let t=!!await F().getAsync("WASM_HAS_SIMD_SUPPORT");r&&r.simd===!1&&(t=!1);let e=t?"simd":"plain";r&&r.base!=null&&(tO=r.base),pm.KS_TFWASM&&pm.KS_TFWASM[e]||await eJ(tO+"tfwasm-"+e+".js");let o=pm.KS_TFWASM&&pm.KS_TFWASM[e];if(!o)throw new Error("tfwasm-"+e+".js did not provide the binary");let n=await WebAssembly.compile(rJ(o));return delete pm.KS_TFWASM[e],ZF(1),QF(n),Or.module=n,Or.simd=t,!0}function II(r){return um&&Or.ok===!1&&r&&r.retry&&(um=null),um||(um=oJ(r).then(()=>(Or.ok=!0,Or.error=null,!0),t=>(Or.ok=!1,Or.error=t,!1))),um}var eO=()=>({ok:Or.ok,simd:Or.simd,threads:1,version:JF,error:Or.error?String(Or.error.message||Or.error):null});Pp("wasm",async()=>{if(!await II())throw Or.error||new Error("wasm backend not available");let{wasm:r}=await XF();return new Vh(r)},0);window.KSBP={tf:Eh,BasicPitch:am,outputToNotesPoly:sI,noteFramesToTime:iI,addPitchBendsToNoteEvents:aI,wasmReady:II,wasmInfo:eO};})();
