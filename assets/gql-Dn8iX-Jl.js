var bt=Object.defineProperty;var Le=t=>{throw TypeError(t)};var Pt=(t,e,n)=>e in t?bt(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var me=(t,e,n)=>Pt(t,typeof e!="symbol"?e+"":e,n),ve=(t,e,n)=>e.has(t)||Le("Cannot "+n);var r=(t,e,n)=>(ve(t,e,"read from private field"),n?n.call(t):e.get(t)),p=(t,e,n)=>e.has(t)?Le("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,n),u=(t,e,n,s)=>(ve(t,e,"write to private field"),s?s.call(t,n):e.set(t,n),n),b=(t,e,n)=>(ve(t,e,"access private method"),n);import{r as G,j as wt}from"./jsx-runtime-BbkRxZwx.js";const st=G.createContext(!1),St=()=>G.useContext(st);st.Provider;const rt=G.createContext(void 0),Ct=t=>{const e=G.useContext(rt);if(!e)throw new Error("No QueryClient set, use QueryClientProvider to set one");return e},Rn=({client:t,children:e})=>(G.useEffect(()=>(t.mount(),()=>{t.unmount()}),[t]),wt.jsx(rt.Provider,{value:t,children:e}));function Rt(){let t=!1;return{clearReset:()=>{t=!1},reset:()=>{t=!0},isReset:()=>t}}const It=G.createContext(Rt()),Dt=()=>G.useContext(It);var Ge=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(t){return this.listeners.add(t),this.onSubscribe(),()=>{this.listeners.delete(t),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}},V,j,ee,Je,Et=(Je=class extends Ge{constructor(){super();p(this,V);p(this,j);p(this,ee);u(this,ee,e=>{if(typeof window<"u"&&window.addEventListener){const n=()=>e();return window.addEventListener("visibilitychange",n,!1),()=>{window.removeEventListener("visibilitychange",n)}}})}onSubscribe(){r(this,j)||this.setEventListener(r(this,ee))}onUnsubscribe(){var e;this.hasListeners()||((e=r(this,j))==null||e.call(this),u(this,j,void 0))}setEventListener(e){var n;u(this,ee,e),(n=r(this,j))==null||n.call(this),u(this,j,e(s=>{typeof s=="boolean"?this.setFocused(s):this.onFocus()}))}setFocused(e){r(this,V)!==e&&(u(this,V,e),this.onFocus())}onFocus(){const e=this.isFocused();this.listeners.forEach(n=>{n(e)})}isFocused(){var e;return typeof r(this,V)=="boolean"?r(this,V):((e=globalThis.document)==null?void 0:e.visibilityState)!=="hidden"}},V=new WeakMap,j=new WeakMap,ee=new WeakMap,Je);const it=new Et,Ot={setTimeout:(t,e)=>setTimeout(t,e),clearTimeout:t=>clearTimeout(t),setInterval:(t,e)=>setInterval(t,e),clearInterval:t=>clearInterval(t)};var z,qe,Ze,Ft=(Ze=class{constructor(){p(this,z,Ot);p(this,qe,!1)}setTimeoutProvider(t){u(this,z,t)}setTimeout(t,e){return r(this,z).setTimeout(t,e)}clearTimeout(t){r(this,z).clearTimeout(t)}setInterval(t,e){return r(this,z).setInterval(t,e)}clearInterval(t){r(this,z).clearInterval(t)}},z=new WeakMap,qe=new WeakMap,Ze);const x=new Ft;function Tt(t){setTimeout(t,0)}const At=typeof window>"u"||"Deno"in globalThis;function he(){}function In(t,e){return typeof t=="function"?t(e):t}function at(t){return typeof t=="number"&&t>=0&&t!==1/0}function ot(t,e){return Math.max(t+(e||0)-Date.now(),0)}function R(t,e){return typeof t=="function"?t(e):t}function Dn(t,e){const{type:n="all",exact:s,fetchStatus:i,predicate:o,queryKey:c,stale:a}=t;if(c){if(s){if(e.queryHash!==_t(c,e.options))return!1}else if(!ge(e.queryKey,c))return!1}if(n!=="all"){const l=e.isActive();if(n==="active"&&!l||n==="inactive"&&l)return!1}return!(typeof a=="boolean"&&e.isStale()!==a||i&&i!==e.state.fetchStatus||o&&!o(e))}function En(t,e){const{exact:n,status:s,predicate:i,mutationKey:o}=t;if(o){if(!e.options.mutationKey)return!1;if(n){if(we(e.options.mutationKey)!==we(o))return!1}else if(!ge(e.options.mutationKey,o))return!1}return!(s&&e.state.status!==s||i&&!i(e))}function _t(t,e){return((e==null?void 0:e.queryKeyHashFn)||we)(t)}function we(t){return JSON.stringify(t,(e,n)=>Se(n)?Object.keys(n).sort().reduce((s,i)=>(s[i]=n[i],s),{}):n)}function ge(t,e){if(t===e)return!0;if(typeof t!=typeof e)return!1;if(t&&e&&typeof t=="object"&&typeof e=="object"){if(Array.isArray(t)!==Array.isArray(e))return!1;if(Array.isArray(t)&&Array.isArray(e)){if(e.length>t.length)return!1;for(let s=0;s<e.length;s++)if(!ge(t[s],e[s]))return!1;return!0}const n=Object.keys(e);for(const s of n)if(!ge(t[s],e[s]))return!1;return!0}return!1}const ut=Object.prototype.hasOwnProperty;function ct(t,e,n=0){if(t===e)return t;if(n>500)return e;const s=Me(t)&&Me(e);if(!s&&!(Se(t)&&Se(e)))return e;const i=(s?t:Object.keys(t)).length,o=s?e:Object.keys(e),c=o.length,a=s?new Array(c):{};let l=0;for(let h=0;h<c;h++){const P=s?h:o[h],f=t[P],I=e[P];if(f===I){a[P]=f,(s?h<i:ut.call(t,P))&&l++;continue}if(f===null||I===null||typeof f!="object"||typeof I!="object"){a[P]=I;continue}const O=ct(f,I,n+1);a[P]=O,O===f&&l++}return i===c&&l===i?t:a}function be(t,e){if(!e||Object.keys(t).length!==Object.keys(e).length)return!1;for(const n of Object.keys(t))if(!ut.call(e,n)||t[n]!==e[n])return!1;return!0}function Me(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function Se(t){if(!Qe(t))return!1;const e=Object.getPrototypeOf(t),n=e==null?void 0:e.constructor;if(n===void 0)return!0;if(typeof n!="function")return!1;const s=n.prototype;return!(!Qe(s)||!s.hasOwnProperty("isPrototypeOf")||e!==Object.prototype)}function Qe(t){return Object.prototype.toString.call(t)==="[object Object]"}function Ut(t){return new Promise(e=>{x.setTimeout(e,t)})}function Ce(t,e,n){return typeof n.structuralSharing=="function"?n.structuralSharing(t,e):n.structuralSharing!==!1?ct(t,e):e}function On(t){return t}function xe(t,e,n,s){const i=s?[e,...t]:[...t,e];return n&&i.length>n?s?i.slice(0,n):i.slice(-n):i}const lt=Symbol();function ht(t,e){return!t.queryFn&&(e!=null&&e.initialPromise)?()=>e.initialPromise:!t.queryFn||t.queryFn===lt?()=>Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`)):t.queryFn}function dt(t,e){return typeof t=="function"?t(...e):!!t}const Be=Symbol();function qt(t,e,n,s){let i=!1,o;return Object.defineProperties(t,{[Be]:{value:s},signal:{enumerable:!0,get:()=>(o??(o=e()),i||(i=!0,o.aborted?n():o.addEventListener("abort",n,{once:!0})),o)}}),t}let Gt=()=>At;const Ne=()=>Gt();function Bt(t){return{onFetch:(e,n)=>{var P,f,I,O,m;const s=e.options,i=(I=(f=(P=e.fetchOptions)==null?void 0:P.meta)==null?void 0:f.fetchMore)==null?void 0:I.direction,o=((O=e.state.data)==null?void 0:O.pages)||[],c=((m=e.state.data)==null?void 0:m.pageParams)||[];let a={pages:[],pageParams:[]},l=0;const h=async()=>{let C=!1;const F=e,A=g=>{qt(g,()=>e.signal,()=>C=!0,F[Be])},w=ht(e.options,e.fetchOptions),D=async(g,S,d)=>{if(C)return Promise.reject(e.signal.reason);if(S==null&&g.pages.length)return Promise.resolve(g);const ce=(()=>{const ze={client:e.client,queryKey:e.queryKey,pageParam:S,direction:d?"backward":"forward",meta:e.options.meta};return A(ze),ze})(),ye=await w(ce),{maxPages:je}=e.options;return{pages:xe(g.pages,ye,je,d),pageParams:xe(g.pageParams,S,je,d)}};if(i&&o.length){const g=i==="backward",S=g?Nt:Ve,d={pages:o,pageParams:c};a=await D(d,S(s,d),g)}else{const g=t??o.length;do{const S=l===0?c[0]===void 0?s.initialPageParam:c[0]:Ve(s,a);if(l>0&&S==null)break;a=await D(a,S),l++}while(l<g)}return a};e.options.persister?e.fetchFn=()=>{var C,F;return(F=(C=e.options).persister)==null?void 0:F.call(C,h,{client:e.client,queryKey:e.queryKey,meta:e.options.meta,signal:e.signal},n)}:e.fetchFn=h}}}function Ve(t,{pages:e,pageParams:n}){const s=e.length-1;return e.length>0?t.getNextPageParam(e[s],e,n[s],n):void 0}function Nt(t,{pages:e,pageParams:n}){var s;return e.length>0?(s=t.getPreviousPageParam)==null?void 0:s.call(t,e[0],e,n[0],n):void 0}const $t=Tt;function kt(){let t=[],e=0,n=a=>{a()},s=a=>{a()},i=$t;const o=a=>{e?t.push(a):i(()=>{n(a)})},c=()=>{const a=t;t=[],a.length&&i(()=>{s(()=>{a.forEach(l=>{n(l)})})})};return{batch:a=>{let l;e++;try{l=a()}finally{e--,e||c()}return l},batchCalls:a=>(...l)=>{o(()=>{a(...l)})},schedule:o,setNotifyFunction:a=>{n=a},setBatchNotifyFunction:a=>{s=a},setScheduler:a=>{i=a}}}const $e=kt();var W,Xe,jt=(Xe=class{constructor(){p(this,W)}destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),at(this.gcTime)&&u(this,W,x.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??(Ne()?1/0:3e5))}clearGcTimeout(){r(this,W)!==void 0&&(x.clearTimeout(r(this,W)),u(this,W,void 0))}},W=new WeakMap,Xe),te,L,ne,et,zt=(et=class extends Ge{constructor(){super();p(this,te,!0);p(this,L);p(this,ne);u(this,ne,e=>{if(typeof window<"u"&&window.addEventListener){const n=()=>e(!0),s=()=>e(!1);return window.addEventListener("online",n,!1),window.addEventListener("offline",s,!1),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",s)}}})}onSubscribe(){r(this,L)||this.setEventListener(r(this,ne))}onUnsubscribe(){var e;this.hasListeners()||((e=r(this,L))==null||e.call(this),u(this,L,void 0))}setEventListener(e){var n;u(this,ne,e),(n=r(this,L))==null||n.call(this),u(this,L,e(this.setOnline.bind(this)))}setOnline(e){r(this,te)!==e&&(u(this,te,e),this.listeners.forEach(n=>{n(e)}))}isOnline(){return r(this,te)}},te=new WeakMap,L=new WeakMap,ne=new WeakMap,et);const pt=new zt;function Lt(t){return Math.min(1e3*2**t,3e4)}function ft(t){return(t??"online")==="online"?pt.isOnline():!0}var Re=class extends Error{constructor(t){super("CancelledError"),this.revert=t==null?void 0:t.revert,this.silent=t==null?void 0:t.silent}};function Mt(t){let e=!1,n=0,s,i="pending",o,c;const a=new Promise((w,D)=>{o=w,c=D});a.catch(he);const l=()=>i!=="pending",h=w=>{var D;if(!l()){const g=new Re(w);C(g),(D=t.onCancel)==null||D.call(t,g)}},P=()=>{e=!0},f=()=>{e=!1},I=()=>it.isFocused()&&(t.networkMode==="always"||pt.isOnline())&&t.canRun(),O=()=>ft(t.networkMode)&&t.canRun(),m=w=>{l()||(s==null||s(),i="resolved",o(w))},C=w=>{l()||(s==null||s(),i="rejected",c(w))},F=w=>new Promise(D=>{var g;s=S=>{(l()||w())&&D(S)},(g=t.onPause)==null||g.call(t)}).then(()=>{var D;s=void 0,l()||(D=t.onContinue)==null||D.call(t)}),A=()=>{if(l())return;let w;const D=n===0?t.initialPromise:void 0;try{w=D??t.fn()}catch(g){w=Promise.reject(g)}Promise.resolve(w).then(m).catch(g=>{var ye;if(l())return;const S=t.retry??(Ne()?0:3),d=t.retryDelay??Lt,Q=typeof d=="function"?d(n,g):d,ce=S===!0||typeof S=="number"&&n<S||typeof S=="function"&&S(n,g);if(e||!ce){C(g);return}n++,(ye=t.onFail)==null||ye.call(t,n,g),Ut(Q).then(()=>l()||I()?void 0:F(I)).then(()=>{e?C(g):A()})})};return{promise:a,status:()=>i,cancel:h,continue:()=>(s==null||s(),a),cancelRetry:P,continueRetry:f,canStart:O,start:()=>(O()?A():F(O).then(A),a)}}var se,K,re,q,Y,E,$,de,H,B,N,tt,Fn=(tt=class extends jt{constructor(e){super();p(this,B);p(this,se);p(this,K);p(this,re);p(this,q);p(this,Y);p(this,E);p(this,$);p(this,de);p(this,H);u(this,H,!1),u(this,de,e.defaultOptions),this.setOptions(e.options),this.observers=[],u(this,Y,e.client),u(this,q,r(this,Y).getQueryCache()),this.queryKey=e.queryKey,this.queryHash=e.queryHash,u(this,K,Ke(this.options)),this.state=e.state??r(this,K),this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return r(this,se)}get promise(){var e;return(e=r(this,E))==null?void 0:e.promise}setOptions(e){if(this.options={...r(this,de),...e},e!=null&&e._type&&u(this,se,e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){const n=Ke(this.options);n.data!==void 0&&(this.setState(We(n.data,n.dataUpdatedAt)),u(this,K,n))}}optionalRemove(){!this.observers.length&&this.state.fetchStatus==="idle"&&r(this,q).remove(this)}setData(e,n){const s=Ce(this.state.data,e,this.options);return b(this,B,N).call(this,{data:s,type:"success",dataUpdatedAt:n==null?void 0:n.updatedAt,manual:n==null?void 0:n.manual}),s}setState(e){b(this,B,N).call(this,{type:"setState",state:e})}cancel(e){var s,i;const n=(s=r(this,E))==null?void 0:s.promise;return(i=r(this,E))==null||i.cancel(e),n?n.then(he).catch(he):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return r(this,K)}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>R(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===lt||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.state.data===void 0?!1:this.getObserversCount()>0?this.observers.some(e=>R(e.options.staleTime,this)==="static"):!1}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e==="static"?!1:this.state.isInvalidated?!0:!ot(this.state.dataUpdatedAt,e)}onFocus(){var e,n;(e=this.observers.find(s=>s.shouldFetchOnWindowFocus()))==null||e.refetch({cancelRefetch:!1}),(n=r(this,E))==null||n.continue()}onOnline(){var e,n;(e=this.observers.find(s=>s.shouldFetchOnReconnect()))==null||e.refetch({cancelRefetch:!1}),(n=r(this,E))==null||n.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),r(this,q).notify({type:"observerAdded",query:this,observer:e}))}removeObserver(e){const n=this.observers.indexOf(e);n!==-1&&(this.observers.splice(n,1),this.observers.length||(r(this,E)&&(r(this,H)||this.state.fetchStatus==="paused"&&this.state.status==="pending"?r(this,E).cancel({revert:!0}):r(this,E).cancelRetry()),this.scheduleGc()),r(this,q).notify({type:"observerRemoved",query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||b(this,B,N).call(this,{type:"invalidate"})}async fetch(e,n){var P,f,I,O;if(this.state.fetchStatus!=="idle"&&((P=r(this,E))==null?void 0:P.status())!=="rejected"){if(this.state.data!==void 0&&(n!=null&&n.cancelRefetch))this.cancel({silent:!0});else if(r(this,E)&&r(this,$))return r(this,E).continueRetry(),r(this,$)}if(e&&this.setOptions(e),!this.options.queryFn){const m=this.observers.find(C=>C.options.queryFn);m&&this.setOptions(m.options)}const s=new AbortController,i=m=>{Object.defineProperties(m,{[Be]:{value:s.signal,enumerable:!0},signal:{enumerable:!0,get:()=>(u(this,H,!0),s.signal)}})},o=()=>{const m=ht(this.options,n),F=(()=>{const A={client:r(this,Y),queryKey:this.queryKey,meta:this.meta};return i(A),A})();return u(this,H,!1),this.options.persister?this.options.persister(m,F,this):m(F)},a=(()=>{const m={fetchOptions:n,options:this.options,queryKey:this.queryKey,client:r(this,Y),state:this.state,fetchFn:o};return i(m),m})();(f=r(this,se)==="infinite"?Bt(this.options.pages):this.options.behavior)==null||f.onFetch(a,this),u(this,re,this.state),(this.state.fetchStatus==="idle"||this.state.fetchMeta!==((I=a.fetchOptions)==null?void 0:I.meta))&&b(this,B,N).call(this,{type:"fetch",meta:(O=a.fetchOptions)==null?void 0:O.meta});const l=u(this,E,Mt({initialPromise:n==null?void 0:n.initialPromise,fn:a.fetchFn,onCancel:m=>{m instanceof Re&&m.revert&&this.setState({...r(this,re),fetchStatus:"idle"}),s.abort()},onFail:(m,C)=>{b(this,B,N).call(this,{type:"failed",failureCount:m,error:C})},onPause:()=>{b(this,B,N).call(this,{type:"pause"})},onContinue:()=>{b(this,B,N).call(this,{type:"continue"})},retry:a.options.retry,retryDelay:a.options.retryDelay,networkMode:a.options.networkMode,canRun:()=>!0})),h=(async()=>{var m,C,F,A,w,D,g,S;try{const d=await l.promise;if(d===void 0)throw new Error(`${this.queryHash} data is undefined`);return this.setData(d),(C=(m=r(this,q).config).onSuccess)==null||C.call(m,d,this),(A=(F=r(this,q).config).onSettled)==null||A.call(F,d,this.state.error,this),d}catch(d){if(d instanceof Re){if(d.silent){if(r(this,E)!==l&&r(this,$))return r(this,$);throw d}else if(d.revert){if(this.state.data===void 0)throw d;return this.state.data}}throw b(this,B,N).call(this,{type:"error",error:d}),(D=(w=r(this,q).config).onError)==null||D.call(w,d,this),(S=(g=r(this,q).config).onSettled)==null||S.call(g,this.state.data,d,this),d}finally{r(this,E)===l&&(u(this,E,void 0),u(this,$,void 0)),this.scheduleGc()}})();return u(this,$,h),l.start(),h}},se=new WeakMap,K=new WeakMap,re=new WeakMap,q=new WeakMap,Y=new WeakMap,E=new WeakMap,$=new WeakMap,de=new WeakMap,H=new WeakMap,B=new WeakSet,N=function(e){const n=s=>{switch(e.type){case"failed":return{...s,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case"pause":return{...s,fetchStatus:"paused"};case"continue":return{...s,fetchStatus:"fetching"};case"fetch":return{...s,...yt(s.data,this.options),fetchMeta:e.meta??null};case"success":{const i={...s,...We(e.data,e.dataUpdatedAt),dataUpdateCount:s.dataUpdateCount+1,...!e.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return u(this,re,e.manual?i:void 0),i}case"error":{const i=e.error;return{...s,error:i,errorUpdateCount:s.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:s.fetchFailureCount+1,fetchFailureReason:i,fetchStatus:"idle",status:"error",isInvalidated:!0}}case"invalidate":return{...s,isInvalidated:!0};case"setState":return{...s,...e.state}}};this.state=n(this.state),$e.batch(()=>{this.observers.slice().forEach(s=>{s.onQueryUpdate()}),r(this,q).notify({query:this,type:"updated",action:e})})},tt);function yt(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:ft(e.networkMode)?"fetching":"paused",...t===void 0&&{error:null,status:"pending"}}}function We(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function Ke(t){const e=typeof t.initialData=="function"?t.initialData():t.initialData,n=e!==void 0,s=n?typeof t.initialDataUpdatedAt=="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:n?s??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?"success":"pending",fetchStatus:"idle"}}var _,y,pe,U,ie,k,fe,J,ae,oe,Z,X,M,ue,v,le,Ie,De,Ee,Oe,Fe,Te,Ae,_e,nt,Qt=(nt=class extends Ge{constructor(e,n){super();p(this,v);p(this,_);p(this,y);p(this,pe);p(this,U);p(this,ie);p(this,k);p(this,fe);p(this,J);p(this,ae);p(this,oe);p(this,Z);p(this,X);p(this,M);p(this,ue,new Set);this.options=n,u(this,_,e),u(this,k,null),this.bindMethods(),this.setOptions(n)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(r(this,y).addObserver(this),Ye(r(this,y),this.options)?b(this,v,le).call(this):this.updateResult(),b(this,v,Fe).call(this))}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return Ue(r(this,y),this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Ue(r(this,y),this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,b(this,v,Te).call(this),b(this,v,Ae).call(this),r(this,y).removeObserver(this)}setOptions(e){const n=this.options,s=r(this,y);if(this.options=r(this,_).defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!="boolean"&&typeof this.options.enabled!="function"&&typeof R(this.options.enabled,r(this,y))!="boolean")throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");b(this,v,_e).call(this),r(this,y).setOptions(this.options),n._defaulted&&!be(this.options,n)&&r(this,_).getQueryCache().notify({type:"observerOptionsUpdated",query:r(this,y),observer:this});const i=this.hasListeners();i&&He(r(this,y),s,this.options,n)&&b(this,v,le).call(this),this.updateResult(),i&&(r(this,y)!==s||R(this.options.enabled,r(this,y))!==R(n.enabled,r(this,y))||R(this.options.staleTime,r(this,y))!==R(n.staleTime,r(this,y)))&&b(this,v,De).call(this);const o=b(this,v,Ee).call(this);i&&(r(this,y)!==s||R(this.options.enabled,r(this,y))!==R(n.enabled,r(this,y))||o!==r(this,M))&&b(this,v,Oe).call(this,o)}getOptimisticResult(e){const n=r(this,_).getQueryCache().build(r(this,_),e),s=this.createResult(n,e);return be(this.getCurrentResult(),s)||(u(this,U,s),u(this,ie,e)),s}getCurrentResult(){return r(this,U)}trackResult(e,n){return new Proxy(e,{get:(s,i)=>(this.trackProp(i),n==null||n(i),Reflect.get(s,i))})}trackProp(e){r(this,ue).add(e)}getCurrentQuery(){return r(this,y)}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){const n=r(this,_).defaultQueryOptions(e),s=r(this,_).getQueryCache().build(r(this,_),n);let i=()=>{},o;const c=new Promise(a=>{o=a,i=r(this,_).getQueryCache().subscribe(l=>{l.type==="updated"&&l.query.queryHash===s.queryHash&&s.state.data!==void 0&&(i(),a(this.createResult(s,n)))})});return Promise.race([s.fetch(n).then(()=>{const a=this.createResult(s,n);return o==null||o(a),a}).finally(()=>{i()}),c])}fetch(e){return b(this,v,le).call(this,{...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),r(this,U)))}createResult(e,n){var S;const s=r(this,y),i=this.options,o=r(this,U),c=r(this,ie),a=e!==s?e.state:r(this,pe),{state:l}=e;let h={...l},P=!1,f;if(n._optimisticResults){const d=this.hasListeners(),Q=!d&&Ye(e,n),ce=d&&He(e,s,n,i);(Q||ce)&&(h={...h,...yt(l.data,e.options)}),n._optimisticResults==="isRestoring"&&(h.fetchStatus="idle")}let{error:I,errorUpdatedAt:O,status:m}=h;f=h.data;let C=!1;if(n.placeholderData!==void 0&&f===void 0&&m==="pending"){let d;const Q=(o==null?void 0:o.isPlaceholderData)&&n.placeholderData===(c==null?void 0:c.placeholderData);Q?(d=o.data,C=!0):d=typeof n.placeholderData=="function"?n.placeholderData((S=r(this,oe))==null?void 0:S.state.data,r(this,oe)):n.placeholderData,(Q||d!==void 0)&&(m="success",f=Ce(n.select&&!C?r(this,J):o==null?void 0:o.data,d,n),P=!0)}if(n.select&&f!==void 0&&!C)if(f===r(this,J)&&n.select===r(this,fe))f=r(this,ae);else try{u(this,fe,n.select),u(this,J,f),f=n.select(f),f=Ce(o==null?void 0:o.data,f,n),u(this,ae,f),u(this,k,null)}catch(d){u(this,k,d)}else f===void 0&&(u(this,J,void 0),u(this,k,null));r(this,k)&&(I=r(this,k),f=r(this,ae),O=(o==null?void 0:o.error)===I?o.errorUpdatedAt:Date.now(),m="error",P=!1);const F=h.fetchStatus==="fetching",A=m==="pending",w=m==="error",D=A&&F,g=f!==void 0;return{status:m,fetchStatus:h.fetchStatus,isPending:A,isSuccess:m==="success",isError:w,isInitialLoading:D,isLoading:D,data:f,dataUpdatedAt:h.dataUpdatedAt,error:I,errorUpdatedAt:O,failureCount:h.fetchFailureCount,failureReason:h.fetchFailureReason,errorUpdateCount:h.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:h.dataUpdateCount>a.dataUpdateCount||h.errorUpdateCount>a.errorUpdateCount,isFetching:F,isRefetching:F&&!A,isLoadingError:w&&!g,isPaused:h.fetchStatus==="paused",isPlaceholderData:P,isRefetchError:w&&g,isStale:ke(e,n),refetch:this.refetch,isEnabled:R(n.enabled,e)!==!1}}updateResult(){const e=r(this,U),n=this.createResult(r(this,y),this.options);if(u(this,ie,this.options),r(this,y).state.data!==void 0&&u(this,oe,r(this,y)),be(n,e))return;u(this,U,n);const i=(()=>{if(!e)return!0;const{notifyOnChangeProps:o}=this.options,c=typeof o=="function"?o():o;if(c==="all"||!c&&!r(this,ue).size||this.options.throwOnError&&r(this,U).error!==e.error)return!0;for(const a of c??r(this,ue))if(r(this,U)[a]!==e[a])return!0;return!1})();$e.batch(()=>{i&&this.listeners.forEach(o=>{o(r(this,U))}),r(this,_).getQueryCache().notify({query:r(this,y),type:"observerResultsUpdated"})})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&b(this,v,Fe).call(this)}},_=new WeakMap,y=new WeakMap,pe=new WeakMap,U=new WeakMap,ie=new WeakMap,k=new WeakMap,fe=new WeakMap,J=new WeakMap,ae=new WeakMap,oe=new WeakMap,Z=new WeakMap,X=new WeakMap,M=new WeakMap,ue=new WeakMap,v=new WeakSet,le=function(e){b(this,v,_e).call(this);let n=r(this,y).fetch(this.options,e);return e!=null&&e.throwOnError||(n=n.catch(he)),n},Ie=function(e){return!Ne()&&R(this.options.enabled,r(this,y))!==!1&&at(e)},De=function(){b(this,v,Te).call(this);const e=R(this.options.staleTime,r(this,y));if(r(this,U).isStale||!b(this,v,Ie).call(this,e))return;const n=ot(r(this,U).dataUpdatedAt,e)+1;u(this,Z,x.setTimeout(()=>{r(this,U).isStale||this.updateResult()},n))},Ee=function(){return R(this.options.refetchInterval,r(this,y))??!1},Oe=function(e){b(this,v,Ae).call(this),u(this,M,e),!(r(this,M)===0||!b(this,v,Ie).call(this,r(this,M)))&&u(this,X,x.setInterval(()=>{(this.options.refetchIntervalInBackground||it.isFocused())&&b(this,v,le).call(this)},r(this,M)))},Fe=function(){b(this,v,De).call(this),b(this,v,Oe).call(this,b(this,v,Ee).call(this))},Te=function(){r(this,Z)!==void 0&&(x.clearTimeout(r(this,Z)),u(this,Z,void 0))},Ae=function(){r(this,X)!==void 0&&(x.clearInterval(r(this,X)),u(this,X,void 0))},_e=function(){const e=r(this,_).getQueryCache().build(r(this,_),this.options);if(e===r(this,y))return;const n=r(this,y);u(this,y,e),u(this,pe,e.state),this.hasListeners()&&(n==null||n.removeObserver(this),e.addObserver(this))},nt);function xt(t,e){return R(e.enabled,t)!==!1&&t.state.data===void 0&&!(t.state.status==="error"&&R(e.retryOnMount,t)===!1)}function Ye(t,e){return xt(t,e)||t.state.data!==void 0&&Ue(t,e,e.refetchOnMount)}function Ue(t,e,n){if(R(e.enabled,t)!==!1&&R(e.staleTime,t)!=="static"){const s=R(n,t);return s==="always"||s!==!1&&ke(t,e)}return!1}function He(t,e,n,s){return(t!==e||R(s.enabled,t)===!1)&&(!n.suspense||t.state.status!=="error")&&ke(t,n)}function ke(t,e){return R(e.enabled,t)!==!1&&t.isStaleByTime(R(e.staleTime,t))}const Vt=(t,e,n)=>{const s=(n==null?void 0:n.state.status)==="error"&&typeof t.throwOnError=="function"?dt(t.throwOnError,[n.state.error,n]):t.throwOnError;(t.suspense||s)&&(e.isReset()||(t.retryOnMount=!1))},Wt=t=>{G.useEffect(()=>{t.clearReset()},[t])},Kt=({result:t,errorResetBoundary:e,throwOnError:n,query:s,suspense:i})=>t.isError&&!e.isReset()&&!t.isFetching&&s&&(i&&t.data===void 0||dt(n,[t.error,s])),Yt=t=>{if(t.suspense){const n=i=>i==="static"?i:Math.max(i??1e3,1e3),s=t.staleTime;t.staleTime=typeof s=="function"?(...i)=>n(s(...i)):n(s),typeof t.gcTime=="number"&&(t.gcTime=Math.max(t.gcTime,1e3))}},Ht=(t,e)=>(t==null?void 0:t.suspense)&&e.isPending,Jt=(t,e,n)=>e.fetchOptimistic(t).catch(()=>{n.clearReset()});function Zt(t,e,n){const s=St(),i=Dt(),o=Ct(),c=o.defaultQueryOptions(t),a=o.getQueryCache().get(c.queryHash),l=t.subscribed!==!1;c._optimisticResults=s?"isRestoring":l?"optimistic":void 0,Yt(c),Vt(c,i,a),Wt(i);const[h]=G.useState(()=>new e(o,c)),P=h.getOptimisticResult(c);G.useEffect(()=>{h.setOptions(c)},[c,h]);const f=!s&&l;if(G.useSyncExternalStore(G.useCallback(I=>{const O=f?h.subscribe($e.batchCalls(I)):he;return h.updateResult(),O},[h,f]),()=>h.getCurrentResult(),()=>h.getCurrentResult()),Ht(c,P))throw Jt(c,h,i);if(Kt({result:P,errorResetBoundary:i,throwOnError:c.throwOnError,query:a,suspense:c.suspense}))throw P.error;return c.notifyOnChangeProps?P:h.trackResult(P)}function Tn(t,e){return Zt(t,Qt)}const mt={};var Pe={};const Xt="https://ly-budget-gql-prod-702918025200.asia-east1.run.app/api/graphql",en="https://ly-budget-gql-dev-702918025200.asia-east1.run.app/api/graphql",tn=()=>typeof import.meta<"u"&&typeof mt<"u"?"https://ly-budget-gql-prod-702918025200.asia-east1.run.app/api/graphql":typeof process<"u"?Pe.VITE_GQL_ENDPOINT??Pe.GQL_ENDPOINT??Pe.GRAPHQL_ENDPOINT??null:null,nn=()=>typeof import.meta<"u"&&typeof mt<"u"||typeof process<"u"?"production":null,sn=tn(),gt=nn();console.log({mode:gt});const vt=sn??(gt==="production"?Xt:en);console.log({GQL_ENDPOINTS:vt});const An="/";async function _n(t,...[e]){const n=await fetch(vt,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/graphql-response+json"},body:JSON.stringify({query:t,variables:e})});if(!n.ok)throw new Error("Network response was not ok");return(await n.json()).data}var rn=(t=>(t.Asc="asc",t.Desc="desc",t))(rn||{}),an=(t=>(t.Freeze="freeze",t.Other="other",t.Reduce="reduce",t))(an||{});class T extends String{constructor(n,s){super(n);me(this,"__apiType");me(this,"value");me(this,"__meta__");this.value=n,this.__meta__=s}toString(){return this.value}}const Un=new T(`
    fragment VisualizationProposalBase on Proposal {
  id
  freezeAmount
  reductionAmount
  proposalTypes
  proposers {
    id
    name
    party {
      name
      color
    }
  }
}
    `,{fragmentName:"VisualizationProposalBase"}),qn=new T(`
    fragment VisualizationProposalWithContext on Proposal {
  ...VisualizationProposalBase
  government {
    name
    category
  }
  year {
    year
  }
}
    fragment VisualizationProposalBase on Proposal {
  id
  freezeAmount
  reductionAmount
  proposalTypes
  proposers {
    id
    name
    party {
      name
      color
    }
  }
}`,{fragmentName:"VisualizationProposalWithContext"}),on=new T(`
    query GetLatestBudgetYear($skip: Int!, $take: Int!) {
  budgetYears(orderBy: [{year: desc}], skip: $skip, take: $take) {
    year
    budgetProgress
    dataProgress
    unfreezeProgress
  }
}
    `),un=new T(`
    query GetBudgetYearsList {
  budgetYears(orderBy: [{year: desc}]) {
    id
    year
  }
}
    `),cn=new T(`
    query GetBudgetsWithGovernment {
  budgets {
    id
    type
    year
    projectName
    projectDescription
    budgetAmount
    majorCategory
    mediumCategory
    minorCategory
    description
    government {
      id
      name
      category
    }
  }
  budgetsCount
}
    `),ln=new T(`
    query GetGovernments {
  governments {
    id
    name
    category
    description
  }
}
    `),hn=new T(`
    query GetProposalGovernments($where: ProposalWhereInput!) {
  proposals(where: $where) {
    government {
      id
      name
      category
      description
    }
  }
}
    `),dn=new T(`
    query GetPeopleList {
  peopleList(orderBy: [{name: asc}]) {
    id
    name
    type
    description
    party {
      id
      name
    }
  }
}
    `),pn=new T(`
    query RecognitionImages {
  recognitionImages(where: {verificationStatus: {equals: "verified"}}) {
    result
  }
  recognitionImagesCount
}
    `),fn=new T(`
    query People($where: PeopleWhereUniqueInput!) {
  people(where: $where) {
    id
    name
    description
    party {
      id
      color
      name
    }
    term {
      termNumber
      id
    }
    termCount
    committees {
      id
      name
      session
      term {
        id
        startDate
        termNumber
      }
    }
  }
}
    `),yn=new T(`
    query GetProposalsOrderedByIdDesc {
  proposals(orderBy: [{id: desc}]) {
    id
    description
    reason
    publishStatus
    result
    freezeAmount
    reductionAmount
    cost
    budgetImageUrl
    proposalTypes
    recognitionAnswer
    unfreezeStatus
    government {
      id
      name
      category
      description
    }
    budget {
      id
      projectName
      budgetAmount
      year
      type
      majorCategory
      mediumCategory
      minorCategory
    }
    proposers {
      id
      name
      type
      description
    }
    coSigners {
      id
      name
      type
    }
  }
  proposalsCount
}
    `),mn=new T(`
    query GetProposalById($id: ID!) {
  proposal(where: {id: $id}) {
    id
    description
    reason
    publishStatus
    result
    freezeAmount
    reductionAmount
    cost
    budgetImageUrls
    budgetImageUrl
    proposalTypes
    recognitionAnswer
    unfreezeStatus
    unfreezeReport
    react_angry
    react_disappoint
    react_good
    react_whatever
    historicalParentProposals {
      id
    }
    mergedParentProposals {
      id
      proposers {
        id
        name
      }
    }
    historicalProposals {
      id
    }
    government {
      id
      name
      category
      description
    }
    budget {
      id
      projectName
      projectDescription
      budgetAmount
      budgetUrl
      lastYearSettlement
      year
      type
      majorCategory
      mediumCategory
      minorCategory
      description
    }
    proposers {
      id
      name
      type
      description
    }
    coSigners {
      id
      name
      type
    }
    meetings(orderBy: [{meetingDate: desc}]) {
      id
      displayName
      meetingDate
      description
      location
      meetingRecordUrl
      type
      committee {
        displayName
        name
        endDate
        startDate
      }
    }
    unfreezeHistory {
      id
      displayName
      meetingDate
      description
      location
      meetingRecordUrl
      type
      committee {
        displayName
        name
        endDate
        startDate
      }
    }
    mergedProposals {
      id
      proposers {
        id
        name
      }
    }
    historicalProposals {
      id
      meetings {
        id
      }
      proposers {
        id
        name
      }
    }
  }
}
    `),gn=new T(`
    query GetProposalYears {
  budgetYears(orderBy: [{year: desc}]) {
    id
    year
    budgetProgress
    dataProgress
    unfreezeProgress
  }
}
    `),vn=new T(`
    query GetPaginatedProposals($skip: Int!, $take: Int!, $orderBy: [ProposalOrderByInput!]!, $where: ProposalWhereInput!) {
  proposals(skip: $skip, take: $take, orderBy: $orderBy, where: $where) {
    id
    description
    year {
      id
      year
    }
    unfreezeStatus
    meetings {
      id
      type
      meetingDate
      committee {
        displayName
        name
        endDate
        startDate
      }
    }
    reason
    result
    freezeAmount
    reductionAmount
    cost
    proposalTypes
    react_angry
    react_disappoint
    react_good
    react_whatever
    government {
      id
      name
    }
    budget {
      id
      budgetAmount
    }
    proposers {
      id
      name
    }
  }
  proposalsCount(where: $where)
}
    `),bn=new T(`
    mutation UPDATE_PROPOSAL_REACTS($where: ProposalWhereUniqueInput!, $data: ProposalUpdateInput!) {
  updateProposal(where: $where, data: $data) {
    id
    react_angry
    react_disappoint
    react_good
    react_whatever
  }
}
    `),Pn=new T(`
    query GetVisualizationProposals($where: ProposalWhereInput!) {
  proposals(where: $where) {
    ...VisualizationProposalWithContext
  }
}
    fragment VisualizationProposalWithContext on Proposal {
  ...VisualizationProposalBase
  government {
    name
    category
  }
  year {
    year
  }
}
fragment VisualizationProposalBase on Proposal {
  id
  freezeAmount
  reductionAmount
  proposalTypes
  proposers {
    id
    name
    party {
      name
      color
    }
  }
}`),wn={"\n  query GetLatestBudgetYear($skip: Int!, $take: Int!) {\n    budgetYears(orderBy: [{ year: desc }], skip: $skip, take: $take) {\n      year\n      budgetProgress\n      dataProgress\n      unfreezeProgress\n    }\n  }\n":on,"\n  query GetBudgetYearsList {\n    budgetYears(orderBy: [{ year: desc }]) {\n      id\n      year\n    }\n  }\n":un,"\n  query GetBudgetsWithGovernment {\n    budgets {\n      id\n      type\n      year\n      projectName\n      projectDescription\n      budgetAmount\n      majorCategory\n      mediumCategory\n      minorCategory\n      description\n      government {\n        id\n        name\n        category\n      }\n    }\n    budgetsCount\n  }\n":cn,"\n  query GetGovernments {\n    governments {\n      id\n      name\n      category\n      description\n    }\n  }\n":ln,"\n  query GetProposalGovernments($where: ProposalWhereInput!) {\n    proposals(where: $where) {\n      government {\n        id\n        name\n        category\n        description\n      }\n    }\n  }\n":hn,"\n  query GetPeopleList {\n    peopleList(orderBy: [{ name: asc }]) {\n      id\n      name\n      type\n      description\n      party {\n        id\n        name\n      }\n    }\n  }\n":dn,'\n  query RecognitionImages {\n    recognitionImages(where: { verificationStatus: { equals: "verified" } }) {\n      result\n    }\n    recognitionImagesCount\n  }\n':pn,"\n  query People($where: PeopleWhereUniqueInput!) {\n    people(where: $where) {\n      id\n      name\n      description\n      party {\n        id\n        color\n        name\n      }\n      term {\n        termNumber\n        id\n      }\n      termCount\n      committees {\n        id\n        name\n        session\n        term {\n          id\n          startDate\n          termNumber\n        }\n      }\n    }\n  }\n":fn,"\n  query GetProposalsOrderedByIdDesc {\n    proposals(orderBy: [{ id: desc }]) {\n      id\n      description\n      reason\n      publishStatus\n      result\n      freezeAmount\n      reductionAmount\n      cost\n      budgetImageUrl\n      proposalTypes\n      recognitionAnswer\n      unfreezeStatus\n      government {\n        id\n        name\n        category\n        description\n      }\n      budget {\n        id\n        projectName\n        budgetAmount\n        year\n        type\n        majorCategory\n        mediumCategory\n        minorCategory\n      }\n      proposers {\n        id\n        name\n        type\n        description\n      }\n      coSigners {\n        id\n        name\n        type\n      }\n    }\n    proposalsCount\n  }\n":yn,"\n  query GetProposalById($id: ID!) {\n    proposal(where: { id: $id }) {\n      id\n      description\n      reason\n      publishStatus\n      result\n      freezeAmount\n      reductionAmount\n      cost\n      budgetImageUrls\n      budgetImageUrl\n      proposalTypes\n      recognitionAnswer\n      unfreezeStatus\n      unfreezeReport\n      react_angry\n      react_disappoint\n      react_good\n      react_whatever\n      historicalParentProposals {\n        id\n      }\n      mergedParentProposals {\n        id\n        proposers {\n          id\n          name\n        }\n      }\n      historicalProposals {\n        id\n      }\n      government {\n        id\n        name\n        category\n        description\n      }\n      budget {\n        id\n        projectName\n        projectDescription\n        budgetAmount\n        budgetUrl\n        lastYearSettlement\n        year\n        type\n        majorCategory\n        mediumCategory\n        minorCategory\n        description\n      }\n      proposers {\n        id\n        name\n        type\n        description\n      }\n      coSigners {\n        id\n        name\n        type\n      }\n      meetings(orderBy: [{ meetingDate: desc }]) {\n        id\n        displayName\n        meetingDate\n        description\n        location\n        meetingRecordUrl\n        type\n        committee {\n          displayName\n          name\n          endDate\n          startDate\n        }\n      }\n      unfreezeHistory {\n        id\n        displayName\n        meetingDate\n        description\n        location\n        meetingRecordUrl\n        type\n        committee {\n          displayName\n          name\n          endDate\n          startDate\n        }\n      }\n      mergedProposals {\n        id\n        proposers {\n          id\n          name\n        }\n      }\n      historicalProposals {\n        id\n        meetings {\n          id\n        }\n        proposers {\n          id\n          name\n        }\n      }\n    }\n  }\n":mn,"\n  query GetProposalYears {\n    budgetYears(orderBy: [{ year: desc }]) {\n      id\n      year\n      budgetProgress\n      dataProgress\n      unfreezeProgress\n    }\n  }\n":gn,"\n  query GetPaginatedProposals(\n    $skip: Int!\n    $take: Int!\n    $orderBy: [ProposalOrderByInput!]!\n    $where: ProposalWhereInput!\n  ) {\n    proposals(skip: $skip, take: $take, orderBy: $orderBy, where: $where) {\n      id\n      description\n      year {\n        id\n        year\n      }\n      unfreezeStatus\n      meetings {\n        id\n        type\n        meetingDate\n        committee {\n          displayName\n          name\n          endDate\n          startDate\n        }\n      }\n      reason\n      result\n      freezeAmount\n      reductionAmount\n      cost\n      proposalTypes\n      react_angry\n      react_disappoint\n      react_good\n      react_whatever\n      government {\n        id\n        name\n      }\n      budget {\n        id\n        budgetAmount\n      }\n      proposers {\n        id\n        name\n      }\n    }\n    proposalsCount(where: $where)\n  }\n":vn,"\n  mutation UPDATE_PROPOSAL_REACTS(\n    $where: ProposalWhereUniqueInput!\n    $data: ProposalUpdateInput!\n  ) {\n    updateProposal(where: $where, data: $data) {\n      id\n      react_angry\n      react_disappoint\n      react_good\n      react_whatever\n    }\n  }\n":bn,"\n  query GetVisualizationProposals($where: ProposalWhereInput!) {\n    proposals(where: $where) {\n      ...VisualizationProposalWithContext\n    }\n  }\n\n  fragment VisualizationProposalWithContext on Proposal {\n    ...VisualizationProposalBase\n    government {\n      name\n      category\n    }\n    year {\n      year\n    }\n  }\n\n  fragment VisualizationProposalBase on Proposal {\n    id\n    freezeAmount\n    reductionAmount\n    proposalTypes\n    proposers {\n      id\n      name\n      party {\n        name\n        color\n      }\n    }\n  }\n":Pn};function Gn(t){return wn[t]??{}}export{An as E,vt as G,rn as O,an as P,Fn as Q,jt as R,Ge as S,qn as V,he as a,Dn as b,In as c,we as d,_n as e,it as f,Rn as g,_t as h,Gn as i,Un as j,On as k,be as l,En as m,$e as n,pt as o,ge as p,Ct as q,R as r,lt as s,dt as t,Tn as u,Mt as v};
