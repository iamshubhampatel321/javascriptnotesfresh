(function(){const T=document.createElement("link").relList;if(T&&T.supports&&T.supports("modulepreload"))return;for(const R of document.querySelectorAll('link[rel="modulepreload"]'))U(R);new MutationObserver(R=>{for(const F of R)if(F.type==="childList")for(const Q of F.addedNodes)Q.tagName==="LINK"&&Q.rel==="modulepreload"&&U(Q)}).observe(document,{childList:!0,subtree:!0});function m(R){const F={};return R.integrity&&(F.integrity=R.integrity),R.referrerPolicy&&(F.referrerPolicy=R.referrerPolicy),R.crossOrigin==="use-credentials"?F.credentials="include":R.crossOrigin==="anonymous"?F.credentials="omit":F.credentials="same-origin",F}function U(R){if(R.ep)return;R.ep=!0;const F=m(R);fetch(R.href,F)}})();var Ni={exports:{}},wr={},ji={exports:{}},D={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nu;function Md(){if(Nu)return D;Nu=1;var k=Symbol.for("react.element"),T=Symbol.for("react.portal"),m=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),F=Symbol.for("react.provider"),Q=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ve=Symbol.for("react.memo"),me=Symbol.for("react.lazy"),le=Symbol.iterator;function ee(c){return c===null||typeof c!="object"?null:(c=le&&c[le]||c["@@iterator"],typeof c=="function"?c:null)}var We={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ve=Object.assign,te={};function Y(c,g,z){this.props=c,this.context=g,this.refs=te,this.updater=z||We}Y.prototype.isReactComponent={},Y.prototype.setState=function(c,g){if(typeof c!="object"&&typeof c!="function"&&c!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,c,g,"setState")},Y.prototype.forceUpdate=function(c){this.updater.enqueueForceUpdate(this,c,"forceUpdate")};function yt(){}yt.prototype=Y.prototype;function at(c,g,z){this.props=c,this.context=g,this.refs=te,this.updater=z||We}var Xe=at.prototype=new yt;Xe.constructor=at,Ve(Xe,Y.prototype),Xe.isPureReactComponent=!0;var Se=Array.isArray,Ze=Object.prototype.hasOwnProperty,je={current:null},Te={key:!0,ref:!0,__self:!0,__source:!0};function Je(c,g,z){var A,H={},B=null,q=null;if(g!=null)for(A in g.ref!==void 0&&(q=g.ref),g.key!==void 0&&(B=""+g.key),g)Ze.call(g,A)&&!Te.hasOwnProperty(A)&&(H[A]=g[A]);var J=arguments.length-2;if(J===1)H.children=z;else if(1<J){for(var ne=Array(J),Fe=0;Fe<J;Fe++)ne[Fe]=arguments[Fe+2];H.children=ne}if(c&&c.defaultProps)for(A in J=c.defaultProps,J)H[A]===void 0&&(H[A]=J[A]);return{$$typeof:k,type:c,key:B,ref:q,props:H,_owner:je.current}}function _t(c,g){return{$$typeof:k,type:c.type,key:g,ref:c.ref,props:c.props,_owner:c._owner}}function vt(c){return typeof c=="object"&&c!==null&&c.$$typeof===k}function Yt(c){var g={"=":"=0",":":"=2"};return"$"+c.replace(/[=:]/g,function(z){return g[z]})}var ut=/\/+/g;function Ae(c,g){return typeof c=="object"&&c!==null&&c.key!=null?Yt(""+c.key):g.toString(36)}function et(c,g,z,A,H){var B=typeof c;(B==="undefined"||B==="boolean")&&(c=null);var q=!1;if(c===null)q=!0;else switch(B){case"string":case"number":q=!0;break;case"object":switch(c.$$typeof){case k:case T:q=!0}}if(q)return q=c,H=H(q),c=A===""?"."+Ae(q,0):A,Se(H)?(z="",c!=null&&(z=c.replace(ut,"$&/")+"/"),et(H,g,z,"",function(Fe){return Fe})):H!=null&&(vt(H)&&(H=_t(H,z+(!H.key||q&&q.key===H.key?"":(""+H.key).replace(ut,"$&/")+"/")+c)),g.push(H)),1;if(q=0,A=A===""?".":A+":",Se(c))for(var J=0;J<c.length;J++){B=c[J];var ne=A+Ae(B,J);q+=et(B,g,z,ne,H)}else if(ne=ee(c),typeof ne=="function")for(c=ne.call(c),J=0;!(B=c.next()).done;)B=B.value,ne=A+Ae(B,J++),q+=et(B,g,z,ne,H);else if(B==="object")throw g=String(c),Error("Objects are not valid as a React child (found: "+(g==="[object Object]"?"object with keys {"+Object.keys(c).join(", ")+"}":g)+"). If you meant to render a collection of children, use an array instead.");return q}function ct(c,g,z){if(c==null)return c;var A=[],H=0;return et(c,A,"","",function(B){return g.call(z,B,H++)}),A}function Le(c){if(c._status===-1){var g=c._result;g=g(),g.then(function(z){(c._status===0||c._status===-1)&&(c._status=1,c._result=z)},function(z){(c._status===0||c._status===-1)&&(c._status=2,c._result=z)}),c._status===-1&&(c._status=0,c._result=g)}if(c._status===1)return c._result.default;throw c._result}var se={current:null},x={transition:null},O={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:x,ReactCurrentOwner:je};function N(){throw Error("act(...) is not supported in production builds of React.")}return D.Children={map:ct,forEach:function(c,g,z){ct(c,function(){g.apply(this,arguments)},z)},count:function(c){var g=0;return ct(c,function(){g++}),g},toArray:function(c){return ct(c,function(g){return g})||[]},only:function(c){if(!vt(c))throw Error("React.Children.only expected to receive a single React element child.");return c}},D.Component=Y,D.Fragment=m,D.Profiler=R,D.PureComponent=at,D.StrictMode=U,D.Suspense=V,D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=O,D.act=N,D.cloneElement=function(c,g,z){if(c==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+c+".");var A=Ve({},c.props),H=c.key,B=c.ref,q=c._owner;if(g!=null){if(g.ref!==void 0&&(B=g.ref,q=je.current),g.key!==void 0&&(H=""+g.key),c.type&&c.type.defaultProps)var J=c.type.defaultProps;for(ne in g)Ze.call(g,ne)&&!Te.hasOwnProperty(ne)&&(A[ne]=g[ne]===void 0&&J!==void 0?J[ne]:g[ne])}var ne=arguments.length-2;if(ne===1)A.children=z;else if(1<ne){J=Array(ne);for(var Fe=0;Fe<ne;Fe++)J[Fe]=arguments[Fe+2];A.children=J}return{$$typeof:k,type:c.type,key:H,ref:B,props:A,_owner:q}},D.createContext=function(c){return c={$$typeof:Q,_currentValue:c,_currentValue2:c,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},c.Provider={$$typeof:F,_context:c},c.Consumer=c},D.createElement=Je,D.createFactory=function(c){var g=Je.bind(null,c);return g.type=c,g},D.createRef=function(){return{current:null}},D.forwardRef=function(c){return{$$typeof:Z,render:c}},D.isValidElement=vt,D.lazy=function(c){return{$$typeof:me,_payload:{_status:-1,_result:c},_init:Le}},D.memo=function(c,g){return{$$typeof:ve,type:c,compare:g===void 0?null:g}},D.startTransition=function(c){var g=x.transition;x.transition={};try{c()}finally{x.transition=g}},D.unstable_act=N,D.useCallback=function(c,g){return se.current.useCallback(c,g)},D.useContext=function(c){return se.current.useContext(c)},D.useDebugValue=function(){},D.useDeferredValue=function(c){return se.current.useDeferredValue(c)},D.useEffect=function(c,g){return se.current.useEffect(c,g)},D.useId=function(){return se.current.useId()},D.useImperativeHandle=function(c,g,z){return se.current.useImperativeHandle(c,g,z)},D.useInsertionEffect=function(c,g){return se.current.useInsertionEffect(c,g)},D.useLayoutEffect=function(c,g){return se.current.useLayoutEffect(c,g)},D.useMemo=function(c,g){return se.current.useMemo(c,g)},D.useReducer=function(c,g,z){return se.current.useReducer(c,g,z)},D.useRef=function(c){return se.current.useRef(c)},D.useState=function(c){return se.current.useState(c)},D.useSyncExternalStore=function(c,g,z){return se.current.useSyncExternalStore(c,g,z)},D.useTransition=function(){return se.current.useTransition()},D.version="18.3.1",D}var ju;function Li(){return ju||(ju=1,ji.exports=Md()),ji.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pu;function Rd(){if(Pu)return wr;Pu=1;var k=Li(),T=Symbol.for("react.element"),m=Symbol.for("react.fragment"),U=Object.prototype.hasOwnProperty,R=k.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,F={key:!0,ref:!0,__self:!0,__source:!0};function Q(Z,V,ve){var me,le={},ee=null,We=null;ve!==void 0&&(ee=""+ve),V.key!==void 0&&(ee=""+V.key),V.ref!==void 0&&(We=V.ref);for(me in V)U.call(V,me)&&!F.hasOwnProperty(me)&&(le[me]=V[me]);if(Z&&Z.defaultProps)for(me in V=Z.defaultProps,V)le[me]===void 0&&(le[me]=V[me]);return{$$typeof:T,type:Z,key:ee,ref:We,props:le,_owner:R.current}}return wr.Fragment=m,wr.jsx=Q,wr.jsxs=Q,wr}var _u;function zd(){return _u||(_u=1,Ni.exports=Rd()),Ni.exports}var S=zd(),Ll={},Pi={exports:{}},De={},_i={exports:{}},Ti={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tu;function Dd(){return Tu||(Tu=1,(function(k){function T(x,O){var N=x.length;x.push(O);e:for(;0<N;){var c=N-1>>>1,g=x[c];if(0<R(g,O))x[c]=O,x[N]=g,N=c;else break e}}function m(x){return x.length===0?null:x[0]}function U(x){if(x.length===0)return null;var O=x[0],N=x.pop();if(N!==O){x[0]=N;e:for(var c=0,g=x.length,z=g>>>1;c<z;){var A=2*(c+1)-1,H=x[A],B=A+1,q=x[B];if(0>R(H,N))B<g&&0>R(q,H)?(x[c]=q,x[B]=N,c=B):(x[c]=H,x[A]=N,c=A);else if(B<g&&0>R(q,N))x[c]=q,x[B]=N,c=B;else break e}}return O}function R(x,O){var N=x.sortIndex-O.sortIndex;return N!==0?N:x.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var F=performance;k.unstable_now=function(){return F.now()}}else{var Q=Date,Z=Q.now();k.unstable_now=function(){return Q.now()-Z}}var V=[],ve=[],me=1,le=null,ee=3,We=!1,Ve=!1,te=!1,Y=typeof setTimeout=="function"?setTimeout:null,yt=typeof clearTimeout=="function"?clearTimeout:null,at=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Xe(x){for(var O=m(ve);O!==null;){if(O.callback===null)U(ve);else if(O.startTime<=x)U(ve),O.sortIndex=O.expirationTime,T(V,O);else break;O=m(ve)}}function Se(x){if(te=!1,Xe(x),!Ve)if(m(V)!==null)Ve=!0,Le(Ze);else{var O=m(ve);O!==null&&se(Se,O.startTime-x)}}function Ze(x,O){Ve=!1,te&&(te=!1,yt(Je),Je=-1),We=!0;var N=ee;try{for(Xe(O),le=m(V);le!==null&&(!(le.expirationTime>O)||x&&!Yt());){var c=le.callback;if(typeof c=="function"){le.callback=null,ee=le.priorityLevel;var g=c(le.expirationTime<=O);O=k.unstable_now(),typeof g=="function"?le.callback=g:le===m(V)&&U(V),Xe(O)}else U(V);le=m(V)}if(le!==null)var z=!0;else{var A=m(ve);A!==null&&se(Se,A.startTime-O),z=!1}return z}finally{le=null,ee=N,We=!1}}var je=!1,Te=null,Je=-1,_t=5,vt=-1;function Yt(){return!(k.unstable_now()-vt<_t)}function ut(){if(Te!==null){var x=k.unstable_now();vt=x;var O=!0;try{O=Te(!0,x)}finally{O?Ae():(je=!1,Te=null)}}else je=!1}var Ae;if(typeof at=="function")Ae=function(){at(ut)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ct=et.port2;et.port1.onmessage=ut,Ae=function(){ct.postMessage(null)}}else Ae=function(){Y(ut,0)};function Le(x){Te=x,je||(je=!0,Ae())}function se(x,O){Je=Y(function(){x(k.unstable_now())},O)}k.unstable_IdlePriority=5,k.unstable_ImmediatePriority=1,k.unstable_LowPriority=4,k.unstable_NormalPriority=3,k.unstable_Profiling=null,k.unstable_UserBlockingPriority=2,k.unstable_cancelCallback=function(x){x.callback=null},k.unstable_continueExecution=function(){Ve||We||(Ve=!0,Le(Ze))},k.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_t=0<x?Math.floor(1e3/x):5},k.unstable_getCurrentPriorityLevel=function(){return ee},k.unstable_getFirstCallbackNode=function(){return m(V)},k.unstable_next=function(x){switch(ee){case 1:case 2:case 3:var O=3;break;default:O=ee}var N=ee;ee=O;try{return x()}finally{ee=N}},k.unstable_pauseExecution=function(){},k.unstable_requestPaint=function(){},k.unstable_runWithPriority=function(x,O){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var N=ee;ee=x;try{return O()}finally{ee=N}},k.unstable_scheduleCallback=function(x,O,N){var c=k.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?c+N:c):N=c,x){case 1:var g=-1;break;case 2:g=250;break;case 5:g=1073741823;break;case 4:g=1e4;break;default:g=5e3}return g=N+g,x={id:me++,callback:O,priorityLevel:x,startTime:N,expirationTime:g,sortIndex:-1},N>c?(x.sortIndex=N,T(ve,x),m(V)===null&&x===m(ve)&&(te?(yt(Je),Je=-1):te=!0,se(Se,N-c))):(x.sortIndex=g,T(V,x),Ve||We||(Ve=!0,Le(Ze))),x},k.unstable_shouldYield=Yt,k.unstable_wrapCallback=function(x){var O=ee;return function(){var N=ee;ee=O;try{return x.apply(this,arguments)}finally{ee=N}}}})(Ti)),Ti}var Lu;function Ad(){return Lu||(Lu=1,_i.exports=Dd()),_i.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iu;function Fd(){if(Iu)return De;Iu=1;var k=Li(),T=Ad();function m(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var U=new Set,R={};function F(e,t){Q(e,t),Q(e+"Capture",t)}function Q(e,t){for(R[e]=t,e=0;e<t.length;e++)U.add(t[e])}var Z=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),V=Object.prototype.hasOwnProperty,ve=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,me={},le={};function ee(e){return V.call(le,e)?!0:V.call(me,e)?!1:ve.test(e)?le[e]=!0:(me[e]=!0,!1)}function We(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ve(e,t,n,r){if(t===null||typeof t>"u"||We(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function te(e,t,n,r,l,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var Y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Y[e]=new te(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Y[t]=new te(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){Y[e]=new te(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Y[e]=new te(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Y[e]=new te(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){Y[e]=new te(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){Y[e]=new te(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){Y[e]=new te(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){Y[e]=new te(e,5,!1,e.toLowerCase(),null,!1,!1)});var yt=/[\-:]([a-z])/g;function at(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(yt,at);Y[t]=new te(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(yt,at);Y[t]=new te(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(yt,at);Y[t]=new te(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){Y[e]=new te(e,1,!1,e.toLowerCase(),null,!1,!1)}),Y.xlinkHref=new te("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){Y[e]=new te(e,1,!1,e.toLowerCase(),null,!0,!0)});function Xe(e,t,n,r){var l=Y.hasOwnProperty(t)?Y[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Ve(t,n,l,r)&&(n=null),r||l===null?ee(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Se=k.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ze=Symbol.for("react.element"),je=Symbol.for("react.portal"),Te=Symbol.for("react.fragment"),Je=Symbol.for("react.strict_mode"),_t=Symbol.for("react.profiler"),vt=Symbol.for("react.provider"),Yt=Symbol.for("react.context"),ut=Symbol.for("react.forward_ref"),Ae=Symbol.for("react.suspense"),et=Symbol.for("react.suspense_list"),ct=Symbol.for("react.memo"),Le=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),x=Symbol.iterator;function O(e){return e===null||typeof e!="object"?null:(e=x&&e[x]||e["@@iterator"],typeof e=="function"?e:null)}var N=Object.assign,c;function g(e){if(c===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);c=t&&t[1]||""}return`
`+c+e}var z=!1;function A(e,t){if(!e||z)return"";z=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var l=p.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,s=o.length-1;1<=i&&0<=s&&l[i]!==o[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==o[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==o[s]){var a=`
`+l[i].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=i&&0<=s);break}}}finally{z=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?g(e):""}function H(e){switch(e.tag){case 5:return g(e.type);case 16:return g("Lazy");case 13:return g("Suspense");case 19:return g("SuspenseList");case 0:case 2:case 15:return e=A(e.type,!1),e;case 11:return e=A(e.type.render,!1),e;case 1:return e=A(e.type,!0),e;default:return""}}function B(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Te:return"Fragment";case je:return"Portal";case _t:return"Profiler";case Je:return"StrictMode";case Ae:return"Suspense";case et:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Yt:return(e.displayName||"Context")+".Consumer";case vt:return(e._context.displayName||"Context")+".Provider";case ut:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ct:return t=e.displayName||null,t!==null?t:B(e.type)||"Memo";case Le:t=e._payload,e=e._init;try{return B(e(t))}catch{}}return null}function q(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return B(t);case 8:return t===Je?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function J(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ne(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Fe(e){var t=ne(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function kr(e){e._valueTracker||(e._valueTracker=Fe(e))}function Ii(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ne(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Sr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Il(e,t){var n=t.checked;return N({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Oi(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=J(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Mi(e,t){t=t.checked,t!=null&&Xe(e,"checked",t,!1)}function Ol(e,t){Mi(e,t);var n=J(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ml(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ml(e,t.type,J(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ri(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ml(e,t,n){(t!=="number"||Sr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Rn=Array.isArray;function un(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+J(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Rl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(m(91));return N({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function zi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(m(92));if(Rn(n)){if(1<n.length)throw Error(m(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:J(n)}}function Di(e,t){var n=J(t.value),r=J(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ai(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Fi(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function zl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Fi(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var xr,bi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(xr=xr||document.createElement("div"),xr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=xr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function zn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Dn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Au=["Webkit","ms","Moz","O"];Object.keys(Dn).forEach(function(e){Au.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Dn[t]=Dn[e]})});function Ui(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Dn.hasOwnProperty(e)&&Dn[e]?(""+t).trim():t+"px"}function Hi(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Ui(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Fu=N({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dl(e,t){if(t){if(Fu[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(m(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(m(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(m(61))}if(t.style!=null&&typeof t.style!="object")throw Error(m(62))}}function Al(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fl=null;function bl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ul=null,cn=null,dn=null;function Bi(e){if(e=lr(e)){if(typeof Ul!="function")throw Error(m(280));var t=e.stateNode;t&&(t=Jr(t),Ul(e.stateNode,e.type,t))}}function Wi(e){cn?dn?dn.push(e):dn=[e]:cn=e}function Vi(){if(cn){var e=cn,t=dn;if(dn=cn=null,Bi(e),t)for(e=0;e<t.length;e++)Bi(t[e])}}function Ji(e,t){return e(t)}function $i(){}var Hl=!1;function Qi(e,t,n){if(Hl)return e(t,n);Hl=!0;try{return Ji(e,t,n)}finally{Hl=!1,(cn!==null||dn!==null)&&($i(),Vi())}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=Jr(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(m(231,t,typeof n));return n}var Bl=!1;if(Z)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Bl=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{Bl=!1}function bu(e,t,n,r,l,o,i,s,a){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(y){this.onError(y)}}var bn=!1,Cr=null,Er=!1,Wl=null,Uu={onError:function(e){bn=!0,Cr=e}};function Hu(e,t,n,r,l,o,i,s,a){bn=!1,Cr=null,bu.apply(Uu,arguments)}function Bu(e,t,n,r,l,o,i,s,a){if(Hu.apply(this,arguments),bn){if(bn){var p=Cr;bn=!1,Cr=null}else throw Error(m(198));Er||(Er=!0,Wl=p)}}function qt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Yi(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function qi(e){if(qt(e)!==e)throw Error(m(188))}function Wu(e){var t=e.alternate;if(!t){if(t=qt(e),t===null)throw Error(m(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return qi(l),e;if(o===r)return qi(l),t;o=o.sibling}throw Error(m(188))}if(n.return!==r.return)n=l,r=o;else{for(var i=!1,s=l.child;s;){if(s===n){i=!0,n=l,r=o;break}if(s===r){i=!0,r=l,n=o;break}s=s.sibling}if(!i){for(s=o.child;s;){if(s===n){i=!0,n=o,r=l;break}if(s===r){i=!0,r=o,n=l;break}s=s.sibling}if(!i)throw Error(m(189))}}if(n.alternate!==r)throw Error(m(190))}if(n.tag!==3)throw Error(m(188));return n.stateNode.current===n?e:t}function Gi(e){return e=Wu(e),e!==null?Ki(e):null}function Ki(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ki(e);if(t!==null)return t;e=e.sibling}return null}var Xi=T.unstable_scheduleCallback,Zi=T.unstable_cancelCallback,Vu=T.unstable_shouldYield,Ju=T.unstable_requestPaint,ue=T.unstable_now,$u=T.unstable_getCurrentPriorityLevel,Vl=T.unstable_ImmediatePriority,es=T.unstable_UserBlockingPriority,Nr=T.unstable_NormalPriority,Qu=T.unstable_LowPriority,ts=T.unstable_IdlePriority,jr=null,dt=null;function Yu(e){if(dt&&typeof dt.onCommitFiberRoot=="function")try{dt.onCommitFiberRoot(jr,e,void 0,(e.current.flags&128)===128)}catch{}}var tt=Math.clz32?Math.clz32:Ku,qu=Math.log,Gu=Math.LN2;function Ku(e){return e>>>=0,e===0?32:31-(qu(e)/Gu|0)|0}var Pr=64,_r=4194304;function Un(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Tr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var s=i&~l;s!==0?r=Un(s):(o&=i,o!==0&&(r=Un(o)))}else i=n&~l,i!==0?r=Un(i):o!==0&&(r=Un(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-tt(t),l=1<<n,r|=e[n],t&=~l;return r}function Xu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zu(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-tt(o),s=1<<i,a=l[i];a===-1?((s&n)===0||(s&r)!==0)&&(l[i]=Xu(s,t)):a<=t&&(e.expiredLanes|=s),o&=~s}}function Jl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ns(){var e=Pr;return Pr<<=1,(Pr&4194240)===0&&(Pr=64),e}function $l(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Hn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-tt(t),e[t]=n}function ec(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-tt(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function Ql(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-tt(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var $=0;function rs(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ls,Yl,os,is,ss,ql=!1,Lr=[],Tt=null,Lt=null,It=null,Bn=new Map,Wn=new Map,Ot=[],tc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function as(e,t){switch(e){case"focusin":case"focusout":Tt=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":It=null;break;case"pointerover":case"pointerout":Bn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wn.delete(t.pointerId)}}function Vn(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=lr(t),t!==null&&Yl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function nc(e,t,n,r,l){switch(t){case"focusin":return Tt=Vn(Tt,e,t,n,r,l),!0;case"dragenter":return Lt=Vn(Lt,e,t,n,r,l),!0;case"mouseover":return It=Vn(It,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return Bn.set(o,Vn(Bn.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,Wn.set(o,Vn(Wn.get(o)||null,e,t,n,r,l)),!0}return!1}function us(e){var t=Gt(e.target);if(t!==null){var n=qt(t);if(n!==null){if(t=n.tag,t===13){if(t=Yi(n),t!==null){e.blockedOn=t,ss(e.priority,function(){os(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ir(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Kl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Fl=r,n.target.dispatchEvent(r),Fl=null}else return t=lr(n),t!==null&&Yl(t),e.blockedOn=n,!1;t.shift()}return!0}function cs(e,t,n){Ir(e)&&n.delete(t)}function rc(){ql=!1,Tt!==null&&Ir(Tt)&&(Tt=null),Lt!==null&&Ir(Lt)&&(Lt=null),It!==null&&Ir(It)&&(It=null),Bn.forEach(cs),Wn.forEach(cs)}function Jn(e,t){e.blockedOn===t&&(e.blockedOn=null,ql||(ql=!0,T.unstable_scheduleCallback(T.unstable_NormalPriority,rc)))}function $n(e){function t(l){return Jn(l,e)}if(0<Lr.length){Jn(Lr[0],e);for(var n=1;n<Lr.length;n++){var r=Lr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Tt!==null&&Jn(Tt,e),Lt!==null&&Jn(Lt,e),It!==null&&Jn(It,e),Bn.forEach(t),Wn.forEach(t),n=0;n<Ot.length;n++)r=Ot[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ot.length&&(n=Ot[0],n.blockedOn===null);)us(n),n.blockedOn===null&&Ot.shift()}var fn=Se.ReactCurrentBatchConfig,Or=!0;function lc(e,t,n,r){var l=$,o=fn.transition;fn.transition=null;try{$=1,Gl(e,t,n,r)}finally{$=l,fn.transition=o}}function oc(e,t,n,r){var l=$,o=fn.transition;fn.transition=null;try{$=4,Gl(e,t,n,r)}finally{$=l,fn.transition=o}}function Gl(e,t,n,r){if(Or){var l=Kl(e,t,n,r);if(l===null)ho(e,t,r,Mr,n),as(e,r);else if(nc(l,e,t,n,r))r.stopPropagation();else if(as(e,r),t&4&&-1<tc.indexOf(e)){for(;l!==null;){var o=lr(l);if(o!==null&&ls(o),o=Kl(e,t,n,r),o===null&&ho(e,t,r,Mr,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else ho(e,t,r,null,n)}}var Mr=null;function Kl(e,t,n,r){if(Mr=null,e=bl(r),e=Gt(e),e!==null)if(t=qt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Yi(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Mr=e,null}function ds(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($u()){case Vl:return 1;case es:return 4;case Nr:case Qu:return 16;case ts:return 536870912;default:return 16}default:return 16}}var Mt=null,Xl=null,Rr=null;function fs(){if(Rr)return Rr;var e,t=Xl,n=t.length,r,l="value"in Mt?Mt.value:Mt.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===l[o-r];r++);return Rr=l.slice(e,1<r?1-r:void 0)}function zr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dr(){return!0}function ps(){return!1}function be(e){function t(n,r,l,o,i){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Dr:ps,this.isPropagationStopped=ps,this}return N(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Dr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Dr)},persist:function(){},isPersistent:Dr}),t}var pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=be(pn),Qn=N({},pn,{view:0,detail:0}),ic=be(Qn),eo,to,Yn,Ar=N({},Qn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ro,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yn&&(Yn&&e.type==="mousemove"?(eo=e.screenX-Yn.screenX,to=e.screenY-Yn.screenY):to=eo=0,Yn=e),eo)},movementY:function(e){return"movementY"in e?e.movementY:to}}),ms=be(Ar),sc=N({},Ar,{dataTransfer:0}),ac=be(sc),uc=N({},Qn,{relatedTarget:0}),no=be(uc),cc=N({},pn,{animationName:0,elapsedTime:0,pseudoElement:0}),dc=be(cc),fc=N({},pn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),pc=be(fc),mc=N({},pn,{data:0}),hs=be(mc),hc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=yc[e])?!!t[e]:!1}function ro(){return vc}var wc=N({},Qn,{key:function(e){if(e.key){var t=hc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?gc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ro,charCode:function(e){return e.type==="keypress"?zr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kc=be(wc),Sc=N({},Ar,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gs=be(Sc),xc=N({},Qn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ro}),Cc=be(xc),Ec=N({},pn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nc=be(Ec),jc=N({},Ar,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pc=be(jc),_c=[9,13,27,32],lo=Z&&"CompositionEvent"in window,qn=null;Z&&"documentMode"in document&&(qn=document.documentMode);var Tc=Z&&"TextEvent"in window&&!qn,ys=Z&&(!lo||qn&&8<qn&&11>=qn),vs=" ",ws=!1;function ks(e,t){switch(e){case"keyup":return _c.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ss(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mn=!1;function Lc(e,t){switch(e){case"compositionend":return Ss(t);case"keypress":return t.which!==32?null:(ws=!0,vs);case"textInput":return e=t.data,e===vs&&ws?null:e;default:return null}}function Ic(e,t){if(mn)return e==="compositionend"||!lo&&ks(e,t)?(e=fs(),Rr=Xl=Mt=null,mn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ys&&t.locale!=="ko"?null:t.data;default:return null}}var Oc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Oc[e.type]:t==="textarea"}function Cs(e,t,n,r){Wi(r),t=Br(t,"onChange"),0<t.length&&(n=new Zl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Gn=null,Kn=null;function Mc(e){Hs(e,0)}function Fr(e){var t=wn(e);if(Ii(t))return e}function Rc(e,t){if(e==="change")return t}var Es=!1;if(Z){var oo;if(Z){var io="oninput"in document;if(!io){var Ns=document.createElement("div");Ns.setAttribute("oninput","return;"),io=typeof Ns.oninput=="function"}oo=io}else oo=!1;Es=oo&&(!document.documentMode||9<document.documentMode)}function js(){Gn&&(Gn.detachEvent("onpropertychange",Ps),Kn=Gn=null)}function Ps(e){if(e.propertyName==="value"&&Fr(Kn)){var t=[];Cs(t,Kn,e,bl(e)),Qi(Mc,t)}}function zc(e,t,n){e==="focusin"?(js(),Gn=t,Kn=n,Gn.attachEvent("onpropertychange",Ps)):e==="focusout"&&js()}function Dc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fr(Kn)}function Ac(e,t){if(e==="click")return Fr(t)}function Fc(e,t){if(e==="input"||e==="change")return Fr(t)}function bc(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var nt=typeof Object.is=="function"?Object.is:bc;function Xn(e,t){if(nt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!V.call(t,l)||!nt(e[l],t[l]))return!1}return!0}function _s(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ts(e,t){var n=_s(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=_s(n)}}function Ls(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ls(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Is(){for(var e=window,t=Sr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Sr(e.document)}return t}function so(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Uc(e){var t=Is(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ls(n.ownerDocument.documentElement,n)){if(r!==null&&so(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=Ts(n,o);var i=Ts(n,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Hc=Z&&"documentMode"in document&&11>=document.documentMode,hn=null,ao=null,Zn=null,uo=!1;function Os(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;uo||hn==null||hn!==Sr(r)||(r=hn,"selectionStart"in r&&so(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zn&&Xn(Zn,r)||(Zn=r,r=Br(ao,"onSelect"),0<r.length&&(t=new Zl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=hn)))}function br(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var gn={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionend:br("Transition","TransitionEnd")},co={},Ms={};Z&&(Ms=document.createElement("div").style,"AnimationEvent"in window||(delete gn.animationend.animation,delete gn.animationiteration.animation,delete gn.animationstart.animation),"TransitionEvent"in window||delete gn.transitionend.transition);function Ur(e){if(co[e])return co[e];if(!gn[e])return e;var t=gn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ms)return co[e]=t[n];return e}var Rs=Ur("animationend"),zs=Ur("animationiteration"),Ds=Ur("animationstart"),As=Ur("transitionend"),Fs=new Map,bs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Rt(e,t){Fs.set(e,t),F(t,[e])}for(var fo=0;fo<bs.length;fo++){var po=bs[fo],Bc=po.toLowerCase(),Wc=po[0].toUpperCase()+po.slice(1);Rt(Bc,"on"+Wc)}Rt(Rs,"onAnimationEnd"),Rt(zs,"onAnimationIteration"),Rt(Ds,"onAnimationStart"),Rt("dblclick","onDoubleClick"),Rt("focusin","onFocus"),Rt("focusout","onBlur"),Rt(As,"onTransitionEnd"),Q("onMouseEnter",["mouseout","mouseover"]),Q("onMouseLeave",["mouseout","mouseover"]),Q("onPointerEnter",["pointerout","pointerover"]),Q("onPointerLeave",["pointerout","pointerover"]),F("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),F("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),F("onBeforeInput",["compositionend","keypress","textInput","paste"]),F("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),F("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),F("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vc=new Set("cancel close invalid load scroll toggle".split(" ").concat(er));function Us(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Bu(r,t,void 0,e),e.currentTarget=null}function Hs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var s=r[i],a=s.instance,p=s.currentTarget;if(s=s.listener,a!==o&&l.isPropagationStopped())break e;Us(l,s,p),o=a}else for(i=0;i<r.length;i++){if(s=r[i],a=s.instance,p=s.currentTarget,s=s.listener,a!==o&&l.isPropagationStopped())break e;Us(l,s,p),o=a}}}if(Er)throw e=Wl,Er=!1,Wl=null,e}function K(e,t){var n=t[So];n===void 0&&(n=t[So]=new Set);var r=e+"__bubble";n.has(r)||(Bs(t,e,2,!1),n.add(r))}function mo(e,t,n){var r=0;t&&(r|=4),Bs(n,e,r,t)}var Hr="_reactListening"+Math.random().toString(36).slice(2);function tr(e){if(!e[Hr]){e[Hr]=!0,U.forEach(function(n){n!=="selectionchange"&&(Vc.has(n)||mo(n,!1,e),mo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hr]||(t[Hr]=!0,mo("selectionchange",!1,t))}}function Bs(e,t,n,r){switch(ds(t)){case 1:var l=lc;break;case 4:l=oc;break;default:l=Gl}n=l.bind(null,t,n,e),l=void 0,!Bl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ho(e,t,n,r,l){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var a=i.tag;if((a===3||a===4)&&(a=i.stateNode.containerInfo,a===l||a.nodeType===8&&a.parentNode===l))return;i=i.return}for(;s!==null;){if(i=Gt(s),i===null)return;if(a=i.tag,a===5||a===6){r=o=i;continue e}s=s.parentNode}}r=r.return}Qi(function(){var p=o,y=bl(n),v=[];e:{var h=Fs.get(e);if(h!==void 0){var C=Zl,j=e;switch(e){case"keypress":if(zr(n)===0)break e;case"keydown":case"keyup":C=kc;break;case"focusin":j="focus",C=no;break;case"focusout":j="blur",C=no;break;case"beforeblur":case"afterblur":C=no;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":C=ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":C=ac;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":C=Cc;break;case Rs:case zs:case Ds:C=dc;break;case As:C=Nc;break;case"scroll":C=ic;break;case"wheel":C=Pc;break;case"copy":case"cut":case"paste":C=pc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":C=gs}var P=(t&4)!==0,ce=!P&&e==="scroll",d=P?h!==null?h+"Capture":null:h;P=[];for(var u=p,f;u!==null;){f=u;var w=f.stateNode;if(f.tag===5&&w!==null&&(f=w,d!==null&&(w=An(u,d),w!=null&&P.push(nr(u,w,f)))),ce)break;u=u.return}0<P.length&&(h=new C(h,j,null,n,y),v.push({event:h,listeners:P}))}}if((t&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",C=e==="mouseout"||e==="pointerout",h&&n!==Fl&&(j=n.relatedTarget||n.fromElement)&&(Gt(j)||j[wt]))break e;if((C||h)&&(h=y.window===y?y:(h=y.ownerDocument)?h.defaultView||h.parentWindow:window,C?(j=n.relatedTarget||n.toElement,C=p,j=j?Gt(j):null,j!==null&&(ce=qt(j),j!==ce||j.tag!==5&&j.tag!==6)&&(j=null)):(C=null,j=p),C!==j)){if(P=ms,w="onMouseLeave",d="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(P=gs,w="onPointerLeave",d="onPointerEnter",u="pointer"),ce=C==null?h:wn(C),f=j==null?h:wn(j),h=new P(w,u+"leave",C,n,y),h.target=ce,h.relatedTarget=f,w=null,Gt(y)===p&&(P=new P(d,u+"enter",j,n,y),P.target=f,P.relatedTarget=ce,w=P),ce=w,C&&j)t:{for(P=C,d=j,u=0,f=P;f;f=yn(f))u++;for(f=0,w=d;w;w=yn(w))f++;for(;0<u-f;)P=yn(P),u--;for(;0<f-u;)d=yn(d),f--;for(;u--;){if(P===d||d!==null&&P===d.alternate)break t;P=yn(P),d=yn(d)}P=null}else P=null;C!==null&&Ws(v,h,C,P,!1),j!==null&&ce!==null&&Ws(v,ce,j,P,!0)}}e:{if(h=p?wn(p):window,C=h.nodeName&&h.nodeName.toLowerCase(),C==="select"||C==="input"&&h.type==="file")var _=Rc;else if(xs(h))if(Es)_=Fc;else{_=Dc;var L=zc}else(C=h.nodeName)&&C.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(_=Ac);if(_&&(_=_(e,p))){Cs(v,_,n,y);break e}L&&L(e,h,p),e==="focusout"&&(L=h._wrapperState)&&L.controlled&&h.type==="number"&&Ml(h,"number",h.value)}switch(L=p?wn(p):window,e){case"focusin":(xs(L)||L.contentEditable==="true")&&(hn=L,ao=p,Zn=null);break;case"focusout":Zn=ao=hn=null;break;case"mousedown":uo=!0;break;case"contextmenu":case"mouseup":case"dragend":uo=!1,Os(v,n,y);break;case"selectionchange":if(Hc)break;case"keydown":case"keyup":Os(v,n,y)}var I;if(lo)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else mn?ks(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(ys&&n.locale!=="ko"&&(mn||M!=="onCompositionStart"?M==="onCompositionEnd"&&mn&&(I=fs()):(Mt=y,Xl="value"in Mt?Mt.value:Mt.textContent,mn=!0)),L=Br(p,M),0<L.length&&(M=new hs(M,e,null,n,y),v.push({event:M,listeners:L}),I?M.data=I:(I=Ss(n),I!==null&&(M.data=I)))),(I=Tc?Lc(e,n):Ic(e,n))&&(p=Br(p,"onBeforeInput"),0<p.length&&(y=new hs("onBeforeInput","beforeinput",null,n,y),v.push({event:y,listeners:p}),y.data=I))}Hs(v,t)})}function nr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Br(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=An(e,n),o!=null&&r.unshift(nr(e,o,l)),o=An(e,t),o!=null&&r.push(nr(e,o,l))),e=e.return}return r}function yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ws(e,t,n,r,l){for(var o=t._reactName,i=[];n!==null&&n!==r;){var s=n,a=s.alternate,p=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&p!==null&&(s=p,l?(a=An(n,o),a!=null&&i.unshift(nr(n,a,s))):l||(a=An(n,o),a!=null&&i.push(nr(n,a,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Jc=/\r\n?/g,$c=/\u0000|\uFFFD/g;function Vs(e){return(typeof e=="string"?e:""+e).replace(Jc,`
`).replace($c,"")}function Wr(e,t,n){if(t=Vs(t),Vs(e)!==t&&n)throw Error(m(425))}function Vr(){}var go=null,yo=null;function vo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var wo=typeof setTimeout=="function"?setTimeout:void 0,Qc=typeof clearTimeout=="function"?clearTimeout:void 0,Js=typeof Promise=="function"?Promise:void 0,Yc=typeof queueMicrotask=="function"?queueMicrotask:typeof Js<"u"?function(e){return Js.resolve(null).then(e).catch(qc)}:wo;function qc(e){setTimeout(function(){throw e})}function ko(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),$n(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);$n(t)}function zt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function $s(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var vn=Math.random().toString(36).slice(2),ft="__reactFiber$"+vn,rr="__reactProps$"+vn,wt="__reactContainer$"+vn,So="__reactEvents$"+vn,Gc="__reactListeners$"+vn,Kc="__reactHandles$"+vn;function Gt(e){var t=e[ft];if(t)return t;for(var n=e.parentNode;n;){if(t=n[wt]||n[ft]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=$s(e);e!==null;){if(n=e[ft])return n;e=$s(e)}return t}e=n,n=e.parentNode}return null}function lr(e){return e=e[ft]||e[wt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function wn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(m(33))}function Jr(e){return e[rr]||null}var xo=[],kn=-1;function Dt(e){return{current:e}}function X(e){0>kn||(e.current=xo[kn],xo[kn]=null,kn--)}function G(e,t){kn++,xo[kn]=e.current,e.current=t}var At={},xe=Dt(At),Ie=Dt(!1),Kt=At;function Sn(e,t){var n=e.type.contextTypes;if(!n)return At;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Oe(e){return e=e.childContextTypes,e!=null}function $r(){X(Ie),X(xe)}function Qs(e,t,n){if(xe.current!==At)throw Error(m(168));G(xe,t),G(Ie,n)}function Ys(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(m(108,q(e)||"Unknown",l));return N({},n,r)}function Qr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||At,Kt=xe.current,G(xe,e),G(Ie,Ie.current),!0}function qs(e,t,n){var r=e.stateNode;if(!r)throw Error(m(169));n?(e=Ys(e,t,Kt),r.__reactInternalMemoizedMergedChildContext=e,X(Ie),X(xe),G(xe,e)):X(Ie),G(Ie,n)}var kt=null,Yr=!1,Co=!1;function Gs(e){kt===null?kt=[e]:kt.push(e)}function Xc(e){Yr=!0,Gs(e)}function Ft(){if(!Co&&kt!==null){Co=!0;var e=0,t=$;try{var n=kt;for($=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}kt=null,Yr=!1}catch(l){throw kt!==null&&(kt=kt.slice(e+1)),Xi(Vl,Ft),l}finally{$=t,Co=!1}}return null}var xn=[],Cn=0,qr=null,Gr=0,$e=[],Qe=0,Xt=null,St=1,xt="";function Zt(e,t){xn[Cn++]=Gr,xn[Cn++]=qr,qr=e,Gr=t}function Ks(e,t,n){$e[Qe++]=St,$e[Qe++]=xt,$e[Qe++]=Xt,Xt=e;var r=St;e=xt;var l=32-tt(r)-1;r&=~(1<<l),n+=1;var o=32-tt(t)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,St=1<<32-tt(t)+l|n<<l|r,xt=o+e}else St=1<<o|n<<l|r,xt=e}function Eo(e){e.return!==null&&(Zt(e,1),Ks(e,1,0))}function No(e){for(;e===qr;)qr=xn[--Cn],xn[Cn]=null,Gr=xn[--Cn],xn[Cn]=null;for(;e===Xt;)Xt=$e[--Qe],$e[Qe]=null,xt=$e[--Qe],$e[Qe]=null,St=$e[--Qe],$e[Qe]=null}var Ue=null,He=null,re=!1,rt=null;function Xs(e,t){var n=Ke(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Zs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ue=e,He=zt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ue=e,He=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Xt!==null?{id:St,overflow:xt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ke(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ue=e,He=null,!0):!1;default:return!1}}function jo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Po(e){if(re){var t=He;if(t){var n=t;if(!Zs(e,t)){if(jo(e))throw Error(m(418));t=zt(n.nextSibling);var r=Ue;t&&Zs(e,t)?Xs(r,n):(e.flags=e.flags&-4097|2,re=!1,Ue=e)}}else{if(jo(e))throw Error(m(418));e.flags=e.flags&-4097|2,re=!1,Ue=e}}}function ea(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ue=e}function Kr(e){if(e!==Ue)return!1;if(!re)return ea(e),re=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!vo(e.type,e.memoizedProps)),t&&(t=He)){if(jo(e))throw ta(),Error(m(418));for(;t;)Xs(e,t),t=zt(t.nextSibling)}if(ea(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(m(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){He=zt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}He=null}}else He=Ue?zt(e.stateNode.nextSibling):null;return!0}function ta(){for(var e=He;e;)e=zt(e.nextSibling)}function En(){He=Ue=null,re=!1}function _o(e){rt===null?rt=[e]:rt.push(e)}var Zc=Se.ReactCurrentBatchConfig;function or(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(m(309));var r=n.stateNode}if(!r)throw Error(m(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var s=l.refs;i===null?delete s[o]:s[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(m(284));if(!n._owner)throw Error(m(290,e))}return e}function Xr(e,t){throw e=Object.prototype.toString.call(t),Error(m(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function na(e){var t=e._init;return t(e._payload)}function ra(e){function t(d,u){if(e){var f=d.deletions;f===null?(d.deletions=[u],d.flags|=16):f.push(u)}}function n(d,u){if(!e)return null;for(;u!==null;)t(d,u),u=u.sibling;return null}function r(d,u){for(d=new Map;u!==null;)u.key!==null?d.set(u.key,u):d.set(u.index,u),u=u.sibling;return d}function l(d,u){return d=$t(d,u),d.index=0,d.sibling=null,d}function o(d,u,f){return d.index=f,e?(f=d.alternate,f!==null?(f=f.index,f<u?(d.flags|=2,u):f):(d.flags|=2,u)):(d.flags|=1048576,u)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,u,f,w){return u===null||u.tag!==6?(u=wi(f,d.mode,w),u.return=d,u):(u=l(u,f),u.return=d,u)}function a(d,u,f,w){var _=f.type;return _===Te?y(d,u,f.props.children,w,f.key):u!==null&&(u.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Le&&na(_)===u.type)?(w=l(u,f.props),w.ref=or(d,u,f),w.return=d,w):(w=xl(f.type,f.key,f.props,null,d.mode,w),w.ref=or(d,u,f),w.return=d,w)}function p(d,u,f,w){return u===null||u.tag!==4||u.stateNode.containerInfo!==f.containerInfo||u.stateNode.implementation!==f.implementation?(u=ki(f,d.mode,w),u.return=d,u):(u=l(u,f.children||[]),u.return=d,u)}function y(d,u,f,w,_){return u===null||u.tag!==7?(u=an(f,d.mode,w,_),u.return=d,u):(u=l(u,f),u.return=d,u)}function v(d,u,f){if(typeof u=="string"&&u!==""||typeof u=="number")return u=wi(""+u,d.mode,f),u.return=d,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case Ze:return f=xl(u.type,u.key,u.props,null,d.mode,f),f.ref=or(d,null,u),f.return=d,f;case je:return u=ki(u,d.mode,f),u.return=d,u;case Le:var w=u._init;return v(d,w(u._payload),f)}if(Rn(u)||O(u))return u=an(u,d.mode,f,null),u.return=d,u;Xr(d,u)}return null}function h(d,u,f,w){var _=u!==null?u.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return _!==null?null:s(d,u,""+f,w);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Ze:return f.key===_?a(d,u,f,w):null;case je:return f.key===_?p(d,u,f,w):null;case Le:return _=f._init,h(d,u,_(f._payload),w)}if(Rn(f)||O(f))return _!==null?null:y(d,u,f,w,null);Xr(d,f)}return null}function C(d,u,f,w,_){if(typeof w=="string"&&w!==""||typeof w=="number")return d=d.get(f)||null,s(u,d,""+w,_);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Ze:return d=d.get(w.key===null?f:w.key)||null,a(u,d,w,_);case je:return d=d.get(w.key===null?f:w.key)||null,p(u,d,w,_);case Le:var L=w._init;return C(d,u,f,L(w._payload),_)}if(Rn(w)||O(w))return d=d.get(f)||null,y(u,d,w,_,null);Xr(u,w)}return null}function j(d,u,f,w){for(var _=null,L=null,I=u,M=u=0,ye=null;I!==null&&M<f.length;M++){I.index>M?(ye=I,I=null):ye=I.sibling;var W=h(d,I,f[M],w);if(W===null){I===null&&(I=ye);break}e&&I&&W.alternate===null&&t(d,I),u=o(W,u,M),L===null?_=W:L.sibling=W,L=W,I=ye}if(M===f.length)return n(d,I),re&&Zt(d,M),_;if(I===null){for(;M<f.length;M++)I=v(d,f[M],w),I!==null&&(u=o(I,u,M),L===null?_=I:L.sibling=I,L=I);return re&&Zt(d,M),_}for(I=r(d,I);M<f.length;M++)ye=C(I,d,M,f[M],w),ye!==null&&(e&&ye.alternate!==null&&I.delete(ye.key===null?M:ye.key),u=o(ye,u,M),L===null?_=ye:L.sibling=ye,L=ye);return e&&I.forEach(function(Qt){return t(d,Qt)}),re&&Zt(d,M),_}function P(d,u,f,w){var _=O(f);if(typeof _!="function")throw Error(m(150));if(f=_.call(f),f==null)throw Error(m(151));for(var L=_=null,I=u,M=u=0,ye=null,W=f.next();I!==null&&!W.done;M++,W=f.next()){I.index>M?(ye=I,I=null):ye=I.sibling;var Qt=h(d,I,W.value,w);if(Qt===null){I===null&&(I=ye);break}e&&I&&Qt.alternate===null&&t(d,I),u=o(Qt,u,M),L===null?_=Qt:L.sibling=Qt,L=Qt,I=ye}if(W.done)return n(d,I),re&&Zt(d,M),_;if(I===null){for(;!W.done;M++,W=f.next())W=v(d,W.value,w),W!==null&&(u=o(W,u,M),L===null?_=W:L.sibling=W,L=W);return re&&Zt(d,M),_}for(I=r(d,I);!W.done;M++,W=f.next())W=C(I,d,M,W.value,w),W!==null&&(e&&W.alternate!==null&&I.delete(W.key===null?M:W.key),u=o(W,u,M),L===null?_=W:L.sibling=W,L=W);return e&&I.forEach(function(Od){return t(d,Od)}),re&&Zt(d,M),_}function ce(d,u,f,w){if(typeof f=="object"&&f!==null&&f.type===Te&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Ze:e:{for(var _=f.key,L=u;L!==null;){if(L.key===_){if(_=f.type,_===Te){if(L.tag===7){n(d,L.sibling),u=l(L,f.props.children),u.return=d,d=u;break e}}else if(L.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===Le&&na(_)===L.type){n(d,L.sibling),u=l(L,f.props),u.ref=or(d,L,f),u.return=d,d=u;break e}n(d,L);break}else t(d,L);L=L.sibling}f.type===Te?(u=an(f.props.children,d.mode,w,f.key),u.return=d,d=u):(w=xl(f.type,f.key,f.props,null,d.mode,w),w.ref=or(d,u,f),w.return=d,d=w)}return i(d);case je:e:{for(L=f.key;u!==null;){if(u.key===L)if(u.tag===4&&u.stateNode.containerInfo===f.containerInfo&&u.stateNode.implementation===f.implementation){n(d,u.sibling),u=l(u,f.children||[]),u.return=d,d=u;break e}else{n(d,u);break}else t(d,u);u=u.sibling}u=ki(f,d.mode,w),u.return=d,d=u}return i(d);case Le:return L=f._init,ce(d,u,L(f._payload),w)}if(Rn(f))return j(d,u,f,w);if(O(f))return P(d,u,f,w);Xr(d,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,u!==null&&u.tag===6?(n(d,u.sibling),u=l(u,f),u.return=d,d=u):(n(d,u),u=wi(f,d.mode,w),u.return=d,d=u),i(d)):n(d,u)}return ce}var Nn=ra(!0),la=ra(!1),Zr=Dt(null),el=null,jn=null,To=null;function Lo(){To=jn=el=null}function Io(e){var t=Zr.current;X(Zr),e._currentValue=t}function Oo(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Pn(e,t){el=e,To=jn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Me=!0),e.firstContext=null)}function Ye(e){var t=e._currentValue;if(To!==e)if(e={context:e,memoizedValue:t,next:null},jn===null){if(el===null)throw Error(m(308));jn=e,el.dependencies={lanes:0,firstContext:e}}else jn=jn.next=e;return t}var en=null;function Mo(e){en===null?en=[e]:en.push(e)}function oa(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Mo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ct(e,r)}function Ct(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var bt=!1;function Ro(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ia(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Et(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Ut(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(b&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ct(e,n)}return l=r.interleaved,l===null?(t.next=t,Mo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ct(e,n)}function tl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ql(e,n)}}function sa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function nl(e,t,n,r){var l=e.updateQueue;bt=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var a=s,p=a.next;a.next=null,i===null?o=p:i.next=p,i=a;var y=e.alternate;y!==null&&(y=y.updateQueue,s=y.lastBaseUpdate,s!==i&&(s===null?y.firstBaseUpdate=p:s.next=p,y.lastBaseUpdate=a))}if(o!==null){var v=l.baseState;i=0,y=p=a=null,s=o;do{var h=s.lane,C=s.eventTime;if((r&h)===h){y!==null&&(y=y.next={eventTime:C,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var j=e,P=s;switch(h=t,C=n,P.tag){case 1:if(j=P.payload,typeof j=="function"){v=j.call(C,v,h);break e}v=j;break e;case 3:j.flags=j.flags&-65537|128;case 0:if(j=P.payload,h=typeof j=="function"?j.call(C,v,h):j,h==null)break e;v=N({},v,h);break e;case 2:bt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,h=l.effects,h===null?l.effects=[s]:h.push(s))}else C={eventTime:C,lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},y===null?(p=y=C,a=v):y=y.next=C,i|=h;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;h=s,s=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}}while(!0);if(y===null&&(a=v),l.baseState=a,l.firstBaseUpdate=p,l.lastBaseUpdate=y,t=l.shared.interleaved,t!==null){l=t;do i|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);rn|=i,e.lanes=i,e.memoizedState=v}}function aa(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(m(191,l));l.call(r)}}}var ir={},pt=Dt(ir),sr=Dt(ir),ar=Dt(ir);function tn(e){if(e===ir)throw Error(m(174));return e}function zo(e,t){switch(G(ar,t),G(sr,e),G(pt,ir),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:zl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=zl(t,e)}X(pt),G(pt,t)}function _n(){X(pt),X(sr),X(ar)}function ua(e){tn(ar.current);var t=tn(pt.current),n=zl(t,e.type);t!==n&&(G(sr,e),G(pt,n))}function Do(e){sr.current===e&&(X(pt),X(sr))}var oe=Dt(0);function rl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ao=[];function Fo(){for(var e=0;e<Ao.length;e++)Ao[e]._workInProgressVersionPrimary=null;Ao.length=0}var ll=Se.ReactCurrentDispatcher,bo=Se.ReactCurrentBatchConfig,nn=0,ie=null,fe=null,he=null,ol=!1,ur=!1,cr=0,ed=0;function Ce(){throw Error(m(321))}function Uo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!nt(e[n],t[n]))return!1;return!0}function Ho(e,t,n,r,l,o){if(nn=o,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ll.current=e===null||e.memoizedState===null?ld:od,e=n(r,l),ur){o=0;do{if(ur=!1,cr=0,25<=o)throw Error(m(301));o+=1,he=fe=null,t.updateQueue=null,ll.current=id,e=n(r,l)}while(ur)}if(ll.current=al,t=fe!==null&&fe.next!==null,nn=0,he=fe=ie=null,ol=!1,t)throw Error(m(300));return e}function Bo(){var e=cr!==0;return cr=0,e}function mt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return he===null?ie.memoizedState=he=e:he=he.next=e,he}function qe(){if(fe===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=fe.next;var t=he===null?ie.memoizedState:he.next;if(t!==null)he=t,fe=e;else{if(e===null)throw Error(m(310));fe=e,e={memoizedState:fe.memoizedState,baseState:fe.baseState,baseQueue:fe.baseQueue,queue:fe.queue,next:null},he===null?ie.memoizedState=he=e:he=he.next=e}return he}function dr(e,t){return typeof t=="function"?t(e):t}function Wo(e){var t=qe(),n=t.queue;if(n===null)throw Error(m(311));n.lastRenderedReducer=e;var r=fe,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var s=i=null,a=null,p=o;do{var y=p.lane;if((nn&y)===y)a!==null&&(a=a.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var v={lane:y,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};a===null?(s=a=v,i=r):a=a.next=v,ie.lanes|=y,rn|=y}p=p.next}while(p!==null&&p!==o);a===null?i=r:a.next=s,nt(r,t.memoizedState)||(Me=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,ie.lanes|=o,rn|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Vo(e){var t=qe(),n=t.queue;if(n===null)throw Error(m(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);nt(o,t.memoizedState)||(Me=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ca(){}function da(e,t){var n=ie,r=qe(),l=t(),o=!nt(r.memoizedState,l);if(o&&(r.memoizedState=l,Me=!0),r=r.queue,Jo(ma.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||he!==null&&he.memoizedState.tag&1){if(n.flags|=2048,fr(9,pa.bind(null,n,r,l,t),void 0,null),ge===null)throw Error(m(349));(nn&30)!==0||fa(n,t,l)}return l}function fa(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function pa(e,t,n,r){t.value=n,t.getSnapshot=r,ha(t)&&ga(e)}function ma(e,t,n){return n(function(){ha(t)&&ga(e)})}function ha(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!nt(e,n)}catch{return!0}}function ga(e){var t=Ct(e,1);t!==null&&st(t,e,1,-1)}function ya(e){var t=mt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},t.queue=e,e=e.dispatch=rd.bind(null,ie,e),[t.memoizedState,e]}function fr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function va(){return qe().memoizedState}function il(e,t,n,r){var l=mt();ie.flags|=e,l.memoizedState=fr(1|t,n,void 0,r===void 0?null:r)}function sl(e,t,n,r){var l=qe();r=r===void 0?null:r;var o=void 0;if(fe!==null){var i=fe.memoizedState;if(o=i.destroy,r!==null&&Uo(r,i.deps)){l.memoizedState=fr(t,n,o,r);return}}ie.flags|=e,l.memoizedState=fr(1|t,n,o,r)}function wa(e,t){return il(8390656,8,e,t)}function Jo(e,t){return sl(2048,8,e,t)}function ka(e,t){return sl(4,2,e,t)}function Sa(e,t){return sl(4,4,e,t)}function xa(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ca(e,t,n){return n=n!=null?n.concat([e]):null,sl(4,4,xa.bind(null,t,e),n)}function $o(){}function Ea(e,t){var n=qe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Uo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Na(e,t){var n=qe();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Uo(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function ja(e,t,n){return(nn&21)===0?(e.baseState&&(e.baseState=!1,Me=!0),e.memoizedState=n):(nt(n,t)||(n=ns(),ie.lanes|=n,rn|=n,e.baseState=!0),t)}function td(e,t){var n=$;$=n!==0&&4>n?n:4,e(!0);var r=bo.transition;bo.transition={};try{e(!1),t()}finally{$=n,bo.transition=r}}function Pa(){return qe().memoizedState}function nd(e,t,n){var r=Vt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},_a(e))Ta(t,n);else if(n=oa(e,t,n,r),n!==null){var l=_e();st(n,e,r,l),La(n,t,r)}}function rd(e,t,n){var r=Vt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(_a(e))Ta(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,s=o(i,n);if(l.hasEagerState=!0,l.eagerState=s,nt(s,i)){var a=t.interleaved;a===null?(l.next=l,Mo(t)):(l.next=a.next,a.next=l),t.interleaved=l;return}}catch{}finally{}n=oa(e,t,l,r),n!==null&&(l=_e(),st(n,e,r,l),La(n,t,r))}}function _a(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function Ta(e,t){ur=ol=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function La(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ql(e,n)}}var al={readContext:Ye,useCallback:Ce,useContext:Ce,useEffect:Ce,useImperativeHandle:Ce,useInsertionEffect:Ce,useLayoutEffect:Ce,useMemo:Ce,useReducer:Ce,useRef:Ce,useState:Ce,useDebugValue:Ce,useDeferredValue:Ce,useTransition:Ce,useMutableSource:Ce,useSyncExternalStore:Ce,useId:Ce,unstable_isNewReconciler:!1},ld={readContext:Ye,useCallback:function(e,t){return mt().memoizedState=[e,t===void 0?null:t],e},useContext:Ye,useEffect:wa,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,il(4194308,4,xa.bind(null,t,e),n)},useLayoutEffect:function(e,t){return il(4194308,4,e,t)},useInsertionEffect:function(e,t){return il(4,2,e,t)},useMemo:function(e,t){var n=mt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=mt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=nd.bind(null,ie,e),[r.memoizedState,e]},useRef:function(e){var t=mt();return e={current:e},t.memoizedState=e},useState:ya,useDebugValue:$o,useDeferredValue:function(e){return mt().memoizedState=e},useTransition:function(){var e=ya(!1),t=e[0];return e=td.bind(null,e[1]),mt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ie,l=mt();if(re){if(n===void 0)throw Error(m(407));n=n()}else{if(n=t(),ge===null)throw Error(m(349));(nn&30)!==0||fa(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,wa(ma.bind(null,r,o,e),[e]),r.flags|=2048,fr(9,pa.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=mt(),t=ge.identifierPrefix;if(re){var n=xt,r=St;n=(r&~(1<<32-tt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=cr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=ed++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},od={readContext:Ye,useCallback:Ea,useContext:Ye,useEffect:Jo,useImperativeHandle:Ca,useInsertionEffect:ka,useLayoutEffect:Sa,useMemo:Na,useReducer:Wo,useRef:va,useState:function(){return Wo(dr)},useDebugValue:$o,useDeferredValue:function(e){var t=qe();return ja(t,fe.memoizedState,e)},useTransition:function(){var e=Wo(dr)[0],t=qe().memoizedState;return[e,t]},useMutableSource:ca,useSyncExternalStore:da,useId:Pa,unstable_isNewReconciler:!1},id={readContext:Ye,useCallback:Ea,useContext:Ye,useEffect:Jo,useImperativeHandle:Ca,useInsertionEffect:ka,useLayoutEffect:Sa,useMemo:Na,useReducer:Vo,useRef:va,useState:function(){return Vo(dr)},useDebugValue:$o,useDeferredValue:function(e){var t=qe();return fe===null?t.memoizedState=e:ja(t,fe.memoizedState,e)},useTransition:function(){var e=Vo(dr)[0],t=qe().memoizedState;return[e,t]},useMutableSource:ca,useSyncExternalStore:da,useId:Pa,unstable_isNewReconciler:!1};function lt(e,t){if(e&&e.defaultProps){t=N({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Qo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:N({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ul={isMounted:function(e){return(e=e._reactInternals)?qt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_e(),l=Vt(e),o=Et(r,l);o.payload=t,n!=null&&(o.callback=n),t=Ut(e,o,l),t!==null&&(st(t,e,l,r),tl(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_e(),l=Vt(e),o=Et(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=Ut(e,o,l),t!==null&&(st(t,e,l,r),tl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_e(),r=Vt(e),l=Et(n,r);l.tag=2,t!=null&&(l.callback=t),t=Ut(e,l,r),t!==null&&(st(t,e,r,n),tl(t,e,r))}};function Ia(e,t,n,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Xn(n,r)||!Xn(l,o):!0}function Oa(e,t,n){var r=!1,l=At,o=t.contextType;return typeof o=="object"&&o!==null?o=Ye(o):(l=Oe(t)?Kt:xe.current,r=t.contextTypes,o=(r=r!=null)?Sn(e,l):At),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ul,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Ma(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ul.enqueueReplaceState(t,t.state,null)}function Yo(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Ro(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=Ye(o):(o=Oe(t)?Kt:xe.current,l.context=Sn(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Qo(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&ul.enqueueReplaceState(l,l.state,null),nl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Tn(e,t){try{var n="",r=t;do n+=H(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function qo(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Go(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var sd=typeof WeakMap=="function"?WeakMap:Map;function Ra(e,t,n){n=Et(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){gl||(gl=!0,di=r),Go(e,t)},n}function za(e,t,n){n=Et(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Go(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Go(e,t),typeof r!="function"&&(Bt===null?Bt=new Set([this]):Bt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Da(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new sd;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Sd.bind(null,e,t,n),t.then(e,e))}function Aa(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fa(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Et(-1,1),t.tag=2,Ut(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var ad=Se.ReactCurrentOwner,Me=!1;function Pe(e,t,n,r){t.child=e===null?la(t,null,n,r):Nn(t,e.child,n,r)}function ba(e,t,n,r,l){n=n.render;var o=t.ref;return Pn(t,l),r=Ho(e,t,n,r,o,l),n=Bo(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Nt(e,t,l)):(re&&n&&Eo(t),t.flags|=1,Pe(e,t,r,l),t.child)}function Ua(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!vi(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Ha(e,t,o,r,l)):(e=xl(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&l)===0){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Xn,n(i,r)&&e.ref===t.ref)return Nt(e,t,l)}return t.flags|=1,e=$t(o,r),e.ref=t.ref,e.return=t,t.child=e}function Ha(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(Xn(o,r)&&e.ref===t.ref)if(Me=!1,t.pendingProps=r=o,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Me=!0);else return t.lanes=e.lanes,Nt(e,t,l)}return Ko(e,t,n,r,l)}function Ba(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(In,Be),Be|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,G(In,Be),Be|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,G(In,Be),Be|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,G(In,Be),Be|=r;return Pe(e,t,l,n),t.child}function Wa(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ko(e,t,n,r,l){var o=Oe(n)?Kt:xe.current;return o=Sn(t,o),Pn(t,l),n=Ho(e,t,n,r,o,l),r=Bo(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Nt(e,t,l)):(re&&r&&Eo(t),t.flags|=1,Pe(e,t,n,l),t.child)}function Va(e,t,n,r,l){if(Oe(n)){var o=!0;Qr(t)}else o=!1;if(Pn(t,l),t.stateNode===null)dl(e,t),Oa(t,n,r),Yo(t,n,r,l),r=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var a=i.context,p=n.contextType;typeof p=="object"&&p!==null?p=Ye(p):(p=Oe(n)?Kt:xe.current,p=Sn(t,p));var y=n.getDerivedStateFromProps,v=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function";v||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||a!==p)&&Ma(t,i,r,p),bt=!1;var h=t.memoizedState;i.state=h,nl(t,r,i,l),a=t.memoizedState,s!==r||h!==a||Ie.current||bt?(typeof y=="function"&&(Qo(t,n,y,r),a=t.memoizedState),(s=bt||Ia(t,n,s,r,h,a,p))?(v||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),i.props=r,i.state=a,i.context=p,r=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,ia(e,t),s=t.memoizedProps,p=t.type===t.elementType?s:lt(t.type,s),i.props=p,v=t.pendingProps,h=i.context,a=n.contextType,typeof a=="object"&&a!==null?a=Ye(a):(a=Oe(n)?Kt:xe.current,a=Sn(t,a));var C=n.getDerivedStateFromProps;(y=typeof C=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==v||h!==a)&&Ma(t,i,r,a),bt=!1,h=t.memoizedState,i.state=h,nl(t,r,i,l);var j=t.memoizedState;s!==v||h!==j||Ie.current||bt?(typeof C=="function"&&(Qo(t,n,C,r),j=t.memoizedState),(p=bt||Ia(t,n,p,r,h,j,a)||!1)?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,j,a),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,j,a)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=j),i.props=r,i.state=j,i.context=a,r=p):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return Xo(e,t,n,r,o,l)}function Xo(e,t,n,r,l,o){Wa(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return l&&qs(t,n,!1),Nt(e,t,o);r=t.stateNode,ad.current=t;var s=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Nn(t,e.child,null,o),t.child=Nn(t,null,s,o)):Pe(e,t,s,o),t.memoizedState=r.state,l&&qs(t,n,!0),t.child}function Ja(e){var t=e.stateNode;t.pendingContext?Qs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Qs(e,t.context,!1),zo(e,t.containerInfo)}function $a(e,t,n,r,l){return En(),_o(l),t.flags|=256,Pe(e,t,n,r),t.child}var Zo={dehydrated:null,treeContext:null,retryLane:0};function ei(e){return{baseLanes:e,cachePool:null,transitions:null}}function Qa(e,t,n){var r=t.pendingProps,l=oe.current,o=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),G(oe,l&1),e===null)return Po(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=i):o=Cl(i,r,0,null),e=an(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=ei(n),t.memoizedState=Zo,e):ti(t,i));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return ud(e,t,i,r,s,l,n);if(o){o=r.fallback,i=t.mode,l=e.child,s=l.sibling;var a={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=$t(l,a),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?o=$t(s,o):(o=an(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?ei(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Zo,r}return o=e.child,e=o.sibling,r=$t(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ti(e,t){return t=Cl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function cl(e,t,n,r){return r!==null&&_o(r),Nn(t,e.child,null,n),e=ti(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ud(e,t,n,r,l,o,i){if(n)return t.flags&256?(t.flags&=-257,r=qo(Error(m(422))),cl(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=Cl({mode:"visible",children:r.children},l,0,null),o=an(o,l,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&Nn(t,e.child,null,i),t.child.memoizedState=ei(i),t.memoizedState=Zo,o);if((t.mode&1)===0)return cl(e,t,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(m(419)),r=qo(o,r,void 0),cl(e,t,i,r)}if(s=(i&e.childLanes)!==0,Me||s){if(r=ge,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|i))!==0?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Ct(e,l),st(r,e,l,-1))}return yi(),r=qo(Error(m(421))),cl(e,t,i,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=xd.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,He=zt(l.nextSibling),Ue=t,re=!0,rt=null,e!==null&&($e[Qe++]=St,$e[Qe++]=xt,$e[Qe++]=Xt,St=e.id,xt=e.overflow,Xt=t),t=ti(t,r.children),t.flags|=4096,t)}function Ya(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Oo(e.return,t,n)}function ni(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function qa(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(Pe(e,t,r.children,n),r=oe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ya(e,n,t);else if(e.tag===19)Ya(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(G(oe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&rl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ni(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&rl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ni(t,!0,n,null,o);break;case"together":ni(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function dl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Nt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),rn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(m(153));if(t.child!==null){for(e=t.child,n=$t(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=$t(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function cd(e,t,n){switch(t.tag){case 3:Ja(t),En();break;case 5:ua(t);break;case 1:Oe(t.type)&&Qr(t);break;case 4:zo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;G(Zr,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(G(oe,oe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Qa(e,t,n):(G(oe,oe.current&1),e=Nt(e,t,n),e!==null?e.sibling:null);G(oe,oe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return qa(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),G(oe,oe.current),r)break;return null;case 22:case 23:return t.lanes=0,Ba(e,t,n)}return Nt(e,t,n)}var Ga,ri,Ka,Xa;Ga=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},ri=function(){},Ka=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,tn(pt.current);var o=null;switch(n){case"input":l=Il(e,l),r=Il(e,r),o=[];break;case"select":l=N({},l,{value:void 0}),r=N({},r,{value:void 0}),o=[];break;case"textarea":l=Rl(e,l),r=Rl(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Vr)}Dl(n,r);var i;n=null;for(p in l)if(!r.hasOwnProperty(p)&&l.hasOwnProperty(p)&&l[p]!=null)if(p==="style"){var s=l[p];for(i in s)s.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(R.hasOwnProperty(p)?o||(o=[]):(o=o||[]).push(p,null));for(p in r){var a=r[p];if(s=l?.[p],r.hasOwnProperty(p)&&a!==s&&(a!=null||s!=null))if(p==="style")if(s){for(i in s)!s.hasOwnProperty(i)||a&&a.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in a)a.hasOwnProperty(i)&&s[i]!==a[i]&&(n||(n={}),n[i]=a[i])}else n||(o||(o=[]),o.push(p,n)),n=a;else p==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(o=o||[]).push(p,a)):p==="children"?typeof a!="string"&&typeof a!="number"||(o=o||[]).push(p,""+a):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(R.hasOwnProperty(p)?(a!=null&&p==="onScroll"&&K("scroll",e),o||s===a||(o=[])):(o=o||[]).push(p,a))}n&&(o=o||[]).push("style",n);var p=o;(t.updateQueue=p)&&(t.flags|=4)}},Xa=function(e,t,n,r){n!==r&&(t.flags|=4)};function pr(e,t){if(!re)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ee(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function dd(e,t,n){var r=t.pendingProps;switch(No(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(t),null;case 1:return Oe(t.type)&&$r(),Ee(t),null;case 3:return r=t.stateNode,_n(),X(Ie),X(xe),Fo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Kr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,rt!==null&&(mi(rt),rt=null))),ri(e,t),Ee(t),null;case 5:Do(t);var l=tn(ar.current);if(n=t.type,e!==null&&t.stateNode!=null)Ka(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(m(166));return Ee(t),null}if(e=tn(pt.current),Kr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[ft]=t,r[rr]=o,e=(t.mode&1)!==0,n){case"dialog":K("cancel",r),K("close",r);break;case"iframe":case"object":case"embed":K("load",r);break;case"video":case"audio":for(l=0;l<er.length;l++)K(er[l],r);break;case"source":K("error",r);break;case"img":case"image":case"link":K("error",r),K("load",r);break;case"details":K("toggle",r);break;case"input":Oi(r,o),K("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},K("invalid",r);break;case"textarea":zi(r,o),K("invalid",r)}Dl(n,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var s=o[i];i==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&Wr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&Wr(r.textContent,s,e),l=["children",""+s]):R.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&K("scroll",r)}switch(n){case"input":kr(r),Ri(r,o,!0);break;case"textarea":kr(r),Ai(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Vr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fi(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[ft]=t,e[rr]=r,Ga(e,t,!1,!1),t.stateNode=e;e:{switch(i=Al(n,r),n){case"dialog":K("cancel",e),K("close",e),l=r;break;case"iframe":case"object":case"embed":K("load",e),l=r;break;case"video":case"audio":for(l=0;l<er.length;l++)K(er[l],e);l=r;break;case"source":K("error",e),l=r;break;case"img":case"image":case"link":K("error",e),K("load",e),l=r;break;case"details":K("toggle",e),l=r;break;case"input":Oi(e,r),l=Il(e,r),K("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=N({},r,{value:void 0}),K("invalid",e);break;case"textarea":zi(e,r),l=Rl(e,r),K("invalid",e);break;default:l=r}Dl(n,l),s=l;for(o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="style"?Hi(e,a):o==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&bi(e,a)):o==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&zn(e,a):typeof a=="number"&&zn(e,""+a):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(R.hasOwnProperty(o)?a!=null&&o==="onScroll"&&K("scroll",e):a!=null&&Xe(e,o,a,i))}switch(n){case"input":kr(e),Ri(e,r,!1);break;case"textarea":kr(e),Ai(e);break;case"option":r.value!=null&&e.setAttribute("value",""+J(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?un(e,!!r.multiple,o,!1):r.defaultValue!=null&&un(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Vr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ee(t),null;case 6:if(e&&t.stateNode!=null)Xa(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(m(166));if(n=tn(ar.current),tn(pt.current),Kr(t)){if(r=t.stateNode,n=t.memoizedProps,r[ft]=t,(o=r.nodeValue!==n)&&(e=Ue,e!==null))switch(e.tag){case 3:Wr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Wr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[ft]=t,t.stateNode=r}return Ee(t),null;case 13:if(X(oe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(re&&He!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ta(),En(),t.flags|=98560,o=!1;else if(o=Kr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(m(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(m(317));o[ft]=t}else En(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ee(t),o=!1}else rt!==null&&(mi(rt),rt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(oe.current&1)!==0?pe===0&&(pe=3):yi())),t.updateQueue!==null&&(t.flags|=4),Ee(t),null);case 4:return _n(),ri(e,t),e===null&&tr(t.stateNode.containerInfo),Ee(t),null;case 10:return Io(t.type._context),Ee(t),null;case 17:return Oe(t.type)&&$r(),Ee(t),null;case 19:if(X(oe),o=t.memoizedState,o===null)return Ee(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)pr(o,!1);else{if(pe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=rl(e),i!==null){for(t.flags|=128,pr(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return G(oe,oe.current&1|2),t.child}e=e.sibling}o.tail!==null&&ue()>On&&(t.flags|=128,r=!0,pr(o,!1),t.lanes=4194304)}else{if(!r)if(e=rl(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),pr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!re)return Ee(t),null}else 2*ue()-o.renderingStartTime>On&&n!==1073741824&&(t.flags|=128,r=!0,pr(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=ue(),t.sibling=null,n=oe.current,G(oe,r?n&1|2:n&1),t):(Ee(t),null);case 22:case 23:return gi(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Be&1073741824)!==0&&(Ee(t),t.subtreeFlags&6&&(t.flags|=8192)):Ee(t),null;case 24:return null;case 25:return null}throw Error(m(156,t.tag))}function fd(e,t){switch(No(t),t.tag){case 1:return Oe(t.type)&&$r(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _n(),X(Ie),X(xe),Fo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Do(t),null;case 13:if(X(oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(m(340));En()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return X(oe),null;case 4:return _n(),null;case 10:return Io(t.type._context),null;case 22:case 23:return gi(),null;case 24:return null;default:return null}}var fl=!1,Ne=!1,pd=typeof WeakSet=="function"?WeakSet:Set,E=null;function Ln(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ae(e,t,r)}else n.current=null}function li(e,t,n){try{n()}catch(r){ae(e,t,r)}}var Za=!1;function md(e,t){if(go=Or,e=Is(),so(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,s=-1,a=-1,p=0,y=0,v=e,h=null;t:for(;;){for(var C;v!==n||l!==0&&v.nodeType!==3||(s=i+l),v!==o||r!==0&&v.nodeType!==3||(a=i+r),v.nodeType===3&&(i+=v.nodeValue.length),(C=v.firstChild)!==null;)h=v,v=C;for(;;){if(v===e)break t;if(h===n&&++p===l&&(s=i),h===o&&++y===r&&(a=i),(C=v.nextSibling)!==null)break;v=h,h=v.parentNode}v=C}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(yo={focusedElem:e,selectionRange:n},Or=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var j=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(j!==null){var P=j.memoizedProps,ce=j.memoizedState,d=t.stateNode,u=d.getSnapshotBeforeUpdate(t.elementType===t.type?P:lt(t.type,P),ce);d.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(m(163))}}catch(w){ae(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return j=Za,Za=!1,j}function mr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&li(t,n,o)}l=l.next}while(l!==r)}}function pl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function oi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function eu(e){var t=e.alternate;t!==null&&(e.alternate=null,eu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[ft],delete t[rr],delete t[So],delete t[Gc],delete t[Kc])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function tu(e){return e.tag===5||e.tag===3||e.tag===4}function nu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||tu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ii(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Vr));else if(r!==4&&(e=e.child,e!==null))for(ii(e,t,n),e=e.sibling;e!==null;)ii(e,t,n),e=e.sibling}function si(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(si(e,t,n),e=e.sibling;e!==null;)si(e,t,n),e=e.sibling}var we=null,ot=!1;function Ht(e,t,n){for(n=n.child;n!==null;)ru(e,t,n),n=n.sibling}function ru(e,t,n){if(dt&&typeof dt.onCommitFiberUnmount=="function")try{dt.onCommitFiberUnmount(jr,n)}catch{}switch(n.tag){case 5:Ne||Ln(n,t);case 6:var r=we,l=ot;we=null,Ht(e,t,n),we=r,ot=l,we!==null&&(ot?(e=we,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):we.removeChild(n.stateNode));break;case 18:we!==null&&(ot?(e=we,n=n.stateNode,e.nodeType===8?ko(e.parentNode,n):e.nodeType===1&&ko(e,n),$n(e)):ko(we,n.stateNode));break;case 4:r=we,l=ot,we=n.stateNode.containerInfo,ot=!0,Ht(e,t,n),we=r,ot=l;break;case 0:case 11:case 14:case 15:if(!Ne&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&((o&2)!==0||(o&4)!==0)&&li(n,t,i),l=l.next}while(l!==r)}Ht(e,t,n);break;case 1:if(!Ne&&(Ln(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){ae(n,t,s)}Ht(e,t,n);break;case 21:Ht(e,t,n);break;case 22:n.mode&1?(Ne=(r=Ne)||n.memoizedState!==null,Ht(e,t,n),Ne=r):Ht(e,t,n);break;default:Ht(e,t,n)}}function lu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new pd),t.forEach(function(r){var l=Cd.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function it(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:we=s.stateNode,ot=!1;break e;case 3:we=s.stateNode.containerInfo,ot=!0;break e;case 4:we=s.stateNode.containerInfo,ot=!0;break e}s=s.return}if(we===null)throw Error(m(160));ru(o,i,l),we=null,ot=!1;var a=l.alternate;a!==null&&(a.return=null),l.return=null}catch(p){ae(l,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ou(t,e),t=t.sibling}function ou(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(it(t,e),ht(e),r&4){try{mr(3,e,e.return),pl(3,e)}catch(P){ae(e,e.return,P)}try{mr(5,e,e.return)}catch(P){ae(e,e.return,P)}}break;case 1:it(t,e),ht(e),r&512&&n!==null&&Ln(n,n.return);break;case 5:if(it(t,e),ht(e),r&512&&n!==null&&Ln(n,n.return),e.flags&32){var l=e.stateNode;try{zn(l,"")}catch(P){ae(e,e.return,P)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&Mi(l,o),Al(s,i);var p=Al(s,o);for(i=0;i<a.length;i+=2){var y=a[i],v=a[i+1];y==="style"?Hi(l,v):y==="dangerouslySetInnerHTML"?bi(l,v):y==="children"?zn(l,v):Xe(l,y,v,p)}switch(s){case"input":Ol(l,o);break;case"textarea":Di(l,o);break;case"select":var h=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var C=o.value;C!=null?un(l,!!o.multiple,C,!1):h!==!!o.multiple&&(o.defaultValue!=null?un(l,!!o.multiple,o.defaultValue,!0):un(l,!!o.multiple,o.multiple?[]:"",!1))}l[rr]=o}catch(P){ae(e,e.return,P)}}break;case 6:if(it(t,e),ht(e),r&4){if(e.stateNode===null)throw Error(m(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(P){ae(e,e.return,P)}}break;case 3:if(it(t,e),ht(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{$n(t.containerInfo)}catch(P){ae(e,e.return,P)}break;case 4:it(t,e),ht(e);break;case 13:it(t,e),ht(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(ci=ue())),r&4&&lu(e);break;case 22:if(y=n!==null&&n.memoizedState!==null,e.mode&1?(Ne=(p=Ne)||y,it(t,e),Ne=p):it(t,e),ht(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!y&&(e.mode&1)!==0)for(E=e,y=e.child;y!==null;){for(v=E=y;E!==null;){switch(h=E,C=h.child,h.tag){case 0:case 11:case 14:case 15:mr(4,h,h.return);break;case 1:Ln(h,h.return);var j=h.stateNode;if(typeof j.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,j.props=t.memoizedProps,j.state=t.memoizedState,j.componentWillUnmount()}catch(P){ae(r,n,P)}}break;case 5:Ln(h,h.return);break;case 22:if(h.memoizedState!==null){au(v);continue}}C!==null?(C.return=h,E=C):au(v)}y=y.sibling}e:for(y=null,v=e;;){if(v.tag===5){if(y===null){y=v;try{l=v.stateNode,p?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=v.stateNode,a=v.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=Ui("display",i))}catch(P){ae(e,e.return,P)}}}else if(v.tag===6){if(y===null)try{v.stateNode.nodeValue=p?"":v.memoizedProps}catch(P){ae(e,e.return,P)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;y===v&&(y=null),v=v.return}y===v&&(y=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:it(t,e),ht(e),r&4&&lu(e);break;case 21:break;default:it(t,e),ht(e)}}function ht(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(tu(n)){var r=n;break e}n=n.return}throw Error(m(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(zn(l,""),r.flags&=-33);var o=nu(e);si(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,s=nu(e);ii(e,s,i);break;default:throw Error(m(161))}}catch(a){ae(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function hd(e,t,n){E=e,iu(e)}function iu(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var l=E,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||fl;if(!i){var s=l.alternate,a=s!==null&&s.memoizedState!==null||Ne;s=fl;var p=Ne;if(fl=i,(Ne=a)&&!p)for(E=l;E!==null;)i=E,a=i.child,i.tag===22&&i.memoizedState!==null?uu(l):a!==null?(a.return=i,E=a):uu(l);for(;o!==null;)E=o,iu(o),o=o.sibling;E=l,fl=s,Ne=p}su(e)}else(l.subtreeFlags&8772)!==0&&o!==null?(o.return=l,E=o):su(e)}}function su(e){for(;E!==null;){var t=E;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ne||pl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ne)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:lt(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&aa(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}aa(t,i,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var y=p.memoizedState;if(y!==null){var v=y.dehydrated;v!==null&&$n(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(m(163))}Ne||t.flags&512&&oi(t)}catch(h){ae(t,t.return,h)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function au(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function uu(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{pl(4,t)}catch(a){ae(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(a){ae(t,l,a)}}var o=t.return;try{oi(t)}catch(a){ae(t,o,a)}break;case 5:var i=t.return;try{oi(t)}catch(a){ae(t,i,a)}}}catch(a){ae(t,t.return,a)}if(t===e){E=null;break}var s=t.sibling;if(s!==null){s.return=t.return,E=s;break}E=t.return}}var gd=Math.ceil,ml=Se.ReactCurrentDispatcher,ai=Se.ReactCurrentOwner,Ge=Se.ReactCurrentBatchConfig,b=0,ge=null,de=null,ke=0,Be=0,In=Dt(0),pe=0,hr=null,rn=0,hl=0,ui=0,gr=null,Re=null,ci=0,On=1/0,jt=null,gl=!1,di=null,Bt=null,yl=!1,Wt=null,vl=0,yr=0,fi=null,wl=-1,kl=0;function _e(){return(b&6)!==0?ue():wl!==-1?wl:wl=ue()}function Vt(e){return(e.mode&1)===0?1:(b&2)!==0&&ke!==0?ke&-ke:Zc.transition!==null?(kl===0&&(kl=ns()),kl):(e=$,e!==0||(e=window.event,e=e===void 0?16:ds(e.type)),e)}function st(e,t,n,r){if(50<yr)throw yr=0,fi=null,Error(m(185));Hn(e,n,r),((b&2)===0||e!==ge)&&(e===ge&&((b&2)===0&&(hl|=n),pe===4&&Jt(e,ke)),ze(e,r),n===1&&b===0&&(t.mode&1)===0&&(On=ue()+500,Yr&&Ft()))}function ze(e,t){var n=e.callbackNode;Zu(e,t);var r=Tr(e,e===ge?ke:0);if(r===0)n!==null&&Zi(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Zi(n),t===1)e.tag===0?Xc(du.bind(null,e)):Gs(du.bind(null,e)),Yc(function(){(b&6)===0&&Ft()}),n=null;else{switch(rs(r)){case 1:n=Vl;break;case 4:n=es;break;case 16:n=Nr;break;case 536870912:n=ts;break;default:n=Nr}n=wu(n,cu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function cu(e,t){if(wl=-1,kl=0,(b&6)!==0)throw Error(m(327));var n=e.callbackNode;if(Mn()&&e.callbackNode!==n)return null;var r=Tr(e,e===ge?ke:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Sl(e,r);else{t=r;var l=b;b|=2;var o=pu();(ge!==e||ke!==t)&&(jt=null,On=ue()+500,on(e,t));do try{wd();break}catch(s){fu(e,s)}while(!0);Lo(),ml.current=o,b=l,de!==null?t=0:(ge=null,ke=0,t=pe)}if(t!==0){if(t===2&&(l=Jl(e),l!==0&&(r=l,t=pi(e,l))),t===1)throw n=hr,on(e,0),Jt(e,r),ze(e,ue()),n;if(t===6)Jt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!yd(l)&&(t=Sl(e,r),t===2&&(o=Jl(e),o!==0&&(r=o,t=pi(e,o))),t===1))throw n=hr,on(e,0),Jt(e,r),ze(e,ue()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(m(345));case 2:sn(e,Re,jt);break;case 3:if(Jt(e,r),(r&130023424)===r&&(t=ci+500-ue(),10<t)){if(Tr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){_e(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=wo(sn.bind(null,e,Re,jt),t);break}sn(e,Re,jt);break;case 4:if(Jt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var i=31-tt(r);o=1<<i,i=t[i],i>l&&(l=i),r&=~o}if(r=l,r=ue()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*gd(r/1960))-r,10<r){e.timeoutHandle=wo(sn.bind(null,e,Re,jt),r);break}sn(e,Re,jt);break;case 5:sn(e,Re,jt);break;default:throw Error(m(329))}}}return ze(e,ue()),e.callbackNode===n?cu.bind(null,e):null}function pi(e,t){var n=gr;return e.current.memoizedState.isDehydrated&&(on(e,t).flags|=256),e=Sl(e,t),e!==2&&(t=Re,Re=n,t!==null&&mi(t)),e}function mi(e){Re===null?Re=e:Re.push.apply(Re,e)}function yd(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!nt(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jt(e,t){for(t&=~ui,t&=~hl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-tt(t),r=1<<n;e[n]=-1,t&=~r}}function du(e){if((b&6)!==0)throw Error(m(327));Mn();var t=Tr(e,0);if((t&1)===0)return ze(e,ue()),null;var n=Sl(e,t);if(e.tag!==0&&n===2){var r=Jl(e);r!==0&&(t=r,n=pi(e,r))}if(n===1)throw n=hr,on(e,0),Jt(e,t),ze(e,ue()),n;if(n===6)throw Error(m(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,sn(e,Re,jt),ze(e,ue()),null}function hi(e,t){var n=b;b|=1;try{return e(t)}finally{b=n,b===0&&(On=ue()+500,Yr&&Ft())}}function ln(e){Wt!==null&&Wt.tag===0&&(b&6)===0&&Mn();var t=b;b|=1;var n=Ge.transition,r=$;try{if(Ge.transition=null,$=1,e)return e()}finally{$=r,Ge.transition=n,b=t,(b&6)===0&&Ft()}}function gi(){Be=In.current,X(In)}function on(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qc(n)),de!==null)for(n=de.return;n!==null;){var r=n;switch(No(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&$r();break;case 3:_n(),X(Ie),X(xe),Fo();break;case 5:Do(r);break;case 4:_n();break;case 13:X(oe);break;case 19:X(oe);break;case 10:Io(r.type._context);break;case 22:case 23:gi()}n=n.return}if(ge=e,de=e=$t(e.current,null),ke=Be=t,pe=0,hr=null,ui=hl=rn=0,Re=gr=null,en!==null){for(t=0;t<en.length;t++)if(n=en[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}n.pending=r}en=null}return e}function fu(e,t){do{var n=de;try{if(Lo(),ll.current=al,ol){for(var r=ie.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}ol=!1}if(nn=0,he=fe=ie=null,ur=!1,cr=0,ai.current=null,n===null||n.return===null){pe=1,hr=t,de=null;break}e:{var o=e,i=n.return,s=n,a=t;if(t=ke,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var p=a,y=s,v=y.tag;if((y.mode&1)===0&&(v===0||v===11||v===15)){var h=y.alternate;h?(y.updateQueue=h.updateQueue,y.memoizedState=h.memoizedState,y.lanes=h.lanes):(y.updateQueue=null,y.memoizedState=null)}var C=Aa(i);if(C!==null){C.flags&=-257,Fa(C,i,s,o,t),C.mode&1&&Da(o,p,t),t=C,a=p;var j=t.updateQueue;if(j===null){var P=new Set;P.add(a),t.updateQueue=P}else j.add(a);break e}else{if((t&1)===0){Da(o,p,t),yi();break e}a=Error(m(426))}}else if(re&&s.mode&1){var ce=Aa(i);if(ce!==null){(ce.flags&65536)===0&&(ce.flags|=256),Fa(ce,i,s,o,t),_o(Tn(a,s));break e}}o=a=Tn(a,s),pe!==4&&(pe=2),gr===null?gr=[o]:gr.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=Ra(o,a,t);sa(o,d);break e;case 1:s=a;var u=o.type,f=o.stateNode;if((o.flags&128)===0&&(typeof u.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Bt===null||!Bt.has(f)))){o.flags|=65536,t&=-t,o.lanes|=t;var w=za(o,s,t);sa(o,w);break e}}o=o.return}while(o!==null)}hu(n)}catch(_){t=_,de===n&&n!==null&&(de=n=n.return);continue}break}while(!0)}function pu(){var e=ml.current;return ml.current=al,e===null?al:e}function yi(){(pe===0||pe===3||pe===2)&&(pe=4),ge===null||(rn&268435455)===0&&(hl&268435455)===0||Jt(ge,ke)}function Sl(e,t){var n=b;b|=2;var r=pu();(ge!==e||ke!==t)&&(jt=null,on(e,t));do try{vd();break}catch(l){fu(e,l)}while(!0);if(Lo(),b=n,ml.current=r,de!==null)throw Error(m(261));return ge=null,ke=0,pe}function vd(){for(;de!==null;)mu(de)}function wd(){for(;de!==null&&!Vu();)mu(de)}function mu(e){var t=vu(e.alternate,e,Be);e.memoizedProps=e.pendingProps,t===null?hu(e):de=t,ai.current=null}function hu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=dd(n,t,Be),n!==null){de=n;return}}else{if(n=fd(n,t),n!==null){n.flags&=32767,de=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{pe=6,de=null;return}}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);pe===0&&(pe=5)}function sn(e,t,n){var r=$,l=Ge.transition;try{Ge.transition=null,$=1,kd(e,t,n,r)}finally{Ge.transition=l,$=r}return null}function kd(e,t,n,r){do Mn();while(Wt!==null);if((b&6)!==0)throw Error(m(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(m(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(ec(e,o),e===ge&&(de=ge=null,ke=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||yl||(yl=!0,wu(Nr,function(){return Mn(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=Ge.transition,Ge.transition=null;var i=$;$=1;var s=b;b|=4,ai.current=null,md(e,n),ou(n,e),Uc(yo),Or=!!go,yo=go=null,e.current=n,hd(n),Ju(),b=s,$=i,Ge.transition=o}else e.current=n;if(yl&&(yl=!1,Wt=e,vl=l),o=e.pendingLanes,o===0&&(Bt=null),Yu(n.stateNode),ze(e,ue()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(gl)throw gl=!1,e=di,di=null,e;return(vl&1)!==0&&e.tag!==0&&Mn(),o=e.pendingLanes,(o&1)!==0?e===fi?yr++:(yr=0,fi=e):yr=0,Ft(),null}function Mn(){if(Wt!==null){var e=rs(vl),t=Ge.transition,n=$;try{if(Ge.transition=null,$=16>e?16:e,Wt===null)var r=!1;else{if(e=Wt,Wt=null,vl=0,(b&6)!==0)throw Error(m(331));var l=b;for(b|=4,E=e.current;E!==null;){var o=E,i=o.child;if((E.flags&16)!==0){var s=o.deletions;if(s!==null){for(var a=0;a<s.length;a++){var p=s[a];for(E=p;E!==null;){var y=E;switch(y.tag){case 0:case 11:case 15:mr(8,y,o)}var v=y.child;if(v!==null)v.return=y,E=v;else for(;E!==null;){y=E;var h=y.sibling,C=y.return;if(eu(y),y===p){E=null;break}if(h!==null){h.return=C,E=h;break}E=C}}}var j=o.alternate;if(j!==null){var P=j.child;if(P!==null){j.child=null;do{var ce=P.sibling;P.sibling=null,P=ce}while(P!==null)}}E=o}}if((o.subtreeFlags&2064)!==0&&i!==null)i.return=o,E=i;else e:for(;E!==null;){if(o=E,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:mr(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,E=d;break e}E=o.return}}var u=e.current;for(E=u;E!==null;){i=E;var f=i.child;if((i.subtreeFlags&2064)!==0&&f!==null)f.return=i,E=f;else e:for(i=u;E!==null;){if(s=E,(s.flags&2048)!==0)try{switch(s.tag){case 0:case 11:case 15:pl(9,s)}}catch(_){ae(s,s.return,_)}if(s===i){E=null;break e}var w=s.sibling;if(w!==null){w.return=s.return,E=w;break e}E=s.return}}if(b=l,Ft(),dt&&typeof dt.onPostCommitFiberRoot=="function")try{dt.onPostCommitFiberRoot(jr,e)}catch{}r=!0}return r}finally{$=n,Ge.transition=t}}return!1}function gu(e,t,n){t=Tn(n,t),t=Ra(e,t,1),e=Ut(e,t,1),t=_e(),e!==null&&(Hn(e,1,t),ze(e,t))}function ae(e,t,n){if(e.tag===3)gu(e,e,n);else for(;t!==null;){if(t.tag===3){gu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Bt===null||!Bt.has(r))){e=Tn(n,e),e=za(t,e,1),t=Ut(t,e,1),e=_e(),t!==null&&(Hn(t,1,e),ze(t,e));break}}t=t.return}}function Sd(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=_e(),e.pingedLanes|=e.suspendedLanes&n,ge===e&&(ke&n)===n&&(pe===4||pe===3&&(ke&130023424)===ke&&500>ue()-ci?on(e,0):ui|=n),ze(e,t)}function yu(e,t){t===0&&((e.mode&1)===0?t=1:(t=_r,_r<<=1,(_r&130023424)===0&&(_r=4194304)));var n=_e();e=Ct(e,t),e!==null&&(Hn(e,t,n),ze(e,n))}function xd(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),yu(e,n)}function Cd(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(m(314))}r!==null&&r.delete(t),yu(e,n)}var vu;vu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ie.current)Me=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Me=!1,cd(e,t,n);Me=(e.flags&131072)!==0}else Me=!1,re&&(t.flags&1048576)!==0&&Ks(t,Gr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;dl(e,t),e=t.pendingProps;var l=Sn(t,xe.current);Pn(t,n),l=Ho(null,t,r,e,l,n);var o=Bo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Oe(r)?(o=!0,Qr(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Ro(t),l.updater=ul,t.stateNode=l,l._reactInternals=t,Yo(t,r,e,n),t=Xo(null,t,r,!0,o,n)):(t.tag=0,re&&o&&Eo(t),Pe(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(dl(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Nd(r),e=lt(r,e),l){case 0:t=Ko(null,t,r,e,n);break e;case 1:t=Va(null,t,r,e,n);break e;case 11:t=ba(null,t,r,e,n);break e;case 14:t=Ua(null,t,r,lt(r.type,e),n);break e}throw Error(m(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:lt(r,l),Ko(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:lt(r,l),Va(e,t,r,l,n);case 3:e:{if(Ja(t),e===null)throw Error(m(387));r=t.pendingProps,o=t.memoizedState,l=o.element,ia(e,t),nl(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=Tn(Error(m(423)),t),t=$a(e,t,r,n,l);break e}else if(r!==l){l=Tn(Error(m(424)),t),t=$a(e,t,r,n,l);break e}else for(He=zt(t.stateNode.containerInfo.firstChild),Ue=t,re=!0,rt=null,n=la(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(En(),r===l){t=Nt(e,t,n);break e}Pe(e,t,r,n)}t=t.child}return t;case 5:return ua(t),e===null&&Po(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,vo(r,l)?i=null:o!==null&&vo(r,o)&&(t.flags|=32),Wa(e,t),Pe(e,t,i,n),t.child;case 6:return e===null&&Po(t),null;case 13:return Qa(e,t,n);case 4:return zo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Nn(t,null,r,n):Pe(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:lt(r,l),ba(e,t,r,l,n);case 7:return Pe(e,t,t.pendingProps,n),t.child;case 8:return Pe(e,t,t.pendingProps.children,n),t.child;case 12:return Pe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,i=l.value,G(Zr,r._currentValue),r._currentValue=i,o!==null)if(nt(o.value,i)){if(o.children===l.children&&!Ie.current){t=Nt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){i=o.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(o.tag===1){a=Et(-1,n&-n),a.tag=2;var p=o.updateQueue;if(p!==null){p=p.shared;var y=p.pending;y===null?a.next=a:(a.next=y.next,y.next=a),p.pending=a}}o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Oo(o.return,n,t),s.lanes|=n;break}a=a.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(m(341));i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Oo(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}Pe(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Pn(t,n),l=Ye(l),r=r(l),t.flags|=1,Pe(e,t,r,n),t.child;case 14:return r=t.type,l=lt(r,t.pendingProps),l=lt(r.type,l),Ua(e,t,r,l,n);case 15:return Ha(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:lt(r,l),dl(e,t),t.tag=1,Oe(r)?(e=!0,Qr(t)):e=!1,Pn(t,n),Oa(t,r,l),Yo(t,r,l,n),Xo(null,t,r,!0,e,n);case 19:return qa(e,t,n);case 22:return Ba(e,t,n)}throw Error(m(156,t.tag))};function wu(e,t){return Xi(e,t)}function Ed(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ke(e,t,n,r){return new Ed(e,t,n,r)}function vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Nd(e){if(typeof e=="function")return vi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ut)return 11;if(e===ct)return 14}return 2}function $t(e,t){var n=e.alternate;return n===null?(n=Ke(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function xl(e,t,n,r,l,o){var i=2;if(r=e,typeof e=="function")vi(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Te:return an(n.children,l,o,t);case Je:i=8,l|=8;break;case _t:return e=Ke(12,n,t,l|2),e.elementType=_t,e.lanes=o,e;case Ae:return e=Ke(13,n,t,l),e.elementType=Ae,e.lanes=o,e;case et:return e=Ke(19,n,t,l),e.elementType=et,e.lanes=o,e;case se:return Cl(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vt:i=10;break e;case Yt:i=9;break e;case ut:i=11;break e;case ct:i=14;break e;case Le:i=16,r=null;break e}throw Error(m(130,e==null?e:typeof e,""))}return t=Ke(i,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function an(e,t,n,r){return e=Ke(7,e,r,t),e.lanes=n,e}function Cl(e,t,n,r){return e=Ke(22,e,r,t),e.elementType=se,e.lanes=n,e.stateNode={isHidden:!1},e}function wi(e,t,n){return e=Ke(6,e,null,t),e.lanes=n,e}function ki(e,t,n){return t=Ke(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function jd(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$l(0),this.expirationTimes=$l(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$l(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Si(e,t,n,r,l,o,i,s,a){return e=new jd(e,t,n,s,a),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Ke(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ro(o),e}function Pd(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:je,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ku(e){if(!e)return At;e=e._reactInternals;e:{if(qt(e)!==e||e.tag!==1)throw Error(m(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Oe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(m(171))}if(e.tag===1){var n=e.type;if(Oe(n))return Ys(e,n,t)}return t}function Su(e,t,n,r,l,o,i,s,a){return e=Si(n,r,!0,e,l,o,i,s,a),e.context=ku(null),n=e.current,r=_e(),l=Vt(n),o=Et(r,l),o.callback=t??null,Ut(n,o,l),e.current.lanes=l,Hn(e,l,r),ze(e,r),e}function El(e,t,n,r){var l=t.current,o=_e(),i=Vt(l);return n=ku(n),t.context===null?t.context=n:t.pendingContext=n,t=Et(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Ut(l,t,i),e!==null&&(st(e,l,i,o),tl(e,l,i)),i}function Nl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function xu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xi(e,t){xu(e,t),(e=e.alternate)&&xu(e,t)}function _d(){return null}var Cu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ci(e){this._internalRoot=e}jl.prototype.render=Ci.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(m(409));El(e,t,null,null)},jl.prototype.unmount=Ci.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ln(function(){El(null,e,null,null)}),t[wt]=null}};function jl(e){this._internalRoot=e}jl.prototype.unstable_scheduleHydration=function(e){if(e){var t=is();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ot.length&&t!==0&&t<Ot[n].priority;n++);Ot.splice(n,0,e),n===0&&us(e)}};function Ei(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Pl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Eu(){}function Td(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var p=Nl(i);o.call(p)}}var i=Su(t,r,e,0,null,!1,!1,"",Eu);return e._reactRootContainer=i,e[wt]=i.current,tr(e.nodeType===8?e.parentNode:e),ln(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var p=Nl(a);s.call(p)}}var a=Si(e,0,!1,null,null,!1,!1,"",Eu);return e._reactRootContainer=a,e[wt]=a.current,tr(e.nodeType===8?e.parentNode:e),ln(function(){El(t,a,n,r)}),a}function _l(e,t,n,r,l){var o=n._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var s=l;l=function(){var a=Nl(i);s.call(a)}}El(t,i,e,l)}else i=Td(n,t,e,l,r);return Nl(i)}ls=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Un(t.pendingLanes);n!==0&&(Ql(t,n|1),ze(t,ue()),(b&6)===0&&(On=ue()+500,Ft()))}break;case 13:ln(function(){var r=Ct(e,1);if(r!==null){var l=_e();st(r,e,1,l)}}),xi(e,1)}},Yl=function(e){if(e.tag===13){var t=Ct(e,134217728);if(t!==null){var n=_e();st(t,e,134217728,n)}xi(e,134217728)}},os=function(e){if(e.tag===13){var t=Vt(e),n=Ct(e,t);if(n!==null){var r=_e();st(n,e,t,r)}xi(e,t)}},is=function(){return $},ss=function(e,t){var n=$;try{return $=e,t()}finally{$=n}},Ul=function(e,t,n){switch(t){case"input":if(Ol(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Jr(r);if(!l)throw Error(m(90));Ii(r),Ol(r,l)}}}break;case"textarea":Di(e,n);break;case"select":t=n.value,t!=null&&un(e,!!n.multiple,t,!1)}},Ji=hi,$i=ln;var Ld={usingClientEntryPoint:!1,Events:[lr,wn,Jr,Wi,Vi,hi]},vr={findFiberByHostInstance:Gt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Id={bundleType:vr.bundleType,version:vr.version,rendererPackageName:vr.rendererPackageName,rendererConfig:vr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Se.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Gi(e),e===null?null:e.stateNode},findFiberByHostInstance:vr.findFiberByHostInstance||_d,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tl.isDisabled&&Tl.supportsFiber)try{jr=Tl.inject(Id),dt=Tl}catch{}}return De.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ld,De.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ei(t))throw Error(m(200));return Pd(e,t,null,n)},De.createRoot=function(e,t){if(!Ei(e))throw Error(m(299));var n=!1,r="",l=Cu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Si(e,1,!1,null,null,n,!1,r,l),e[wt]=t.current,tr(e.nodeType===8?e.parentNode:e),new Ci(t)},De.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(m(188)):(e=Object.keys(e).join(","),Error(m(268,e)));return e=Gi(t),e=e===null?null:e.stateNode,e},De.flushSync=function(e){return ln(e)},De.hydrate=function(e,t,n){if(!Pl(t))throw Error(m(200));return _l(null,e,t,!0,n)},De.hydrateRoot=function(e,t,n){if(!Ei(e))throw Error(m(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",i=Cu;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Su(t,null,e,1,n??null,l,!1,o,i),e[wt]=t.current,tr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new jl(t)},De.render=function(e,t,n){if(!Pl(t))throw Error(m(200));return _l(null,e,t,!1,n)},De.unmountComponentAtNode=function(e){if(!Pl(e))throw Error(m(40));return e._reactRootContainer?(ln(function(){_l(null,null,e,!1,function(){e._reactRootContainer=null,e[wt]=null})}),!0):!1},De.unstable_batchedUpdates=hi,De.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Pl(n))throw Error(m(200));if(e==null||e._reactInternals===void 0)throw Error(m(38));return _l(e,t,n,!1,r)},De.version="18.3.1-next-f1338f8080-20240426",De}var Ou;function bd(){if(Ou)return Pi.exports;Ou=1;function k(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(k)}catch(T){console.error(T)}}return k(),Pi.exports=Fd(),Pi.exports}var Mu;function Ud(){if(Mu)return Ll;Mu=1;var k=bd();return Ll.createRoot=k.createRoot,Ll.hydrateRoot=k.hydrateRoot,Ll}var Hd=Ud(),Pt=Li();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bd=k=>k.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Wd=k=>k.replace(/^([A-Z])|[\s-_]+(\w)/g,(T,m,U)=>U?U.toUpperCase():m.toLowerCase()),Ru=k=>{const T=Wd(k);return T.charAt(0).toUpperCase()+T.slice(1)},Du=(...k)=>k.filter((T,m,U)=>!!T&&T.trim()!==""&&U.indexOf(T)===m).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=Pt.forwardRef(({color:k="currentColor",size:T=24,strokeWidth:m=2,absoluteStrokeWidth:U,className:R="",children:F,iconNode:Q,...Z},V)=>Pt.createElement("svg",{ref:V,...Vd,width:T,height:T,stroke:k,strokeWidth:U?Number(m)*24/Number(T):m,className:Du("lucide",R),...Z},[...Q.map(([ve,me])=>Pt.createElement(ve,me)),...Array.isArray(F)?F:[F]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=(k,T)=>{const m=Pt.forwardRef(({className:U,...R},F)=>Pt.createElement(Jd,{ref:F,iconNode:T,className:Du(`lucide-${Bd(Ru(k))}`,`lucide-${k}`,U),...R}));return m.displayName=Ru(k),m};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $d=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Qd=gt("book-open",$d);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yd=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],qd=gt("check",Yd);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Kd=gt("chevron-down",Gd);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xd=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Zd=gt("chevron-right",Xd);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],tf=gt("chevron-up",ef);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],rf=gt("copy",nf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],of=gt("lightbulb",lf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],af=gt("moon",sf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uf=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],cf=gt("sparkles",uf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const df=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],ff=gt("sun",df);function pf({modules:k,activeModule:T,setActiveModule:m}){return S.jsx("aside",{className:"w-80 h-[calc(100vh-73px)] overflow-y-auto bg-white/5 dark:bg-black/20 backdrop-blur-sm border-r border-white/10 sticky top-[73px]",children:S.jsxs("div",{className:"p-4",children:[S.jsx("h2",{className:"text-sm text-purple-300 mb-4 uppercase tracking-wider",children:"Learning Modules"}),S.jsx("nav",{className:"space-y-1",children:k.map((U,R)=>S.jsxs("button",{onClick:()=>m(R),className:`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 group ${T===R?"bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50":"text-gray-300 hover:bg-white/10"}`,children:[S.jsx("span",{className:"text-xl",children:U.icon}),S.jsx("span",{className:"flex-1 text-sm",children:U.title}),S.jsx(Zd,{className:`w-4 h-4 transition-transform ${T===R?"translate-x-1":"group-hover:translate-x-1"}`})]},R))})]})})}function mf({code:k}){const[T,m]=Pt.useState(!1),U=()=>{navigator.clipboard.writeText(k),m(!0),setTimeout(()=>m(!1),2e3)};return S.jsxs("div",{className:"relative group",children:[S.jsx("button",{onClick:U,className:"absolute top-3 right-3 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-200 opacity-0 group-hover:opacity-100 z-10",title:"Copy code",children:T?S.jsx(qd,{className:"w-4 h-4 text-green-400"}):S.jsx(rf,{className:"w-4 h-4 text-white"})}),S.jsx("pre",{className:"bg-slate-900/50 border border-white/10 rounded-xl p-4 overflow-x-auto",children:S.jsx("code",{className:"text-sm text-cyan-300 font-mono",children:k})})]})}function hf({topic:k,index:T}){const[m,U]=Pt.useState(T===0),R=["from-blue-500 to-cyan-500","from-purple-500 to-pink-500","from-green-500 to-emerald-500","from-orange-500 to-red-500","from-indigo-500 to-purple-500","from-pink-500 to-rose-500"],F=R[T%R.length];return S.jsxs("div",{className:"bg-white/5 dark:bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/20",children:[S.jsxs("button",{onClick:()=>U(!m),className:"w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors",children:[S.jsxs("div",{className:"flex items-center gap-4",children:[S.jsx("div",{className:`w-12 h-12 rounded-xl bg-gradient-to-br ${F} flex items-center justify-center text-white`,children:k.emoji}),S.jsxs("div",{className:"text-left",children:[S.jsx("h3",{className:"text-white",children:k.title}),S.jsx("p",{className:"text-sm text-purple-300",children:k.subtitle})]})]}),m?S.jsx(tf,{className:"w-5 h-5 text-purple-400"}):S.jsx(Kd,{className:"w-5 h-5 text-purple-400"})]}),m&&S.jsxs("div",{className:"px-6 pb-6 space-y-6",children:[S.jsx("div",{className:"bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-500/20",children:S.jsx("p",{className:"text-white/90",children:k.description})}),k.keyPoints&&k.keyPoints.length>0&&S.jsxs("div",{children:[S.jsxs("h4",{className:"text-purple-300 mb-3 flex items-center gap-2",children:[S.jsx("span",{children:"📌"})," Key Things to Remember:"]}),S.jsx("ul",{className:"space-y-2",children:k.keyPoints.map((Q,Z)=>S.jsxs("li",{className:"text-white/80 flex items-start gap-3",children:[S.jsx("span",{className:"text-yellow-400 text-xl",children:"★"}),S.jsx("span",{className:"flex-1",children:Q})]},Z))})]}),k.examples&&k.examples.length>0&&S.jsxs("div",{children:[S.jsxs("h4",{className:"text-purple-300 mb-3 flex items-center gap-2",children:[S.jsx("span",{children:"💻"})," Code Examples:"]}),S.jsx("div",{className:"space-y-4",children:k.examples.map((Q,Z)=>S.jsxs("div",{children:[Q.label&&S.jsxs("p",{className:"text-sm text-cyan-400 mb-2",children:["✨ ",Q.label]}),S.jsx(mf,{code:Q.code}),Q.output&&S.jsxs("div",{className:"mt-2 bg-green-500/10 border border-green-500/30 rounded-lg p-3",children:[S.jsx("p",{className:"text-xs text-green-400 mb-1",children:"Output:"}),S.jsx("p",{className:"text-white/90 text-sm font-mono",children:Q.output})]})]},Z))})]}),k.tryIt&&S.jsxs("div",{className:"bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-4",children:[S.jsx("h4",{className:"text-green-400 mb-2 flex items-center gap-2",children:"🎮 Try It Yourself!"}),S.jsx("p",{className:"text-white/80 text-sm",children:k.tryIt})]})]})]})}function gf({module:k}){return S.jsxs("div",{className:"max-w-5xl mx-auto",children:[S.jsxs("div",{className:"mb-8",children:[S.jsxs("div",{className:"flex items-center gap-4 mb-4",children:[S.jsx("div",{className:"text-6xl",children:k.icon}),S.jsxs("div",{children:[S.jsx("h2",{className:"text-white text-3xl mb-2",children:k.title}),S.jsx("p",{className:"text-purple-300",children:k.description})]})]}),k.funFact&&S.jsxs("div",{className:"mt-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-4 flex items-start gap-3",children:[S.jsx(of,{className:"w-6 h-6 text-yellow-400 flex-shrink-0 mt-1"}),S.jsxs("div",{children:[S.jsx("h3",{className:"text-yellow-400 mb-1",children:"Did You Know? 🤔"}),S.jsx("p",{className:"text-white/90 text-sm",children:k.funFact})]})]})]}),S.jsx("div",{className:"space-y-6",children:k.topics.map((T,m)=>S.jsx(hf,{topic:T,index:m},m))})]})}function yf({darkMode:k,setDarkMode:T}){return S.jsx("button",{onClick:()=>T(!k),className:"relative w-16 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-105",children:S.jsx("div",{className:`absolute top-1 left-1 w-6 h-6 rounded-full bg-gradient-to-br transition-all duration-300 flex items-center justify-center ${k?"translate-x-0 from-purple-500 to-pink-500":"translate-x-8 from-yellow-400 to-orange-500"}`,children:k?S.jsx(af,{className:"w-4 h-4 text-white"}):S.jsx(ff,{className:"w-4 h-4 text-white"})})})}const zu=[{icon:"🚀",title:"MODULE 1: Introduction to JavaScript",description:"Start your coding journey! Learn what JavaScript is and why it's awesome!",funFact:"JavaScript was created in just 10 days! A programmer named Brendan Eich made it in 1995. Now millions of websites use it!",topics:[{emoji:"🎯",title:"What is JavaScript?",subtitle:"The magic behind interactive websites",description:"JavaScript is like a magic wand for websites! It makes websites come alive with animations, games, and cool effects. While HTML is like the skeleton and CSS is like the clothes, JavaScript is like the brain that makes everything move and think!",keyPoints:["JavaScript makes websites interactive (like buttons that do things when you click)","HTML builds the structure, CSS makes it pretty, JavaScript makes it DO stuff","It's a scripting language - it runs commands one by one like following a recipe","Can run in browsers (client-side) or on servers (server-side)"],examples:[{label:"Simple alert example",code:`// This shows a popup message!
alert("Hello! Welcome to JavaScript! 🎉");

// This writes on the page
document.write("JavaScript is awesome!");`}],tryIt:'Open your browser console (F12) and type: alert("I am learning JavaScript!") then press Enter!'},{emoji:"📚",title:"History & Evolution",subtitle:"How JavaScript grew up",description:"JavaScript started simple and grew into a super powerful language! ES5 was the old version, but ES6 (made in 2015) added tons of cool new features that make coding easier and more fun!",keyPoints:["ES5 (2009) - The old but reliable version","ES6/ES2015 - The big upgrade with lots of new powers!","New versions come out every year with new features","Modern JavaScript is called ES6+ (ES6 and newer)"],examples:[{label:"Old way (ES5) vs New way (ES6)",code:`// OLD WAY (ES5)
var name = "Alex";
function sayHi() {
  return "Hi " + name;
}

// NEW WAY (ES6) - cooler and shorter!
const name = "Alex";
const sayHi = () => \`Hi \${name}\`;`}],tryIt:"ES6 makes coding faster and easier! You'll learn all the cool tricks!"},{emoji:"⚡",title:"How JavaScript Runs",subtitle:"Understanding the JavaScript engine",description:'When you write JavaScript code, the browser reads it and runs it super fast! It uses special programs called "engines" (like V8 in Chrome) that understand and execute your code. JavaScript does one thing at a time (single-threaded) like reading a book - one page at a time!',keyPoints:["JavaScript engines (like V8) are like super-fast readers","Code runs line by line, from top to bottom","JavaScript is single-threaded - does one thing at a time","But it can still do multiple tasks using async programming (you'll learn later!)"],examples:[{label:"Code runs in order",code:`console.log("First! 1️⃣");
console.log("Second! 2️⃣");
console.log("Third! 3️⃣");

// Output will always be in order:
// First! 1️⃣
// Second! 2️⃣
// Third! 3️⃣`}]}]},{icon:"⚙️",title:"MODULE 2: Setup & Syntax",description:"Learn how to write and organize your JavaScript code!",funFact:"You can write JavaScript in 3 different places in your HTML! Inside tags, in the <head> section, or in separate files!",topics:[{emoji:"📝",title:"Adding JavaScript to HTML",subtitle:"3 ways to use JavaScript",description:"Just like you can draw on paper in different ways, you can add JavaScript to your website in different ways! Each method is useful for different situations.",keyPoints:["Inline: Write JavaScript directly in HTML tags (quick but messy)","Internal: Write JavaScript in <script> tags (good for small scripts)","External: Write JavaScript in separate .js files (best for big projects!)","defer makes script wait until page loads, async loads script in background"],examples:[{label:"Inline JavaScript (not recommended)",code:`<button onclick="alert('You clicked me! 🎉')">
  Click Me!
</button>`},{label:"Internal JavaScript",code:`<!DOCTYPE html>
<html>
<head>
  <script>
    function sayHello() {
      alert("Hello from inside! 👋");
    }
  <\/script>
</head>
<body>
  <button onclick="sayHello()">Click</button>
</body>
</html>`},{label:"External JavaScript (BEST!)",code:`<!-- In your HTML file -->
<script src="script.js" defer><\/script>

<!-- In script.js file -->
console.log("I'm from an external file! 📁");`}],tryIt:"Try creating your own HTML file and add a <script> tag that shows an alert when the page loads!"},{emoji:"✍️",title:"Basic Syntax Rules",subtitle:"The grammar of JavaScript",description:"Just like English has grammar rules, JavaScript has syntax rules! Following these rules helps the computer understand what you want it to do.",keyPoints:["Statements are instructions that tell JavaScript what to do","Semicolons (;) mark the end of statements (like periods in sentences)",'JavaScript is case-sensitive: "name" and "Name" are different!',"Comments are notes for humans - the computer ignores them"],examples:[{label:"Statements and semicolons",code:`// Each line is a statement
let age = 10;
let name = "Sarah";
console.log("My age is " + age);

// Semicolons are optional but good practice
let x = 5
let y = 10  // This works too!`},{label:"Case sensitivity matters!",code:`let myName = "Alex";
let MyName = "Sarah";
let MYNAME = "Jordan";

// These are THREE different variables!
console.log(myName);  // "Alex"
console.log(MyName);  // "Sarah"`},{label:"Comments - notes for yourself",code:`// This is a single-line comment
// Comments help you remember what code does

/* This is a 
   multi-line comment
   for longer notes! */

let score = 100;  // You can also comment after code`}],tryIt:"Practice writing comments in your code! It's like leaving helpful notes for your future self!"}]},{icon:"📦",title:"MODULE 3: Variables & Data Types",description:"Learn about containers that store information!",funFact:"Variables are like labeled boxes - you can put different things inside and change them later! The box's label stays the same, but what's inside can change!",topics:[{emoji:"🎁",title:"Variables: var, let, const",subtitle:"Three ways to store data",description:"Variables are like containers with names! You can put data inside and use it later. Think of them like labeled jars - one might hold cookies (numbers), another might hold candy (text)!",keyPoints:["var - The old way (don't use it much anymore)","let - For values that can change (like your age)","const - For values that never change (like your birthday)","Always use const first, only use let if the value needs to change"],examples:[{label:"Creating variables",code:`// let - can change later
let playerScore = 0;
playerScore = 10;  // Changed it!
playerScore = 20;  // Changed again!

// const - cannot change (constant)
const playerName = "SuperKid";
// playerName = "Other";  // ❌ ERROR! Can't change const

// var - old way (avoid using)
var oldWay = "I'm old school";`},{label:"When to use let vs const",code:`// Use CONST for things that don't change
const PI = 3.14159;
const MY_BIRTHDAY = "January 1";
const GAME_TITLE = "Super Adventure";

// Use LET for things that change
let health = 100;
let score = 0;
let currentLevel = 1;

health = health - 10;  // Health decreases
score = score + 50;    // Score increases`}],tryIt:"Create a variable for your age using let, and one for your name using const. Try changing both - what happens?"},{emoji:"🎨",title:"Data Types",subtitle:"Different kinds of data",description:"JavaScript has different types of data, like different types of toys! Numbers for counting, strings for words, booleans for yes/no, and more!",keyPoints:["Number - for counting and math (42, 3.14, -5)",`String - for text and words ("hello", 'world')`,"Boolean - for true/false (like yes/no questions)","Undefined - when something has no value yet",'Null - when you intentionally want "nothing"',"Object - for complex data (we'll learn later!)","Array - for lists of things"],examples:[{label:"All the data types!",code:`// NUMBER - for math and counting
let age = 10;
let price = 9.99;
let temperature = -5;

// STRING - for text (use quotes)
let name = "Emma";
let message = 'Hello World!';
let emoji = "🎮";

// BOOLEAN - true or false
let isHappy = true;
let isRaining = false;
let hasWings = false;

// UNDEFINED - no value assigned yet
let myVariable;
console.log(myVariable);  // undefined

// NULL - intentionally empty
let emptyBox = null;

// Check type with typeof
console.log(typeof age);      // "number"
console.log(typeof name);     // "string"
console.log(typeof isHappy);  // "boolean"`}],tryIt:"Create variables with each data type! Use console.log(typeof variable) to check what type each one is!"},{emoji:"🔄",title:"Type Conversion",subtitle:"Changing one type to another",description:'Sometimes you need to change data from one type to another - like turning the number 5 into the text "5"! JavaScript can do this automatically (implicit) or when you tell it to (explicit).',keyPoints:["Implicit conversion - JavaScript changes types automatically","Explicit conversion - YOU change the type on purpose","Number() turns things into numbers","String() turns things into text","Boolean() turns things into true/false"],examples:[{label:"Implicit conversion (automatic)",code:`// JavaScript converts automatically
let result = "5" + 3;
console.log(result);  // "53" (turned 3 into "3")

let math = "10" - 5;
console.log(math);  // 5 (turned "10" into 10)

// Be careful! This can be confusing
console.log("5" + 3);   // "53" (string)
console.log("5" - 3);   // 2 (number)`},{label:"Explicit conversion (you control it)",code:`// Turn string into number
let stringNum = "42";
let realNum = Number(stringNum);
console.log(realNum + 8);  // 50

// Turn number into string
let num = 100;
let text = String(num);
console.log(text + " points");  // "100 points"

// Turn things into boolean
Boolean(1);       // true
Boolean(0);       // false
Boolean("hi");    // true
Boolean("");      // false`}],tryIt:'Try adding "5" + "5" and Number("5") + Number("5"). See the difference?'}]},{icon:"➕",title:"MODULE 4: Operators",description:"Math symbols and comparison tools!",funFact:'The + operator is special - it can add numbers OR join text together! 5 + 5 = 10, but "5" + "5" = "55"!',topics:[{emoji:"🔢",title:"Arithmetic Operators",subtitle:"Math in JavaScript",description:"These are the math symbols you know from school! Plus, minus, multiply, divide, and some special new ones!",keyPoints:["+ for addition (and joining strings)","- for subtraction","* for multiplication","/ for division","% for remainder (modulo)","** for power (like 2³)"],examples:[{label:"Basic math operations",code:`// Addition
let sum = 10 + 5;          // 15
let text = "Hello" + " " + "World";  // "Hello World"

// Subtraction
let difference = 20 - 8;   // 12

// Multiplication
let product = 6 * 7;       // 42

// Division
let quotient = 100 / 5;    // 20

// Remainder (modulo) - what's left over
let remainder = 17 % 5;    // 2 (17 ÷ 5 = 3 remainder 2)

// Power (exponent)
let squared = 5 ** 2;      // 25 (5 × 5)
let cubed = 2 ** 3;        // 8 (2 × 2 × 2)`},{label:"Increment and Decrement",code:`// Increment (add 1)
let score = 10;
score++;  // Now score is 11
score++;  // Now score is 12

// Decrement (subtract 1)
let lives = 3;
lives--;  // Now lives is 2
lives--;  // Now lives is 1

// Same as:
score = score + 1;
lives = lives - 1;`}],tryIt:"Try using % (modulo) to check if a number is even or odd! If number % 2 equals 0, it's even!"},{emoji:"⚖️",title:"Comparison Operators",subtitle:"Comparing values",description:'These operators help you compare things and get true or false answers! Like asking "Is 5 bigger than 3?" (true) or "Is 10 equal to 5?" (false)',keyPoints:["== checks if values are equal (loose)","=== checks if values AND types are equal (strict - USE THIS!)","!= not equal (loose)","!== not equal (strict)","> greater than, < less than",">= greater or equal, <= less or equal"],examples:[{label:"Comparison examples",code:`// Equal comparisons
console.log(5 == 5);      // true
console.log(5 == "5");    // true (converts "5" to 5)
console.log(5 === "5");   // false (different types!)
console.log(5 === 5);     // true (same value and type)

// Greater and less than
console.log(10 > 5);      // true
console.log(3 < 8);       // true
console.log(5 >= 5);      // true
console.log(4 <= 2);      // false

// Not equal
console.log(5 != 3);      // true
console.log(5 !== "5");   // true (different types)`},{label:"Real world example",code:`let myAge = 10;
let requiredAge = 13;

// Check if old enough
let canPlay = myAge >= requiredAge;
console.log(canPlay);  // false

// Check if scores match
let player1Score = 100;
let player2Score = 100;
let isTied = player1Score === player2Score;
console.log(isTied);  // true`}],tryIt:"Always use === instead of ==! It's safer and prevents weird bugs!"},{emoji:"🎯",title:"Logical Operators",subtitle:"Combining conditions",description:'Logical operators let you combine multiple true/false questions! Like "Am I old enough AND do I have permission?" Both need to be true!',keyPoints:["&& (AND) - both conditions must be true","|| (OR) - at least one condition must be true","! (NOT) - flips true to false and false to true"],examples:[{label:"AND, OR, NOT",code:`// AND (&&) - both must be true
let age = 10;
let hasTicket = true;
let canEnter = age >= 8 && hasTicket;
console.log(canEnter);  // true

// OR (||) - at least one must be true
let isWeekend = true;
let isHoliday = false;
let canSleepIn = isWeekend || isHoliday;
console.log(canSleepIn);  // true

// NOT (!) - flips the value
let isRaining = false;
let isSunny = !isRaining;
console.log(isSunny);  // true`},{label:"Combining multiple conditions",code:`let temperature = 75;
let isSunny = true;
let hasFreetime = true;

// Perfect day for park?
let perfectForPark = temperature > 70 && 
                     temperature < 85 && 
                     isSunny && 
                     hasFreetime;
                     
console.log(perfectForPark);  // true!`}],tryIt:'Think of your own conditions! Like "Can I play games?" = "Homework done AND parents said yes"'},{emoji:"❓",title:"Ternary Operator",subtitle:"Quick if-else in one line",description:"The ternary operator is a super short way to write if-else! It's like asking a question and getting one of two answers.",keyPoints:["Format: condition ? valueIfTrue : valueIfFalse","It's a shortcut for simple if-else statements","Great for assigning values based on conditions"],examples:[{label:"Ternary operator",code:`// Long way with if-else
let age = 10;
let ticket;
if (age < 12) {
  ticket = "Child";
} else {
  ticket = "Adult";
}

// Short way with ternary!
let ticket = age < 12 ? "Child" : "Adult";
console.log(ticket);  // "Child"

// More examples
let score = 85;
let grade = score >= 90 ? "A" : "B";

let isRaining = true;
let activity = isRaining ? "Stay inside" : "Go outside";`}],tryIt:'Use ternary to set a message: let msg = score > 50 ? "You won!" : "Try again!";'}]},{icon:"🔀",title:"MODULE 5: Control Flow",description:"Make decisions and repeat actions!",funFact:"A loop can run code thousands of times in less than a second! Computers are super fast!",topics:[{emoji:"🚦",title:"If, Else If, Else",subtitle:"Making decisions in code",description:`if statements let your code make choices! Like "If it's raining, bring umbrella. Else, bring sunglasses!" Your code can think and decide what to do!`,keyPoints:["if - runs code only if condition is true","else if - checks another condition if first was false","else - runs if all other conditions were false","You can have many else if statements"],examples:[{label:"Basic if-else",code:`let score = 85;

if (score >= 90) {
  console.log("Amazing! A grade! 🌟");
} else if (score >= 80) {
  console.log("Great job! B grade! 👏");
} else if (score >= 70) {
  console.log("Good! C grade! 👍");
} else {
  console.log("Keep practicing! 💪");
}`},{label:"Real world example",code:`let weather = "sunny";

if (weather === "rainy") {
  console.log("Take an umbrella! ☔");
} else if (weather === "sunny") {
  console.log("Wear sunglasses! 😎");
} else if (weather === "snowy") {
  console.log("Wear a warm coat! 🧥");
} else {
  console.log("Check the weather! 🌤️");
}`}],tryIt:"Create an if-else that checks your age and prints different messages for different age ranges!"},{emoji:"🎮",title:"Switch Statement",subtitle:"Multiple choice selector",description:"Switch is like a multiple choice question! Instead of many if-else statements, switch lets you check one value against many options.",keyPoints:["switch checks one value against many cases","break stops the switch after a match","default runs if no cases match (like else)","Good when checking one variable against many values"],examples:[{label:"Switch statement",code:`let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of school week! 📚");
    break;
  case "Friday":
    console.log("Almost weekend! 🎉");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend! Time to play! 🎮");
    break;
  default:
    console.log("It's a regular day! 📅");
}`},{label:"Game menu example",code:`let choice = 2;

switch (choice) {
  case 1:
    console.log("Starting new game...");
    break;
  case 2:
    console.log("Loading saved game...");
    break;
  case 3:
    console.log("Opening settings...");
    break;
  case 4:
    console.log("Exiting game...");
    break;
  default:
    console.log("Invalid choice!");
}`}],tryIt:"Make a switch statement for different seasons and what activity to do in each!"},{emoji:"🔁",title:"Loops: for, while, do-while",subtitle:"Repeating code",description:'Loops let you repeat code without writing it many times! Like saying "jump 10 times" instead of saying "jump" 10 times separately!',keyPoints:["for loop - when you know how many times to repeat","while loop - repeats while condition is true","do-while - runs at least once, then checks condition","break stops the loop early","continue skips to next iteration"],examples:[{label:"For loop - counting",code:`// Count from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
// Output: Count: 1, Count: 2, Count: 3, Count: 4, Count: 5

// Countdown!
for (let i = 5; i >= 1; i--) {
  console.log(i + "...");
}
console.log("Blast off! 🚀");`},{label:"While loop",code:`// While loops check condition first
let lives = 3;

while (lives > 0) {
  console.log("You have " + lives + " lives left");
  lives--;
}
console.log("Game Over!");`},{label:"Do-while loop",code:`// Do-while runs at least once
let answer;

do {
  answer = prompt("What is 2 + 2?");
} while (answer !== "4");

console.log("Correct! 🎉");`},{label:"Break and continue",code:`// Break - stop the loop
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;  // Stop at 5
  }
  console.log(i);
}
// Prints: 1, 2, 3, 4

// Continue - skip to next iteration
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;  // Skip 3
  }
  console.log(i);
}
// Prints: 1, 2, 4, 5`}],tryIt:'Use a for loop to print "I love JavaScript!" 10 times!'},{emoji:"🎪",title:"For...in and For...of",subtitle:"Special loops for arrays and objects",description:"These are special loops! for...of loops through array items, and for...in loops through object properties. Like going through your backpack item by item!",keyPoints:["for...of - loops through array values","for...in - loops through object keys/properties","Much easier than counting with regular for loops"],examples:[{label:"For...of with arrays",code:`let fruits = ["🍎", "🍌", "🍊", "🍇"];

// Old way
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// New way - easier!
for (let fruit of fruits) {
  console.log(fruit);
}
// Prints each emoji`},{label:"For...in with objects",code:`let player = {
  name: "Alex",
  score: 100,
  level: 5
};

for (let key in player) {
  console.log(key + ": " + player[key]);
}
// Prints:
// name: Alex
// score: 100
// level: 5`}],tryIt:"Create an array of your favorite things and use for...of to print each one!"}]},{icon:"⚡",title:"MODULE 6: Functions",description:"Reusable blocks of code - like creating your own commands!",funFact:"Functions are like recipes! You write the recipe once, then you can cook it anytime by just calling its name!",topics:[{emoji:"🎯",title:"Function Basics",subtitle:"Creating your own commands",description:"Functions are named blocks of code that you can run anytime! Instead of writing the same code over and over, you write it once in a function and call it whenever you need it!",keyPoints:["Functions are reusable pieces of code","Parameters are like ingredients you give the function","Return sends a result back","Call the function by using its name with ()"],examples:[{label:"Basic function",code:`// Creating a function
function sayHello() {
  console.log("Hello! 👋");
}

// Using (calling) the function
sayHello();  // "Hello! 👋"
sayHello();  // "Hello! 👋"
sayHello();  // "Hello! 👋"`},{label:"Functions with parameters",code:`// Function with one parameter
function greet(name) {
  console.log("Hello, " + name + "! 🎉");
}

greet("Emma");   // "Hello, Emma! 🎉"
greet("Alex");   // "Hello, Alex! 🎉"

// Function with multiple parameters
function add(a, b) {
  return a + b;
}

let sum = add(5, 3);
console.log(sum);  // 8`},{label:"Return statement",code:`// Return sends value back
function multiply(x, y) {
  return x * y;
}

let result = multiply(4, 5);
console.log(result);  // 20

// Use returned value in other calculations
let total = multiply(3, 3) + 10;
console.log(total);  // 19`}],tryIt:'Create a function called favorite() that takes a thing and prints "My favorite is [thing]!"'},{emoji:"🏹",title:"Arrow Functions",subtitle:"Modern shorter syntax",description:"Arrow functions are a shorter, cooler way to write functions! They use => (looks like an arrow) and are perfect for quick, simple functions.",keyPoints:["Arrow functions use => syntax","Shorter and cleaner than regular functions","Great for simple operations","If one line, you can skip { } and return"],examples:[{label:"Arrow function syntax",code:`// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function - same thing!
const add = (a, b) => {
  return a + b;
};

// Even shorter! (one line, no return needed)
const add = (a, b) => a + b;

// One parameter? Skip the ()
const double = x => x * 2;
console.log(double(5));  // 10`},{label:"Real examples",code:`// Greeting
const greet = name => "Hello, " + name + "!";
console.log(greet("Sarah"));  // "Hello, Sarah!"

// Check if number is even
const isEven = num => num % 2 === 0;
console.log(isEven(4));   // true
console.log(isEven(7));   // false

// Multiple lines need { }
const describePet = (name, type) => {
  const message = name + " is a " + type;
  return message + "! 🐾";
};`}],tryIt:"Try converting your functions to arrow functions! They're shorter and look cooler!"},{emoji:"🎁",title:"Default Parameters & Rest",subtitle:"Advanced function features",description:"Default parameters give your function backup values if nothing is provided! Rest parameters let you accept unlimited arguments!",keyPoints:["Default parameters have fallback values","Rest parameters (...) collect all extra arguments","Rest makes arrays of remaining arguments"],examples:[{label:"Default parameters",code:`// With default value
function greet(name = "Friend") {
  console.log("Hello, " + name + "!");
}

greet("Alex");    // "Hello, Alex!"
greet();          // "Hello, Friend!" (uses default)

// Multiple defaults
const power = (base, exponent = 2) => base ** exponent;
console.log(power(5));     // 25 (5²)
console.log(power(5, 3));  // 125 (5³)`},{label:"Rest parameters",code:`// Collect all numbers into array
function addAll(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

console.log(addAll(1, 2, 3));        // 6
console.log(addAll(5, 10, 15, 20));  // 50
console.log(addAll(1));              // 1

// Combine with regular parameters
function introduce(greeting, ...names) {
  console.log(greeting + " " + names.join(" and "));
}
introduce("Hello", "Emma", "Alex", "Sarah");
// "Hello Emma and Alex and Sarah"`}],tryIt:"Create a function that multiplies any amount of numbers together using rest parameters!"},{emoji:"🔄",title:"Callbacks & Higher-Order Functions",subtitle:"Functions using other functions",description:"A callback is a function you pass to another function! Higher-order functions are functions that take other functions as parameters or return functions. Sounds confusing but it's super useful!",keyPoints:["Callback - a function passed as an argument","Higher-order function - takes or returns functions","Very powerful and used everywhere in JavaScript"],examples:[{label:"Basic callback",code:`// Function that takes another function
function doHomework(subject, callback) {
  console.log("Starting " + subject + " homework...");
  callback();
}

// Pass a function as argument
doHomework("Math", function() {
  console.log("Finished homework! 🎉");
});

// With arrow function
doHomework("Science", () => {
  console.log("Time to play! 🎮");
});`},{label:"Higher-order functions",code:`// Function that returns a function
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15

// Real world: array methods use callbacks!
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(num => {
  console.log(num * 2);
});`}],tryIt:"Callbacks are used in setTimeout, array methods, and event listeners - you'll use them all the time!"}]},{icon:"📝",title:"MODULE 7: Strings & String Methods",description:"Working with text and words!",funFact:'You can use emojis in strings! "Hello 🌍" is a perfectly valid JavaScript string!',topics:[{emoji:"✍️",title:"String Basics",subtitle:"Creating and using text",description:"Strings are text in JavaScript! You can use single quotes ' ', double quotes \" \", or backticks ` ` to create them. Backticks are special - they let you embed variables!",keyPoints:["Strings are text wrapped in quotes","Single and double quotes work the same","Backticks (` `) create template literals","Template literals let you embed ${variables}","Escape characters like \\n make new lines"],examples:[{label:"Different ways to create strings",code:`// Single quotes
let message1 = 'Hello!';

// Double quotes
let message2 = "Hello!";

// Template literals (backticks) - BEST!
let name = "Emma";
let age = 10;
let message3 = \`My name is \${name} and I'm \${age} years old!\`;
console.log(message3);
// "My name is Emma and I'm 10 years old!"`},{label:"Escape characters",code:`// New line
let poem = "Roses are red\\nViolets are blue";
console.log(poem);

// Tab
let data = "Name:\\tEmma\\nAge:\\t10";
console.log(data);

// Include quotes in string
let quote = "She said \\"Hello!\\"";
let quote2 = 'It\\'s a beautiful day!';`},{label:"String concatenation",code:`// Old way - with +
let firstName = "Emma";
let lastName = "Smith";
let fullName = firstName + " " + lastName;

// New way - template literals
let fullName = \`\${firstName} \${lastName}\`;

// Do math in template literals
let x = 5;
let y = 3;
console.log(\`\${x} + \${y} = \${x + y}\`);
// "5 + 3 = 8"`}],tryIt:"Use template literals to make a sentence about yourself with your name, age, and favorite hobby!"},{emoji:"🔧",title:"String Methods",subtitle:"Tools to manipulate text",description:"String methods are like special tools that let you change, search, and modify text! You can make text uppercase, find words, replace parts, and more!",keyPoints:[".length gives the number of characters",".toUpperCase() and .toLowerCase() change case",".slice() cuts out a piece of string",".replace() swaps text",".trim() removes extra spaces",".split() turns string into array"],examples:[{label:"Common string methods",code:`let text = "  Hello World!  ";

// Length
console.log(text.length);  // 16 (includes spaces!)

// Change case
console.log(text.toUpperCase());  // "  HELLO WORLD!  "
console.log(text.toLowerCase());  // "  hello world!  "

// Remove spaces from ends
console.log(text.trim());  // "Hello World!"

// Get a piece
let word = "JavaScript";
console.log(word.slice(0, 4));   // "Java"
console.log(word.slice(4));      // "Script"`},{label:"Searching and replacing",code:`let sentence = "I love cats. Cats are cute!";

// Find position
console.log(sentence.indexOf("cats"));  // 7
console.log(sentence.indexOf("dogs"));  // -1 (not found)

// Check if includes
console.log(sentence.includes("love"));  // true
console.log(sentence.includes("hate"));  // false

// Replace
let newSentence = sentence.replace("cats", "dogs");
console.log(newSentence);
// "I love dogs. Cats are cute!"

// Replace all
let newSentence = sentence.replaceAll("cats", "dogs");
// "I love dogs. dogs are cute!"`},{label:"Split and join",code:`// Split string into array
let sentence = "apple,banana,orange";
let fruits = sentence.split(",");
console.log(fruits);  // ["apple", "banana", "orange"]

// Split into letters
let word = "hello";
let letters = word.split("");
console.log(letters);  // ["h", "e", "l", "l", "o"]

// Split by spaces
let text = "I love JavaScript";
let words = text.split(" ");
console.log(words);  // ["I", "love", "JavaScript"]`}],tryIt:'Take your name and use .toUpperCase() then .split("") to make an array of uppercase letters!'}]},{icon:"📚",title:"MODULE 8: Arrays & Array Methods",description:"Lists of items - super powerful!",funFact:"Arrays can hold anything! Numbers, strings, other arrays, even functions! They're like magic boxes that can hold different types of things!",topics:[{emoji:"📋",title:"Array Basics",subtitle:"Creating and using lists",description:"Arrays are lists! Like a shopping list or a list of your friends. Each item has a position (index) starting from 0. Arrays are one of the most useful things in programming!",keyPoints:["Arrays store multiple values in one variable","Index starts at 0 (first item is [0])","Use [ ] brackets to create arrays","Can hold different types of data",".length tells you how many items"],examples:[{label:"Creating arrays",code:`// Array of numbers
let scores = [95, 87, 92, 100];

// Array of strings
let fruits = ["apple", "banana", "orange"];

// Mixed types (but usually avoid this)
let mixed = [42, "hello", true, null];

// Empty array
let empty = [];

// Access items by index (starts at 0!)
console.log(fruits[0]);  // "apple"
console.log(fruits[1]);  // "banana"
console.log(fruits[2]);  // "orange"`},{label:"Modifying arrays",code:`let colors = ["red", "blue", "green"];

// Change an item
colors[1] = "yellow";
console.log(colors);  // ["red", "yellow", "green"]

// Add to end
colors.push("purple");
console.log(colors);  // ["red", "yellow", "green", "purple"]

// Get array length
console.log(colors.length);  // 4

// Last item
let lastColor = colors[colors.length - 1];
console.log(lastColor);  // "purple"`}],tryIt:"Create an array of your 5 favorite things and print the first and last item!"},{emoji:"🛠️",title:"Basic Array Methods",subtitle:"Adding, removing, and changing items",description:"Array methods let you add, remove, and rearrange items! These are like special powers for your arrays!",keyPoints:["push() adds to end","pop() removes from end","unshift() adds to beginning","shift() removes from beginning","splice() can add/remove anywhere"],examples:[{label:"Push and pop",code:`let stack = [1, 2, 3];

// Add to end
stack.push(4);
console.log(stack);  // [1, 2, 3, 4]

stack.push(5, 6);
console.log(stack);  // [1, 2, 3, 4, 5, 6]

// Remove from end
let removed = stack.pop();
console.log(removed);  // 6
console.log(stack);    // [1, 2, 3, 4, 5]`},{label:"Shift and unshift",code:`let queue = ["second", "third"];

// Add to beginning
queue.unshift("first");
console.log(queue);  // ["first", "second", "third"]

// Remove from beginning
let removed = queue.shift();
console.log(removed);  // "first"
console.log(queue);    // ["second", "third"]`},{label:"Splice - the super method!",code:`let arr = ["a", "b", "c", "d", "e"];

// Remove 2 items starting at index 1
arr.splice(1, 2);
console.log(arr);  // ["a", "d", "e"]

// Insert items at index 1
arr = ["a", "b", "c"];
arr.splice(1, 0, "X", "Y");
console.log(arr);  // ["a", "X", "Y", "b", "c"]

// Replace items
arr = ["a", "b", "c"];
arr.splice(1, 1, "Z");
console.log(arr);  // ["a", "Z", "c"]`}],tryIt:"Create an array and practice adding items to the beginning and end!"},{emoji:"✨",title:"Advanced Array Methods",subtitle:"Map, filter, reduce - the power trio!",description:"These are the SUPER POWERFUL array methods! They let you transform, filter, and process arrays in amazing ways. Every JavaScript developer uses these ALL THE TIME!",keyPoints:["map() transforms each item","filter() keeps only items that pass a test","reduce() combines all items into one value","forEach() runs code for each item","find() finds first item matching condition"],examples:[{label:"map - transform each item",code:`let numbers = [1, 2, 3, 4, 5];

// Double each number
let doubled = numbers.map(num => num * 2);
console.log(doubled);  // [2, 4, 6, 8, 10]

// Convert to strings
let strings = numbers.map(num => "Number: " + num);
console.log(strings);
// ["Number: 1", "Number: 2", ...]

// Real example - add emojis
let items = ["apple", "banana", "orange"];
let withEmojis = items.map(fruit => fruit + " 🍎");`},{label:"filter - keep only some items",code:`let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Keep only even numbers
let evens = numbers.filter(num => num % 2 === 0);
console.log(evens);  // [2, 4, 6, 8, 10]

// Keep only numbers > 5
let big = numbers.filter(num => num > 5);
console.log(big);  // [6, 7, 8, 9, 10]

// Real example - filter long words
let words = ["cat", "elephant", "dog", "butterfly"];
let longWords = words.filter(word => word.length > 5);
console.log(longWords);  // ["elephant", "butterfly"]`},{label:"reduce - combine into one value",code:`let numbers = [1, 2, 3, 4, 5];

// Sum all numbers
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);  // 15

// Multiply all numbers
let product = numbers.reduce((result, num) => result * num, 1);
console.log(product);  // 120

// Count letters
let words = ["hi", "hello", "hey"];
let totalLetters = words.reduce((count, word) => {
  return count + word.length;
}, 0);
console.log(totalLetters);  // 10`},{label:"Other useful methods",code:`let numbers = [10, 20, 30, 40, 50];

// forEach - do something with each item
numbers.forEach(num => console.log(num * 2));

// find - get first match
let found = numbers.find(num => num > 25);
console.log(found);  // 30

// some - check if ANY match
let hasLarge = numbers.some(num => num > 45);
console.log(hasLarge);  // true

// every - check if ALL match
let allPositive = numbers.every(num => num > 0);
console.log(allPositive);  // true

// includes - check if contains value
console.log(numbers.includes(30));  // true`}],tryIt:"Try using map to double an array of numbers, then use filter to keep only numbers > 10!"}]},{icon:"🎨",title:"MODULE 9: Objects & OOP",description:"Organize data and create your own types!",funFact:"Objects are like real-life things! A car object can have properties (color, speed) and methods (drive, stop) just like a real car!",topics:[{emoji:"📦",title:"Object Basics",subtitle:"Storing related data together",description:"Objects let you group related data together! Instead of having separate variables for name, age, and color, you can put them all in one object. Like keeping all your info in one backpack!",keyPoints:["Objects store key-value pairs","Use { } to create objects",'Access with dot notation (obj.name) or brackets (obj["name"])',"Can store any type of data","Can have methods (functions inside objects)"],examples:[{label:"Creating objects",code:`// Create an object
let player = {
  name: "SuperKid",
  level: 5,
  health: 100,
  inventory: ["sword", "shield", "potion"]
};

// Access properties
console.log(player.name);   // "SuperKid"
console.log(player.level);  // 5

// Change properties
player.health = 90;
player.level = 6;

// Add new properties
player.score = 1000;`},{label:"Objects with methods",code:`let pet = {
  name: "Fluffy",
  type: "cat",
  age: 3,
  
  // Methods are functions inside objects
  speak: function() {
    console.log("Meow! 🐱");
  },
  
  // Shorter syntax
  celebrate() {
    console.log(this.name + " is happy! 🎉");
  }
};

pet.speak();      // "Meow! 🐱"
pet.celebrate();  // "Fluffy is happy! 🎉"`},{label:"Nested objects",code:`let student = {
  name: "Emma",
  age: 10,
  address: {
    street: "123 Main St",
    city: "Cooltown",
    zipCode: "12345"
  },
  grades: {
    math: 95,
    science: 88,
    english: 92
  }
};

// Access nested properties
console.log(student.address.city);  // "Cooltown"
console.log(student.grades.math);   // 95`}],tryIt:"Create an object about yourself with name, age, favorites (as nested object), and a method!"},{emoji:"🔑",title:"Object Methods",subtitle:"Working with object data",description:"JavaScript has built-in methods to work with objects! You can get all keys, all values, copy objects, and more!",keyPoints:["Object.keys() gets array of keys","Object.values() gets array of values","Object.entries() gets array of [key, value] pairs","Object.assign() copies/merges objects"],examples:[{label:"Object methods",code:`let scores = {
  math: 95,
  science: 88,
  english: 92
};

// Get all keys
let subjects = Object.keys(scores);
console.log(subjects);  // ["math", "science", "english"]

// Get all values
let grades = Object.values(scores);
console.log(grades);  // [95, 88, 92]

// Get key-value pairs
let entries = Object.entries(scores);
console.log(entries);
// [["math", 95], ["science", 88], ["english", 92]]

// Loop through object
for (let [subject, grade] of Object.entries(scores)) {
  console.log(\`\${subject}: \${grade}\`);
}`},{label:"Copying and merging",code:`let person = { name: "Alex", age: 10 };

// Copy object
let copy = Object.assign({}, person);
copy.age = 11;
console.log(person.age);  // 10 (original unchanged)
console.log(copy.age);    // 11

// Merge objects
let details = { city: "NYC", hobby: "coding" };
let combined = Object.assign({}, person, details);
console.log(combined);
// { name: "Alex", age: 10, city: "NYC", hobby: "coding" }

// Modern way - spread operator
let merged = { ...person, ...details };`}],tryIt:"Create an object and use Object.keys() and Object.values() to see what you get!"},{emoji:"🏗️",title:"Classes and OOP",subtitle:"Creating blueprints for objects",description:"Classes are like blueprints or cookie cutters! You create one class, then make many objects from it. This is called Object-Oriented Programming (OOP)!",keyPoints:["Classes are templates for creating objects","constructor sets up initial values","this refers to the current object","Can create many objects from one class","Inheritance lets classes share code"],examples:[{label:"Creating a class",code:`// Define a class
class Pet {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    this.happiness = 100;
  }
  
  speak() {
    console.log(\`\${this.name} says hello!\`);
  }
  
  play() {
    this.happiness += 10;
    console.log(\`\${this.name} is playing! 🎮\`);
  }
}

// Create objects from class
let cat = new Pet("Fluffy", "cat");
let dog = new Pet("Buddy", "dog");

cat.speak();  // "Fluffy says hello!"
dog.play();   // "Buddy is playing! 🎮"`},{label:"Inheritance",code:`// Parent class
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  eat() {
    console.log(\`\${this.name} is eating\`);
  }
}

// Child class inherits from Animal
class Dog extends Animal {
  constructor(name, breed) {
    super(name);  // Call parent constructor
    this.breed = breed;
  }
  
  bark() {
    console.log(\`\${this.name} says Woof! 🐕\`);
  }
}

let myDog = new Dog("Max", "Labrador");
myDog.eat();   // Inherited from Animal
myDog.bark();  // Own method`}],tryIt:"Create a Character class with health and attack properties, and methods for takeDamage() and heal()!"}]},{icon:"🔐",title:"MODULE 10: Scope & Closures",description:"Where variables live and how they remember things!",funFact:"Closures are like a backpack - functions can carry around variables from where they were created, even after leaving that place!",topics:[{emoji:"🌍",title:"Scope",subtitle:"Where variables can be used",description:'Scope is like the "area" where a variable exists. Some variables are available everywhere (global), some only in functions (function scope), some only in { } blocks (block scope)!',keyPoints:["Global scope - available everywhere","Function scope - only inside that function","Block scope - only inside { } with let/const","var is function-scoped, let/const are block-scoped"],examples:[{label:"Different scopes",code:`// Global scope - available everywhere
let globalVar = "I'm global!";

function test() {
  // Function scope
  let functionVar = "I'm in the function";
  
  console.log(globalVar);     // ✅ Works!
  console.log(functionVar);   // ✅ Works!
}

console.log(globalVar);     // ✅ Works!
console.log(functionVar);   // ❌ Error! Not in scope

// Block scope
if (true) {
  let blockVar = "I'm in a block";
  console.log(blockVar);  // ✅ Works!
}
console.log(blockVar);  // ❌ Error!`},{label:"let vs var",code:`// var is function-scoped
function testVar() {
  if (true) {
    var x = 10;
  }
  console.log(x);  // ✅ 10 (var ignores blocks!)
}

// let is block-scoped
function testLet() {
  if (true) {
    let y = 10;
  }
  console.log(y);  // ❌ Error!
}

// This is why we use let/const!`}],tryIt:"Try creating variables in different scopes and see where you can access them!"},{emoji:"🎒",title:"Closures",subtitle:"Functions that remember their surroundings",description:"A closure is when a function remembers variables from where it was created, even after that place is gone! It's like the function has a backpack with those variables!",keyPoints:["Closures let functions access outer variables",'Inner function "closes over" outer variables',"Variables stay alive as long as closure exists","Super useful for privacy and callbacks"],examples:[{label:"Basic closure",code:`function createCounter() {
  let count = 0;  // Private variable
  
  return function() {
    count++;
    return count;
  };
}

let counter = createCounter();
console.log(counter());  // 1
console.log(counter());  // 2
console.log(counter());  // 3

// count is trapped inside! Can't access directly
console.log(count);  // ❌ Error!`},{label:"Practical closure example",code:`function createPlayer(name) {
  let score = 0;  // Private!
  
  return {
    getName: function() {
      return name;
    },
    getScore: function() {
      return score;
    },
    addPoints: function(points) {
      score += points;
      console.log(\`\${name} now has \${score} points!\`);
    }
  };
}

let player1 = createPlayer("Emma");
player1.addPoints(10);  // "Emma now has 10 points!"
player1.addPoints(5);   // "Emma now has 15 points!"
console.log(player1.getScore());  // 15

// Can't cheat and change score directly!`}],tryIt:"Closures are like secret hiding places for variables! They're used in many real apps!"}]},{icon:"🌐",title:"MODULE 11: DOM Manipulation",description:"Control websites with JavaScript!",funFact:"DOM stands for Document Object Model - it's how JavaScript sees and controls web pages! Every HTML element becomes a JavaScript object you can change!",topics:[{emoji:"🎯",title:"Selecting Elements",subtitle:"Finding HTML elements to control",description:"Before you can change something on a webpage, you need to find it! JavaScript has several ways to select HTML elements.",keyPoints:["getElementById() - find by ID","querySelector() - find using CSS selector (MOST USEFUL!)","querySelectorAll() - find all matching elements","Returns null if element not found"],examples:[{label:"Selecting elements",code:`// By ID
let title = document.getElementById("main-title");

// By CSS selector (class)
let button = document.querySelector(".my-button");

// By tag name
let firstParagraph = document.querySelector("p");

// Get all matching elements
let allButtons = document.querySelectorAll("button");
let allDivs = document.querySelectorAll("div");

// Advanced selectors
let specialBtn = document.querySelector("#container .special-btn");`}],tryIt:'Open your browser console and try: document.querySelector("body") to select the page body!'},{emoji:"✨",title:"Changing Content & Style",subtitle:"Modify what's on the page",description:"Once you select an element, you can change its text, HTML, and styles! This is how you make pages interactive!",keyPoints:["innerHTML - change HTML content","textContent - change text only (safer)","style - change CSS styles","classList - add/remove CSS classes"],examples:[{label:"Changing content",code:`// Change text
let title = document.querySelector("h1");
title.textContent = "New Title!";

// Change HTML
let container = document.querySelector("#content");
container.innerHTML = "<p>Hello <strong>World</strong>!</p>";

// Change styles
let box = document.querySelector(".box");
box.style.backgroundColor = "blue";
box.style.color = "white";
box.style.padding = "20px";

// Add/remove classes
box.classList.add("highlight");
box.classList.remove("hidden");
box.classList.toggle("active");  // On/off switch`},{label:"Creating new elements",code:`// Create element
let newDiv = document.createElement("div");
newDiv.textContent = "I'm new!";
newDiv.className = "cool-div";

// Add to page
document.body.appendChild(newDiv);

// Create a button
let btn = document.createElement("button");
btn.textContent = "Click me!";
btn.onclick = () => alert("Hi!");
document.body.appendChild(btn);`}],tryIt:'Try changing the background color of your page: document.body.style.backgroundColor = "lightblue"'}]},{icon:"🎮",title:"MODULE 12: Events & Interactions",description:"Make things happen when users interact!",funFact:"Every time you click, type, or move your mouse on a website, JavaScript can detect it and respond! That's what makes websites interactive!",topics:[{emoji:"🖱️",title:"Event Handling",subtitle:"Responding to user actions",description:"Events are things that happen on a webpage - clicks, key presses, mouse movements! You can listen for events and run code when they happen!",keyPoints:["addEventListener() listens for events","Common events: click, mouseover, keydown","Event object has info about what happened","Can remove listeners with removeEventListener()"],examples:[{label:"Click events",code:`// Get button
let btn = document.querySelector("#myButton");

// Add click listener
btn.addEventListener("click", function() {
  alert("Button clicked! 🎉");
});

// With arrow function
btn.addEventListener("click", () => {
  console.log("Clicked!");
});

// With event object
btn.addEventListener("click", (event) => {
  console.log("Clicked at:", event.clientX, event.clientY);
});`},{label:"Different event types",code:`let input = document.querySelector("#myInput");
let box = document.querySelector(".box");

// Mouse events
box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "yellow";
});

box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "white";
});

// Keyboard events
input.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key);
});

// Form events
let form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();  // Stop form from submitting
  console.log("Form submitted!");
});`}],tryIt:"Add a click event to any button on a webpage using the browser console!"},{emoji:"🎪",title:"Event Bubbling",subtitle:"How events travel through the page",description:"When you click an element, the event bubbles up through its parents! Like dropping a stone in water - ripples spread outward. You can stop this with stopPropagation()!",keyPoints:["Events bubble up from child to parent","event.stopPropagation() stops bubbling","event.preventDefault() stops default action","event.target is what was clicked"],examples:[{label:"Event bubbling example",code:`// HTML: <div id="parent"><button id="child">Click</button></div>

let parent = document.querySelector("#parent");
let child = document.querySelector("#child");

parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", (e) => {
  console.log("Child clicked");
  // e.stopPropagation(); // Uncomment to stop bubble
});

// Clicking child triggers both events!
// Child clicked
// Parent clicked`}],tryIt:"Event bubbling is important for understanding how clicks travel through nested elements!"}]},{icon:"⏰",title:"MODULE 13: Async JavaScript",description:"Waiting and doing things later!",funFact:'JavaScript can do things "in the background" while continuing to run other code! This is called asynchronous programming!',topics:[{emoji:"⏲️",title:"setTimeout & setInterval",subtitle:"Delayed and repeated actions",description:"These functions let you run code after a delay or repeatedly! Perfect for animations, timers, and automatic updates!",keyPoints:["setTimeout() runs code once after delay","setInterval() runs code repeatedly","Time is in milliseconds (1000 = 1 second)","clearTimeout() and clearInterval() stop them"],examples:[{label:"Delayed actions",code:`// Run after 2 seconds
setTimeout(() => {
  console.log("2 seconds passed! ⏰");
}, 2000);

// Multiple delays
setTimeout(() => console.log("First!"), 1000);
setTimeout(() => console.log("Second!"), 2000);
setTimeout(() => console.log("Third!"), 3000);

// Save timeout to cancel it
let timeout = setTimeout(() => {
  console.log("This won't run!");
}, 5000);
clearTimeout(timeout);  // Canceled!`},{label:"Repeated actions",code:`// Run every second
let count = 0;
let interval = setInterval(() => {
  count++;
  console.log("Count:", count);
  
  if (count === 5) {
    clearInterval(interval);  // Stop after 5
    console.log("Done!");
  }
}, 1000);

// Countdown timer
let seconds = 10;
let countdown = setInterval(() => {
  console.log(seconds + "...");
  seconds--;
  
  if (seconds < 0) {
    clearInterval(countdown);
    console.log("Blast off! 🚀");
  }
}, 1000);`}],tryIt:"Create a countdown from 5 to 0 using setInterval!"},{emoji:"🎁",title:"Promises",subtitle:"Handling async operations",description:`Promises are like a "I promise to give you something later!" They're used for things that take time, like loading data. They can succeed (resolve) or fail (reject)!`,keyPoints:["Promises represent future values",".then() runs when promise succeeds",".catch() runs when promise fails",".finally() always runs at the end"],examples:[{label:"Basic promise",code:`// Create a promise
let myPromise = new Promise((resolve, reject) => {
  let success = true;
  
  setTimeout(() => {
    if (success) {
      resolve("Yay! It worked! 🎉");
    } else {
      reject("Oops! Something went wrong! ❌");
    }
  }, 2000);
});

// Use the promise
myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("All done!");
  });`},{label:"Chaining promises",code:`// Promises can be chained!
fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => {
    console.log("Got data:", data);
    return data.userId;
  })
  .then(userId => {
    console.log("User ID:", userId);
  })
  .catch(error => {
    console.log("Error:", error);
  });`}],tryIt:"Promises are super important for loading data from the internet!"},{emoji:"⚡",title:"Async/Await",subtitle:"Cleaner way to handle promises",description:"Async/await makes promises easier to read! Instead of .then() chains, you can write code that looks normal but still waits for things!",keyPoints:["async functions return promises","await pauses until promise resolves","Makes async code look synchronous","Use try/catch for errors"],examples:[{label:"Async/await syntax",code:`// Old way with promises
function getData() {
  fetch("https://api.example.com/data")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));
}

// New way with async/await
async function getData() {
  try {
    let response = await fetch("https://api.example.com/data");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}`},{label:"Practical example",code:`// Simulate loading user data
async function loadUser(userId) {
  try {
    console.log("Loading user...");
    
    // Wait for user data
    let response = await fetch(\`/api/users/\${userId}\`);
    let user = await response.json();
    
    console.log("User:", user.name);
    
    // Wait for user's posts
    let postsResponse = await fetch(\`/api/posts/\${userId}\`);
    let posts = await postsResponse.json();
    
    console.log("Posts:", posts.length);
    
    return { user, posts };
  } catch (error) {
    console.log("Failed to load user:", error);
  }
}

loadUser(123);`}],tryIt:"Async/await is the modern way to handle async code - much easier to read!"}]},{icon:"🌐",title:"MODULE 14: JSON & APIs",description:"Getting data from the internet!",funFact:"JSON is how computers talk to each other over the internet! It looks like JavaScript objects but it's actually text!",topics:[{emoji:"📋",title:"JSON",subtitle:"JavaScript Object Notation",description:"JSON is a way to store and send data as text. It looks just like JavaScript objects! You can convert objects to JSON and JSON to objects.",keyPoints:["JSON is text that looks like objects","JSON.stringify() converts object to text","JSON.parse() converts text to object","Used everywhere for sending data"],examples:[{label:"Working with JSON",code:`// JavaScript object
let player = {
  name: "Emma",
  level: 10,
  items: ["sword", "shield"]
};

// Convert to JSON (text)
let jsonString = JSON.stringify(player);
console.log(jsonString);
// '{"name":"Emma","level":10,"items":["sword","shield"]}'

// Convert JSON back to object
let jsonText = '{"name":"Alex","score":100}';
let playerData = JSON.parse(jsonText);
console.log(playerData.name);  // "Alex"
console.log(playerData.score); // 100`},{label:"Pretty JSON",code:`let data = {
  name: "Sarah",
  age: 10,
  hobbies: ["coding", "gaming", "reading"]
};

// Pretty print with indentation
let pretty = JSON.stringify(data, null, 2);
console.log(pretty);
/*
{
  "name": "Sarah",
  "age": 10,
  "hobbies": [
    "coding",
    "gaming",
    "reading"
  ]
}
*/`}],tryIt:"Try converting your own object to JSON and back!"},{emoji:"🚀",title:"Fetch API",subtitle:"Getting data from the internet",description:"The Fetch API lets you get data from websites and APIs! You can load information, images, and more without refreshing the page!",keyPoints:["fetch() gets data from URLs","Returns a promise","Use .json() to parse JSON response","Can GET data, POST data, etc."],examples:[{label:"Basic fetch",code:`// Get data from an API
async function getPokemon() {
  try {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
    let data = await response.json();
    
    console.log("Name:", data.name);
    console.log("Height:", data.height);
    console.log("Abilities:", data.abilities);
  } catch (error) {
    console.log("Error:", error);
  }
}

getPokemon();`},{label:"Posting data",code:`// Send data to server
async function createPost(title, content) {
  try {
    let response = await fetch("https://api.example.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title,
        content: content
      })
    });
    
    let result = await response.json();
    console.log("Created:", result);
  } catch (error) {
    console.log("Error:", error);
  }
}`}],tryIt:"Try fetching data from a free API like JSONPlaceholder or PokeAPI!"}]},{icon:"✨",title:"MODULE 15: Modern JavaScript",description:"Cool new features that make coding easier!",funFact:"Modern JavaScript has shortcuts that can turn 5 lines of code into 1 line! It's like having superpowers!",topics:[{emoji:"🎁",title:"Destructuring",subtitle:"Unpacking values easily",description:"Destructuring lets you extract values from arrays and objects quickly! It's like unpacking a box in one move!",keyPoints:["Array destructuring unpacks arrays","Object destructuring unpacks objects","Can set default values","Makes code shorter and cleaner"],examples:[{label:"Array destructuring",code:`// Old way
let colors = ["red", "green", "blue"];
let first = colors[0];
let second = colors[1];

// New way!
let [first, second, third] = colors;
console.log(first);   // "red"
console.log(second);  // "green"

// Skip items
let [first, , third] = colors;  // Skip second

// With default values
let [a, b, c, d = "yellow"] = colors;
console.log(d);  // "yellow"`},{label:"Object destructuring",code:`// Old way
let player = { name: "Emma", level: 10, health: 100 };
let name = player.name;
let level = player.level;

// New way!
let { name, level, health } = player;
console.log(name);   // "Emma"
console.log(level);  // 10

// Rename variables
let { name: playerName, level: playerLevel } = player;

// Default values
let { name, score = 0 } = player;
console.log(score);  // 0`}],tryIt:"Destructuring makes your code super clean! Use it whenever you can!"},{emoji:"🌟",title:"Spread & Rest Operators",subtitle:"The magical ... operator",description:"The ... operator can spread arrays/objects apart OR gather items together! It's called spread when expanding, and rest when collecting!",keyPoints:["Spread (...) expands arrays/objects","Rest (...) collects into array","Super useful for copying and merging","Same syntax, different uses!"],examples:[{label:"Spread operator",code:`// Spread arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];
console.log(combined);  // [1, 2, 3, 4, 5, 6]

// Copy array
let original = [1, 2, 3];
let copy = [...original];

// Spread in function calls
let numbers = [5, 10, 15];
console.log(Math.max(...numbers));  // 15

// Spread objects
let person = { name: "Alex", age: 10 };
let details = { ...person, city: "NYC" };
console.log(details);
// { name: "Alex", age: 10, city: "NYC" }`},{label:"Rest operator",code:`// Rest in function parameters
function addAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(addAll(1, 2, 3, 4));  // 10

// Rest in destructuring
let [first, ...rest] = [1, 2, 3, 4, 5];
console.log(first);  // 1
console.log(rest);   // [2, 3, 4, 5]

// Object rest
let { name, ...otherInfo } = {
  name: "Emma",
  age: 10,
  city: "NYC"
};
console.log(otherInfo);  // { age: 10, city: "NYC" }`}],tryIt:"The ... operator is super powerful! Practice using it for copying and merging!"},{emoji:"🔗",title:"Optional Chaining & Nullish Coalescing",subtitle:"Safe navigation through objects",description:"These operators help you safely access nested properties and provide default values! They prevent errors when something is undefined or null!",keyPoints:["?. (optional chaining) safely accesses properties","?? (nullish coalescing) provides defaults",'Prevents "Cannot read property of undefined" errors',"Makes code safer and cleaner"],examples:[{label:"Optional chaining",code:`let user = {
  name: "Emma",
  address: {
    city: "NYC"
  }
};

// Old way - might error
// console.log(user.location.city);  // ERROR!

// New way - safe
console.log(user.location?.city);  // undefined (no error!)
console.log(user.address?.city);   // "NYC"

// Works with arrays and functions
let users = null;
console.log(users?.[0]);  // undefined
console.log(users?.length);  // undefined

let obj = { doSomething: null };
obj.doSomething?.();  // Safe - won't error`},{label:"Nullish coalescing",code:`// ?? provides default for null/undefined only
let value1 = null ?? "default";
console.log(value1);  // "default"

let value2 = 0 ?? "default";
console.log(value2);  // 0 (not "default"!)

// Difference from ||
console.log(0 || "default");   // "default"
console.log(0 ?? "default");   // 0

console.log("" || "default");  // "default"
console.log("" ?? "default");  // ""

// Great for config values
let config = {
  timeout: 0
};
let timeout = config.timeout ?? 5000;
console.log(timeout);  // 0 (correct!)`}],tryIt:"These operators make your code much safer! Use them when accessing nested properties!"}]},{icon:"⭐",title:"MODULE 16: Best Practices",description:"Write better, cleaner code!",funFact:"Good code is like a good story - easy to read and understand! Other programmers (and future you) will thank you!",topics:[{emoji:"🎯",title:"Coding Best Practices",subtitle:"Writing clean, professional code",description:"Following best practices makes your code easier to read, debug, and maintain! It's like keeping your room organized - it helps you find things faster!",keyPoints:["Use meaningful variable names","Keep functions small and focused","Add comments for complex code","Use const by default, let when needed","Avoid global variables","Use === instead of =="],examples:[{label:"Good naming",code:`// ❌ Bad
let x = 10;
let d = new Date();
function f(a, b) { return a + b; }

// ✅ Good
let playerScore = 10;
let currentDate = new Date();
function calculateTotal(price, tax) {
  return price + tax;
}`},{label:"Clean functions",code:`// ❌ Bad - does too much
function handleUser(user) {
  validateUser(user);
  saveUser(user);
  sendEmail(user);
  updateUI(user);
  logActivity(user);
}

// ✅ Good - small and focused
function processNewUser(user) {
  if (!isValidUser(user)) return false;
  
  saveUserToDatabase(user);
  sendWelcomeEmail(user);
  updateUserInterface(user);
  
  return true;
}`},{label:"Helpful comments",code:`// ❌ Bad comments
let x = x + 1;  // Add 1 to x

// ✅ Good comments
// Calculate user's age in days for the birthday reminder system
let ageInDays = (currentDate - birthDate) / (1000 * 60 * 60 * 24);

// ✅ Comment complex logic
// Use binary search for better performance on large sorted arrays
function findItem(arr, target) {
  // ... complex code ...
}`}],tryIt:'Always think: "Will I understand this code in 6 months?" If not, make it clearer!'},{emoji:"🛡️",title:"Common Mistakes to Avoid",subtitle:"Learn from common errors",description:"Everyone makes mistakes! Here are the most common ones in JavaScript and how to avoid them!",keyPoints:["Forgetting to use let/const (creates globals)","Using == instead of ===","Not handling async errors","Mutating arrays/objects accidentally","Not checking for null/undefined"],examples:[{label:"Common mistakes",code:`// ❌ Mistake 1: Forgetting let/const
function bad() {
  count = 10;  // Global variable!
}

// ✅ Fix
function good() {
  let count = 10;  // Local variable
}

// ❌ Mistake 2: Using ==
console.log(5 == "5");   // true (weird!)
console.log(0 == false); // true (weird!)

// ✅ Fix: Use ===
console.log(5 === "5");   // false (correct!)
console.log(0 === false); // false (correct!)

// ❌ Mistake 3: Not handling errors
async function loadData() {
  let data = await fetch("/api/data");  // Might fail!
}

// ✅ Fix
async function loadData() {
  try {
    let data = await fetch("/api/data");
  } catch (error) {
    console.error("Failed to load:", error);
  }
}`}],tryIt:"Learning from mistakes makes you a better programmer! Don't be afraid to make them!"}]},{icon:"💼",title:"MODULE 17: Interview Questions",description:"Common questions and concepts!",funFact:"Understanding these concepts will make you a JavaScript expert! Practice them and you'll ace any interview!",topics:[{emoji:"🎓",title:"Important Concepts",subtitle:"Master these key ideas",description:"These are the most important JavaScript concepts that every developer should understand deeply!",keyPoints:["Hoisting - variable/function declarations move to top","this - refers to context of function call","Event loop - how async code works","Closures - functions remember their scope","== vs === - loose vs strict equality"],examples:[{label:"Hoisting",code:`// Variables are hoisted but not initialized
console.log(x);  // undefined (not error!)
var x = 5;

// Same as:
var x;
console.log(x);
x = 5;

// let/const are hoisted but in "temporal dead zone"
console.log(y);  // ERROR!
let y = 10;

// Functions are fully hoisted
sayHi();  // Works!
function sayHi() {
  console.log("Hi!");
}`},{label:"this keyword",code:`// this in regular function
function regularFunction() {
  console.log(this);  // window/global object
}

// this in object method
let obj = {
  name: "Emma",
  greet: function() {
    console.log(this.name);  // "Emma"
  }
};

// this in arrow function (lexical this)
let obj2 = {
  name: "Alex",
  greet: () => {
    console.log(this.name);  // undefined
  }
};`},{label:"== vs ===",code:`// == does type conversion
console.log(5 == "5");      // true
console.log(0 == false);    // true
console.log(null == undefined);  // true

// === checks type AND value
console.log(5 === "5");     // false
console.log(0 === false);   // false
console.log(null === undefined);  // false

// Always use === for safety!`}],tryIt:"These concepts are asked in almost every JavaScript interview! Practice explaining them!"}]}];function vf(){const[k,T]=Pt.useState(0),[m,U]=Pt.useState(!0);return S.jsx("div",{className:m?"dark":"",children:S.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 transition-colors duration-300",children:[S.jsx("header",{className:"sticky top-0 z-50 backdrop-blur-lg bg-white/10 dark:bg-black/20 border-b border-white/10",children:S.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-3",children:[S.jsx("div",{className:"bg-gradient-to-br from-yellow-400 to-orange-500 p-2 rounded-xl",children:S.jsx(Qd,{className:"w-6 h-6 text-white"})}),S.jsxs("div",{children:[S.jsxs("h1",{className:"text-white flex items-center gap-2",children:["JavaScript for Kids",S.jsx(cf,{className:"w-5 h-5 text-yellow-400"})]}),S.jsx("p",{className:"text-xs text-purple-300",children:"Learn coding like a superhero! 🚀"})]})]}),S.jsx(yf,{darkMode:m,setDarkMode:U})]})}),S.jsxs("div",{className:"flex max-w-7xl mx-auto",children:[S.jsx(pf,{modules:zu,activeModule:k,setActiveModule:T}),S.jsx("main",{className:"flex-1 p-6 overflow-y-auto",children:S.jsx(gf,{module:zu[k]})})]})]})})}Hd.createRoot(document.getElementById("root")).render(S.jsx(vf,{}));
