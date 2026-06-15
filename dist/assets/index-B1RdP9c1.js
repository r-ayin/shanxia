var Gy=Object.defineProperty;var Wy=(o,e,t)=>e in o?Gy(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var ur=(o,e,t)=>Wy(o,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function P0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var nd={exports:{}},Ha={},id={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q_;function Xy(){if(q_)return dt;q_=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),_=Symbol.iterator;function g(z){return z===null||typeof z!="object"?null:(z=_&&z[_]||z["@@iterator"],typeof z=="function"?z:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function y(z,se,Le){this.props=z,this.context=se,this.refs=M,this.updater=Le||S}y.prototype.isReactComponent={},y.prototype.setState=function(z,se){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,se,"setState")},y.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function v(){}v.prototype=y.prototype;function D(z,se,Le){this.props=z,this.context=se,this.refs=M,this.updater=Le||S}var P=D.prototype=new v;P.constructor=D,E(P,y.prototype),P.isPureReactComponent=!0;var C=Array.isArray,N=Object.prototype.hasOwnProperty,U={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};function k(z,se,Le){var Q,de={},Ee=null,xe=null;if(se!=null)for(Q in se.ref!==void 0&&(xe=se.ref),se.key!==void 0&&(Ee=""+se.key),se)N.call(se,Q)&&!L.hasOwnProperty(Q)&&(de[Q]=se[Q]);var we=arguments.length-2;if(we===1)de.children=Le;else if(1<we){for(var Ue=Array(we),Je=0;Je<we;Je++)Ue[Je]=arguments[Je+2];de.children=Ue}if(z&&z.defaultProps)for(Q in we=z.defaultProps,we)de[Q]===void 0&&(de[Q]=we[Q]);return{$$typeof:o,type:z,key:Ee,ref:xe,props:de,_owner:U.current}}function w(z,se){return{$$typeof:o,type:z.type,key:se,ref:z.ref,props:z.props,_owner:z._owner}}function A(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function B(z){var se={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Le){return se[Le]})}var K=/\/+/g;function $(z,se){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):se.toString(36)}function re(z,se,Le,Q,de){var Ee=typeof z;(Ee==="undefined"||Ee==="boolean")&&(z=null);var xe=!1;if(z===null)xe=!0;else switch(Ee){case"string":case"number":xe=!0;break;case"object":switch(z.$$typeof){case o:case e:xe=!0}}if(xe)return xe=z,de=de(xe),z=Q===""?"."+$(xe,0):Q,C(de)?(Le="",z!=null&&(Le=z.replace(K,"$&/")+"/"),re(de,se,Le,"",function(Je){return Je})):de!=null&&(A(de)&&(de=w(de,Le+(!de.key||xe&&xe.key===de.key?"":(""+de.key).replace(K,"$&/")+"/")+z)),se.push(de)),1;if(xe=0,Q=Q===""?".":Q+":",C(z))for(var we=0;we<z.length;we++){Ee=z[we];var Ue=Q+$(Ee,we);xe+=re(Ee,se,Le,Ue,de)}else if(Ue=g(z),typeof Ue=="function")for(z=Ue.call(z),we=0;!(Ee=z.next()).done;)Ee=Ee.value,Ue=Q+$(Ee,we++),xe+=re(Ee,se,Le,Ue,de);else if(Ee==="object")throw se=String(z),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return xe}function ce(z,se,Le){if(z==null)return z;var Q=[],de=0;return re(z,Q,"","",function(Ee){return se.call(Le,Ee,de++)}),Q}function ie(z){if(z._status===-1){var se=z._result;se=se(),se.then(function(Le){(z._status===0||z._status===-1)&&(z._status=1,z._result=Le)},function(Le){(z._status===0||z._status===-1)&&(z._status=2,z._result=Le)}),z._status===-1&&(z._status=0,z._result=se)}if(z._status===1)return z._result.default;throw z._result}var V={current:null},F={transition:null},J={ReactCurrentDispatcher:V,ReactCurrentBatchConfig:F,ReactCurrentOwner:U};function ne(){throw Error("act(...) is not supported in production builds of React.")}return dt.Children={map:ce,forEach:function(z,se,Le){ce(z,function(){se.apply(this,arguments)},Le)},count:function(z){var se=0;return ce(z,function(){se++}),se},toArray:function(z){return ce(z,function(se){return se})||[]},only:function(z){if(!A(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},dt.Component=y,dt.Fragment=t,dt.Profiler=s,dt.PureComponent=D,dt.StrictMode=i,dt.Suspense=d,dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,dt.act=ne,dt.cloneElement=function(z,se,Le){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var Q=E({},z.props),de=z.key,Ee=z.ref,xe=z._owner;if(se!=null){if(se.ref!==void 0&&(Ee=se.ref,xe=U.current),se.key!==void 0&&(de=""+se.key),z.type&&z.type.defaultProps)var we=z.type.defaultProps;for(Ue in se)N.call(se,Ue)&&!L.hasOwnProperty(Ue)&&(Q[Ue]=se[Ue]===void 0&&we!==void 0?we[Ue]:se[Ue])}var Ue=arguments.length-2;if(Ue===1)Q.children=Le;else if(1<Ue){we=Array(Ue);for(var Je=0;Je<Ue;Je++)we[Je]=arguments[Je+2];Q.children=we}return{$$typeof:o,type:z.type,key:de,ref:Ee,props:Q,_owner:xe}},dt.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:a,_context:z},z.Consumer=z},dt.createElement=k,dt.createFactory=function(z){var se=k.bind(null,z);return se.type=z,se},dt.createRef=function(){return{current:null}},dt.forwardRef=function(z){return{$$typeof:c,render:z}},dt.isValidElement=A,dt.lazy=function(z){return{$$typeof:p,_payload:{_status:-1,_result:z},_init:ie}},dt.memo=function(z,se){return{$$typeof:h,type:z,compare:se===void 0?null:se}},dt.startTransition=function(z){var se=F.transition;F.transition={};try{z()}finally{F.transition=se}},dt.unstable_act=ne,dt.useCallback=function(z,se){return V.current.useCallback(z,se)},dt.useContext=function(z){return V.current.useContext(z)},dt.useDebugValue=function(){},dt.useDeferredValue=function(z){return V.current.useDeferredValue(z)},dt.useEffect=function(z,se){return V.current.useEffect(z,se)},dt.useId=function(){return V.current.useId()},dt.useImperativeHandle=function(z,se,Le){return V.current.useImperativeHandle(z,se,Le)},dt.useInsertionEffect=function(z,se){return V.current.useInsertionEffect(z,se)},dt.useLayoutEffect=function(z,se){return V.current.useLayoutEffect(z,se)},dt.useMemo=function(z,se){return V.current.useMemo(z,se)},dt.useReducer=function(z,se,Le){return V.current.useReducer(z,se,Le)},dt.useRef=function(z){return V.current.useRef(z)},dt.useState=function(z){return V.current.useState(z)},dt.useSyncExternalStore=function(z,se,Le){return V.current.useSyncExternalStore(z,se,Le)},dt.useTransition=function(){return V.current.useTransition()},dt.version="18.3.1",dt}var $_;function Kh(){return $_||($_=1,id.exports=Xy()),id.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function jy(){if(K_)return Ha;K_=1;var o=Kh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,h){var p,_={},g=null,S=null;h!==void 0&&(g=""+h),d.key!==void 0&&(g=""+d.key),d.ref!==void 0&&(S=d.ref);for(p in d)i.call(d,p)&&!a.hasOwnProperty(p)&&(_[p]=d[p]);if(c&&c.defaultProps)for(p in d=c.defaultProps,d)_[p]===void 0&&(_[p]=d[p]);return{$$typeof:e,type:c,key:g,ref:S,props:_,_owner:s.current}}return Ha.Fragment=t,Ha.jsx=u,Ha.jsxs=u,Ha}var Z_;function Yy(){return Z_||(Z_=1,nd.exports=jy()),nd.exports}var j=Yy(),qe=Kh();const qy=P0(qe);var Tu={},rd={exports:{}},Wn={},sd={exports:{}},od={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function $y(){return Q_||(Q_=1,(function(o){function e(F,J){var ne=F.length;F.push(J);e:for(;0<ne;){var z=ne-1>>>1,se=F[z];if(0<s(se,J))F[z]=J,F[ne]=se,ne=z;else break e}}function t(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var J=F[0],ne=F.pop();if(ne!==J){F[0]=ne;e:for(var z=0,se=F.length,Le=se>>>1;z<Le;){var Q=2*(z+1)-1,de=F[Q],Ee=Q+1,xe=F[Ee];if(0>s(de,ne))Ee<se&&0>s(xe,de)?(F[z]=xe,F[Ee]=ne,z=Ee):(F[z]=de,F[Q]=ne,z=Q);else if(Ee<se&&0>s(xe,ne))F[z]=xe,F[Ee]=ne,z=Ee;else break e}}return J}function s(F,J){var ne=F.sortIndex-J.sortIndex;return ne!==0?ne:F.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var u=Date,c=u.now();o.unstable_now=function(){return u.now()-c}}var d=[],h=[],p=1,_=null,g=3,S=!1,E=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(F){for(var J=t(h);J!==null;){if(J.callback===null)i(h);else if(J.startTime<=F)i(h),J.sortIndex=J.expirationTime,e(d,J);else break;J=t(h)}}function C(F){if(M=!1,P(F),!E)if(t(d)!==null)E=!0,ie(N);else{var J=t(h);J!==null&&V(C,J.startTime-F)}}function N(F,J){E=!1,M&&(M=!1,v(k),k=-1),S=!0;var ne=g;try{for(P(J),_=t(d);_!==null&&(!(_.expirationTime>J)||F&&!B());){var z=_.callback;if(typeof z=="function"){_.callback=null,g=_.priorityLevel;var se=z(_.expirationTime<=J);J=o.unstable_now(),typeof se=="function"?_.callback=se:_===t(d)&&i(d),P(J)}else i(d);_=t(d)}if(_!==null)var Le=!0;else{var Q=t(h);Q!==null&&V(C,Q.startTime-J),Le=!1}return Le}finally{_=null,g=ne,S=!1}}var U=!1,L=null,k=-1,w=5,A=-1;function B(){return!(o.unstable_now()-A<w)}function K(){if(L!==null){var F=o.unstable_now();A=F;var J=!0;try{J=L(!0,F)}finally{J?$():(U=!1,L=null)}}else U=!1}var $;if(typeof D=="function")$=function(){D(K)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ce=re.port2;re.port1.onmessage=K,$=function(){ce.postMessage(null)}}else $=function(){y(K,0)};function ie(F){L=F,U||(U=!0,$())}function V(F,J){k=y(function(){F(o.unstable_now())},J)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(F){F.callback=null},o.unstable_continueExecution=function(){E||S||(E=!0,ie(N))},o.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<F?Math.floor(1e3/F):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_getFirstCallbackNode=function(){return t(d)},o.unstable_next=function(F){switch(g){case 1:case 2:case 3:var J=3;break;default:J=g}var ne=g;g=J;try{return F()}finally{g=ne}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(F,J){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var ne=g;g=F;try{return J()}finally{g=ne}},o.unstable_scheduleCallback=function(F,J,ne){var z=o.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?z+ne:z):ne=z,F){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=ne+se,F={id:p++,callback:J,priorityLevel:F,startTime:ne,expirationTime:se,sortIndex:-1},ne>z?(F.sortIndex=ne,e(h,F),t(d)===null&&F===t(h)&&(M?(v(k),k=-1):M=!0,V(C,ne-z))):(F.sortIndex=se,e(d,F),E||S||(E=!0,ie(N))),F},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(F){var J=g;return function(){var ne=g;g=J;try{return F.apply(this,arguments)}finally{g=ne}}}})(od)),od}var J_;function Ky(){return J_||(J_=1,sd.exports=$y()),sd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eg;function Zy(){if(eg)return Wn;eg=1;var o=Kh(),e=Ky();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function a(n,r){u(n,r),u(n+"Capture",r)}function u(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},_={};function g(n){return d.call(_,n)?!0:d.call(p,n)?!1:h.test(n)?_[n]=!0:(p[n]=!0,!1)}function S(n,r,l,f){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,r,l,f){if(r===null||typeof r>"u"||S(n,r,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function M(n,r,l,f,m,x,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=x,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];y[r]=new M(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(v,D);y[r]=new M(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(v,D);y[r]=new M(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(v,D);y[r]=new M(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,r,l,f){var m=y.hasOwnProperty(r)?y[r]:null;(m!==null?m.type!==0:f||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(E(r,l,m,f)&&(l=null),f||m===null?g(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(r=m.attributeName,f=m.attributeNamespace,l===null?n.removeAttribute(r):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?n.setAttributeNS(f,r,l):n.setAttribute(r,l))))}var C=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),U=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),B=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),V=Symbol.for("react.offscreen"),F=Symbol.iterator;function J(n){return n===null||typeof n!="object"?null:(n=F&&n[F]||n["@@iterator"],typeof n=="function"?n:null)}var ne=Object.assign,z;function se(n){if(z===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);z=r&&r[1]||""}return`
`+z+n}var Le=!1;function Q(n,r){if(!n||Le)return"";Le=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(oe){var f=oe}Reflect.construct(n,[],r)}else{try{r.call()}catch(oe){f=oe}n.call(r.prototype)}else{try{throw Error()}catch(oe){f=oe}n()}}catch(oe){if(oe&&f&&typeof oe.stack=="string"){for(var m=oe.stack.split(`
`),x=f.stack.split(`
`),T=m.length-1,O=x.length-1;1<=T&&0<=O&&m[T]!==x[O];)O--;for(;1<=T&&0<=O;T--,O--)if(m[T]!==x[O]){if(T!==1||O!==1)do if(T--,O--,0>O||m[T]!==x[O]){var H=`
`+m[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=O);break}}}finally{Le=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?se(n):""}function de(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=Q(n.type,!1),n;case 11:return n=Q(n.type.render,!1),n;case 1:return n=Q(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case L:return"Fragment";case U:return"Portal";case w:return"Profiler";case k:return"StrictMode";case $:return"Suspense";case re:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case K:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ce:return r=n.displayName||null,r!==null?r:Ee(n.type)||"Memo";case ie:r=n._payload,n=n._init;try{return Ee(n(r))}catch{}}return null}function xe(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(r);case 8:return r===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function we(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Je(n){var r=Ue(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),f=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,x=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(T){f=""+T,x.call(this,T)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(T){f=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Pt(n){n._valueTracker||(n._valueTracker=Je(n))}function mt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),f="";return n&&(f=Ue(n)?n.checked?"true":"false":n.value),n=f,n!==l?(r.setValue(n),!0):!1}function Ut(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function G(n,r){var l=r.checked;return ne({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function bn(n,r){var l=r.defaultValue==null?"":r.defaultValue,f=r.checked!=null?r.checked:r.defaultChecked;l=we(r.value!=null?r.value:l),n._wrapperState={initialChecked:f,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function ht(n,r){r=r.checked,r!=null&&P(n,"checked",r,!1)}function ct(n,r){ht(n,r);var l=we(r.value),f=r.type;if(l!=null)f==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Rt(n,r.type,l):r.hasOwnProperty("defaultValue")&&Rt(n,r.type,we(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Ye(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var f=r.type;if(!(f!=="submit"&&f!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Rt(n,r,l){(r!=="number"||Ut(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Xe=Array.isArray;function I(n,r,l,f){if(n=n.options,r){r={};for(var m=0;m<l.length;m++)r["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=r.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&f&&(n[l].defaultSelected=!0)}else{for(l=""+we(l),r=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,f&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function R(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ne({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Xe(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:we(l)}}function me(n,r){var l=we(r.value),f=we(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),f!=null&&(n.defaultValue=""+f)}function ge(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function he(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?he(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ae,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,f,m){MSApp.execUnsafeLocalFunction(function(){return n(r,l,f,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Ae.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function ut(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){ze.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Me[r]=Me[n]})});function Ke(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Me.hasOwnProperty(n)&&Me[n]?(""+r).trim():r+"px"}function et(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=Ke(l,r[l],f);l==="float"&&(l="cssFloat"),f?n.setProperty(l,m):n[l]=m}}var Be=ne({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(n,r){if(r){if(Be[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function rt(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var At=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ce=null,fe=null,pe=null;function De(n){if(n=Ca(n)){if(typeof Ce!="function")throw Error(t(280));var r=n.stateNode;r&&(r=zl(r),Ce(n.stateNode,n.type,r))}}function be(n){fe?pe?pe.push(n):pe=[n]:fe=n}function st(){if(fe){var n=fe,r=pe;if(pe=fe=null,De(n),r)for(n=0;n<r.length;n++)De(r[n])}}function Ot(n,r){return n(r)}function on(){}var yt=!1;function kn(n,r,l){if(yt)return n(r,l);yt=!0;try{return Ot(n,r,l)}finally{yt=!1,(fe!==null||pe!==null)&&(on(),st())}}function Dn(n,r){var l=n.stateNode;if(l===null)return null;var f=zl(l);if(f===null)return null;l=f[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var eo=!1;if(c)try{var Rr={};Object.defineProperty(Rr,"passive",{get:function(){eo=!0}}),window.addEventListener("test",Rr,Rr),window.removeEventListener("test",Rr,Rr)}catch{eo=!1}function Ji(n,r,l,f,m,x,T,O,H){var oe=Array.prototype.slice.call(arguments,3);try{r.apply(l,oe)}catch(ve){this.onError(ve)}}var er=!1,ps=null,ms=!1,Pr=null,vl={onError:function(n){er=!0,ps=n}};function to(n,r,l,f,m,x,T,O,H){er=!1,ps=null,Ji.apply(vl,arguments)}function xl(n,r,l,f,m,x,T,O,H){if(to.apply(this,arguments),er){if(er){var oe=ps;er=!1,ps=null}else throw Error(t(198));ms||(ms=!0,Pr=oe)}}function Hi(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function yl(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Sl(n){if(Hi(n)!==n)throw Error(t(188))}function Tc(n){var r=n.alternate;if(!r){if(r=Hi(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,f=r;;){var m=l.return;if(m===null)break;var x=m.alternate;if(x===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===x.child){for(x=m.child;x;){if(x===l)return Sl(m),n;if(x===f)return Sl(m),r;x=x.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=x;else{for(var T=!1,O=m.child;O;){if(O===l){T=!0,l=m,f=x;break}if(O===f){T=!0,f=m,l=x;break}O=O.sibling}if(!T){for(O=x.child;O;){if(O===l){T=!0,l=x,f=m;break}if(O===f){T=!0,f=x,l=m;break}O=O.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function Ml(n){return n=Tc(n),n!==null?El(n):null}function El(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=El(n);if(r!==null)return r;n=n.sibling}return null}var b=e.unstable_scheduleCallback,q=e.unstable_cancelCallback,ae=e.unstable_shouldYield,le=e.unstable_requestPaint,W=e.unstable_now,Se=e.unstable_getCurrentPriorityLevel,Re=e.unstable_ImmediatePriority,Ie=e.unstable_UserBlockingPriority,Oe=e.unstable_NormalPriority,tt=e.unstable_LowPriority,nt=e.unstable_IdlePriority,je=null,ot=null;function Mt(n){if(ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(je,n,void 0,(n.current.flags&128)===128)}catch{}}var Et=Math.clz32?Math.clz32:$e,Bt=Math.log,xt=Math.LN2;function $e(n){return n>>>=0,n===0?32:31-(Bt(n)/xt|0)|0}var qt=64,_t=4194304;function _n(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ri(n,r){var l=n.pendingLanes;if(l===0)return 0;var f=0,m=n.suspendedLanes,x=n.pingedLanes,T=l&268435455;if(T!==0){var O=T&~m;O!==0?f=_n(O):(x&=T,x!==0&&(f=_n(x)))}else T=l&~m,T!==0?f=_n(T):x!==0&&(f=_n(x));if(f===0)return 0;if(r!==0&&r!==f&&(r&m)===0&&(m=f&-f,x=r&-r,m>=x||m===16&&(x&4194240)!==0))return r;if((f&4)!==0&&(f|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=f;0<r;)l=31-Et(r),m=1<<l,f|=n[l],r&=~m;return f}function Ln(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _s(n,r){for(var l=n.suspendedLanes,f=n.pingedLanes,m=n.expirationTimes,x=n.pendingLanes;0<x;){var T=31-Et(x),O=1<<T,H=m[T];H===-1?((O&l)===0||(O&f)!==0)&&(m[T]=Ln(O,r)):H<=r&&(n.expiredLanes|=O),x&=~O}}function bt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Nn(){var n=qt;return qt<<=1,(qt&4194240)===0&&(qt=64),n}function yn(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function Zt(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-Et(r),n[r]=l}function Sn(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-Et(l),x=1<<m;r[m]=0,f[m]=-1,n[m]=-1,l&=~x}}function gs(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var f=31-Et(l),m=1<<f;m&r|n[f]&r&&(n[f]|=r),l&=~m}}var pt=0;function Ap(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Cp,wc,Rp,Pp,bp,Ac=!1,Tl=[],br=null,Dr=null,Lr=null,fa=new Map,da=new Map,Nr=[],fx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dp(n,r){switch(n){case"focusin":case"focusout":br=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Lr=null;break;case"pointerover":case"pointerout":fa.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":da.delete(r.pointerId)}}function ha(n,r,l,f,m,x){return n===null||n.nativeEvent!==x?(n={blockedOn:r,domEventName:l,eventSystemFlags:f,nativeEvent:x,targetContainers:[m]},r!==null&&(r=Ca(r),r!==null&&wc(r)),n):(n.eventSystemFlags|=f,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function dx(n,r,l,f,m){switch(r){case"focusin":return br=ha(br,n,r,l,f,m),!0;case"dragenter":return Dr=ha(Dr,n,r,l,f,m),!0;case"mouseover":return Lr=ha(Lr,n,r,l,f,m),!0;case"pointerover":var x=m.pointerId;return fa.set(x,ha(fa.get(x)||null,n,r,l,f,m)),!0;case"gotpointercapture":return x=m.pointerId,da.set(x,ha(da.get(x)||null,n,r,l,f,m)),!0}return!1}function Lp(n){var r=vs(n.target);if(r!==null){var l=Hi(r);if(l!==null){if(r=l.tag,r===13){if(r=yl(l),r!==null){n.blockedOn=r,bp(n.priority,function(){Rp(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function wl(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Rc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var f=new l.constructor(l.type,l);At=f,l.target.dispatchEvent(f),At=null}else return r=Ca(l),r!==null&&wc(r),n.blockedOn=l,!1;r.shift()}return!0}function Np(n,r,l){wl(n)&&l.delete(r)}function hx(){Ac=!1,br!==null&&wl(br)&&(br=null),Dr!==null&&wl(Dr)&&(Dr=null),Lr!==null&&wl(Lr)&&(Lr=null),fa.forEach(Np),da.forEach(Np)}function pa(n,r){n.blockedOn===r&&(n.blockedOn=null,Ac||(Ac=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,hx)))}function ma(n){function r(m){return pa(m,n)}if(0<Tl.length){pa(Tl[0],n);for(var l=1;l<Tl.length;l++){var f=Tl[l];f.blockedOn===n&&(f.blockedOn=null)}}for(br!==null&&pa(br,n),Dr!==null&&pa(Dr,n),Lr!==null&&pa(Lr,n),fa.forEach(r),da.forEach(r),l=0;l<Nr.length;l++)f=Nr[l],f.blockedOn===n&&(f.blockedOn=null);for(;0<Nr.length&&(l=Nr[0],l.blockedOn===null);)Lp(l),l.blockedOn===null&&Nr.shift()}var no=C.ReactCurrentBatchConfig,Al=!0;function px(n,r,l,f){var m=pt,x=no.transition;no.transition=null;try{pt=1,Cc(n,r,l,f)}finally{pt=m,no.transition=x}}function mx(n,r,l,f){var m=pt,x=no.transition;no.transition=null;try{pt=4,Cc(n,r,l,f)}finally{pt=m,no.transition=x}}function Cc(n,r,l,f){if(Al){var m=Rc(n,r,l,f);if(m===null)Xc(n,r,f,Cl,l),Dp(n,f);else if(dx(m,n,r,l,f))f.stopPropagation();else if(Dp(n,f),r&4&&-1<fx.indexOf(n)){for(;m!==null;){var x=Ca(m);if(x!==null&&Cp(x),x=Rc(n,r,l,f),x===null&&Xc(n,r,f,Cl,l),x===m)break;m=x}m!==null&&f.stopPropagation()}else Xc(n,r,f,null,l)}}var Cl=null;function Rc(n,r,l,f){if(Cl=null,n=Y(f),n=vs(n),n!==null)if(r=Hi(n),r===null)n=null;else if(l=r.tag,l===13){if(n=yl(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return Cl=n,null}function Ip(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Se()){case Re:return 1;case Ie:return 4;case Oe:case tt:return 16;case nt:return 536870912;default:return 16}default:return 16}}var Ir=null,Pc=null,Rl=null;function Up(){if(Rl)return Rl;var n,r=Pc,l=r.length,f,m="value"in Ir?Ir.value:Ir.textContent,x=m.length;for(n=0;n<l&&r[n]===m[n];n++);var T=l-n;for(f=1;f<=T&&r[l-f]===m[x-f];f++);return Rl=m.slice(n,1<f?1-f:void 0)}function Pl(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function bl(){return!0}function Fp(){return!1}function ti(n){function r(l,f,m,x,T){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(l=n[O],this[O]=l?l(x):x[O]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?bl:Fp,this.isPropagationStopped=Fp,this}return ne(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=bl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=bl)},persist:function(){},isPersistent:bl}),r}var io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bc=ti(io),_a=ne({},io,{view:0,detail:0}),_x=ti(_a),Dc,Lc,ga,Dl=ne({},_a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ic,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ga&&(ga&&n.type==="mousemove"?(Dc=n.screenX-ga.screenX,Lc=n.screenY-ga.screenY):Lc=Dc=0,ga=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Lc}}),Op=ti(Dl),gx=ne({},Dl,{dataTransfer:0}),vx=ti(gx),xx=ne({},_a,{relatedTarget:0}),Nc=ti(xx),yx=ne({},io,{animationName:0,elapsedTime:0,pseudoElement:0}),Sx=ti(yx),Mx=ne({},io,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Ex=ti(Mx),Tx=ne({},io,{data:0}),kp=ti(Tx),wx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ax={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rx(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Cx[n])?!!r[n]:!1}function Ic(){return Rx}var Px=ne({},_a,{key:function(n){if(n.key){var r=wx[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Pl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Ax[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ic,charCode:function(n){return n.type==="keypress"?Pl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Pl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),bx=ti(Px),Dx=ne({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zp=ti(Dx),Lx=ne({},_a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ic}),Nx=ti(Lx),Ix=ne({},io,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ux=ti(Ix),Fx=ne({},Dl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Ox=ti(Fx),kx=[9,13,27,32],Uc=c&&"CompositionEvent"in window,va=null;c&&"documentMode"in document&&(va=document.documentMode);var zx=c&&"TextEvent"in window&&!va,Bp=c&&(!Uc||va&&8<va&&11>=va),Vp=" ",Hp=!1;function Gp(n,r){switch(n){case"keyup":return kx.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ro=!1;function Bx(n,r){switch(n){case"compositionend":return Wp(r);case"keypress":return r.which!==32?null:(Hp=!0,Vp);case"textInput":return n=r.data,n===Vp&&Hp?null:n;default:return null}}function Vx(n,r){if(ro)return n==="compositionend"||!Uc&&Gp(n,r)?(n=Up(),Rl=Pc=Ir=null,ro=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Bp&&r.locale!=="ko"?null:r.data;default:return null}}var Hx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xp(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Hx[n.type]:r==="textarea"}function jp(n,r,l,f){be(f),r=Fl(r,"onChange"),0<r.length&&(l=new bc("onChange","change",null,l,f),n.push({event:l,listeners:r}))}var xa=null,ya=null;function Gx(n){cm(n,0)}function Ll(n){var r=uo(n);if(mt(r))return n}function Wx(n,r){if(n==="change")return r}var Yp=!1;if(c){var Fc;if(c){var Oc="oninput"in document;if(!Oc){var qp=document.createElement("div");qp.setAttribute("oninput","return;"),Oc=typeof qp.oninput=="function"}Fc=Oc}else Fc=!1;Yp=Fc&&(!document.documentMode||9<document.documentMode)}function $p(){xa&&(xa.detachEvent("onpropertychange",Kp),ya=xa=null)}function Kp(n){if(n.propertyName==="value"&&Ll(ya)){var r=[];jp(r,ya,n,Y(n)),kn(Gx,r)}}function Xx(n,r,l){n==="focusin"?($p(),xa=r,ya=l,xa.attachEvent("onpropertychange",Kp)):n==="focusout"&&$p()}function jx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ll(ya)}function Yx(n,r){if(n==="click")return Ll(r)}function qx(n,r){if(n==="input"||n==="change")return Ll(r)}function $x(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Pi=typeof Object.is=="function"?Object.is:$x;function Sa(n,r){if(Pi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),f=Object.keys(r);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(r,m)||!Pi(n[m],r[m]))return!1}return!0}function Zp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Qp(n,r){var l=Zp(n);n=0;for(var f;l;){if(l.nodeType===3){if(f=n+l.textContent.length,n<=r&&f>=r)return{node:l,offset:r-n};n=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Zp(l)}}function Jp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?Jp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function em(){for(var n=window,r=Ut();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=Ut(n.document)}return r}function kc(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function Kx(n){var r=em(),l=n.focusedElem,f=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&Jp(l.ownerDocument.documentElement,l)){if(f!==null&&kc(l)){if(r=f.start,n=f.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,x=Math.min(f.start,m);f=f.end===void 0?x:Math.min(f.end,m),!n.extend&&x>f&&(m=f,f=x,x=m),m=Qp(l,x);var T=Qp(l,f);m&&T&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),x>f?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Zx=c&&"documentMode"in document&&11>=document.documentMode,so=null,zc=null,Ma=null,Bc=!1;function tm(n,r,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Bc||so==null||so!==Ut(f)||(f=so,"selectionStart"in f&&kc(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Ma&&Sa(Ma,f)||(Ma=f,f=Fl(zc,"onSelect"),0<f.length&&(r=new bc("onSelect","select",null,r,l),n.push({event:r,listeners:f}),r.target=so)))}function Nl(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var oo={animationend:Nl("Animation","AnimationEnd"),animationiteration:Nl("Animation","AnimationIteration"),animationstart:Nl("Animation","AnimationStart"),transitionend:Nl("Transition","TransitionEnd")},Vc={},nm={};c&&(nm=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function Il(n){if(Vc[n])return Vc[n];if(!oo[n])return n;var r=oo[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in nm)return Vc[n]=r[l];return n}var im=Il("animationend"),rm=Il("animationiteration"),sm=Il("animationstart"),om=Il("transitionend"),am=new Map,lm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ur(n,r){am.set(n,r),a(r,[n])}for(var Hc=0;Hc<lm.length;Hc++){var Gc=lm[Hc],Qx=Gc.toLowerCase(),Jx=Gc[0].toUpperCase()+Gc.slice(1);Ur(Qx,"on"+Jx)}Ur(im,"onAnimationEnd"),Ur(rm,"onAnimationIteration"),Ur(sm,"onAnimationStart"),Ur("dblclick","onDoubleClick"),Ur("focusin","onFocus"),Ur("focusout","onBlur"),Ur(om,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ea="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ey=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ea));function um(n,r,l){var f=n.type||"unknown-event";n.currentTarget=l,xl(f,r,void 0,n),n.currentTarget=null}function cm(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var f=n[l],m=f.event;f=f.listeners;e:{var x=void 0;if(r)for(var T=f.length-1;0<=T;T--){var O=f[T],H=O.instance,oe=O.currentTarget;if(O=O.listener,H!==x&&m.isPropagationStopped())break e;um(m,O,oe),x=H}else for(T=0;T<f.length;T++){if(O=f[T],H=O.instance,oe=O.currentTarget,O=O.listener,H!==x&&m.isPropagationStopped())break e;um(m,O,oe),x=H}}}if(ms)throw n=Pr,ms=!1,Pr=null,n}function kt(n,r){var l=r[Zc];l===void 0&&(l=r[Zc]=new Set);var f=n+"__bubble";l.has(f)||(fm(r,n,2,!1),l.add(f))}function Wc(n,r,l){var f=0;r&&(f|=4),fm(l,n,f,r)}var Ul="_reactListening"+Math.random().toString(36).slice(2);function Ta(n){if(!n[Ul]){n[Ul]=!0,i.forEach(function(l){l!=="selectionchange"&&(ey.has(l)||Wc(l,!1,n),Wc(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Ul]||(r[Ul]=!0,Wc("selectionchange",!1,r))}}function fm(n,r,l,f){switch(Ip(r)){case 1:var m=px;break;case 4:m=mx;break;default:m=Cc}l=m.bind(null,r,l,n),m=void 0,!eo||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),f?m!==void 0?n.addEventListener(r,l,{capture:!0,passive:m}):n.addEventListener(r,l,!0):m!==void 0?n.addEventListener(r,l,{passive:m}):n.addEventListener(r,l,!1)}function Xc(n,r,l,f,m){var x=f;if((r&1)===0&&(r&2)===0&&f!==null)e:for(;;){if(f===null)return;var T=f.tag;if(T===3||T===4){var O=f.stateNode.containerInfo;if(O===m||O.nodeType===8&&O.parentNode===m)break;if(T===4)for(T=f.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===m||H.nodeType===8&&H.parentNode===m))return;T=T.return}for(;O!==null;){if(T=vs(O),T===null)return;if(H=T.tag,H===5||H===6){f=x=T;continue e}O=O.parentNode}}f=f.return}kn(function(){var oe=x,ve=Y(l),ye=[];e:{var _e=am.get(n);if(_e!==void 0){var Ne=bc,Ve=n;switch(n){case"keypress":if(Pl(l)===0)break e;case"keydown":case"keyup":Ne=bx;break;case"focusin":Ve="focus",Ne=Nc;break;case"focusout":Ve="blur",Ne=Nc;break;case"beforeblur":case"afterblur":Ne=Nc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ne=Op;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ne=vx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ne=Nx;break;case im:case rm:case sm:Ne=Sx;break;case om:Ne=Ux;break;case"scroll":Ne=_x;break;case"wheel":Ne=Ox;break;case"copy":case"cut":case"paste":Ne=Ex;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ne=zp}var He=(r&4)!==0,Qt=!He&&n==="scroll",Z=He?_e!==null?_e+"Capture":null:_e;He=[];for(var X=oe,ee;X!==null;){ee=X;var Te=ee.stateNode;if(ee.tag===5&&Te!==null&&(ee=Te,Z!==null&&(Te=Dn(X,Z),Te!=null&&He.push(wa(X,Te,ee)))),Qt)break;X=X.return}0<He.length&&(_e=new Ne(_e,Ve,null,l,ve),ye.push({event:_e,listeners:He}))}}if((r&7)===0){e:{if(_e=n==="mouseover"||n==="pointerover",Ne=n==="mouseout"||n==="pointerout",_e&&l!==At&&(Ve=l.relatedTarget||l.fromElement)&&(vs(Ve)||Ve[tr]))break e;if((Ne||_e)&&(_e=ve.window===ve?ve:(_e=ve.ownerDocument)?_e.defaultView||_e.parentWindow:window,Ne?(Ve=l.relatedTarget||l.toElement,Ne=oe,Ve=Ve?vs(Ve):null,Ve!==null&&(Qt=Hi(Ve),Ve!==Qt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(Ne=null,Ve=oe),Ne!==Ve)){if(He=Op,Te="onMouseLeave",Z="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(He=zp,Te="onPointerLeave",Z="onPointerEnter",X="pointer"),Qt=Ne==null?_e:uo(Ne),ee=Ve==null?_e:uo(Ve),_e=new He(Te,X+"leave",Ne,l,ve),_e.target=Qt,_e.relatedTarget=ee,Te=null,vs(ve)===oe&&(He=new He(Z,X+"enter",Ve,l,ve),He.target=ee,He.relatedTarget=Qt,Te=He),Qt=Te,Ne&&Ve)t:{for(He=Ne,Z=Ve,X=0,ee=He;ee;ee=ao(ee))X++;for(ee=0,Te=Z;Te;Te=ao(Te))ee++;for(;0<X-ee;)He=ao(He),X--;for(;0<ee-X;)Z=ao(Z),ee--;for(;X--;){if(He===Z||Z!==null&&He===Z.alternate)break t;He=ao(He),Z=ao(Z)}He=null}else He=null;Ne!==null&&dm(ye,_e,Ne,He,!1),Ve!==null&&Qt!==null&&dm(ye,Qt,Ve,He,!0)}}e:{if(_e=oe?uo(oe):window,Ne=_e.nodeName&&_e.nodeName.toLowerCase(),Ne==="select"||Ne==="input"&&_e.type==="file")var We=Wx;else if(Xp(_e))if(Yp)We=qx;else{We=jx;var Ze=Xx}else(Ne=_e.nodeName)&&Ne.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(We=Yx);if(We&&(We=We(n,oe))){jp(ye,We,l,ve);break e}Ze&&Ze(n,_e,oe),n==="focusout"&&(Ze=_e._wrapperState)&&Ze.controlled&&_e.type==="number"&&Rt(_e,"number",_e.value)}switch(Ze=oe?uo(oe):window,n){case"focusin":(Xp(Ze)||Ze.contentEditable==="true")&&(so=Ze,zc=oe,Ma=null);break;case"focusout":Ma=zc=so=null;break;case"mousedown":Bc=!0;break;case"contextmenu":case"mouseup":case"dragend":Bc=!1,tm(ye,l,ve);break;case"selectionchange":if(Zx)break;case"keydown":case"keyup":tm(ye,l,ve)}var Qe;if(Uc)e:{switch(n){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else ro?Gp(n,l)&&(it="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(it="onCompositionStart");it&&(Bp&&l.locale!=="ko"&&(ro||it!=="onCompositionStart"?it==="onCompositionEnd"&&ro&&(Qe=Up()):(Ir=ve,Pc="value"in Ir?Ir.value:Ir.textContent,ro=!0)),Ze=Fl(oe,it),0<Ze.length&&(it=new kp(it,n,null,l,ve),ye.push({event:it,listeners:Ze}),Qe?it.data=Qe:(Qe=Wp(l),Qe!==null&&(it.data=Qe)))),(Qe=zx?Bx(n,l):Vx(n,l))&&(oe=Fl(oe,"onBeforeInput"),0<oe.length&&(ve=new kp("onBeforeInput","beforeinput",null,l,ve),ye.push({event:ve,listeners:oe}),ve.data=Qe))}cm(ye,r)})}function wa(n,r,l){return{instance:n,listener:r,currentTarget:l}}function Fl(n,r){for(var l=r+"Capture",f=[];n!==null;){var m=n,x=m.stateNode;m.tag===5&&x!==null&&(m=x,x=Dn(n,l),x!=null&&f.unshift(wa(n,x,m)),x=Dn(n,r),x!=null&&f.push(wa(n,x,m))),n=n.return}return f}function ao(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function dm(n,r,l,f,m){for(var x=r._reactName,T=[];l!==null&&l!==f;){var O=l,H=O.alternate,oe=O.stateNode;if(H!==null&&H===f)break;O.tag===5&&oe!==null&&(O=oe,m?(H=Dn(l,x),H!=null&&T.unshift(wa(l,H,O))):m||(H=Dn(l,x),H!=null&&T.push(wa(l,H,O)))),l=l.return}T.length!==0&&n.push({event:r,listeners:T})}var ty=/\r\n?/g,ny=/\u0000|\uFFFD/g;function hm(n){return(typeof n=="string"?n:""+n).replace(ty,`
`).replace(ny,"")}function Ol(n,r,l){if(r=hm(r),hm(n)!==r&&l)throw Error(t(425))}function kl(){}var jc=null,Yc=null;function qc(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var $c=typeof setTimeout=="function"?setTimeout:void 0,iy=typeof clearTimeout=="function"?clearTimeout:void 0,pm=typeof Promise=="function"?Promise:void 0,ry=typeof queueMicrotask=="function"?queueMicrotask:typeof pm<"u"?function(n){return pm.resolve(null).then(n).catch(sy)}:$c;function sy(n){setTimeout(function(){throw n})}function Kc(n,r){var l=r,f=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){n.removeChild(m),ma(r);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);ma(r)}function Fr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function mm(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var lo=Math.random().toString(36).slice(2),Gi="__reactFiber$"+lo,Aa="__reactProps$"+lo,tr="__reactContainer$"+lo,Zc="__reactEvents$"+lo,oy="__reactListeners$"+lo,ay="__reactHandles$"+lo;function vs(n){var r=n[Gi];if(r)return r;for(var l=n.parentNode;l;){if(r=l[tr]||l[Gi]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=mm(n);n!==null;){if(l=n[Gi])return l;n=mm(n)}return r}n=l,l=n.parentNode}return null}function Ca(n){return n=n[Gi]||n[tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function uo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function zl(n){return n[Aa]||null}var Qc=[],co=-1;function Or(n){return{current:n}}function zt(n){0>co||(n.current=Qc[co],Qc[co]=null,co--)}function Ft(n,r){co++,Qc[co]=n.current,n.current=r}var kr={},Mn=Or(kr),zn=Or(!1),xs=kr;function fo(n,r){var l=n.type.contextTypes;if(!l)return kr;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===r)return f.__reactInternalMemoizedMaskedChildContext;var m={},x;for(x in l)m[x]=r[x];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function Bn(n){return n=n.childContextTypes,n!=null}function Bl(){zt(zn),zt(Mn)}function _m(n,r,l){if(Mn.current!==kr)throw Error(t(168));Ft(Mn,r),Ft(zn,l)}function gm(n,r,l){var f=n.stateNode;if(r=r.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in r))throw Error(t(108,xe(n)||"Unknown",m));return ne({},l,f)}function Vl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||kr,xs=Mn.current,Ft(Mn,n),Ft(zn,zn.current),!0}function vm(n,r,l){var f=n.stateNode;if(!f)throw Error(t(169));l?(n=gm(n,r,xs),f.__reactInternalMemoizedMergedChildContext=n,zt(zn),zt(Mn),Ft(Mn,n)):zt(zn),Ft(zn,l)}var nr=null,Hl=!1,Jc=!1;function xm(n){nr===null?nr=[n]:nr.push(n)}function ly(n){Hl=!0,xm(n)}function zr(){if(!Jc&&nr!==null){Jc=!0;var n=0,r=pt;try{var l=nr;for(pt=1;n<l.length;n++){var f=l[n];do f=f(!0);while(f!==null)}nr=null,Hl=!1}catch(m){throw nr!==null&&(nr=nr.slice(n+1)),b(Re,zr),m}finally{pt=r,Jc=!1}}return null}var ho=[],po=0,Gl=null,Wl=0,pi=[],mi=0,ys=null,ir=1,rr="";function Ss(n,r){ho[po++]=Wl,ho[po++]=Gl,Gl=n,Wl=r}function ym(n,r,l){pi[mi++]=ir,pi[mi++]=rr,pi[mi++]=ys,ys=n;var f=ir;n=rr;var m=32-Et(f)-1;f&=~(1<<m),l+=1;var x=32-Et(r)+m;if(30<x){var T=m-m%5;x=(f&(1<<T)-1).toString(32),f>>=T,m-=T,ir=1<<32-Et(r)+m|l<<m|f,rr=x+n}else ir=1<<x|l<<m|f,rr=n}function ef(n){n.return!==null&&(Ss(n,1),ym(n,1,0))}function tf(n){for(;n===Gl;)Gl=ho[--po],ho[po]=null,Wl=ho[--po],ho[po]=null;for(;n===ys;)ys=pi[--mi],pi[mi]=null,rr=pi[--mi],pi[mi]=null,ir=pi[--mi],pi[mi]=null}var ni=null,ii=null,Vt=!1,bi=null;function Sm(n,r){var l=xi(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function Mm(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ni=n,ii=Fr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ni=n,ii=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=ys!==null?{id:ir,overflow:rr}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=xi(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,ni=n,ii=null,!0):!1;default:return!1}}function nf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function rf(n){if(Vt){var r=ii;if(r){var l=r;if(!Mm(n,r)){if(nf(n))throw Error(t(418));r=Fr(l.nextSibling);var f=ni;r&&Mm(n,r)?Sm(f,l):(n.flags=n.flags&-4097|2,Vt=!1,ni=n)}}else{if(nf(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,ni=n}}}function Em(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ni=n}function Xl(n){if(n!==ni)return!1;if(!Vt)return Em(n),Vt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!qc(n.type,n.memoizedProps)),r&&(r=ii)){if(nf(n))throw Tm(),Error(t(418));for(;r;)Sm(n,r),r=Fr(r.nextSibling)}if(Em(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){ii=Fr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}ii=null}}else ii=ni?Fr(n.stateNode.nextSibling):null;return!0}function Tm(){for(var n=ii;n;)n=Fr(n.nextSibling)}function mo(){ii=ni=null,Vt=!1}function sf(n){bi===null?bi=[n]:bi.push(n)}var uy=C.ReactCurrentBatchConfig;function Ra(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,n));var m=f,x=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===x?r.ref:(r=function(T){var O=m.refs;T===null?delete O[x]:O[x]=T},r._stringRef=x,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function jl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function wm(n){var r=n._init;return r(n._payload)}function Am(n){function r(Z,X){if(n){var ee=Z.deletions;ee===null?(Z.deletions=[X],Z.flags|=16):ee.push(X)}}function l(Z,X){if(!n)return null;for(;X!==null;)r(Z,X),X=X.sibling;return null}function f(Z,X){for(Z=new Map;X!==null;)X.key!==null?Z.set(X.key,X):Z.set(X.index,X),X=X.sibling;return Z}function m(Z,X){return Z=Yr(Z,X),Z.index=0,Z.sibling=null,Z}function x(Z,X,ee){return Z.index=ee,n?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<X?(Z.flags|=2,X):ee):(Z.flags|=2,X)):(Z.flags|=1048576,X)}function T(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function O(Z,X,ee,Te){return X===null||X.tag!==6?(X=Kf(ee,Z.mode,Te),X.return=Z,X):(X=m(X,ee),X.return=Z,X)}function H(Z,X,ee,Te){var We=ee.type;return We===L?ve(Z,X,ee.props.children,Te,ee.key):X!==null&&(X.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ie&&wm(We)===X.type)?(Te=m(X,ee.props),Te.ref=Ra(Z,X,ee),Te.return=Z,Te):(Te=_u(ee.type,ee.key,ee.props,null,Z.mode,Te),Te.ref=Ra(Z,X,ee),Te.return=Z,Te)}function oe(Z,X,ee,Te){return X===null||X.tag!==4||X.stateNode.containerInfo!==ee.containerInfo||X.stateNode.implementation!==ee.implementation?(X=Zf(ee,Z.mode,Te),X.return=Z,X):(X=m(X,ee.children||[]),X.return=Z,X)}function ve(Z,X,ee,Te,We){return X===null||X.tag!==7?(X=Ps(ee,Z.mode,Te,We),X.return=Z,X):(X=m(X,ee),X.return=Z,X)}function ye(Z,X,ee){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Kf(""+X,Z.mode,ee),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case N:return ee=_u(X.type,X.key,X.props,null,Z.mode,ee),ee.ref=Ra(Z,null,X),ee.return=Z,ee;case U:return X=Zf(X,Z.mode,ee),X.return=Z,X;case ie:var Te=X._init;return ye(Z,Te(X._payload),ee)}if(Xe(X)||J(X))return X=Ps(X,Z.mode,ee,null),X.return=Z,X;jl(Z,X)}return null}function _e(Z,X,ee,Te){var We=X!==null?X.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return We!==null?null:O(Z,X,""+ee,Te);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:return ee.key===We?H(Z,X,ee,Te):null;case U:return ee.key===We?oe(Z,X,ee,Te):null;case ie:return We=ee._init,_e(Z,X,We(ee._payload),Te)}if(Xe(ee)||J(ee))return We!==null?null:ve(Z,X,ee,Te,null);jl(Z,ee)}return null}function Ne(Z,X,ee,Te,We){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return Z=Z.get(ee)||null,O(X,Z,""+Te,We);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case N:return Z=Z.get(Te.key===null?ee:Te.key)||null,H(X,Z,Te,We);case U:return Z=Z.get(Te.key===null?ee:Te.key)||null,oe(X,Z,Te,We);case ie:var Ze=Te._init;return Ne(Z,X,ee,Ze(Te._payload),We)}if(Xe(Te)||J(Te))return Z=Z.get(ee)||null,ve(X,Z,Te,We,null);jl(X,Te)}return null}function Ve(Z,X,ee,Te){for(var We=null,Ze=null,Qe=X,it=X=0,hn=null;Qe!==null&&it<ee.length;it++){Qe.index>it?(hn=Qe,Qe=null):hn=Qe.sibling;var Tt=_e(Z,Qe,ee[it],Te);if(Tt===null){Qe===null&&(Qe=hn);break}n&&Qe&&Tt.alternate===null&&r(Z,Qe),X=x(Tt,X,it),Ze===null?We=Tt:Ze.sibling=Tt,Ze=Tt,Qe=hn}if(it===ee.length)return l(Z,Qe),Vt&&Ss(Z,it),We;if(Qe===null){for(;it<ee.length;it++)Qe=ye(Z,ee[it],Te),Qe!==null&&(X=x(Qe,X,it),Ze===null?We=Qe:Ze.sibling=Qe,Ze=Qe);return Vt&&Ss(Z,it),We}for(Qe=f(Z,Qe);it<ee.length;it++)hn=Ne(Qe,Z,it,ee[it],Te),hn!==null&&(n&&hn.alternate!==null&&Qe.delete(hn.key===null?it:hn.key),X=x(hn,X,it),Ze===null?We=hn:Ze.sibling=hn,Ze=hn);return n&&Qe.forEach(function(qr){return r(Z,qr)}),Vt&&Ss(Z,it),We}function He(Z,X,ee,Te){var We=J(ee);if(typeof We!="function")throw Error(t(150));if(ee=We.call(ee),ee==null)throw Error(t(151));for(var Ze=We=null,Qe=X,it=X=0,hn=null,Tt=ee.next();Qe!==null&&!Tt.done;it++,Tt=ee.next()){Qe.index>it?(hn=Qe,Qe=null):hn=Qe.sibling;var qr=_e(Z,Qe,Tt.value,Te);if(qr===null){Qe===null&&(Qe=hn);break}n&&Qe&&qr.alternate===null&&r(Z,Qe),X=x(qr,X,it),Ze===null?We=qr:Ze.sibling=qr,Ze=qr,Qe=hn}if(Tt.done)return l(Z,Qe),Vt&&Ss(Z,it),We;if(Qe===null){for(;!Tt.done;it++,Tt=ee.next())Tt=ye(Z,Tt.value,Te),Tt!==null&&(X=x(Tt,X,it),Ze===null?We=Tt:Ze.sibling=Tt,Ze=Tt);return Vt&&Ss(Z,it),We}for(Qe=f(Z,Qe);!Tt.done;it++,Tt=ee.next())Tt=Ne(Qe,Z,it,Tt.value,Te),Tt!==null&&(n&&Tt.alternate!==null&&Qe.delete(Tt.key===null?it:Tt.key),X=x(Tt,X,it),Ze===null?We=Tt:Ze.sibling=Tt,Ze=Tt);return n&&Qe.forEach(function(Hy){return r(Z,Hy)}),Vt&&Ss(Z,it),We}function Qt(Z,X,ee,Te){if(typeof ee=="object"&&ee!==null&&ee.type===L&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:e:{for(var We=ee.key,Ze=X;Ze!==null;){if(Ze.key===We){if(We=ee.type,We===L){if(Ze.tag===7){l(Z,Ze.sibling),X=m(Ze,ee.props.children),X.return=Z,Z=X;break e}}else if(Ze.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===ie&&wm(We)===Ze.type){l(Z,Ze.sibling),X=m(Ze,ee.props),X.ref=Ra(Z,Ze,ee),X.return=Z,Z=X;break e}l(Z,Ze);break}else r(Z,Ze);Ze=Ze.sibling}ee.type===L?(X=Ps(ee.props.children,Z.mode,Te,ee.key),X.return=Z,Z=X):(Te=_u(ee.type,ee.key,ee.props,null,Z.mode,Te),Te.ref=Ra(Z,X,ee),Te.return=Z,Z=Te)}return T(Z);case U:e:{for(Ze=ee.key;X!==null;){if(X.key===Ze)if(X.tag===4&&X.stateNode.containerInfo===ee.containerInfo&&X.stateNode.implementation===ee.implementation){l(Z,X.sibling),X=m(X,ee.children||[]),X.return=Z,Z=X;break e}else{l(Z,X);break}else r(Z,X);X=X.sibling}X=Zf(ee,Z.mode,Te),X.return=Z,Z=X}return T(Z);case ie:return Ze=ee._init,Qt(Z,X,Ze(ee._payload),Te)}if(Xe(ee))return Ve(Z,X,ee,Te);if(J(ee))return He(Z,X,ee,Te);jl(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,X!==null&&X.tag===6?(l(Z,X.sibling),X=m(X,ee),X.return=Z,Z=X):(l(Z,X),X=Kf(ee,Z.mode,Te),X.return=Z,Z=X),T(Z)):l(Z,X)}return Qt}var _o=Am(!0),Cm=Am(!1),Yl=Or(null),ql=null,go=null,of=null;function af(){of=go=ql=null}function lf(n){var r=Yl.current;zt(Yl),n._currentValue=r}function uf(n,r,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,f!==null&&(f.childLanes|=r)):f!==null&&(f.childLanes&r)!==r&&(f.childLanes|=r),n===l)break;n=n.return}}function vo(n,r){ql=n,of=go=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Vn=!0),n.firstContext=null)}function _i(n){var r=n._currentValue;if(of!==n)if(n={context:n,memoizedValue:r,next:null},go===null){if(ql===null)throw Error(t(308));go=n,ql.dependencies={lanes:0,firstContext:n}}else go=go.next=n;return r}var Ms=null;function cf(n){Ms===null?Ms=[n]:Ms.push(n)}function Rm(n,r,l,f){var m=r.interleaved;return m===null?(l.next=l,cf(r)):(l.next=m.next,m.next=l),r.interleaved=l,sr(n,f)}function sr(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Br=!1;function ff(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pm(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function or(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Vr(n,r,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(St&2)!==0){var m=f.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),f.pending=r,sr(n,l)}return m=f.interleaved,m===null?(r.next=r,cf(f)):(r.next=m.next,m.next=r),f.interleaved=r,sr(n,l)}function $l(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,gs(n,l)}}function bm(n,r){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?m=x=T:x=x.next=T,l=l.next}while(l!==null);x===null?m=x=r:x=x.next=r}else m=x=r;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:x,shared:f.shared,effects:f.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function Kl(n,r,l,f){var m=n.updateQueue;Br=!1;var x=m.firstBaseUpdate,T=m.lastBaseUpdate,O=m.shared.pending;if(O!==null){m.shared.pending=null;var H=O,oe=H.next;H.next=null,T===null?x=oe:T.next=oe,T=H;var ve=n.alternate;ve!==null&&(ve=ve.updateQueue,O=ve.lastBaseUpdate,O!==T&&(O===null?ve.firstBaseUpdate=oe:O.next=oe,ve.lastBaseUpdate=H))}if(x!==null){var ye=m.baseState;T=0,ve=oe=H=null,O=x;do{var _e=O.lane,Ne=O.eventTime;if((f&_e)===_e){ve!==null&&(ve=ve.next={eventTime:Ne,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var Ve=n,He=O;switch(_e=r,Ne=l,He.tag){case 1:if(Ve=He.payload,typeof Ve=="function"){ye=Ve.call(Ne,ye,_e);break e}ye=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=He.payload,_e=typeof Ve=="function"?Ve.call(Ne,ye,_e):Ve,_e==null)break e;ye=ne({},ye,_e);break e;case 2:Br=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,_e=m.effects,_e===null?m.effects=[O]:_e.push(O))}else Ne={eventTime:Ne,lane:_e,tag:O.tag,payload:O.payload,callback:O.callback,next:null},ve===null?(oe=ve=Ne,H=ye):ve=ve.next=Ne,T|=_e;if(O=O.next,O===null){if(O=m.shared.pending,O===null)break;_e=O,O=_e.next,_e.next=null,m.lastBaseUpdate=_e,m.shared.pending=null}}while(!0);if(ve===null&&(H=ye),m.baseState=H,m.firstBaseUpdate=oe,m.lastBaseUpdate=ve,r=m.shared.interleaved,r!==null){m=r;do T|=m.lane,m=m.next;while(m!==r)}else x===null&&(m.shared.lanes=0);ws|=T,n.lanes=T,n.memoizedState=ye}}function Dm(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var f=n[r],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var Pa={},Wi=Or(Pa),ba=Or(Pa),Da=Or(Pa);function Es(n){if(n===Pa)throw Error(t(174));return n}function df(n,r){switch(Ft(Da,r),Ft(ba,n),Ft(Wi,Pa),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Ge(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Ge(r,n)}zt(Wi),Ft(Wi,r)}function xo(){zt(Wi),zt(ba),zt(Da)}function Lm(n){Es(Da.current);var r=Es(Wi.current),l=Ge(r,n.type);r!==l&&(Ft(ba,n),Ft(Wi,l))}function hf(n){ba.current===n&&(zt(Wi),zt(ba))}var Gt=Or(0);function Zl(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var pf=[];function mf(){for(var n=0;n<pf.length;n++)pf[n]._workInProgressVersionPrimary=null;pf.length=0}var Ql=C.ReactCurrentDispatcher,_f=C.ReactCurrentBatchConfig,Ts=0,Wt=null,an=null,fn=null,Jl=!1,La=!1,Na=0,cy=0;function En(){throw Error(t(321))}function gf(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Pi(n[l],r[l]))return!1;return!0}function vf(n,r,l,f,m,x){if(Ts=x,Wt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Ql.current=n===null||n.memoizedState===null?py:my,n=l(f,m),La){x=0;do{if(La=!1,Na=0,25<=x)throw Error(t(301));x+=1,fn=an=null,r.updateQueue=null,Ql.current=_y,n=l(f,m)}while(La)}if(Ql.current=nu,r=an!==null&&an.next!==null,Ts=0,fn=an=Wt=null,Jl=!1,r)throw Error(t(300));return n}function xf(){var n=Na!==0;return Na=0,n}function Xi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?Wt.memoizedState=fn=n:fn=fn.next=n,fn}function gi(){if(an===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=an.next;var r=fn===null?Wt.memoizedState:fn.next;if(r!==null)fn=r,an=n;else{if(n===null)throw Error(t(310));an=n,n={memoizedState:an.memoizedState,baseState:an.baseState,baseQueue:an.baseQueue,queue:an.queue,next:null},fn===null?Wt.memoizedState=fn=n:fn=fn.next=n}return fn}function Ia(n,r){return typeof r=="function"?r(n):r}function yf(n){var r=gi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=an,m=f.baseQueue,x=l.pending;if(x!==null){if(m!==null){var T=m.next;m.next=x.next,x.next=T}f.baseQueue=m=x,l.pending=null}if(m!==null){x=m.next,f=f.baseState;var O=T=null,H=null,oe=x;do{var ve=oe.lane;if((Ts&ve)===ve)H!==null&&(H=H.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),f=oe.hasEagerState?oe.eagerState:n(f,oe.action);else{var ye={lane:ve,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};H===null?(O=H=ye,T=f):H=H.next=ye,Wt.lanes|=ve,ws|=ve}oe=oe.next}while(oe!==null&&oe!==x);H===null?T=f:H.next=O,Pi(f,r.memoizedState)||(Vn=!0),r.memoizedState=f,r.baseState=T,r.baseQueue=H,l.lastRenderedState=f}if(n=l.interleaved,n!==null){m=n;do x=m.lane,Wt.lanes|=x,ws|=x,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Sf(n){var r=gi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=l.dispatch,m=l.pending,x=r.memoizedState;if(m!==null){l.pending=null;var T=m=m.next;do x=n(x,T.action),T=T.next;while(T!==m);Pi(x,r.memoizedState)||(Vn=!0),r.memoizedState=x,r.baseQueue===null&&(r.baseState=x),l.lastRenderedState=x}return[x,f]}function Nm(){}function Im(n,r){var l=Wt,f=gi(),m=r(),x=!Pi(f.memoizedState,m);if(x&&(f.memoizedState=m,Vn=!0),f=f.queue,Mf(Om.bind(null,l,f,n),[n]),f.getSnapshot!==r||x||fn!==null&&fn.memoizedState.tag&1){if(l.flags|=2048,Ua(9,Fm.bind(null,l,f,m,r),void 0,null),dn===null)throw Error(t(349));(Ts&30)!==0||Um(l,r,m)}return m}function Um(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=Wt.updateQueue,r===null?(r={lastEffect:null,stores:null},Wt.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Fm(n,r,l,f){r.value=l,r.getSnapshot=f,km(r)&&zm(n)}function Om(n,r,l){return l(function(){km(r)&&zm(n)})}function km(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Pi(n,l)}catch{return!0}}function zm(n){var r=sr(n,1);r!==null&&Ii(r,n,1,-1)}function Bm(n){var r=Xi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:n},r.queue=n,n=n.dispatch=hy.bind(null,Wt,n),[r.memoizedState,n]}function Ua(n,r,l,f){return n={tag:n,create:r,destroy:l,deps:f,next:null},r=Wt.updateQueue,r===null?(r={lastEffect:null,stores:null},Wt.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,r.lastEffect=n)),n}function Vm(){return gi().memoizedState}function eu(n,r,l,f){var m=Xi();Wt.flags|=n,m.memoizedState=Ua(1|r,l,void 0,f===void 0?null:f)}function tu(n,r,l,f){var m=gi();f=f===void 0?null:f;var x=void 0;if(an!==null){var T=an.memoizedState;if(x=T.destroy,f!==null&&gf(f,T.deps)){m.memoizedState=Ua(r,l,x,f);return}}Wt.flags|=n,m.memoizedState=Ua(1|r,l,x,f)}function Hm(n,r){return eu(8390656,8,n,r)}function Mf(n,r){return tu(2048,8,n,r)}function Gm(n,r){return tu(4,2,n,r)}function Wm(n,r){return tu(4,4,n,r)}function Xm(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function jm(n,r,l){return l=l!=null?l.concat([n]):null,tu(4,4,Xm.bind(null,r,n),l)}function Ef(){}function Ym(n,r){var l=gi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&gf(r,f[1])?f[0]:(l.memoizedState=[n,r],n)}function qm(n,r){var l=gi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&gf(r,f[1])?f[0]:(n=n(),l.memoizedState=[n,r],n)}function $m(n,r,l){return(Ts&21)===0?(n.baseState&&(n.baseState=!1,Vn=!0),n.memoizedState=l):(Pi(l,r)||(l=Nn(),Wt.lanes|=l,ws|=l,n.baseState=!0),r)}function fy(n,r){var l=pt;pt=l!==0&&4>l?l:4,n(!0);var f=_f.transition;_f.transition={};try{n(!1),r()}finally{pt=l,_f.transition=f}}function Km(){return gi().memoizedState}function dy(n,r,l){var f=Xr(n);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},Zm(n))Qm(r,l);else if(l=Rm(n,r,l,f),l!==null){var m=Un();Ii(l,n,f,m),Jm(l,r,f)}}function hy(n,r,l){var f=Xr(n),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(Zm(n))Qm(r,m);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=r.lastRenderedReducer,x!==null))try{var T=r.lastRenderedState,O=x(T,l);if(m.hasEagerState=!0,m.eagerState=O,Pi(O,T)){var H=r.interleaved;H===null?(m.next=m,cf(r)):(m.next=H.next,H.next=m),r.interleaved=m;return}}catch{}finally{}l=Rm(n,r,m,f),l!==null&&(m=Un(),Ii(l,n,f,m),Jm(l,r,f))}}function Zm(n){var r=n.alternate;return n===Wt||r!==null&&r===Wt}function Qm(n,r){La=Jl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function Jm(n,r,l){if((l&4194240)!==0){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,gs(n,l)}}var nu={readContext:_i,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},py={readContext:_i,useCallback:function(n,r){return Xi().memoizedState=[n,r===void 0?null:r],n},useContext:_i,useEffect:Hm,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,eu(4194308,4,Xm.bind(null,r,n),l)},useLayoutEffect:function(n,r){return eu(4194308,4,n,r)},useInsertionEffect:function(n,r){return eu(4,2,n,r)},useMemo:function(n,r){var l=Xi();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var f=Xi();return r=l!==void 0?l(r):r,f.memoizedState=f.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},f.queue=n,n=n.dispatch=dy.bind(null,Wt,n),[f.memoizedState,n]},useRef:function(n){var r=Xi();return n={current:n},r.memoizedState=n},useState:Bm,useDebugValue:Ef,useDeferredValue:function(n){return Xi().memoizedState=n},useTransition:function(){var n=Bm(!1),r=n[0];return n=fy.bind(null,n[1]),Xi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var f=Wt,m=Xi();if(Vt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),dn===null)throw Error(t(349));(Ts&30)!==0||Um(f,r,l)}m.memoizedState=l;var x={value:l,getSnapshot:r};return m.queue=x,Hm(Om.bind(null,f,x,n),[n]),f.flags|=2048,Ua(9,Fm.bind(null,f,x,l,r),void 0,null),l},useId:function(){var n=Xi(),r=dn.identifierPrefix;if(Vt){var l=rr,f=ir;l=(f&~(1<<32-Et(f)-1)).toString(32)+l,r=":"+r+"R"+l,l=Na++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=cy++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},my={readContext:_i,useCallback:Ym,useContext:_i,useEffect:Mf,useImperativeHandle:jm,useInsertionEffect:Gm,useLayoutEffect:Wm,useMemo:qm,useReducer:yf,useRef:Vm,useState:function(){return yf(Ia)},useDebugValue:Ef,useDeferredValue:function(n){var r=gi();return $m(r,an.memoizedState,n)},useTransition:function(){var n=yf(Ia)[0],r=gi().memoizedState;return[n,r]},useMutableSource:Nm,useSyncExternalStore:Im,useId:Km,unstable_isNewReconciler:!1},_y={readContext:_i,useCallback:Ym,useContext:_i,useEffect:Mf,useImperativeHandle:jm,useInsertionEffect:Gm,useLayoutEffect:Wm,useMemo:qm,useReducer:Sf,useRef:Vm,useState:function(){return Sf(Ia)},useDebugValue:Ef,useDeferredValue:function(n){var r=gi();return an===null?r.memoizedState=n:$m(r,an.memoizedState,n)},useTransition:function(){var n=Sf(Ia)[0],r=gi().memoizedState;return[n,r]},useMutableSource:Nm,useSyncExternalStore:Im,useId:Km,unstable_isNewReconciler:!1};function Di(n,r){if(n&&n.defaultProps){r=ne({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Tf(n,r,l,f){r=n.memoizedState,l=l(f,r),l=l==null?r:ne({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var iu={isMounted:function(n){return(n=n._reactInternals)?Hi(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var f=Un(),m=Xr(n),x=or(f,m);x.payload=r,l!=null&&(x.callback=l),r=Vr(n,x,m),r!==null&&(Ii(r,n,m,f),$l(r,n,m))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var f=Un(),m=Xr(n),x=or(f,m);x.tag=1,x.payload=r,l!=null&&(x.callback=l),r=Vr(n,x,m),r!==null&&(Ii(r,n,m,f),$l(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Un(),f=Xr(n),m=or(l,f);m.tag=2,r!=null&&(m.callback=r),r=Vr(n,m,f),r!==null&&(Ii(r,n,f,l),$l(r,n,f))}};function e_(n,r,l,f,m,x,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,x,T):r.prototype&&r.prototype.isPureReactComponent?!Sa(l,f)||!Sa(m,x):!0}function t_(n,r,l){var f=!1,m=kr,x=r.contextType;return typeof x=="object"&&x!==null?x=_i(x):(m=Bn(r)?xs:Mn.current,f=r.contextTypes,x=(f=f!=null)?fo(n,m):kr),r=new r(l,x),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=iu,n.stateNode=r,r._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=x),r}function n_(n,r,l,f){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,f),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,f),r.state!==n&&iu.enqueueReplaceState(r,r.state,null)}function wf(n,r,l,f){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},ff(n);var x=r.contextType;typeof x=="object"&&x!==null?m.context=_i(x):(x=Bn(r)?xs:Mn.current,m.context=fo(n,x)),m.state=n.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(Tf(n,r,x,l),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&iu.enqueueReplaceState(m,m.state,null),Kl(n,l,m,f),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function yo(n,r){try{var l="",f=r;do l+=de(f),f=f.return;while(f);var m=l}catch(x){m=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:r,stack:m,digest:null}}function Af(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function Cf(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var gy=typeof WeakMap=="function"?WeakMap:Map;function i_(n,r,l){l=or(-1,l),l.tag=3,l.payload={element:null};var f=r.value;return l.callback=function(){cu||(cu=!0,Hf=f),Cf(n,r)},l}function r_(n,r,l){l=or(-1,l),l.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var m=r.value;l.payload=function(){return f(m)},l.callback=function(){Cf(n,r)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){Cf(n,r),typeof f!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),l}function s_(n,r,l){var f=n.pingCache;if(f===null){f=n.pingCache=new gy;var m=new Set;f.set(r,m)}else m=f.get(r),m===void 0&&(m=new Set,f.set(r,m));m.has(l)||(m.add(l),n=Dy.bind(null,n,r,l),r.then(n,n))}function o_(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function a_(n,r,l,f,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=or(-1,1),r.tag=2,Vr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var vy=C.ReactCurrentOwner,Vn=!1;function In(n,r,l,f){r.child=n===null?Cm(r,null,l,f):_o(r,n.child,l,f)}function l_(n,r,l,f,m){l=l.render;var x=r.ref;return vo(r,m),f=vf(n,r,l,f,x,m),l=xf(),n!==null&&!Vn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,ar(n,r,m)):(Vt&&l&&ef(r),r.flags|=1,In(n,r,f,m),r.child)}function u_(n,r,l,f,m){if(n===null){var x=l.type;return typeof x=="function"&&!$f(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=x,c_(n,r,x,f,m)):(n=_u(l.type,null,f,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(x=n.child,(n.lanes&m)===0){var T=x.memoizedProps;if(l=l.compare,l=l!==null?l:Sa,l(T,f)&&n.ref===r.ref)return ar(n,r,m)}return r.flags|=1,n=Yr(x,f),n.ref=r.ref,n.return=r,r.child=n}function c_(n,r,l,f,m){if(n!==null){var x=n.memoizedProps;if(Sa(x,f)&&n.ref===r.ref)if(Vn=!1,r.pendingProps=f=x,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Vn=!0);else return r.lanes=n.lanes,ar(n,r,m)}return Rf(n,r,l,f,m)}function f_(n,r,l){var f=r.pendingProps,m=f.children,x=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Mo,ri),ri|=l;else{if((l&1073741824)===0)return n=x!==null?x.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Ft(Mo,ri),ri|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:l,Ft(Mo,ri),ri|=f}else x!==null?(f=x.baseLanes|l,r.memoizedState=null):f=l,Ft(Mo,ri),ri|=f;return In(n,r,m,l),r.child}function d_(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Rf(n,r,l,f,m){var x=Bn(l)?xs:Mn.current;return x=fo(r,x),vo(r,m),l=vf(n,r,l,f,x,m),f=xf(),n!==null&&!Vn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,ar(n,r,m)):(Vt&&f&&ef(r),r.flags|=1,In(n,r,l,m),r.child)}function h_(n,r,l,f,m){if(Bn(l)){var x=!0;Vl(r)}else x=!1;if(vo(r,m),r.stateNode===null)su(n,r),t_(r,l,f),wf(r,l,f,m),f=!0;else if(n===null){var T=r.stateNode,O=r.memoizedProps;T.props=O;var H=T.context,oe=l.contextType;typeof oe=="object"&&oe!==null?oe=_i(oe):(oe=Bn(l)?xs:Mn.current,oe=fo(r,oe));var ve=l.getDerivedStateFromProps,ye=typeof ve=="function"||typeof T.getSnapshotBeforeUpdate=="function";ye||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==f||H!==oe)&&n_(r,T,f,oe),Br=!1;var _e=r.memoizedState;T.state=_e,Kl(r,f,T,m),H=r.memoizedState,O!==f||_e!==H||zn.current||Br?(typeof ve=="function"&&(Tf(r,l,ve,f),H=r.memoizedState),(O=Br||e_(r,l,O,f,_e,H,oe))?(ye||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=f,r.memoizedState=H),T.props=f,T.state=H,T.context=oe,f=O):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),f=!1)}else{T=r.stateNode,Pm(n,r),O=r.memoizedProps,oe=r.type===r.elementType?O:Di(r.type,O),T.props=oe,ye=r.pendingProps,_e=T.context,H=l.contextType,typeof H=="object"&&H!==null?H=_i(H):(H=Bn(l)?xs:Mn.current,H=fo(r,H));var Ne=l.getDerivedStateFromProps;(ve=typeof Ne=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==ye||_e!==H)&&n_(r,T,f,H),Br=!1,_e=r.memoizedState,T.state=_e,Kl(r,f,T,m);var Ve=r.memoizedState;O!==ye||_e!==Ve||zn.current||Br?(typeof Ne=="function"&&(Tf(r,l,Ne,f),Ve=r.memoizedState),(oe=Br||e_(r,l,oe,f,_e,Ve,H)||!1)?(ve||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(f,Ve,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(f,Ve,H)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&_e===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&_e===n.memoizedState||(r.flags|=1024),r.memoizedProps=f,r.memoizedState=Ve),T.props=f,T.state=Ve,T.context=H,f=oe):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&_e===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&_e===n.memoizedState||(r.flags|=1024),f=!1)}return Pf(n,r,l,f,x,m)}function Pf(n,r,l,f,m,x){d_(n,r);var T=(r.flags&128)!==0;if(!f&&!T)return m&&vm(r,l,!1),ar(n,r,x);f=r.stateNode,vy.current=r;var O=T&&typeof l.getDerivedStateFromError!="function"?null:f.render();return r.flags|=1,n!==null&&T?(r.child=_o(r,n.child,null,x),r.child=_o(r,null,O,x)):In(n,r,O,x),r.memoizedState=f.state,m&&vm(r,l,!0),r.child}function p_(n){var r=n.stateNode;r.pendingContext?_m(n,r.pendingContext,r.pendingContext!==r.context):r.context&&_m(n,r.context,!1),df(n,r.containerInfo)}function m_(n,r,l,f,m){return mo(),sf(m),r.flags|=256,In(n,r,l,f),r.child}var bf={dehydrated:null,treeContext:null,retryLane:0};function Df(n){return{baseLanes:n,cachePool:null,transitions:null}}function __(n,r,l){var f=r.pendingProps,m=Gt.current,x=!1,T=(r.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(m&2)!==0),O?(x=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ft(Gt,m&1),n===null)return rf(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=f.children,n=f.fallback,x?(f=r.mode,x=r.child,T={mode:"hidden",children:T},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=gu(T,f,0,null),n=Ps(n,f,l,null),x.return=r,n.return=r,x.sibling=n,r.child=x,r.child.memoizedState=Df(l),r.memoizedState=bf,n):Lf(r,T));if(m=n.memoizedState,m!==null&&(O=m.dehydrated,O!==null))return xy(n,r,T,f,O,m,l);if(x){x=f.fallback,T=r.mode,m=n.child,O=m.sibling;var H={mode:"hidden",children:f.children};return(T&1)===0&&r.child!==m?(f=r.child,f.childLanes=0,f.pendingProps=H,r.deletions=null):(f=Yr(m,H),f.subtreeFlags=m.subtreeFlags&14680064),O!==null?x=Yr(O,x):(x=Ps(x,T,l,null),x.flags|=2),x.return=r,f.return=r,f.sibling=x,r.child=f,f=x,x=r.child,T=n.child.memoizedState,T=T===null?Df(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=n.childLanes&~l,r.memoizedState=bf,f}return x=n.child,n=x.sibling,f=Yr(x,{mode:"visible",children:f.children}),(r.mode&1)===0&&(f.lanes=l),f.return=r,f.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=f,r.memoizedState=null,f}function Lf(n,r){return r=gu({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function ru(n,r,l,f){return f!==null&&sf(f),_o(r,n.child,null,l),n=Lf(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function xy(n,r,l,f,m,x,T){if(l)return r.flags&256?(r.flags&=-257,f=Af(Error(t(422))),ru(n,r,T,f)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(x=f.fallback,m=r.mode,f=gu({mode:"visible",children:f.children},m,0,null),x=Ps(x,m,T,null),x.flags|=2,f.return=r,x.return=r,f.sibling=x,r.child=f,(r.mode&1)!==0&&_o(r,n.child,null,T),r.child.memoizedState=Df(T),r.memoizedState=bf,x);if((r.mode&1)===0)return ru(n,r,T,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var O=f.dgst;return f=O,x=Error(t(419)),f=Af(x,f,void 0),ru(n,r,T,f)}if(O=(T&n.childLanes)!==0,Vn||O){if(f=dn,f!==null){switch(T&-T){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|T))!==0?0:m,m!==0&&m!==x.retryLane&&(x.retryLane=m,sr(n,m),Ii(f,n,m,-1))}return qf(),f=Af(Error(t(421))),ru(n,r,T,f)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=Ly.bind(null,n),m._reactRetry=r,null):(n=x.treeContext,ii=Fr(m.nextSibling),ni=r,Vt=!0,bi=null,n!==null&&(pi[mi++]=ir,pi[mi++]=rr,pi[mi++]=ys,ir=n.id,rr=n.overflow,ys=r),r=Lf(r,f.children),r.flags|=4096,r)}function g_(n,r,l){n.lanes|=r;var f=n.alternate;f!==null&&(f.lanes|=r),uf(n.return,r,l)}function Nf(n,r,l,f,m){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(x.isBackwards=r,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=l,x.tailMode=m)}function v_(n,r,l){var f=r.pendingProps,m=f.revealOrder,x=f.tail;if(In(n,r,f.children,l),f=Gt.current,(f&2)!==0)f=f&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&g_(n,l,r);else if(n.tag===19)g_(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(Ft(Gt,f),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(l=r.child,m=null;l!==null;)n=l.alternate,n!==null&&Zl(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=r.child,r.child=null):(m=l.sibling,l.sibling=null),Nf(r,!1,m,l,x);break;case"backwards":for(l=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&Zl(n)===null){r.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}Nf(r,!0,l,null,x);break;case"together":Nf(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function su(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function ar(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),ws|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=Yr(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=Yr(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function yy(n,r,l){switch(r.tag){case 3:p_(r),mo();break;case 5:Lm(r);break;case 1:Bn(r.type)&&Vl(r);break;case 4:df(r,r.stateNode.containerInfo);break;case 10:var f=r.type._context,m=r.memoizedProps.value;Ft(Yl,f._currentValue),f._currentValue=m;break;case 13:if(f=r.memoizedState,f!==null)return f.dehydrated!==null?(Ft(Gt,Gt.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?__(n,r,l):(Ft(Gt,Gt.current&1),n=ar(n,r,l),n!==null?n.sibling:null);Ft(Gt,Gt.current&1);break;case 19:if(f=(l&r.childLanes)!==0,(n.flags&128)!==0){if(f)return v_(n,r,l);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ft(Gt,Gt.current),f)break;return null;case 22:case 23:return r.lanes=0,f_(n,r,l)}return ar(n,r,l)}var x_,If,y_,S_;x_=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},If=function(){},y_=function(n,r,l,f){var m=n.memoizedProps;if(m!==f){n=r.stateNode,Es(Wi.current);var x=null;switch(l){case"input":m=G(n,m),f=G(n,f),x=[];break;case"select":m=ne({},m,{value:void 0}),f=ne({},f,{value:void 0}),x=[];break;case"textarea":m=R(n,m),f=R(n,f),x=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=kl)}ft(l,f);var T;l=null;for(oe in m)if(!f.hasOwnProperty(oe)&&m.hasOwnProperty(oe)&&m[oe]!=null)if(oe==="style"){var O=m[oe];for(T in O)O.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(s.hasOwnProperty(oe)?x||(x=[]):(x=x||[]).push(oe,null));for(oe in f){var H=f[oe];if(O=m!=null?m[oe]:void 0,f.hasOwnProperty(oe)&&H!==O&&(H!=null||O!=null))if(oe==="style")if(O){for(T in O)!O.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in H)H.hasOwnProperty(T)&&O[T]!==H[T]&&(l||(l={}),l[T]=H[T])}else l||(x||(x=[]),x.push(oe,l)),l=H;else oe==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,O=O?O.__html:void 0,H!=null&&O!==H&&(x=x||[]).push(oe,H)):oe==="children"?typeof H!="string"&&typeof H!="number"||(x=x||[]).push(oe,""+H):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(s.hasOwnProperty(oe)?(H!=null&&oe==="onScroll"&&kt("scroll",n),x||O===H||(x=[])):(x=x||[]).push(oe,H))}l&&(x=x||[]).push("style",l);var oe=x;(r.updateQueue=oe)&&(r.flags|=4)}},S_=function(n,r,l,f){l!==f&&(r.flags|=4)};function Fa(n,r){if(!Vt)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function Tn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(r)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=f,n.childLanes=l,r}function Sy(n,r,l){var f=r.pendingProps;switch(tf(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(r),null;case 1:return Bn(r.type)&&Bl(),Tn(r),null;case 3:return f=r.stateNode,xo(),zt(zn),zt(Mn),mf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(Xl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,bi!==null&&(Xf(bi),bi=null))),If(n,r),Tn(r),null;case 5:hf(r);var m=Es(Da.current);if(l=r.type,n!==null&&r.stateNode!=null)y_(n,r,l,f,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!f){if(r.stateNode===null)throw Error(t(166));return Tn(r),null}if(n=Es(Wi.current),Xl(r)){f=r.stateNode,l=r.type;var x=r.memoizedProps;switch(f[Gi]=r,f[Aa]=x,n=(r.mode&1)!==0,l){case"dialog":kt("cancel",f),kt("close",f);break;case"iframe":case"object":case"embed":kt("load",f);break;case"video":case"audio":for(m=0;m<Ea.length;m++)kt(Ea[m],f);break;case"source":kt("error",f);break;case"img":case"image":case"link":kt("error",f),kt("load",f);break;case"details":kt("toggle",f);break;case"input":bn(f,x),kt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},kt("invalid",f);break;case"textarea":te(f,x),kt("invalid",f)}ft(l,x),m=null;for(var T in x)if(x.hasOwnProperty(T)){var O=x[T];T==="children"?typeof O=="string"?f.textContent!==O&&(x.suppressHydrationWarning!==!0&&Ol(f.textContent,O,n),m=["children",O]):typeof O=="number"&&f.textContent!==""+O&&(x.suppressHydrationWarning!==!0&&Ol(f.textContent,O,n),m=["children",""+O]):s.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&kt("scroll",f)}switch(l){case"input":Pt(f),Ye(f,x,!0);break;case"textarea":Pt(f),ge(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=kl)}f=m,r.updateQueue=f,f!==null&&(r.flags|=4)}else{T=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=he(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=T.createElement(l,{is:f.is}):(n=T.createElement(l),l==="select"&&(T=n,f.multiple?T.multiple=!0:f.size&&(T.size=f.size))):n=T.createElementNS(n,l),n[Gi]=r,n[Aa]=f,x_(n,r,!1,!1),r.stateNode=n;e:{switch(T=rt(l,f),l){case"dialog":kt("cancel",n),kt("close",n),m=f;break;case"iframe":case"object":case"embed":kt("load",n),m=f;break;case"video":case"audio":for(m=0;m<Ea.length;m++)kt(Ea[m],n);m=f;break;case"source":kt("error",n),m=f;break;case"img":case"image":case"link":kt("error",n),kt("load",n),m=f;break;case"details":kt("toggle",n),m=f;break;case"input":bn(n,f),m=G(n,f),kt("invalid",n);break;case"option":m=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},m=ne({},f,{value:void 0}),kt("invalid",n);break;case"textarea":te(n,f),m=R(n,f),kt("invalid",n);break;default:m=f}ft(l,m),O=m;for(x in O)if(O.hasOwnProperty(x)){var H=O[x];x==="style"?et(n,H):x==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Fe(n,H)):x==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&ut(n,H):typeof H=="number"&&ut(n,""+H):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(s.hasOwnProperty(x)?H!=null&&x==="onScroll"&&kt("scroll",n):H!=null&&P(n,x,H,T))}switch(l){case"input":Pt(n),Ye(n,f,!1);break;case"textarea":Pt(n),ge(n);break;case"option":f.value!=null&&n.setAttribute("value",""+we(f.value));break;case"select":n.multiple=!!f.multiple,x=f.value,x!=null?I(n,!!f.multiple,x,!1):f.defaultValue!=null&&I(n,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=kl)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Tn(r),null;case 6:if(n&&r.stateNode!=null)S_(n,r,n.memoizedProps,f);else{if(typeof f!="string"&&r.stateNode===null)throw Error(t(166));if(l=Es(Da.current),Es(Wi.current),Xl(r)){if(f=r.stateNode,l=r.memoizedProps,f[Gi]=r,(x=f.nodeValue!==l)&&(n=ni,n!==null))switch(n.tag){case 3:Ol(f.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ol(f.nodeValue,l,(n.mode&1)!==0)}x&&(r.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[Gi]=r,r.stateNode=f}return Tn(r),null;case 13:if(zt(Gt),f=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&ii!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Tm(),mo(),r.flags|=98560,x=!1;else if(x=Xl(r),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=r.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Gi]=r}else mo(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Tn(r),x=!1}else bi!==null&&(Xf(bi),bi=null),x=!0;if(!x)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(Gt.current&1)!==0?ln===0&&(ln=3):qf())),r.updateQueue!==null&&(r.flags|=4),Tn(r),null);case 4:return xo(),If(n,r),n===null&&Ta(r.stateNode.containerInfo),Tn(r),null;case 10:return lf(r.type._context),Tn(r),null;case 17:return Bn(r.type)&&Bl(),Tn(r),null;case 19:if(zt(Gt),x=r.memoizedState,x===null)return Tn(r),null;if(f=(r.flags&128)!==0,T=x.rendering,T===null)if(f)Fa(x,!1);else{if(ln!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=Zl(n),T!==null){for(r.flags|=128,Fa(x,!1),f=T.updateQueue,f!==null&&(r.updateQueue=f,r.flags|=4),r.subtreeFlags=0,f=l,l=r.child;l!==null;)x=l,n=f,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,n=T.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ft(Gt,Gt.current&1|2),r.child}n=n.sibling}x.tail!==null&&W()>Eo&&(r.flags|=128,f=!0,Fa(x,!1),r.lanes=4194304)}else{if(!f)if(n=Zl(T),n!==null){if(r.flags|=128,f=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),Fa(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!Vt)return Tn(r),null}else 2*W()-x.renderingStartTime>Eo&&l!==1073741824&&(r.flags|=128,f=!0,Fa(x,!1),r.lanes=4194304);x.isBackwards?(T.sibling=r.child,r.child=T):(l=x.last,l!==null?l.sibling=T:r.child=T,x.last=T)}return x.tail!==null?(r=x.tail,x.rendering=r,x.tail=r.sibling,x.renderingStartTime=W(),r.sibling=null,l=Gt.current,Ft(Gt,f?l&1|2:l&1),r):(Tn(r),null);case 22:case 23:return Yf(),f=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(r.flags|=8192),f&&(r.mode&1)!==0?(ri&1073741824)!==0&&(Tn(r),r.subtreeFlags&6&&(r.flags|=8192)):Tn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function My(n,r){switch(tf(r),r.tag){case 1:return Bn(r.type)&&Bl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return xo(),zt(zn),zt(Mn),mf(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return hf(r),null;case 13:if(zt(Gt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));mo()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return zt(Gt),null;case 4:return xo(),null;case 10:return lf(r.type._context),null;case 22:case 23:return Yf(),null;case 24:return null;default:return null}}var ou=!1,wn=!1,Ey=typeof WeakSet=="function"?WeakSet:Set,ke=null;function So(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){$t(n,r,f)}else l.current=null}function Uf(n,r,l){try{l()}catch(f){$t(n,r,f)}}var M_=!1;function Ty(n,r){if(jc=Al,n=em(),kc(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var T=0,O=-1,H=-1,oe=0,ve=0,ye=n,_e=null;t:for(;;){for(var Ne;ye!==l||m!==0&&ye.nodeType!==3||(O=T+m),ye!==x||f!==0&&ye.nodeType!==3||(H=T+f),ye.nodeType===3&&(T+=ye.nodeValue.length),(Ne=ye.firstChild)!==null;)_e=ye,ye=Ne;for(;;){if(ye===n)break t;if(_e===l&&++oe===m&&(O=T),_e===x&&++ve===f&&(H=T),(Ne=ye.nextSibling)!==null)break;ye=_e,_e=ye.parentNode}ye=Ne}l=O===-1||H===-1?null:{start:O,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(Yc={focusedElem:n,selectionRange:l},Al=!1,ke=r;ke!==null;)if(r=ke,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,ke=n;else for(;ke!==null;){r=ke;try{var Ve=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var He=Ve.memoizedProps,Qt=Ve.memoizedState,Z=r.stateNode,X=Z.getSnapshotBeforeUpdate(r.elementType===r.type?He:Di(r.type,He),Qt);Z.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var ee=r.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){$t(r,r.return,Te)}if(n=r.sibling,n!==null){n.return=r.return,ke=n;break}ke=r.return}return Ve=M_,M_=!1,Ve}function Oa(n,r,l){var f=r.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&n)===n){var x=m.destroy;m.destroy=void 0,x!==void 0&&Uf(r,l,x)}m=m.next}while(m!==f)}}function au(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var f=l.create;l.destroy=f()}l=l.next}while(l!==r)}}function Ff(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function E_(n){var r=n.alternate;r!==null&&(n.alternate=null,E_(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Gi],delete r[Aa],delete r[Zc],delete r[oy],delete r[ay])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function T_(n){return n.tag===5||n.tag===3||n.tag===4}function w_(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||T_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Of(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=kl));else if(f!==4&&(n=n.child,n!==null))for(Of(n,r,l),n=n.sibling;n!==null;)Of(n,r,l),n=n.sibling}function kf(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(kf(n,r,l),n=n.sibling;n!==null;)kf(n,r,l),n=n.sibling}var gn=null,Li=!1;function Hr(n,r,l){for(l=l.child;l!==null;)A_(n,r,l),l=l.sibling}function A_(n,r,l){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(je,l)}catch{}switch(l.tag){case 5:wn||So(l,r);case 6:var f=gn,m=Li;gn=null,Hr(n,r,l),gn=f,Li=m,gn!==null&&(Li?(n=gn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):gn.removeChild(l.stateNode));break;case 18:gn!==null&&(Li?(n=gn,l=l.stateNode,n.nodeType===8?Kc(n.parentNode,l):n.nodeType===1&&Kc(n,l),ma(n)):Kc(gn,l.stateNode));break;case 4:f=gn,m=Li,gn=l.stateNode.containerInfo,Li=!0,Hr(n,r,l),gn=f,Li=m;break;case 0:case 11:case 14:case 15:if(!wn&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var x=m,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&Uf(l,r,T),m=m.next}while(m!==f)}Hr(n,r,l);break;case 1:if(!wn&&(So(l,r),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(O){$t(l,r,O)}Hr(n,r,l);break;case 21:Hr(n,r,l);break;case 22:l.mode&1?(wn=(f=wn)||l.memoizedState!==null,Hr(n,r,l),wn=f):Hr(n,r,l);break;default:Hr(n,r,l)}}function C_(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Ey),r.forEach(function(f){var m=Ny.bind(null,n,f);l.has(f)||(l.add(f),f.then(m,m))})}}function Ni(n,r){var l=r.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var x=n,T=r,O=T;e:for(;O!==null;){switch(O.tag){case 5:gn=O.stateNode,Li=!1;break e;case 3:gn=O.stateNode.containerInfo,Li=!0;break e;case 4:gn=O.stateNode.containerInfo,Li=!0;break e}O=O.return}if(gn===null)throw Error(t(160));A_(x,T,m),gn=null,Li=!1;var H=m.alternate;H!==null&&(H.return=null),m.return=null}catch(oe){$t(m,r,oe)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)R_(r,n),r=r.sibling}function R_(n,r){var l=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ni(r,n),ji(n),f&4){try{Oa(3,n,n.return),au(3,n)}catch(He){$t(n,n.return,He)}try{Oa(5,n,n.return)}catch(He){$t(n,n.return,He)}}break;case 1:Ni(r,n),ji(n),f&512&&l!==null&&So(l,l.return);break;case 5:if(Ni(r,n),ji(n),f&512&&l!==null&&So(l,l.return),n.flags&32){var m=n.stateNode;try{ut(m,"")}catch(He){$t(n,n.return,He)}}if(f&4&&(m=n.stateNode,m!=null)){var x=n.memoizedProps,T=l!==null?l.memoizedProps:x,O=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{O==="input"&&x.type==="radio"&&x.name!=null&&ht(m,x),rt(O,T);var oe=rt(O,x);for(T=0;T<H.length;T+=2){var ve=H[T],ye=H[T+1];ve==="style"?et(m,ye):ve==="dangerouslySetInnerHTML"?Fe(m,ye):ve==="children"?ut(m,ye):P(m,ve,ye,oe)}switch(O){case"input":ct(m,x);break;case"textarea":me(m,x);break;case"select":var _e=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!x.multiple;var Ne=x.value;Ne!=null?I(m,!!x.multiple,Ne,!1):_e!==!!x.multiple&&(x.defaultValue!=null?I(m,!!x.multiple,x.defaultValue,!0):I(m,!!x.multiple,x.multiple?[]:"",!1))}m[Aa]=x}catch(He){$t(n,n.return,He)}}break;case 6:if(Ni(r,n),ji(n),f&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,x=n.memoizedProps;try{m.nodeValue=x}catch(He){$t(n,n.return,He)}}break;case 3:if(Ni(r,n),ji(n),f&4&&l!==null&&l.memoizedState.isDehydrated)try{ma(r.containerInfo)}catch(He){$t(n,n.return,He)}break;case 4:Ni(r,n),ji(n);break;case 13:Ni(r,n),ji(n),m=n.child,m.flags&8192&&(x=m.memoizedState!==null,m.stateNode.isHidden=x,!x||m.alternate!==null&&m.alternate.memoizedState!==null||(Vf=W())),f&4&&C_(n);break;case 22:if(ve=l!==null&&l.memoizedState!==null,n.mode&1?(wn=(oe=wn)||ve,Ni(r,n),wn=oe):Ni(r,n),ji(n),f&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!ve&&(n.mode&1)!==0)for(ke=n,ve=n.child;ve!==null;){for(ye=ke=ve;ke!==null;){switch(_e=ke,Ne=_e.child,_e.tag){case 0:case 11:case 14:case 15:Oa(4,_e,_e.return);break;case 1:So(_e,_e.return);var Ve=_e.stateNode;if(typeof Ve.componentWillUnmount=="function"){f=_e,l=_e.return;try{r=f,Ve.props=r.memoizedProps,Ve.state=r.memoizedState,Ve.componentWillUnmount()}catch(He){$t(f,l,He)}}break;case 5:So(_e,_e.return);break;case 22:if(_e.memoizedState!==null){D_(ye);continue}}Ne!==null?(Ne.return=_e,ke=Ne):D_(ye)}ve=ve.sibling}e:for(ve=null,ye=n;;){if(ye.tag===5){if(ve===null){ve=ye;try{m=ye.stateNode,oe?(x=m.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(O=ye.stateNode,H=ye.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,O.style.display=Ke("display",T))}catch(He){$t(n,n.return,He)}}}else if(ye.tag===6){if(ve===null)try{ye.stateNode.nodeValue=oe?"":ye.memoizedProps}catch(He){$t(n,n.return,He)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;ve===ye&&(ve=null),ye=ye.return}ve===ye&&(ve=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:Ni(r,n),ji(n),f&4&&C_(n);break;case 21:break;default:Ni(r,n),ji(n)}}function ji(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(T_(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(ut(m,""),f.flags&=-33);var x=w_(n);kf(n,x,m);break;case 3:case 4:var T=f.stateNode.containerInfo,O=w_(n);Of(n,O,T);break;default:throw Error(t(161))}}catch(H){$t(n,n.return,H)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function wy(n,r,l){ke=n,P_(n)}function P_(n,r,l){for(var f=(n.mode&1)!==0;ke!==null;){var m=ke,x=m.child;if(m.tag===22&&f){var T=m.memoizedState!==null||ou;if(!T){var O=m.alternate,H=O!==null&&O.memoizedState!==null||wn;O=ou;var oe=wn;if(ou=T,(wn=H)&&!oe)for(ke=m;ke!==null;)T=ke,H=T.child,T.tag===22&&T.memoizedState!==null?L_(m):H!==null?(H.return=T,ke=H):L_(m);for(;x!==null;)ke=x,P_(x),x=x.sibling;ke=m,ou=O,wn=oe}b_(n)}else(m.subtreeFlags&8772)!==0&&x!==null?(x.return=m,ke=x):b_(n)}}function b_(n){for(;ke!==null;){var r=ke;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:wn||au(5,r);break;case 1:var f=r.stateNode;if(r.flags&4&&!wn)if(l===null)f.componentDidMount();else{var m=r.elementType===r.type?l.memoizedProps:Di(r.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=r.updateQueue;x!==null&&Dm(r,x,f);break;case 3:var T=r.updateQueue;if(T!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Dm(r,T,l)}break;case 5:var O=r.stateNode;if(l===null&&r.flags&4){l=O;var H=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var oe=r.alternate;if(oe!==null){var ve=oe.memoizedState;if(ve!==null){var ye=ve.dehydrated;ye!==null&&ma(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||r.flags&512&&Ff(r)}catch(_e){$t(r,r.return,_e)}}if(r===n){ke=null;break}if(l=r.sibling,l!==null){l.return=r.return,ke=l;break}ke=r.return}}function D_(n){for(;ke!==null;){var r=ke;if(r===n){ke=null;break}var l=r.sibling;if(l!==null){l.return=r.return,ke=l;break}ke=r.return}}function L_(n){for(;ke!==null;){var r=ke;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{au(4,r)}catch(H){$t(r,l,H)}break;case 1:var f=r.stateNode;if(typeof f.componentDidMount=="function"){var m=r.return;try{f.componentDidMount()}catch(H){$t(r,m,H)}}var x=r.return;try{Ff(r)}catch(H){$t(r,x,H)}break;case 5:var T=r.return;try{Ff(r)}catch(H){$t(r,T,H)}}}catch(H){$t(r,r.return,H)}if(r===n){ke=null;break}var O=r.sibling;if(O!==null){O.return=r.return,ke=O;break}ke=r.return}}var Ay=Math.ceil,lu=C.ReactCurrentDispatcher,zf=C.ReactCurrentOwner,vi=C.ReactCurrentBatchConfig,St=0,dn=null,nn=null,vn=0,ri=0,Mo=Or(0),ln=0,ka=null,ws=0,uu=0,Bf=0,za=null,Hn=null,Vf=0,Eo=1/0,lr=null,cu=!1,Hf=null,Gr=null,fu=!1,Wr=null,du=0,Ba=0,Gf=null,hu=-1,pu=0;function Un(){return(St&6)!==0?W():hu!==-1?hu:hu=W()}function Xr(n){return(n.mode&1)===0?1:(St&2)!==0&&vn!==0?vn&-vn:uy.transition!==null?(pu===0&&(pu=Nn()),pu):(n=pt,n!==0||(n=window.event,n=n===void 0?16:Ip(n.type)),n)}function Ii(n,r,l,f){if(50<Ba)throw Ba=0,Gf=null,Error(t(185));Zt(n,l,f),((St&2)===0||n!==dn)&&(n===dn&&((St&2)===0&&(uu|=l),ln===4&&jr(n,vn)),Gn(n,f),l===1&&St===0&&(r.mode&1)===0&&(Eo=W()+500,Hl&&zr()))}function Gn(n,r){var l=n.callbackNode;_s(n,r);var f=Ri(n,n===dn?vn:0);if(f===0)l!==null&&q(l),n.callbackNode=null,n.callbackPriority=0;else if(r=f&-f,n.callbackPriority!==r){if(l!=null&&q(l),r===1)n.tag===0?ly(I_.bind(null,n)):xm(I_.bind(null,n)),ry(function(){(St&6)===0&&zr()}),l=null;else{switch(Ap(f)){case 1:l=Re;break;case 4:l=Ie;break;case 16:l=Oe;break;case 536870912:l=nt;break;default:l=Oe}l=H_(l,N_.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function N_(n,r){if(hu=-1,pu=0,(St&6)!==0)throw Error(t(327));var l=n.callbackNode;if(To()&&n.callbackNode!==l)return null;var f=Ri(n,n===dn?vn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||r)r=mu(n,f);else{r=f;var m=St;St|=2;var x=F_();(dn!==n||vn!==r)&&(lr=null,Eo=W()+500,Cs(n,r));do try{Py();break}catch(O){U_(n,O)}while(!0);af(),lu.current=x,St=m,nn!==null?r=0:(dn=null,vn=0,r=ln)}if(r!==0){if(r===2&&(m=bt(n),m!==0&&(f=m,r=Wf(n,m))),r===1)throw l=ka,Cs(n,0),jr(n,f),Gn(n,W()),l;if(r===6)jr(n,f);else{if(m=n.current.alternate,(f&30)===0&&!Cy(m)&&(r=mu(n,f),r===2&&(x=bt(n),x!==0&&(f=x,r=Wf(n,x))),r===1))throw l=ka,Cs(n,0),jr(n,f),Gn(n,W()),l;switch(n.finishedWork=m,n.finishedLanes=f,r){case 0:case 1:throw Error(t(345));case 2:Rs(n,Hn,lr);break;case 3:if(jr(n,f),(f&130023424)===f&&(r=Vf+500-W(),10<r)){if(Ri(n,0)!==0)break;if(m=n.suspendedLanes,(m&f)!==f){Un(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=$c(Rs.bind(null,n,Hn,lr),r);break}Rs(n,Hn,lr);break;case 4:if(jr(n,f),(f&4194240)===f)break;for(r=n.eventTimes,m=-1;0<f;){var T=31-Et(f);x=1<<T,T=r[T],T>m&&(m=T),f&=~x}if(f=m,f=W()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*Ay(f/1960))-f,10<f){n.timeoutHandle=$c(Rs.bind(null,n,Hn,lr),f);break}Rs(n,Hn,lr);break;case 5:Rs(n,Hn,lr);break;default:throw Error(t(329))}}}return Gn(n,W()),n.callbackNode===l?N_.bind(null,n):null}function Wf(n,r){var l=za;return n.current.memoizedState.isDehydrated&&(Cs(n,r).flags|=256),n=mu(n,r),n!==2&&(r=Hn,Hn=l,r!==null&&Xf(r)),n}function Xf(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function Cy(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],x=m.getSnapshot;m=m.value;try{if(!Pi(x(),m))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function jr(n,r){for(r&=~Bf,r&=~uu,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-Et(r),f=1<<l;n[l]=-1,r&=~f}}function I_(n){if((St&6)!==0)throw Error(t(327));To();var r=Ri(n,0);if((r&1)===0)return Gn(n,W()),null;var l=mu(n,r);if(n.tag!==0&&l===2){var f=bt(n);f!==0&&(r=f,l=Wf(n,f))}if(l===1)throw l=ka,Cs(n,0),jr(n,r),Gn(n,W()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,Rs(n,Hn,lr),Gn(n,W()),null}function jf(n,r){var l=St;St|=1;try{return n(r)}finally{St=l,St===0&&(Eo=W()+500,Hl&&zr())}}function As(n){Wr!==null&&Wr.tag===0&&(St&6)===0&&To();var r=St;St|=1;var l=vi.transition,f=pt;try{if(vi.transition=null,pt=1,n)return n()}finally{pt=f,vi.transition=l,St=r,(St&6)===0&&zr()}}function Yf(){ri=Mo.current,zt(Mo)}function Cs(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,iy(l)),nn!==null)for(l=nn.return;l!==null;){var f=l;switch(tf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Bl();break;case 3:xo(),zt(zn),zt(Mn),mf();break;case 5:hf(f);break;case 4:xo();break;case 13:zt(Gt);break;case 19:zt(Gt);break;case 10:lf(f.type._context);break;case 22:case 23:Yf()}l=l.return}if(dn=n,nn=n=Yr(n.current,null),vn=ri=r,ln=0,ka=null,Bf=uu=ws=0,Hn=za=null,Ms!==null){for(r=0;r<Ms.length;r++)if(l=Ms[r],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,x=l.pending;if(x!==null){var T=x.next;x.next=m,f.next=T}l.pending=f}Ms=null}return n}function U_(n,r){do{var l=nn;try{if(af(),Ql.current=nu,Jl){for(var f=Wt.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}Jl=!1}if(Ts=0,fn=an=Wt=null,La=!1,Na=0,zf.current=null,l===null||l.return===null){ln=1,ka=r,nn=null;break}e:{var x=n,T=l.return,O=l,H=r;if(r=vn,O.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var oe=H,ve=O,ye=ve.tag;if((ve.mode&1)===0&&(ye===0||ye===11||ye===15)){var _e=ve.alternate;_e?(ve.updateQueue=_e.updateQueue,ve.memoizedState=_e.memoizedState,ve.lanes=_e.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Ne=o_(T);if(Ne!==null){Ne.flags&=-257,a_(Ne,T,O,x,r),Ne.mode&1&&s_(x,oe,r),r=Ne,H=oe;var Ve=r.updateQueue;if(Ve===null){var He=new Set;He.add(H),r.updateQueue=He}else Ve.add(H);break e}else{if((r&1)===0){s_(x,oe,r),qf();break e}H=Error(t(426))}}else if(Vt&&O.mode&1){var Qt=o_(T);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),a_(Qt,T,O,x,r),sf(yo(H,O));break e}}x=H=yo(H,O),ln!==4&&(ln=2),za===null?za=[x]:za.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,r&=-r,x.lanes|=r;var Z=i_(x,H,r);bm(x,Z);break e;case 1:O=H;var X=x.type,ee=x.stateNode;if((x.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Gr===null||!Gr.has(ee)))){x.flags|=65536,r&=-r,x.lanes|=r;var Te=r_(x,O,r);bm(x,Te);break e}}x=x.return}while(x!==null)}k_(l)}catch(We){r=We,nn===l&&l!==null&&(nn=l=l.return);continue}break}while(!0)}function F_(){var n=lu.current;return lu.current=nu,n===null?nu:n}function qf(){(ln===0||ln===3||ln===2)&&(ln=4),dn===null||(ws&268435455)===0&&(uu&268435455)===0||jr(dn,vn)}function mu(n,r){var l=St;St|=2;var f=F_();(dn!==n||vn!==r)&&(lr=null,Cs(n,r));do try{Ry();break}catch(m){U_(n,m)}while(!0);if(af(),St=l,lu.current=f,nn!==null)throw Error(t(261));return dn=null,vn=0,ln}function Ry(){for(;nn!==null;)O_(nn)}function Py(){for(;nn!==null&&!ae();)O_(nn)}function O_(n){var r=V_(n.alternate,n,ri);n.memoizedProps=n.pendingProps,r===null?k_(n):nn=r,zf.current=null}function k_(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=Sy(l,r,ri),l!==null){nn=l;return}}else{if(l=My(l,r),l!==null){l.flags&=32767,nn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{ln=6,nn=null;return}}if(r=r.sibling,r!==null){nn=r;return}nn=r=n}while(r!==null);ln===0&&(ln=5)}function Rs(n,r,l){var f=pt,m=vi.transition;try{vi.transition=null,pt=1,by(n,r,l,f)}finally{vi.transition=m,pt=f}return null}function by(n,r,l,f){do To();while(Wr!==null);if((St&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=l.lanes|l.childLanes;if(Sn(n,x),n===dn&&(nn=dn=null,vn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||fu||(fu=!0,H_(Oe,function(){return To(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=vi.transition,vi.transition=null;var T=pt;pt=1;var O=St;St|=4,zf.current=null,Ty(n,l),R_(l,n),Kx(Yc),Al=!!jc,Yc=jc=null,n.current=l,wy(l),le(),St=O,pt=T,vi.transition=x}else n.current=l;if(fu&&(fu=!1,Wr=n,du=m),x=n.pendingLanes,x===0&&(Gr=null),Mt(l.stateNode),Gn(n,W()),r!==null)for(f=n.onRecoverableError,l=0;l<r.length;l++)m=r[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(cu)throw cu=!1,n=Hf,Hf=null,n;return(du&1)!==0&&n.tag!==0&&To(),x=n.pendingLanes,(x&1)!==0?n===Gf?Ba++:(Ba=0,Gf=n):Ba=0,zr(),null}function To(){if(Wr!==null){var n=Ap(du),r=vi.transition,l=pt;try{if(vi.transition=null,pt=16>n?16:n,Wr===null)var f=!1;else{if(n=Wr,Wr=null,du=0,(St&6)!==0)throw Error(t(331));var m=St;for(St|=4,ke=n.current;ke!==null;){var x=ke,T=x.child;if((ke.flags&16)!==0){var O=x.deletions;if(O!==null){for(var H=0;H<O.length;H++){var oe=O[H];for(ke=oe;ke!==null;){var ve=ke;switch(ve.tag){case 0:case 11:case 15:Oa(8,ve,x)}var ye=ve.child;if(ye!==null)ye.return=ve,ke=ye;else for(;ke!==null;){ve=ke;var _e=ve.sibling,Ne=ve.return;if(E_(ve),ve===oe){ke=null;break}if(_e!==null){_e.return=Ne,ke=_e;break}ke=Ne}}}var Ve=x.alternate;if(Ve!==null){var He=Ve.child;if(He!==null){Ve.child=null;do{var Qt=He.sibling;He.sibling=null,He=Qt}while(He!==null)}}ke=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,ke=T;else e:for(;ke!==null;){if(x=ke,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Oa(9,x,x.return)}var Z=x.sibling;if(Z!==null){Z.return=x.return,ke=Z;break e}ke=x.return}}var X=n.current;for(ke=X;ke!==null;){T=ke;var ee=T.child;if((T.subtreeFlags&2064)!==0&&ee!==null)ee.return=T,ke=ee;else e:for(T=X;ke!==null;){if(O=ke,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:au(9,O)}}catch(We){$t(O,O.return,We)}if(O===T){ke=null;break e}var Te=O.sibling;if(Te!==null){Te.return=O.return,ke=Te;break e}ke=O.return}}if(St=m,zr(),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(je,n)}catch{}f=!0}return f}finally{pt=l,vi.transition=r}}return!1}function z_(n,r,l){r=yo(l,r),r=i_(n,r,1),n=Vr(n,r,1),r=Un(),n!==null&&(Zt(n,1,r),Gn(n,r))}function $t(n,r,l){if(n.tag===3)z_(n,n,l);else for(;r!==null;){if(r.tag===3){z_(r,n,l);break}else if(r.tag===1){var f=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Gr===null||!Gr.has(f))){n=yo(l,n),n=r_(r,n,1),r=Vr(r,n,1),n=Un(),r!==null&&(Zt(r,1,n),Gn(r,n));break}}r=r.return}}function Dy(n,r,l){var f=n.pingCache;f!==null&&f.delete(r),r=Un(),n.pingedLanes|=n.suspendedLanes&l,dn===n&&(vn&l)===l&&(ln===4||ln===3&&(vn&130023424)===vn&&500>W()-Vf?Cs(n,0):Bf|=l),Gn(n,r)}function B_(n,r){r===0&&((n.mode&1)===0?r=1:(r=_t,_t<<=1,(_t&130023424)===0&&(_t=4194304)));var l=Un();n=sr(n,r),n!==null&&(Zt(n,r,l),Gn(n,l))}function Ly(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),B_(n,l)}function Ny(n,r){var l=0;switch(n.tag){case 13:var f=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(r),B_(n,l)}var V_;V_=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||zn.current)Vn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return Vn=!1,yy(n,r,l);Vn=(n.flags&131072)!==0}else Vn=!1,Vt&&(r.flags&1048576)!==0&&ym(r,Wl,r.index);switch(r.lanes=0,r.tag){case 2:var f=r.type;su(n,r),n=r.pendingProps;var m=fo(r,Mn.current);vo(r,l),m=vf(null,r,f,n,m,l);var x=xf();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Bn(f)?(x=!0,Vl(r)):x=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,ff(r),m.updater=iu,r.stateNode=m,m._reactInternals=r,wf(r,f,n,l),r=Pf(null,r,f,!0,x,l)):(r.tag=0,Vt&&x&&ef(r),In(null,r,m,l),r=r.child),r;case 16:f=r.elementType;e:{switch(su(n,r),n=r.pendingProps,m=f._init,f=m(f._payload),r.type=f,m=r.tag=Uy(f),n=Di(f,n),m){case 0:r=Rf(null,r,f,n,l);break e;case 1:r=h_(null,r,f,n,l);break e;case 11:r=l_(null,r,f,n,l);break e;case 14:r=u_(null,r,f,Di(f.type,n),l);break e}throw Error(t(306,f,""))}return r;case 0:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Di(f,m),Rf(n,r,f,m,l);case 1:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Di(f,m),h_(n,r,f,m,l);case 3:e:{if(p_(r),n===null)throw Error(t(387));f=r.pendingProps,x=r.memoizedState,m=x.element,Pm(n,r),Kl(r,f,null,l);var T=r.memoizedState;if(f=T.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=x,r.memoizedState=x,r.flags&256){m=yo(Error(t(423)),r),r=m_(n,r,f,l,m);break e}else if(f!==m){m=yo(Error(t(424)),r),r=m_(n,r,f,l,m);break e}else for(ii=Fr(r.stateNode.containerInfo.firstChild),ni=r,Vt=!0,bi=null,l=Cm(r,null,f,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(mo(),f===m){r=ar(n,r,l);break e}In(n,r,f,l)}r=r.child}return r;case 5:return Lm(r),n===null&&rf(r),f=r.type,m=r.pendingProps,x=n!==null?n.memoizedProps:null,T=m.children,qc(f,m)?T=null:x!==null&&qc(f,x)&&(r.flags|=32),d_(n,r),In(n,r,T,l),r.child;case 6:return n===null&&rf(r),null;case 13:return __(n,r,l);case 4:return df(r,r.stateNode.containerInfo),f=r.pendingProps,n===null?r.child=_o(r,null,f,l):In(n,r,f,l),r.child;case 11:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Di(f,m),l_(n,r,f,m,l);case 7:return In(n,r,r.pendingProps,l),r.child;case 8:return In(n,r,r.pendingProps.children,l),r.child;case 12:return In(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(f=r.type._context,m=r.pendingProps,x=r.memoizedProps,T=m.value,Ft(Yl,f._currentValue),f._currentValue=T,x!==null)if(Pi(x.value,T)){if(x.children===m.children&&!zn.current){r=ar(n,r,l);break e}}else for(x=r.child,x!==null&&(x.return=r);x!==null;){var O=x.dependencies;if(O!==null){T=x.child;for(var H=O.firstContext;H!==null;){if(H.context===f){if(x.tag===1){H=or(-1,l&-l),H.tag=2;var oe=x.updateQueue;if(oe!==null){oe=oe.shared;var ve=oe.pending;ve===null?H.next=H:(H.next=ve.next,ve.next=H),oe.pending=H}}x.lanes|=l,H=x.alternate,H!==null&&(H.lanes|=l),uf(x.return,l,r),O.lanes|=l;break}H=H.next}}else if(x.tag===10)T=x.type===r.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=l,O=T.alternate,O!==null&&(O.lanes|=l),uf(T,l,r),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===r){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}In(n,r,m.children,l),r=r.child}return r;case 9:return m=r.type,f=r.pendingProps.children,vo(r,l),m=_i(m),f=f(m),r.flags|=1,In(n,r,f,l),r.child;case 14:return f=r.type,m=Di(f,r.pendingProps),m=Di(f.type,m),u_(n,r,f,m,l);case 15:return c_(n,r,r.type,r.pendingProps,l);case 17:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Di(f,m),su(n,r),r.tag=1,Bn(f)?(n=!0,Vl(r)):n=!1,vo(r,l),t_(r,f,m),wf(r,f,m,l),Pf(null,r,f,!0,n,l);case 19:return v_(n,r,l);case 22:return f_(n,r,l)}throw Error(t(156,r.tag))};function H_(n,r){return b(n,r)}function Iy(n,r,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(n,r,l,f){return new Iy(n,r,l,f)}function $f(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Uy(n){if(typeof n=="function")return $f(n)?1:0;if(n!=null){if(n=n.$$typeof,n===K)return 11;if(n===ce)return 14}return 2}function Yr(n,r){var l=n.alternate;return l===null?(l=xi(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function _u(n,r,l,f,m,x){var T=2;if(f=n,typeof n=="function")$f(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case L:return Ps(l.children,m,x,r);case k:T=8,m|=8;break;case w:return n=xi(12,l,r,m|2),n.elementType=w,n.lanes=x,n;case $:return n=xi(13,l,r,m),n.elementType=$,n.lanes=x,n;case re:return n=xi(19,l,r,m),n.elementType=re,n.lanes=x,n;case V:return gu(l,m,x,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:T=10;break e;case B:T=9;break e;case K:T=11;break e;case ce:T=14;break e;case ie:T=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=xi(T,l,r,m),r.elementType=n,r.type=f,r.lanes=x,r}function Ps(n,r,l,f){return n=xi(7,n,f,r),n.lanes=l,n}function gu(n,r,l,f){return n=xi(22,n,f,r),n.elementType=V,n.lanes=l,n.stateNode={isHidden:!1},n}function Kf(n,r,l){return n=xi(6,n,null,r),n.lanes=l,n}function Zf(n,r,l){return r=xi(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function Fy(n,r,l,f,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=yn(0),this.expirationTimes=yn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yn(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Qf(n,r,l,f,m,x,T,O,H){return n=new Fy(n,r,l,O,H),r===1?(r=1,x===!0&&(r|=8)):r=0,x=xi(3,null,null,r),n.current=x,x.stateNode=n,x.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},ff(x),n}function Oy(n,r,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:f==null?null:""+f,children:n,containerInfo:r,implementation:l}}function G_(n){if(!n)return kr;n=n._reactInternals;e:{if(Hi(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Bn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Bn(l))return gm(n,l,r)}return r}function W_(n,r,l,f,m,x,T,O,H){return n=Qf(l,f,!0,n,m,x,T,O,H),n.context=G_(null),l=n.current,f=Un(),m=Xr(l),x=or(f,m),x.callback=r??null,Vr(l,x,m),n.current.lanes=m,Zt(n,m,f),Gn(n,f),n}function vu(n,r,l,f){var m=r.current,x=Un(),T=Xr(m);return l=G_(l),r.context===null?r.context=l:r.pendingContext=l,r=or(x,T),r.payload={element:n},f=f===void 0?null:f,f!==null&&(r.callback=f),n=Vr(m,r,T),n!==null&&(Ii(n,m,T,x),$l(n,m,T)),T}function xu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function X_(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function Jf(n,r){X_(n,r),(n=n.alternate)&&X_(n,r)}function ky(){return null}var j_=typeof reportError=="function"?reportError:function(n){console.error(n)};function ed(n){this._internalRoot=n}yu.prototype.render=ed.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));vu(n,r,null,null)},yu.prototype.unmount=ed.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;As(function(){vu(null,n,null,null)}),r[tr]=null}};function yu(n){this._internalRoot=n}yu.prototype.unstable_scheduleHydration=function(n){if(n){var r=Pp();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Nr.length&&r!==0&&r<Nr[l].priority;l++);Nr.splice(l,0,n),l===0&&Lp(n)}};function td(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Su(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Y_(){}function zy(n,r,l,f,m){if(m){if(typeof f=="function"){var x=f;f=function(){var oe=xu(T);x.call(oe)}}var T=W_(r,f,n,0,null,!1,!1,"",Y_);return n._reactRootContainer=T,n[tr]=T.current,Ta(n.nodeType===8?n.parentNode:n),As(),T}for(;m=n.lastChild;)n.removeChild(m);if(typeof f=="function"){var O=f;f=function(){var oe=xu(H);O.call(oe)}}var H=Qf(n,0,!1,null,null,!1,!1,"",Y_);return n._reactRootContainer=H,n[tr]=H.current,Ta(n.nodeType===8?n.parentNode:n),As(function(){vu(r,H,l,f)}),H}function Mu(n,r,l,f,m){var x=l._reactRootContainer;if(x){var T=x;if(typeof m=="function"){var O=m;m=function(){var H=xu(T);O.call(H)}}vu(r,T,n,m)}else T=zy(l,r,n,m,f);return xu(T)}Cp=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=_n(r.pendingLanes);l!==0&&(gs(r,l|1),Gn(r,W()),(St&6)===0&&(Eo=W()+500,zr()))}break;case 13:As(function(){var f=sr(n,1);if(f!==null){var m=Un();Ii(f,n,1,m)}}),Jf(n,1)}},wc=function(n){if(n.tag===13){var r=sr(n,134217728);if(r!==null){var l=Un();Ii(r,n,134217728,l)}Jf(n,134217728)}},Rp=function(n){if(n.tag===13){var r=Xr(n),l=sr(n,r);if(l!==null){var f=Un();Ii(l,n,r,f)}Jf(n,r)}},Pp=function(){return pt},bp=function(n,r){var l=pt;try{return pt=n,r()}finally{pt=l}},Ce=function(n,r,l){switch(r){case"input":if(ct(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var f=l[r];if(f!==n&&f.form===n.form){var m=zl(f);if(!m)throw Error(t(90));mt(f),ct(f,m)}}}break;case"textarea":me(n,l);break;case"select":r=l.value,r!=null&&I(n,!!l.multiple,r,!1)}},Ot=jf,on=As;var By={usingClientEntryPoint:!1,Events:[Ca,uo,zl,be,st,jf]},Va={findFiberByHostInstance:vs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vy={bundleType:Va.bundleType,version:Va.version,rendererPackageName:Va.rendererPackageName,rendererConfig:Va.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ml(n),n===null?null:n.stateNode},findFiberByHostInstance:Va.findFiberByHostInstance||ky,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Eu.isDisabled&&Eu.supportsFiber)try{je=Eu.inject(Vy),ot=Eu}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=By,Wn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!td(r))throw Error(t(200));return Oy(n,r,null,l)},Wn.createRoot=function(n,r){if(!td(n))throw Error(t(299));var l=!1,f="",m=j_;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=Qf(n,1,!1,null,null,l,!1,f,m),n[tr]=r.current,Ta(n.nodeType===8?n.parentNode:n),new ed(r)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Ml(r),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return As(n)},Wn.hydrate=function(n,r,l){if(!Su(r))throw Error(t(200));return Mu(null,n,r,!0,l)},Wn.hydrateRoot=function(n,r,l){if(!td(n))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,x="",T=j_;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),r=W_(r,null,n,1,l??null,m,!1,x,T),n[tr]=r.current,Ta(n),f)for(n=0;n<f.length;n++)l=f[n],m=l._getVersion,m=m(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,m]:r.mutableSourceEagerHydrationData.push(l,m);return new yu(r)},Wn.render=function(n,r,l){if(!Su(r))throw Error(t(200));return Mu(null,n,r,!1,l)},Wn.unmountComponentAtNode=function(n){if(!Su(n))throw Error(t(40));return n._reactRootContainer?(As(function(){Mu(null,null,n,!1,function(){n._reactRootContainer=null,n[tr]=null})}),!0):!1},Wn.unstable_batchedUpdates=jf,Wn.unstable_renderSubtreeIntoContainer=function(n,r,l,f){if(!Su(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Mu(n,r,l,!1,f)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var tg;function Qy(){if(tg)return rd.exports;tg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),rd.exports=Zy(),rd.exports}var ng;function Jy(){if(ng)return Tu;ng=1;var o=Qy();return Tu.createRoot=o.createRoot,Tu.hydrateRoot=o.hydrateRoot,Tu}var eS=Jy();const tS=P0(eS);function b0(o,e,t){return Math.max(o,Math.min(e,t))}class nS{advance(e){var c;if(!this.isRunning)return;let t=!1;if(this.lerp)this.value=(i=this.value,s=this.to,a=60*this.lerp,u=e,(function(d,h,p){return(1-p)*d+p*h})(i,s,1-Math.exp(-a*u))),Math.round(this.value)===this.to&&(this.value=this.to,t=!0);else{this.currentTime+=e;const d=b0(0,this.currentTime/this.duration,1);t=d>=1;const h=t?1:this.easing(d);this.value=this.from+(this.to-this.from)*h}var i,s,a,u;(c=this.onUpdate)==null||c.call(this,this.value,t),t&&this.stop()}stop(){this.isRunning=!1}fromTo(e,t,{lerp:i=.1,duration:s=1,easing:a=(d=>d),onStart:u,onUpdate:c}){this.from=this.value=e,this.to=t,this.lerp=i,this.duration=s,this.easing=a,this.currentTime=0,this.isRunning=!0,u==null||u(),this.onUpdate=c}}class iS{constructor({wrapper:e,content:t,autoResize:i=!0,debounce:s=250}={}){ur(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ur(this,"onWrapperResize",()=>{this.wrapper===window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ur(this,"onContentResize",()=>{this.wrapper===window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=e,this.content=t,i&&(this.debouncedResize=(function(a,u){let c;return function(){let d=arguments,h=this;clearTimeout(c),c=setTimeout((function(){a.apply(h,d)}),u)}})(this.resize,s),this.wrapper===window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var e,t;(e=this.wrapperResizeObserver)==null||e.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}}class D0{constructor(){this.events={}}emit(e,...t){let i=this.events[e]||[];for(let s=0,a=i.length;s<a;s++)i[s](...t)}on(e,t){var i;return(i=this.events[e])!=null&&i.push(t)||(this.events[e]=[t]),()=>{var s;this.events[e]=(s=this.events[e])==null?void 0:s.filter((a=>t!==a))}}off(e,t){var i;this.events[e]=(i=this.events[e])==null?void 0:i.filter((s=>t!==s))}destroy(){this.events={}}}const ig=100/6;class rS{constructor(e,{wheelMultiplier:t=1,touchMultiplier:i=1}){ur(this,"onTouchStart",e=>{const{clientX:t,clientY:i}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:e})});ur(this,"onTouchMove",e=>{const{clientX:t,clientY:i}=e.targetTouches?e.targetTouches[0]:e,s=-(t-this.touchStart.x)*this.touchMultiplier,a=-(i-this.touchStart.y)*this.touchMultiplier;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:s,y:a},this.emitter.emit("scroll",{deltaX:s,deltaY:a,event:e})});ur(this,"onTouchEnd",e=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})});ur(this,"onWheel",e=>{let{deltaX:t,deltaY:i,deltaMode:s}=e;t*=s===1?ig:s===2?this.windowWidth:1,i*=s===1?ig:s===2?this.windowHeight:1,t*=this.wheelMultiplier,i*=this.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:e})});ur(this,"onWindowResize",()=>{this.windowWidth=window.innerWidth,this.windowHeight=window.innerHeight});this.element=e,this.wheelMultiplier=t,this.touchMultiplier=i,this.touchStart={x:null,y:null},this.emitter=new D0,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,{passive:!1}),this.element.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.addEventListener("touchend",this.onTouchEnd,{passive:!1})}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,{passive:!1}),this.element.removeEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.removeEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.removeEventListener("touchend",this.onTouchEnd,{passive:!1})}}class sS{constructor({wrapper:e=window,content:t=document.documentElement,wheelEventsTarget:i=e,eventsTarget:s=i,smoothWheel:a=!0,syncTouch:u=!1,syncTouchLerp:c=.075,touchInertiaMultiplier:d=35,duration:h,easing:p=(P=>Math.min(1,1.001-Math.pow(2,-10*P))),lerp:_=!h&&.1,infinite:g=!1,orientation:S="vertical",gestureOrientation:E="vertical",touchMultiplier:M=1,wheelMultiplier:y=1,autoResize:v=!0,__experimental__naiveDimensions:D=!1}={}){this.__isSmooth=!1,this.__isScrolling=!1,this.__isStopped=!1,this.__isLocked=!1,this.onVirtualScroll=({deltaX:P,deltaY:C,event:N})=>{if(N.ctrlKey)return;const U=N.type.includes("touch"),L=N.type.includes("wheel");if(this.options.syncTouch&&U&&N.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();const k=P===0&&C===0,w=this.options.gestureOrientation==="vertical"&&C===0||this.options.gestureOrientation==="horizontal"&&P===0;if(k||w)return;let A=N.composedPath();if(A=A.slice(0,A.indexOf(this.rootElement)),A.find((re=>{var ce,ie,V,F,J;return((ce=re.hasAttribute)===null||ce===void 0?void 0:ce.call(re,"data-lenis-prevent"))||U&&((ie=re.hasAttribute)===null||ie===void 0?void 0:ie.call(re,"data-lenis-prevent-touch"))||L&&((V=re.hasAttribute)===null||V===void 0?void 0:V.call(re,"data-lenis-prevent-wheel"))||((F=re.classList)===null||F===void 0?void 0:F.contains("lenis"))&&!(!((J=re.classList)===null||J===void 0)&&J.contains("lenis-stopped"))})))return;if(this.isStopped||this.isLocked)return void N.preventDefault();if(this.isSmooth=this.options.syncTouch&&U||this.options.smoothWheel&&L,!this.isSmooth)return this.isScrolling=!1,void this.animate.stop();N.preventDefault();let B=C;this.options.gestureOrientation==="both"?B=Math.abs(C)>Math.abs(P)?C:P:this.options.gestureOrientation==="horizontal"&&(B=P);const K=U&&this.options.syncTouch,$=U&&N.type==="touchend"&&Math.abs(B)>5;$&&(B=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+B,Object.assign({programmatic:!1},K?{lerp:$?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(!this.__preventNextScrollEvent&&!this.isScrolling){const P=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.direction=Math.sign(this.animatedScroll-P),this.emit()}},window.lenisVersion="1.0.42",e!==document.documentElement&&e!==document.body||(e=window),this.options={wrapper:e,content:t,wheelEventsTarget:i,eventsTarget:s,smoothWheel:a,syncTouch:u,syncTouchLerp:c,touchInertiaMultiplier:d,duration:h,easing:p,lerp:_,infinite:g,gestureOrientation:E,orientation:S,touchMultiplier:M,wheelMultiplier:y,autoResize:v,__experimental__naiveDimensions:D},this.animate=new nS,this.emitter=new D0,this.dimensions=new iS({wrapper:e,content:t,autoResize:v}),this.toggleClassName("lenis",!0),this.velocity=0,this.isLocked=!1,this.isStopped=!1,this.isSmooth=u||a,this.isScrolling=!1,this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll=new rS(s,{touchMultiplier:M,wheelMultiplier:y}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.toggleClassName("lenis",!1),this.toggleClassName("lenis-smooth",!1),this.toggleClassName("lenis-scrolling",!1),this.toggleClassName("lenis-stopped",!1),this.toggleClassName("lenis-locked",!1)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}setScroll(e){this.isHorizontal?this.rootElement.scrollLeft=e:this.rootElement.scrollTop=e}resize(){this.dimensions.resize()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(e){const t=e-(this.time||e);this.time=e,this.animate.advance(.001*t)}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,duration:a=this.options.duration,easing:u=this.options.easing,lerp:c=!a&&this.options.lerp,onComplete:d,force:h=!1,programmatic:p=!0}={}){if(!this.isStopped&&!this.isLocked||h){if(["top","left","start"].includes(e))e=0;else if(["bottom","right","end"].includes(e))e=this.limit;else{let _;if(typeof e=="string"?_=document.querySelector(e):e!=null&&e.nodeType&&(_=e),_){if(this.options.wrapper!==window){const S=this.options.wrapper.getBoundingClientRect();t-=this.isHorizontal?S.left:S.top}const g=_.getBoundingClientRect();e=(this.isHorizontal?g.left:g.top)+this.animatedScroll}}if(typeof e=="number"){if(e+=t,e=Math.round(e),this.options.infinite?p&&(this.targetScroll=this.animatedScroll=this.scroll):e=b0(0,e,this.limit),i)return this.animatedScroll=this.targetScroll=e,this.setScroll(this.scroll),this.reset(),void(d==null||d(this));if(!p){if(e===this.targetScroll)return;this.targetScroll=e}this.animate.fromTo(this.animatedScroll,e,{duration:a,easing:u,lerp:c,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling=!0},onUpdate:(_,g)=>{this.isScrolling=!0,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),p&&(this.targetScroll=_),g||this.emit(),g&&(this.reset(),this.emit(),d==null||d(this),this.__preventNextScrollEvent=!0,requestAnimationFrame((()=>{delete this.__preventNextScrollEvent})))}})}}}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?(e=this.animatedScroll,t=this.limit,(e%t+t)%t):this.animatedScroll;var e,t}get progress(){return this.limit===0?1:this.scroll/this.limit}get isSmooth(){return this.__isSmooth}set isSmooth(e){this.__isSmooth!==e&&(this.__isSmooth=e,this.toggleClassName("lenis-smooth",e))}get isScrolling(){return this.__isScrolling}set isScrolling(e){this.__isScrolling!==e&&(this.__isScrolling=e,this.toggleClassName("lenis-scrolling",e))}get isStopped(){return this.__isStopped}set isStopped(e){this.__isStopped!==e&&(this.__isStopped=e,this.toggleClassName("lenis-stopped",e))}get isLocked(){return this.__isLocked}set isLocked(e){this.__isLocked!==e&&(this.__isLocked=e,this.toggleClassName("lenis-locked",e))}get className(){let e="lenis";return this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isSmooth&&(e+=" lenis-smooth"),e}toggleClassName(e,t){this.rootElement.classList.toggle(e,t),this.emitter.emit("className change",this)}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),L0=(...o)=>o.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=qe.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:s="",children:a,iconNode:u,...c},d)=>qe.createElement("svg",{ref:d,...aS,width:e,height:e,stroke:o,strokeWidth:i?Number(t)*24/Number(e):t,className:L0("lucide",s),...c},[...u.map(([h,p])=>qe.createElement(h,p)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ci=(o,e)=>{const t=qe.forwardRef(({className:i,...s},a)=>qe.createElement(lS,{ref:a,iconNode:e,className:L0(`lucide-${oS(o)}`,i),...s}));return t.displayName=`${o}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=Ci("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=Ci("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=Ci("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=Ci("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=Ci("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=Ci("MessageSquarePlus",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M9 10h6",key:"9gxzsh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=Ci("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=Ci("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=Ci("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=Ci("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=Ci("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=Ci("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function _r(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function N0(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var fi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},nl={duration:.5,overwrite:!1,delay:0},Qh,xn,Ht,Ti=1e8,It=1/Ti,Yd=Math.PI*2,vS=Yd/4,xS=0,I0=Math.sqrt,yS=Math.cos,SS=Math.sin,mn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},Mr=function(e){return typeof e=="number"},Jh=function(e){return typeof e>"u"},Qi=function(e){return typeof e=="object"},qn=function(e){return e!==!1},ep=function(){return typeof window<"u"},wu=function(e){return Kt(e)||mn(e)},U0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Pn=Array.isArray,MS=/random\([^)]+\)/g,ES=/,\s*/g,og=/(?:-?\.?\d|\.)+/gi,F0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ad=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,O0=/[+-]=-?[.\d]+/,TS=/[^,'"\[\]\s]+/gi,wS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,jt,Yi,qd,tp,di={},ac={},k0,z0=function(e){return(ac=Ko(e,di))&&ei},np=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},il=function(e,t){return!t&&console.warn(e)},B0=function(e,t){return e&&(di[e]=t)&&ac&&(ac[e]=t)||di},rl=function(){return 0},AS={suppressEvents:!0,isStart:!0,kill:!1},Zu={suppressEvents:!0,kill:!1},CS={suppressEvents:!0},ip={},ss=[],$d={},V0,ai={},ld={},ag=30,Qu=[],rp="",sp=function(e){var t=e[0],i,s;if(Qi(t)||Kt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(s=Qu.length;s--&&!Qu[s].targetTest(t););i=Qu[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new uv(e[s],i)))||e.splice(s,1);return e},js=function(e){return e._gsap||sp(wi(e))[0]._gsap},H0=function(e,t,i){return(i=e[t])&&Kt(i)?e[t]():Jh(i)&&e.getAttribute&&e.getAttribute(t)||i},$n=function(e,t){return(e=e.split(",")).forEach(t)||e},Jt=function(e){return Math.round(e*1e5)/1e5||0},Xt=function(e){return Math.round(e*1e7)/1e7||0},Wo=function(e,t){var i=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+s:i==="-"?e-s:i==="*"?e*s:e/s},RS=function(e,t){for(var i=t.length,s=0;e.indexOf(t[s])<0&&++s<i;);return s<i},lc=function(){var e=ss.length,t=ss.slice(0),i,s;for($d={},ss.length=0,i=0;i<e;i++)s=t[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},op=function(e){return!!(e._initted||e._startAt||e.add)},G0=function(e,t,i,s){ss.length&&!xn&&lc(),e.render(t,i,!!(xn&&t<0&&op(e))),ss.length&&!xn&&lc()},W0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(TS).length<2?t:mn(e)?e.trim():e},X0=function(e){return e},hi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},PS=function(e){return function(t,i){for(var s in i)s in t||s==="duration"&&e||s==="ease"||(t[s]=i[s])}},Ko=function(e,t){for(var i in t)e[i]=t[i];return e},lg=function o(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Qi(t[i])?o(e[i]||(e[i]={}),t[i]):t[i]);return e},uc=function(e,t){var i={},s;for(s in e)s in t||(i[s]=e[s]);return i},Ja=function(e){var t=e.parent||jt,i=e.keyframes?PS(Pn(e.keyframes)):hi;if(qn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},bS=function(e,t){for(var i=e.length,s=i===t.length;s&&i--&&e[i]===t[i];);return i<0},j0=function(e,t,i,s,a){var u=e[s],c;if(a)for(c=t[a];u&&u[a]>c;)u=u._prev;return u?(t._next=u._next,u._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[s]=t,t._prev=u,t.parent=t._dp=e,t},vc=function(e,t,i,s){i===void 0&&(i="_first"),s===void 0&&(s="_last");var a=t._prev,u=t._next;a?a._next=u:e[i]===t&&(e[i]=u),u?u._prev=a:e[s]===t&&(e[s]=a),t._next=t._prev=t.parent=null},us=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ys=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},DS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Kd=function(e,t,i,s){return e._startAt&&(xn?e._startAt.revert(Zu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},LS=function o(e){return!e||e._ts&&o(e.parent)},ug=function(e){return e._repeat?Zo(e._tTime,e=e.duration()+e._rDelay)*e:0},Zo=function(e,t){var i=Math.floor(e=Xt(e/t));return e&&i===e?i-1:i},cc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},xc=function(e){return e._end=Xt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},yc=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Xt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),xc(e),i._dirty||Ys(i,e)),e},Y0=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=cc(e.rawTime(),t),(!t._dur||fl(0,t.totalDuration(),i)-t._tTime>It)&&t.render(i,!0)),Ys(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-It}},$i=function(e,t,i,s){return t.parent&&us(t),t._start=Xt((Mr(i)?i:i||e!==jt?Si(e,i,t):e._time)+t._delay),t._end=Xt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),j0(e,t,"_first","_last",e._sort?"_start":0),Zd(t)||(e._recent=t),s||Y0(e,t),e._ts<0&&yc(e,e._tTime),e},q0=function(e,t){return(di.ScrollTrigger||np("scrollTrigger",t))&&di.ScrollTrigger.create(t,e)},$0=function(e,t,i,s,a){if(lp(e,t,a),!e._initted)return 1;if(!i&&e._pt&&!xn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&V0!==li.frame)return ss.push(e),e._lazy=[a,s],1},NS=function o(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||o(t))},Zd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},IS=function(e,t,i,s){var a=e.ratio,u=t<0||!t&&(!e._start&&NS(e)&&!(!e._initted&&Zd(e))||(e._ts<0||e._dp._ts<0)&&!Zd(e))?0:1,c=e._rDelay,d=0,h,p,_;if(c&&e._repeat&&(d=fl(0,e._tDur,t),p=Zo(d,c),e._yoyo&&p&1&&(u=1-u),p!==Zo(e._tTime,c)&&(a=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==a||xn||s||e._zTime===It||!t&&e._zTime){if(!e._initted&&$0(e,t,s,i,d))return;for(_=e._zTime,e._zTime=t||(i?It:0),i||(i=t&&!_),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,h=e._pt;h;)h.r(u,h.d),h=h._next;t<0&&Kd(e,t,i,!0),e._onUpdate&&!i&&ui(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&ui(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===u&&(u&&us(e,1),!i&&!xn&&(ui(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},US=function(e,t,i){var s;if(i>t)for(s=e._first;s&&s._start<=i;){if(s.data==="isPause"&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=i;){if(s.data==="isPause"&&s._start<t)return s;s=s._prev}},Qo=function(e,t,i,s){var a=e._repeat,u=Xt(t)||0,c=e._tTime/e._tDur;return c&&!s&&(e._time*=u/e._dur),e._dur=u,e._tDur=a?a<0?1e10:Xt(u*(a+1)+e._rDelay*a):u,c>0&&!s&&yc(e,e._tTime=e._tDur*c),e.parent&&xc(e),i||Ys(e.parent,e),e},cg=function(e){return e instanceof Yn?Ys(e):Qo(e,e._dur)},FS={_start:0,endTime:rl,totalDuration:rl},Si=function o(e,t,i){var s=e.labels,a=e._recent||FS,u=e.duration()>=Ti?a.endTime(!1):e._dur,c,d,h;return mn(t)&&(isNaN(t)||t in s)?(d=t.charAt(0),h=t.substr(-1)==="%",c=t.indexOf("="),d==="<"||d===">"?(c>=0&&(t=t.replace(/=/,"")),(d==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(c<0?a:i).totalDuration()/100:1)):c<0?(t in s||(s[t]=u),s[t]):(d=parseFloat(t.charAt(c-1)+t.substr(c+1)),h&&i&&(d=d/100*(Pn(i)?i[0]:i).totalDuration()),c>1?o(e,t.substr(0,c-1),i)+d:u+d)):t==null?u:+t},el=function(e,t,i){var s=Mr(t[1]),a=(s?2:1)+(e<2?0:1),u=t[a],c,d;if(s&&(u.duration=t[1]),u.parent=i,e){for(c=u,d=i;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=qn(d.vars.inherit)&&d.parent;u.immediateRender=qn(c.immediateRender),e<2?u.runBackwards=1:u.startAt=t[a-1]}return new sn(t[0],u,t[a+1])},hs=function(e,t){return e||e===0?t(e):t},fl=function(e,t,i){return i<e?e:i>t?t:i},Rn=function(e,t){return!mn(e)||!(t=wS.exec(e))?"":t[1]},OS=function(e,t,i){return hs(i,function(s){return fl(e,t,s)})},Qd=[].slice,K0=function(e,t){return e&&Qi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Qi(e[0]))&&!e.nodeType&&e!==Yi},kS=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(s){var a;return mn(s)&&!t||K0(s,1)?(a=i).push.apply(a,wi(s)):i.push(s)})||i},wi=function(e,t,i){return Ht&&!t&&Ht.selector?Ht.selector(e):mn(e)&&!i&&(qd||!Jo())?Qd.call((t||tp).querySelectorAll(e),0):Pn(e)?kS(e,i):K0(e)?Qd.call(e,0):e?[e]:[]},Jd=function(e){return e=wi(e)[0]||il("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return wi(t,i.querySelectorAll?i:i===e?il("Invalid scope")||tp.createElement("div"):e)}},Z0=function(e){return e.sort(function(){return .5-Math.random()})},Q0=function(e){if(Kt(e))return e;var t=Qi(e)?e:{each:e},i=qs(t.ease),s=t.from||0,a=parseFloat(t.base)||0,u={},c=s>0&&s<1,d=isNaN(s)||c,h=t.axis,p=s,_=s;return mn(s)?p=_={center:.5,edges:.5,end:1}[s]||0:!c&&d&&(p=s[0],_=s[1]),function(g,S,E){var M=(E||t).length,y=u[M],v,D,P,C,N,U,L,k,w;if(!y){if(w=t.grid==="auto"?0:(t.grid||[1,Ti])[1],!w){for(L=-Ti;L<(L=E[w++].getBoundingClientRect().left)&&w<M;);w<M&&w--}for(y=u[M]=[],v=d?Math.min(w,M)*p-.5:s%w,D=w===Ti?0:d?M*_/w-.5:s/w|0,L=0,k=Ti,U=0;U<M;U++)P=U%w-v,C=D-(U/w|0),y[U]=N=h?Math.abs(h==="y"?C:P):I0(P*P+C*C),N>L&&(L=N),N<k&&(k=N);s==="random"&&Z0(y),y.max=L-k,y.min=k,y.v=M=(parseFloat(t.amount)||parseFloat(t.each)*(w>M?M-1:h?h==="y"?M/w:w:Math.max(w,M/w))||0)*(s==="edges"?-1:1),y.b=M<0?a-M:a,y.u=Rn(t.amount||t.each)||0,i=i&&M<0?ZS(i):i}return M=(y[g]-y.min)/y.max||0,Xt(y.b+(i?i(M):M)*y.v)+y.u}},eh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var s=Xt(Math.round(parseFloat(i)/e)*e*t);return(s-s%1)/t+(Mr(i)?0:Rn(i))}},J0=function(e,t){var i=Pn(e),s,a;return!i&&Qi(e)&&(s=i=e.radius||Ti,e.values?(e=wi(e.values),(a=!Mr(e[0]))&&(s*=s)):e=eh(e.increment)),hs(t,i?Kt(e)?function(u){return a=e(u),Math.abs(a-u)<=s?a:u}:function(u){for(var c=parseFloat(a?u.x:u),d=parseFloat(a?u.y:0),h=Ti,p=0,_=e.length,g,S;_--;)a?(g=e[_].x-c,S=e[_].y-d,g=g*g+S*S):g=Math.abs(e[_]-c),g<h&&(h=g,p=_);return p=!s||h<=s?e[p]:u,a||p===u||Mr(u)?p:p+Rn(u)}:eh(e))},ev=function(e,t,i,s){return hs(Pn(e)?!t:i===!0?!!(i=0):!s,function(){return Pn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*s)/s})},zS=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(s){return t.reduce(function(a,u){return u(a)},s)}},BS=function(e,t){return function(i){return e(parseFloat(i))+(t||Rn(i))}},VS=function(e,t,i){return nv(e,t,0,1,i)},tv=function(e,t,i){return hs(i,function(s){return e[~~t(s)]})},HS=function o(e,t,i){var s=t-e;return Pn(e)?tv(e,o(0,e.length),t):hs(i,function(a){return(s+(a-e)%s)%s+e})},GS=function o(e,t,i){var s=t-e,a=s*2;return Pn(e)?tv(e,o(0,e.length-1),t):hs(i,function(u){return u=(a+(u-e)%a)%a||0,e+(u>s?a-u:u)})},sl=function(e){return e.replace(MS,function(t){var i=t.indexOf("[")+1,s=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(ES);return ev(i?s:+s[0],i?0:+s[1],+s[2]||1e-5)})},nv=function(e,t,i,s,a){var u=t-e,c=s-i;return hs(a,function(d){return i+((d-e)/u*c||0)})},WS=function o(e,t,i,s){var a=isNaN(e+t)?0:function(S){return(1-S)*e+S*t};if(!a){var u=mn(e),c={},d,h,p,_,g;if(i===!0&&(s=1)&&(i=null),u)e={p:e},t={p:t};else if(Pn(e)&&!Pn(t)){for(p=[],_=e.length,g=_-2,h=1;h<_;h++)p.push(o(e[h-1],e[h]));_--,a=function(E){E*=_;var M=Math.min(g,~~E);return p[M](E-M)},i=t}else s||(e=Ko(Pn(e)?[]:{},e));if(!p){for(d in t)ap.call(c,e,d,"get",t[d]);a=function(E){return fp(E,c)||(u?e.p:e)}}}return hs(i,a)},fg=function(e,t,i){var s=e.labels,a=Ti,u,c,d;for(u in s)c=s[u]-t,c<0==!!i&&c&&a>(c=Math.abs(c))&&(d=u,a=c);return d},ui=function(e,t,i){var s=e.vars,a=s[t],u=Ht,c=e._ctx,d,h,p;if(a)return d=s[t+"Params"],h=s.callbackScope||e,i&&ss.length&&lc(),c&&(Ht=c),p=d?a.apply(h,d):a.call(h),Ht=u,p},Ka=function(e){return us(e),e.scrollTrigger&&e.scrollTrigger.kill(!!xn),e.progress()<1&&ui(e,"onInterrupt"),e},Ho,iv=[],rv=function(e){if(e)if(e=!e.name&&e.default||e,ep()||e.headless){var t=e.name,i=Kt(e),s=t&&!i&&e.init?function(){this._props=[]}:e,a={init:rl,render:fp,add:ap,kill:aM,modifier:oM,rawVars:0},u={targetTest:0,get:0,getSetter:cp,aliases:{},register:0};if(Jo(),e!==s){if(ai[t])return;hi(s,hi(uc(e,a),u)),Ko(s.prototype,Ko(a,uc(e,u))),ai[s.prop=t]=s,e.targetTest&&(Qu.push(s),ip[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}B0(t,s),e.register&&e.register(ei,s,Kn)}else iv.push(e)},Nt=255,Za={aqua:[0,Nt,Nt],lime:[0,Nt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Nt],navy:[0,0,128],white:[Nt,Nt,Nt],olive:[128,128,0],yellow:[Nt,Nt,0],orange:[Nt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Nt,0,0],pink:[Nt,192,203],cyan:[0,Nt,Nt],transparent:[Nt,Nt,Nt,0]},ud=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Nt+.5|0},sv=function(e,t,i){var s=e?Mr(e)?[e>>16,e>>8&Nt,e&Nt]:0:Za.black,a,u,c,d,h,p,_,g,S,E;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Za[e])s=Za[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+a+a+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&Nt,s&Nt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&Nt,e&Nt]}else if(e.substr(0,3)==="hsl"){if(s=E=e.match(og),!t)d=+s[0]%360/360,h=+s[1]/100,p=+s[2]/100,u=p<=.5?p*(h+1):p+h-p*h,a=p*2-u,s.length>3&&(s[3]*=1),s[0]=ud(d+1/3,a,u),s[1]=ud(d,a,u),s[2]=ud(d-1/3,a,u);else if(~e.indexOf("="))return s=e.match(F0),i&&s.length<4&&(s[3]=1),s}else s=e.match(og)||Za.transparent;s=s.map(Number)}return t&&!E&&(a=s[0]/Nt,u=s[1]/Nt,c=s[2]/Nt,_=Math.max(a,u,c),g=Math.min(a,u,c),p=(_+g)/2,_===g?d=h=0:(S=_-g,h=p>.5?S/(2-_-g):S/(_+g),d=_===a?(u-c)/S+(u<c?6:0):_===u?(c-a)/S+2:(a-u)/S+4,d*=60),s[0]=~~(d+.5),s[1]=~~(h*100+.5),s[2]=~~(p*100+.5)),i&&s.length<4&&(s[3]=1),s},ov=function(e){var t=[],i=[],s=-1;return e.split(os).forEach(function(a){var u=a.match(Vo)||[];t.push.apply(t,u),i.push(s+=u.length+1)}),t.c=i,t},dg=function(e,t,i){var s="",a=(e+s).match(os),u=t?"hsla(":"rgba(",c=0,d,h,p,_;if(!a)return e;if(a=a.map(function(g){return(g=sv(g,t,1))&&u+(t?g[0]+","+g[1]+"%,"+g[2]+"%,"+g[3]:g.join(","))+")"}),i&&(p=ov(e),d=i.c,d.join(s)!==p.c.join(s)))for(h=e.replace(os,"1").split(Vo),_=h.length-1;c<_;c++)s+=h[c]+(~d.indexOf(c)?a.shift()||u+"0,0,0,0)":(p.length?p:a.length?a:i).shift());if(!h)for(h=e.split(os),_=h.length-1;c<_;c++)s+=h[c]+a[c];return s+h[_]},os=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Za)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),XS=/hsl[a]?\(/,av=function(e){var t=e.join(" "),i;if(os.lastIndex=0,os.test(t))return i=XS.test(t),e[1]=dg(e[1],i),e[0]=dg(e[0],i,ov(e[1])),!0},ol,li=(function(){var o=Date.now,e=500,t=33,i=o(),s=i,a=1e3/240,u=a,c=[],d,h,p,_,g,S,E=function M(y){var v=o()-s,D=y===!0,P,C,N,U;if((v>e||v<0)&&(i+=v-t),s+=v,N=s-i,P=N-u,(P>0||D)&&(U=++_.frame,g=N-_.time*1e3,_.time=N=N/1e3,u+=P+(P>=a?4:a-P),C=1),D||(d=h(M)),C)for(S=0;S<c.length;S++)c[S](N,g,U,y)};return _={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(y){return g/(1e3/(y||60))},wake:function(){k0&&(!qd&&ep()&&(Yi=qd=window,tp=Yi.document||{},di.gsap=ei,(Yi.gsapVersions||(Yi.gsapVersions=[])).push(ei.version),z0(ac||Yi.GreenSockGlobals||!Yi.gsap&&Yi||{}),iv.forEach(rv)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&_.sleep(),h=p||function(y){return setTimeout(y,u-_.time*1e3+1|0)},ol=1,E(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(d),ol=0,h=rl},lagSmoothing:function(y,v){e=y||1/0,t=Math.min(v||33,e)},fps:function(y){a=1e3/(y||240),u=_.time*1e3+a},add:function(y,v,D){var P=v?function(C,N,U,L){y(C,N,U,L),_.remove(P)}:y;return _.remove(y),c[D?"unshift":"push"](P),Jo(),P},remove:function(y,v){~(v=c.indexOf(y))&&c.splice(v,1)&&S>=v&&S--},_listeners:c},_})(),Jo=function(){return!ol&&li.wake()},vt={},jS=/^[\d.\-M][\d.\-,\s]/,YS=/["']/g,qS=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),s=i[0],a=1,u=i.length,c,d,h;a<u;a++)d=i[a],c=a!==u-1?d.lastIndexOf(","):d.length,h=d.substr(0,c),t[s]=isNaN(h)?h.replace(YS,"").trim():+h,s=d.substr(c+1).trim();return t},$S=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<i?e.indexOf(")",i+1):i)},KS=function(e){var t=(e+"").split("("),i=vt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[qS(t[1])]:$S(e).split(",").map(W0)):vt._CE&&jS.test(e)?vt._CE("",e):i},ZS=function(e){return function(t){return 1-e(1-t)}},qs=function(e,t){return e&&(Kt(e)?e:vt[e]||KS(e))||t},Js=function(e,t,i,s){i===void 0&&(i=function(d){return 1-t(1-d)}),s===void 0&&(s=function(d){return d<.5?t(d*2)/2:1-t((1-d)*2)/2});var a={easeIn:t,easeOut:i,easeInOut:s},u;return $n(e,function(c){vt[c]=di[c]=a,vt[u=c.toLowerCase()]=i;for(var d in a)vt[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=vt[c+"."+d]=a[d]}),a},lv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},cd=function o(e,t,i){var s=t>=1?t:1,a=(i||(e?.3:.45))/(t<1?t:1),u=a/Yd*(Math.asin(1/s)||0),c=function(p){return p===1?1:s*Math.pow(2,-10*p)*SS((p-u)*a)+1},d=e==="out"?c:e==="in"?function(h){return 1-c(1-h)}:lv(c);return a=Yd/a,d.config=function(h,p){return o(e,h,p)},d},fd=function o(e,t){t===void 0&&(t=1.70158);var i=function(u){return u?--u*u*((t+1)*u+t)+1:0},s=e==="out"?i:e==="in"?function(a){return 1-i(1-a)}:lv(i);return s.config=function(a){return o(e,a)},s};$n("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var t=e<5?e+1:e;Js(o+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});vt.Linear.easeNone=vt.none=vt.Linear.easeIn;Js("Elastic",cd("in"),cd("out"),cd());(function(o,e){var t=1/e,i=2*t,s=2.5*t,a=function(c){return c<t?o*c*c:c<i?o*Math.pow(c-1.5/e,2)+.75:c<s?o*(c-=2.25/e)*c+.9375:o*Math.pow(c-2.625/e,2)+.984375};Js("Bounce",function(u){return 1-a(1-u)},a)})(7.5625,2.75);Js("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});Js("Circ",function(o){return-(I0(1-o*o)-1)});Js("Sine",function(o){return o===1?1:-yS(o*vS)+1});Js("Back",fd("in"),fd("out"),fd());vt.SteppedEase=vt.steps=di.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,s=e+(t?0:1),a=t?1:0,u=1-It;return function(c){return((s*fl(0,u,c)|0)+a)*i}}};nl.ease=vt["quad.out"];$n("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return rp+=o+","+o+"Params,"});var uv=function(e,t){this.id=xS++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:H0,this.set=t?t.getSetter:cp},al=(function(){function o(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Qo(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),ol||li.wake()}var e=o.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Qo(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,s){if(Jo(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(yc(this,i),!a._dp||a.parent||Y0(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&$i(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),G0(this,i,s)),this},e.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+ug(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},e.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+ug(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,s){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*a,s):this._repeat?Zo(this._tTime,a)+1:1},e.timeScale=function(i,s){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===i)return this;var a=this.parent&&this._ts?cc(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-It?0:this._rts,this.totalTime(fl(-Math.abs(this._delay),this.totalDuration(),a),s!==!1),xc(this),DS(this)},e.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Jo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==It&&(this._tTime-=It)))),this):this._ps},e.startTime=function(i){if(arguments.length){this._start=Xt(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&$i(s,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(qn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var s=this.parent||this._dp;return s?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?cc(s.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=CS);var s=xn;return xn=i,op(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),xn=s,this},e.globalTime=function(i){for(var s=this,a=arguments.length?i:s.rawTime();s;)a=s._start+a/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):a},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,cg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,cg(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,s){return this.totalTime(Si(this,i),qn(s))},e.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,qn(s)),this._dur||(this._zTime=-It),this},e.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},e.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var i=this.parent||this._dp,s=this._start,a;return!!(!i||this._ts&&this._initted&&i.isActive()&&(a=i.rawTime(!0))>=s&&a<this.endTime(!0)-It)},e.eventCallback=function(i,s,a){var u=this.vars;return arguments.length>1?(s?(u[i]=s,a&&(u[i+"Params"]=a),i==="onUpdate"&&(this._onUpdate=s)):delete u[i],this):u[i]},e.then=function(i){var s=this,a=s._prom;return new Promise(function(u){var c=Kt(i)?i:X0,d=function(){var p=s.then;s.then=null,a&&a(),Kt(c)&&(c=c(s))&&(c.then||c===s)&&(s.then=p),u(c),s.then=p};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?d():s._prom=d})},e.kill=function(){Ka(this)},o})();hi(al.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var Yn=(function(o){N0(e,o);function e(i,s){var a;return i===void 0&&(i={}),a=o.call(this,i)||this,a.labels={},a.smoothChildTiming=!!i.smoothChildTiming,a.autoRemoveChildren=!!i.autoRemoveChildren,a._sort=qn(i.sortChildren),jt&&$i(i.parent||jt,_r(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),i.scrollTrigger&&q0(_r(a),i.scrollTrigger),a}var t=e.prototype;return t.to=function(s,a,u){return el(0,arguments,this),this},t.from=function(s,a,u){return el(1,arguments,this),this},t.fromTo=function(s,a,u,c){return el(2,arguments,this),this},t.set=function(s,a,u){return a.duration=0,a.parent=this,Ja(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new sn(s,a,Si(this,u),1),this},t.call=function(s,a,u){return $i(this,sn.delayedCall(0,s,a),u)},t.staggerTo=function(s,a,u,c,d,h,p){return u.duration=a,u.stagger=u.stagger||c,u.onComplete=h,u.onCompleteParams=p,u.parent=this,new sn(s,u,Si(this,d)),this},t.staggerFrom=function(s,a,u,c,d,h,p){return u.runBackwards=1,Ja(u).immediateRender=qn(u.immediateRender),this.staggerTo(s,a,u,c,d,h,p)},t.staggerFromTo=function(s,a,u,c,d,h,p,_){return c.startAt=u,Ja(c).immediateRender=qn(c.immediateRender),this.staggerTo(s,a,c,d,h,p,_)},t.render=function(s,a,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,h=this._dur,p=s<=0?0:Xt(s),_=this._zTime<0!=s<0&&(this._initted||!h),g,S,E,M,y,v,D,P,C,N,U,L;if(this!==jt&&p>d&&s>=0&&(p=d),p!==this._tTime||u||_){if(c!==this._time&&h&&(p+=this._time-c,s+=this._time-c),g=p,C=this._start,P=this._ts,v=!P,_&&(h||(c=this._zTime),(s||!a)&&(this._zTime=s)),this._repeat){if(U=this._yoyo,y=h+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(y*100+s,a,u);if(g=Xt(p%y),p===d?(M=this._repeat,g=h):(N=Xt(p/y),M=~~N,M&&M===N&&(g=h,M--),g>h&&(g=h)),N=Zo(this._tTime,y),!c&&this._tTime&&N!==M&&this._tTime-N*y-this._dur<=0&&(N=M),U&&M&1&&(g=h-g,L=1),M!==N&&!this._lock){var k=U&&N&1,w=k===(U&&M&1);if(M<N&&(k=!k),c=k?0:p%h?h:p,this._lock=1,this.render(c||(L?0:Xt(M*y)),a,!h)._lock=0,this._tTime=p,!a&&this.parent&&ui(this,"onRepeat"),this.vars.repeatRefresh&&!L&&(this.invalidate()._lock=1,N=M),c&&c!==this._time||v!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,d=this._tDur,w&&(this._lock=2,c=k?h:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!L&&this.invalidate()),this._lock=0,!this._ts&&!v)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(D=US(this,Xt(c),Xt(g)),D&&(p-=g-(g=D._start))),this._tTime=p,this._time=g,this._act=!!P,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,c=0),!c&&p&&h&&!a&&!N&&(ui(this,"onStart"),this._tTime!==p))return this;if(g>=c&&s>=0)for(S=this._first;S;){if(E=S._next,(S._act||g>=S._start)&&S._ts&&D!==S){if(S.parent!==this)return this.render(s,a,u);if(S.render(S._ts>0?(g-S._start)*S._ts:(S._dirty?S.totalDuration():S._tDur)+(g-S._start)*S._ts,a,u),g!==this._time||!this._ts&&!v){D=0,E&&(p+=this._zTime=-It);break}}S=E}else{S=this._last;for(var A=s<0?s:g;S;){if(E=S._prev,(S._act||A<=S._end)&&S._ts&&D!==S){if(S.parent!==this)return this.render(s,a,u);if(S.render(S._ts>0?(A-S._start)*S._ts:(S._dirty?S.totalDuration():S._tDur)+(A-S._start)*S._ts,a,u||xn&&op(S)),g!==this._time||!this._ts&&!v){D=0,E&&(p+=this._zTime=A?-It:It);break}}S=E}}if(D&&!a&&(this.pause(),D.render(g>=c?0:-It)._zTime=g>=c?1:-1,this._ts))return this._start=C,xc(this),this.render(s,a,u);this._onUpdate&&!a&&ui(this,"onUpdate",!0),(p===d&&this._tTime>=this.totalDuration()||!p&&c)&&(C===this._start||Math.abs(P)!==Math.abs(this._ts))&&(this._lock||((s||!h)&&(p===d&&this._ts>0||!p&&this._ts<0)&&us(this,1),!a&&!(s<0&&!c)&&(p||c||!d)&&(ui(this,p===d&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<d&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(s,a){var u=this;if(Mr(a)||(a=Si(this,a,s)),!(s instanceof al)){if(Pn(s))return s.forEach(function(c){return u.add(c,a)}),this;if(mn(s))return this.addLabel(s,a);if(Kt(s))s=sn.delayedCall(0,s);else return this}return this!==s?$i(this,s,a):this},t.getChildren=function(s,a,u,c){s===void 0&&(s=!0),a===void 0&&(a=!0),u===void 0&&(u=!0),c===void 0&&(c=-Ti);for(var d=[],h=this._first;h;)h._start>=c&&(h instanceof sn?a&&d.push(h):(u&&d.push(h),s&&d.push.apply(d,h.getChildren(!0,a,u)))),h=h._next;return d},t.getById=function(s){for(var a=this.getChildren(1,1,1),u=a.length;u--;)if(a[u].vars.id===s)return a[u]},t.remove=function(s){return mn(s)?this.removeLabel(s):Kt(s)?this.killTweensOf(s):(s.parent===this&&vc(this,s),s===this._recent&&(this._recent=this._last),Ys(this))},t.totalTime=function(s,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Xt(li.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),o.prototype.totalTime.call(this,s,a),this._forcing=0,this):this._tTime},t.addLabel=function(s,a){return this.labels[s]=Si(this,a),this},t.removeLabel=function(s){return delete this.labels[s],this},t.addPause=function(s,a,u){var c=sn.delayedCall(0,a||rl,u);return c.data="isPause",this._hasPause=1,$i(this,c,Si(this,s))},t.removePause=function(s){var a=this._first;for(s=Si(this,s);a;)a._start===s&&a.data==="isPause"&&us(a),a=a._next},t.killTweensOf=function(s,a,u){for(var c=this.getTweensOf(s,u),d=c.length;d--;)ns!==c[d]&&c[d].kill(s,a);return this},t.getTweensOf=function(s,a){for(var u=[],c=wi(s),d=this._first,h=Mr(a),p;d;)d instanceof sn?RS(d._targets,c)&&(h?(!ns||d._initted&&d._ts)&&d.globalTime(0)<=a&&d.globalTime(d.totalDuration())>a:!a||d.isActive())&&u.push(d):(p=d.getTweensOf(c,a)).length&&u.push.apply(u,p),d=d._next;return u},t.tweenTo=function(s,a){a=a||{};var u=this,c=Si(u,s),d=a,h=d.startAt,p=d.onStart,_=d.onStartParams,g=d.immediateRender,S,E=sn.to(u,hi({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:a.duration||Math.abs((c-(h&&"time"in h?h.time:u._time))/u.timeScale())||It,onStart:function(){if(u.pause(),!S){var y=a.duration||Math.abs((c-(h&&"time"in h?h.time:u._time))/u.timeScale());E._dur!==y&&Qo(E,y,0,1).render(E._time,!0,!0),S=1}p&&p.apply(E,_||[])}},a));return g?E.render(0):E},t.tweenFromTo=function(s,a,u){return this.tweenTo(a,hi({startAt:{time:Si(this,s)}},u))},t.recent=function(){return this._recent},t.nextLabel=function(s){return s===void 0&&(s=this._time),fg(this,Si(this,s))},t.previousLabel=function(s){return s===void 0&&(s=this._time),fg(this,Si(this,s),1)},t.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(s,a,u){u===void 0&&(u=0);var c=this._first,d=this.labels,h;for(s=Xt(s);c;)c._start>=u&&(c._start+=s,c._end+=s),c=c._next;if(a)for(h in d)d[h]>=u&&(d[h]+=s);return Ys(this)},t.invalidate=function(s){var a=this._first;for(this._lock=0;a;)a.invalidate(s),a=a._next;return o.prototype.invalidate.call(this,s)},t.clear=function(s){s===void 0&&(s=!0);for(var a=this._first,u;a;)u=a._next,this.remove(a),a=u;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),Ys(this)},t.totalDuration=function(s){var a=0,u=this,c=u._last,d=Ti,h,p,_;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-s:s));if(u._dirty){for(_=u.parent;c;)h=c._prev,c._dirty&&c.totalDuration(),p=c._start,p>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,$i(u,c,p-c._delay,1)._lock=0):d=p,p<0&&c._ts&&(a-=p,(!_&&!u._dp||_&&_.smoothChildTiming)&&(u._start+=Xt(p/u._ts),u._time-=p,u._tTime-=p),u.shiftChildren(-p,!1,-1/0),d=0),c._end>a&&c._ts&&(a=c._end),c=h;Qo(u,u===jt&&u._time>a?u._time:a,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(s){if(jt._ts&&(G0(jt,cc(s,jt)),V0=li.frame),li.frame>=ag){ag+=fi.autoSleep||120;var a=jt._first;if((!a||!a._ts)&&fi.autoSleep&&li._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||li.sleep()}}},e})(al);hi(Yn.prototype,{_lock:0,_hasPause:0,_forcing:0});var QS=function(e,t,i,s,a,u,c){var d=new Kn(this._pt,e,t,0,1,mv,null,a),h=0,p=0,_,g,S,E,M,y,v,D;for(d.b=i,d.e=s,i+="",s+="",(v=~s.indexOf("random("))&&(s=sl(s)),u&&(D=[i,s],u(D,e,t),i=D[0],s=D[1]),g=i.match(ad)||[];_=ad.exec(s);)E=_[0],M=s.substring(h,_.index),S?S=(S+1)%5:M.substr(-5)==="rgba("&&(S=1),E!==g[p++]&&(y=parseFloat(g[p-1])||0,d._pt={_next:d._pt,p:M||p===1?M:",",s:y,c:E.charAt(1)==="="?Wo(y,E)-y:parseFloat(E)-y,m:S&&S<4?Math.round:0},h=ad.lastIndex);return d.c=h<s.length?s.substring(h,s.length):"",d.fp=c,(O0.test(s)||v)&&(d.e=0),this._pt=d,d},ap=function(e,t,i,s,a,u,c,d,h,p){Kt(s)&&(s=s(a||0,e,u));var _=e[t],g=i!=="get"?i:Kt(_)?h?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():_,S=Kt(_)?h?iM:hv:up,E;if(mn(s)&&(~s.indexOf("random(")&&(s=sl(s)),s.charAt(1)==="="&&(E=Wo(g,s)+(Rn(g)||0),(E||E===0)&&(s=E))),!p||g!==s||th)return!isNaN(g*s)&&s!==""?(E=new Kn(this._pt,e,t,+g||0,s-(g||0),typeof _=="boolean"?sM:pv,0,S),h&&(E.fp=h),c&&E.modifier(c,this,e),this._pt=E):(!_&&!(t in e)&&np(t,s),QS.call(this,e,t,g,s,S,d||fi.stringFilter,h))},JS=function(e,t,i,s,a){if(Kt(e)&&(e=tl(e,a,t,i,s)),!Qi(e)||e.style&&e.nodeType||Pn(e)||U0(e))return mn(e)?tl(e,a,t,i,s):e;var u={},c;for(c in e)u[c]=tl(e[c],a,t,i,s);return u},cv=function(e,t,i,s,a,u){var c,d,h,p;if(ai[e]&&(c=new ai[e]).init(a,c.rawVars?t[e]:JS(t[e],s,a,u,i),i,s,u)!==!1&&(i._pt=d=new Kn(i._pt,a,e,0,1,c.render,c,0,c.priority),i!==Ho))for(h=i._ptLookup[i._targets.indexOf(a)],p=c._props.length;p--;)h[c._props[p]]=d;return c},ns,th,lp=function o(e,t,i){var s=e.vars,a=s.ease,u=s.startAt,c=s.immediateRender,d=s.lazy,h=s.onUpdate,p=s.runBackwards,_=s.yoyoEase,g=s.keyframes,S=s.autoRevert,E=e._dur,M=e._startAt,y=e._targets,v=e.parent,D=v&&v.data==="nested"?v.vars.targets:y,P=e._overwrite==="auto"&&!Qh,C=e.timeline,N=s.easeReverse||_,U,L,k,w,A,B,K,$,re,ce,ie,V,F;if(C&&(!g||!a)&&(a="none"),e._ease=qs(a,nl.ease),e._rEase=N&&(qs(N)||e._ease),e._from=!C&&!!s.runBackwards,e._from&&(e.ratio=1),!C||g&&!s.stagger){if($=y[0]?js(y[0]).harness:0,V=$&&s[$.prop],U=uc(s,ip),M&&(M._zTime<0&&M.progress(1),t<0&&p&&c&&!S?M.render(-1,!0):M.revert(p&&E?Zu:AS),M._lazy=0),u){if(us(e._startAt=sn.set(y,hi({data:"isStart",overwrite:!1,parent:v,immediateRender:!0,lazy:!M&&qn(d),startAt:null,delay:0,onUpdate:h&&function(){return ui(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(xn||!c&&!S)&&e._startAt.revert(Zu),c&&E&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(p&&E&&!M){if(t&&(c=!1),k=hi({overwrite:!1,data:"isFromStart",lazy:c&&!M&&qn(d),immediateRender:c,stagger:0,parent:v},U),V&&(k[$.prop]=V),us(e._startAt=sn.set(y,k)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(xn?e._startAt.revert(Zu):e._startAt.render(-1,!0)),e._zTime=t,!c)o(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,d=E&&qn(d)||d&&!E,L=0;L<y.length;L++){if(A=y[L],K=A._gsap||sp(y)[L]._gsap,e._ptLookup[L]=ce={},$d[K.id]&&ss.length&&lc(),ie=D===y?L:D.indexOf(A),$&&(re=new $).init(A,V||U,e,ie,D)!==!1&&(e._pt=w=new Kn(e._pt,A,re.name,0,1,re.render,re,0,re.priority),re._props.forEach(function(J){ce[J]=w}),re.priority&&(B=1)),!$||V)for(k in U)ai[k]&&(re=cv(k,U,e,ie,A,D))?re.priority&&(B=1):ce[k]=w=ap.call(e,A,k,"get",U[k],ie,D,0,s.stringFilter);e._op&&e._op[L]&&e.kill(A,e._op[L]),P&&e._pt&&(ns=e,jt.killTweensOf(A,ce,e.globalTime(t)),F=!e.parent,ns=0),e._pt&&d&&($d[K.id]=1)}B&&_v(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!F,g&&t<=0&&C.render(Ti,!0,!0)},eM=function(e,t,i,s,a,u,c,d){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,_,g,S;if(!h)for(h=e._ptCache[t]=[],g=e._ptLookup,S=e._targets.length;S--;){if(p=g[S][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return th=1,e.vars[t]="+=0",lp(e,c),th=0,d?il(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(p)}for(S=h.length;S--;)_=h[S],p=_._pt||_,p.s=(s||s===0)&&!a?s:p.s+(s||0)+u*p.c,p.c=i-p.s,_.e&&(_.e=Jt(i)+Rn(_.e)),_.b&&(_.b=p.s+Rn(_.b))},tM=function(e,t){var i=e[0]?js(e[0]).harness:0,s=i&&i.aliases,a,u,c,d;if(!s)return t;a=Ko({},t);for(u in s)if(u in a)for(d=s[u].split(","),c=d.length;c--;)a[d[c]]=a[u];return a},nM=function(e,t,i,s){var a=t.ease||s||"power1.inOut",u,c;if(Pn(t))c=i[e]||(i[e]=[]),t.forEach(function(d,h){return c.push({t:h/(t.length-1)*100,v:d,e:a})});else for(u in t)c=i[u]||(i[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:t[u],e:a})},tl=function(e,t,i,s,a){return Kt(e)?e.call(t,i,s,a):mn(e)&&~e.indexOf("random(")?sl(e):e},fv=rp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",dv={};$n(fv+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return dv[o]=1});var sn=(function(o){N0(e,o);function e(i,s,a,u){var c;typeof s=="number"&&(a.duration=s,s=a,a=null),c=o.call(this,u?s:Ja(s))||this;var d=c.vars,h=d.duration,p=d.delay,_=d.immediateRender,g=d.stagger,S=d.overwrite,E=d.keyframes,M=d.defaults,y=d.scrollTrigger,v=s.parent||jt,D=(Pn(i)||U0(i)?Mr(i[0]):"length"in s)?[i]:wi(i),P,C,N,U,L,k,w,A;if(c._targets=D.length?sp(D):il("GSAP target "+i+" not found. https://gsap.com",!fi.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=S,E||g||wu(h)||wu(p)){s=c.vars;var B=s.easeReverse||s.yoyoEase;if(P=c.timeline=new Yn({data:"nested",defaults:M||{},targets:v&&v.data==="nested"?v.vars.targets:D}),P.kill(),P.parent=P._dp=_r(c),P._start=0,g||wu(h)||wu(p)){if(U=D.length,w=g&&Q0(g),Qi(g))for(L in g)~fv.indexOf(L)&&(A||(A={}),A[L]=g[L]);for(C=0;C<U;C++)N=uc(s,dv),N.stagger=0,B&&(N.easeReverse=B),A&&Ko(N,A),k=D[C],N.duration=+tl(h,_r(c),C,k,D),N.delay=(+tl(p,_r(c),C,k,D)||0)-c._delay,!g&&U===1&&N.delay&&(c._delay=p=N.delay,c._start+=p,N.delay=0),P.to(k,N,w?w(C,k,D):0),P._ease=vt.none;P.duration()?h=p=0:c.timeline=0}else if(E){Ja(hi(P.vars.defaults,{ease:"none"})),P._ease=qs(E.ease||s.ease||"none");var K=0,$,re,ce;if(Pn(E))E.forEach(function(ie){return P.to(D,ie,">")}),P.duration();else{N={};for(L in E)L==="ease"||L==="easeEach"||nM(L,E[L],N,E.easeEach);for(L in N)for($=N[L].sort(function(ie,V){return ie.t-V.t}),K=0,C=0;C<$.length;C++)re=$[C],ce={ease:re.e,duration:(re.t-(C?$[C-1].t:0))/100*h},ce[L]=re.v,P.to(D,ce,K),K+=ce.duration;P.duration()<h&&P.to({},{duration:h-P.duration()})}}h||c.duration(h=P.duration())}else c.timeline=0;return S===!0&&!Qh&&(ns=_r(c),jt.killTweensOf(D),ns=0),$i(v,_r(c),a),s.reversed&&c.reverse(),s.paused&&c.paused(!0),(_||!h&&!E&&c._start===Xt(v._time)&&qn(_)&&LS(_r(c))&&v.data!=="nested")&&(c._tTime=-It,c.render(Math.max(0,-p)||0)),y&&q0(_r(c),y),c}var t=e.prototype;return t.render=function(s,a,u){var c=this._time,d=this._tDur,h=this._dur,p=s<0,_=s>d-It&&!p?d:s<It?0:s,g,S,E,M,y,v,D,P;if(!h)IS(this,s,a,u);else if(_!==this._tTime||!s||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(g=_,P=this.timeline,this._repeat){if(M=h+this._rDelay,this._repeat<-1&&p)return this.totalTime(M*100+s,a,u);if(g=Xt(_%M),_===d?(E=this._repeat,g=h):(y=Xt(_/M),E=~~y,E&&E===y?(g=h,E--):g>h&&(g=h)),v=this._yoyo&&E&1,v&&(g=h-g),y=Zo(this._tTime,M),g===c&&!u&&this._initted&&E===y)return this._tTime=_,this;E!==y&&this.vars.repeatRefresh&&!v&&!this._lock&&g!==M&&this._initted&&(this._lock=u=1,this.render(Xt(M*E),!0).invalidate()._lock=0)}if(!this._initted){if($0(this,p?s:g,u,a,_))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&E!==y))return this;if(h!==this._dur)return this.render(s,a,u)}if(this._rEase){var C=g<c;if(C!==this._inv){var N=C?c:h-c;this._inv=C,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=N?(C?-1:1)/N:0,this._invScale=C?-this.ratio:1-this.ratio,this._invEase=C?this._rEase:this._ease}this.ratio=D=this._invRatio+this._invScale*this._invEase((g-this._invTime)*this._invRecip)}else this.ratio=D=this._ease(g/h);if(this._from&&(this.ratio=D=1-D),this._tTime=_,this._time=g,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&_&&!a&&!y&&(ui(this,"onStart"),this._tTime!==_))return this;for(S=this._pt;S;)S.r(D,S.d),S=S._next;P&&P.render(s<0?s:P._dur*P._ease(g/this._dur),a,u)||this._startAt&&(this._zTime=s),this._onUpdate&&!a&&(p&&Kd(this,s,a,u),ui(this,"onUpdate")),this._repeat&&E!==y&&this.vars.onRepeat&&!a&&this.parent&&ui(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(p&&!this._onUpdate&&Kd(this,s,!0,!0),(s||!h)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&us(this,1),!a&&!(p&&!c)&&(_||c||v)&&(ui(this,_===d?"onComplete":"onReverseComplete",!0),this._prom&&!(_<d&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),o.prototype.invalidate.call(this,s)},t.resetTo=function(s,a,u,c,d){ol||li.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||lp(this,h),p=this._ease(h/this._dur),eM(this,s,a,u,c,p,h,d)?this.resetTo(s,a,u,c,1):(yc(this,0),this.parent||j0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(s,a){if(a===void 0&&(a="all"),!s&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?Ka(this):this.scrollTrigger&&this.scrollTrigger.kill(!!xn),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(s,a,ns&&ns.vars.overwrite!==!0)._first||Ka(this),this.parent&&u!==this.timeline.totalDuration()&&Qo(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=s?wi(s):c,h=this._ptLookup,p=this._pt,_,g,S,E,M,y,v;if((!a||a==="all")&&bS(c,d))return a==="all"&&(this._pt=0),Ka(this);for(_=this._op=this._op||[],a!=="all"&&(mn(a)&&(M={},$n(a,function(D){return M[D]=1}),a=M),a=tM(c,a)),v=c.length;v--;)if(~d.indexOf(c[v])){g=h[v],a==="all"?(_[v]=a,E=g,S={}):(S=_[v]=_[v]||{},E=a);for(M in E)y=g&&g[M],y&&((!("kill"in y.d)||y.d.kill(M)===!0)&&vc(this,y,"_pt"),delete g[M]),S!=="all"&&(S[M]=1)}return this._initted&&!this._pt&&p&&Ka(this),this},e.to=function(s,a){return new e(s,a,arguments[2])},e.from=function(s,a){return el(1,arguments)},e.delayedCall=function(s,a,u,c){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:a,onReverseComplete:a,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(s,a,u){return el(2,arguments)},e.set=function(s,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(s,a)},e.killTweensOf=function(s,a,u){return jt.killTweensOf(s,a,u)},e})(al);hi(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});$n("staggerTo,staggerFrom,staggerFromTo",function(o){sn[o]=function(){var e=new Yn,t=Qd.call(arguments,0);return t.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,t)}});var up=function(e,t,i){return e[t]=i},hv=function(e,t,i){return e[t](i)},iM=function(e,t,i,s){return e[t](s.fp,i)},rM=function(e,t,i){return e.setAttribute(t,i)},cp=function(e,t){return Kt(e[t])?hv:Jh(e[t])&&e.setAttribute?rM:up},pv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},sM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},mv=function(e,t){var i=t._pt,s="";if(!e&&t.b)s=t.b;else if(e===1&&t.e)s=t.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+s,i=i._next;s+=t.c}t.set(t.t,t.p,s,t)},fp=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},oM=function(e,t,i,s){for(var a=this._pt,u;a;)u=a._next,a.p===s&&a.modifier(e,t,i),a=u},aM=function(e){for(var t=this._pt,i,s;t;)s=t._next,t.p===e&&!t.op||t.op===e?vc(this,t,"_pt"):t.dep||(i=1),t=s;return!i},lM=function(e,t,i,s){s.mSet(e,t,s.m.call(s.tween,i,s.mt),s)},_v=function(e){for(var t=e._pt,i,s,a,u;t;){for(i=t._next,s=a;s&&s.pr>t.pr;)s=s._next;(t._prev=s?s._prev:u)?t._prev._next=t:a=t,(t._next=s)?s._prev=t:u=t,t=i}e._pt=a},Kn=(function(){function o(t,i,s,a,u,c,d,h,p){this.t=i,this.s=a,this.c=u,this.p=s,this.r=c||pv,this.d=d||this,this.set=h||up,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=o.prototype;return e.modifier=function(i,s,a){this.mSet=this.mSet||this.set,this.set=lM,this.m=i,this.mt=a,this.tween=s},o})();$n(rp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return ip[o]=1});di.TweenMax=di.TweenLite=sn;di.TimelineLite=di.TimelineMax=Yn;jt=new Yn({sortChildren:!1,defaults:nl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});fi.stringFilter=av;var $s=[],Ju={},uM=[],hg=0,cM=0,dd=function(e){return(Ju[e]||uM).map(function(t){return t()})},nh=function(){var e=Date.now(),t=[];e-hg>2&&(dd("matchMediaInit"),$s.forEach(function(i){var s=i.queries,a=i.conditions,u,c,d,h;for(c in s)u=Yi.matchMedia(s[c]).matches,u&&(d=1),u!==a[c]&&(a[c]=u,h=1);h&&(i.revert(),d&&t.push(i))}),dd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),hg=e,dd("matchMedia"))},gv=(function(){function o(t,i){this.selector=i&&Jd(i),this.data=[],this._r=[],this.isReverted=!1,this.id=cM++,t&&this.add(t)}var e=o.prototype;return e.add=function(i,s,a){Kt(i)&&(a=s,s=i,i=Kt);var u=this,c=function(){var h=Ht,p=u.selector,_;return h&&h!==u&&h.data.push(u),a&&(u.selector=Jd(a)),Ht=u,_=s.apply(u,arguments),Kt(_)&&u._r.push(_),Ht=h,u.selector=p,u.isReverted=!1,_};return u.last=c,i===Kt?c(u,function(d){return u.add(null,d)}):i?u[i]=c:c},e.ignore=function(i){var s=Ht;Ht=null,i(this),Ht=s},e.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof o?i.push.apply(i,s.getTweens()):s instanceof sn&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,s){var a=this;if(i?(function(){for(var c=a.getTweens(),d=a.data.length,h;d--;)h=a.data[d],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(p){return c.splice(c.indexOf(p),1)}));for(c.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,_){return _.g-p.g||-1/0}).forEach(function(p){return p.t.revert(i)}),d=a.data.length;d--;)h=a.data[d],h instanceof Yn?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof sn)&&h.revert&&h.revert(i);a._r.forEach(function(p){return p(i,a)}),a.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),s)for(var u=$s.length;u--;)$s[u].id===this.id&&$s.splice(u,1)},e.revert=function(i){this.kill(i||{})},o})(),fM=(function(){function o(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=o.prototype;return e.add=function(i,s,a){Qi(i)||(i={matches:i});var u=new gv(0,a||this.scope),c=u.conditions={},d,h,p;Ht&&!u.selector&&(u.selector=Ht.selector),this.contexts.push(u),s=u.add("onMatch",s),u.queries=i;for(h in i)h==="all"?p=1:(d=Yi.matchMedia(i[h]),d&&($s.indexOf(u)<0&&$s.push(u),(c[h]=d.matches)&&(p=1),d.addListener?d.addListener(nh):d.addEventListener("change",nh)));return p&&s(u,function(_){return u.add(null,_)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},o})(),fc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(s){return rv(s)})},timeline:function(e){return new Yn(e)},getTweensOf:function(e,t){return jt.getTweensOf(e,t)},getProperty:function(e,t,i,s){mn(e)&&(e=wi(e)[0]);var a=js(e||{}).get,u=i?X0:W0;return i==="native"&&(i=""),e&&(t?u((ai[t]&&ai[t].get||a)(e,t,i,s)):function(c,d,h){return u((ai[c]&&ai[c].get||a)(e,c,d,h))})},quickSetter:function(e,t,i){if(e=wi(e),e.length>1){var s=e.map(function(p){return ei.quickSetter(p,t,i)}),a=s.length;return function(p){for(var _=a;_--;)s[_](p)}}e=e[0]||{};var u=ai[t],c=js(e),d=c.harness&&(c.harness.aliases||{})[t]||t,h=u?function(p){var _=new u;Ho._pt=0,_.init(e,i?p+i:p,Ho,0,[e]),_.render(1,_),Ho._pt&&fp(1,Ho)}:c.set(e,d);return u?h:function(p){return h(e,d,i?p+i:p,c,1)}},quickTo:function(e,t,i){var s,a=ei.to(e,hi((s={},s[t]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),u=function(d,h,p){return a.resetTo(t,d,h,p)};return u.tween=a,u},isTweening:function(e){return jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=qs(e.ease,nl.ease)),lg(nl,e||{})},config:function(e){return lg(fi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,s=e.plugins,a=e.defaults,u=e.extendTimeline;(s||"").split(",").forEach(function(c){return c&&!ai[c]&&!di[c]&&il(t+" effect requires "+c+" plugin.")}),ld[t]=function(c,d,h){return i(wi(c),hi(d||{},a),h)},u&&(Yn.prototype[t]=function(c,d,h){return this.add(ld[t](c,Qi(d)?d:(h=d)&&{},this),h)})},registerEase:function(e,t){vt[e]=qs(t)},parseEase:function(e,t){return arguments.length?qs(e,t):vt},getById:function(e){return jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Yn(e),s,a;for(i.smoothChildTiming=qn(e.smoothChildTiming),jt.remove(i),i._dp=0,i._time=i._tTime=jt._time,s=jt._first;s;)a=s._next,(t||!(!s._dur&&s instanceof sn&&s.vars.onComplete===s._targets[0]))&&$i(i,s,s._start-s._delay),s=a;return $i(jt,i,0),i},context:function(e,t){return e?new gv(e,t):Ht},matchMedia:function(e){return new fM(e)},matchMediaRefresh:function(){return $s.forEach(function(e){var t=e.conditions,i,s;for(s in t)t[s]&&(t[s]=!1,i=1);i&&e.revert()})||nh()},addEventListener:function(e,t){var i=Ju[e]||(Ju[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Ju[e],s=i&&i.indexOf(t);s>=0&&i.splice(s,1)},utils:{wrap:HS,wrapYoyo:GS,distribute:Q0,random:ev,snap:J0,normalize:VS,getUnit:Rn,clamp:OS,splitColor:sv,toArray:wi,selector:Jd,mapRange:nv,pipe:zS,unitize:BS,interpolate:WS,shuffle:Z0},install:z0,effects:ld,ticker:li,updateRoot:Yn.updateRoot,plugins:ai,globalTimeline:jt,core:{PropTween:Kn,globals:B0,Tween:sn,Timeline:Yn,Animation:al,getCache:js,_removeLinkedListItem:vc,reverting:function(){return xn},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return Qh=e}}};$n("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return fc[o]=sn[o]});li.add(Yn.updateRoot);Ho=fc.to({},{duration:0});var dM=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},hM=function(e,t){var i=e._targets,s,a,u;for(s in t)for(a=i.length;a--;)u=e._ptLookup[a][s],u&&(u=u.d)&&(u._pt&&(u=dM(u,s)),u&&u.modifier&&u.modifier(t[s],e,i[a],s))},hd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(s,a,u){u._onInit=function(c){var d,h;if(mn(a)&&(d={},$n(a,function(p){return d[p]=1}),a=d),t){d={};for(h in a)d[h]=t(a[h]);a=d}hM(c,a)}}}},ei=fc.registerPlugin({name:"attr",init:function(e,t,i,s,a){var u,c,d;this.tween=i;for(u in t)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",t[u],s,a,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,t){for(var i=t._pt;i;)xn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},hd("roundProps",eh),hd("modifiers"),hd("snap",J0))||fc;sn.version=Yn.version=ei.version="3.15.0";k0=1;ep()&&Jo();vt.Power0;vt.Power1;vt.Power2;vt.Power3;vt.Power4;vt.Linear;vt.Quad;vt.Cubic;vt.Quart;vt.Quint;vt.Strong;vt.Elastic;vt.Back;vt.SteppedEase;vt.Bounce;vt.Sine;vt.Expo;vt.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var pg,is,Xo,dp,Gs,mg,hp,pM=function(){return typeof window<"u"},Er={},ks=180/Math.PI,jo=Math.PI/180,wo=Math.atan2,_g=1e8,pp=/([A-Z])/g,mM=/(left|right|width|margin|padding|x)/i,_M=/[\s,\(]\S/,Ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ih=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},gM=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},vM=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},xM=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},yM=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},vv=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},xv=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},SM=function(e,t,i){return e.style[t]=i},MM=function(e,t,i){return e.style.setProperty(t,i)},EM=function(e,t,i){return e._gsap[t]=i},TM=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},wM=function(e,t,i,s,a){var u=e._gsap;u.scaleX=u.scaleY=i,u.renderTransform(a,u)},AM=function(e,t,i,s,a){var u=e._gsap;u[t]=i,u.renderTransform(a,u)},Yt="transform",Zn=Yt+"Origin",CM=function o(e,t){var i=this,s=this.target,a=s.style,u=s._gsap;if(e in Er&&a){if(this.tfm=this.tfm||{},e!=="transform")e=Ki[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return i.tfm[c]=gr(s,c)}):this.tfm[e]=u.x?u[e]:gr(s,e),e===Zn&&(this.tfm.zOrigin=u.zOrigin);else return Ki.transform.split(",").forEach(function(c){return o.call(i,c,t)});if(this.props.indexOf(Yt)>=0)return;u.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Zn,t,"")),e=Yt}(a||t)&&this.props.push(e,t,a[e])},yv=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},RM=function(){var e=this.props,t=this.target,i=t.style,s=t._gsap,a,u;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?i[e[a]]=e[a+2]:i.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(pp,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)s[u]=this.tfm[u];s.svg&&(s.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=hp(),(!a||!a.isStart)&&!i[Yt]&&(yv(i),s.zOrigin&&i[Zn]&&(i[Zn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Sv=function(e,t){var i={target:e,props:[],revert:RM,save:CM};return e._gsap||ei.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(s){return i.save(s)}),i},Mv,rh=function(e,t){var i=is.createElementNS?is.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):is.createElement(e);return i&&i.style?i:is.createElement(e)},ci=function o(e,t,i){var s=getComputedStyle(e);return s[t]||s.getPropertyValue(t.replace(pp,"-$1").toLowerCase())||s.getPropertyValue(t)||!i&&o(e,ea(t)||t,1)||""},gg="O,Moz,ms,Ms,Webkit".split(","),ea=function(e,t,i){var s=t||Gs,a=s.style,u=5;if(e in a&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(gg[u]+e in a););return u<0?null:(u===3?"ms":u>=0?gg[u]:"")+e},sh=function(){pM()&&window.document&&(pg=window,is=pg.document,Xo=is.documentElement,Gs=rh("div")||{style:{}},rh("div"),Yt=ea(Yt),Zn=Yt+"Origin",Gs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Mv=!!ea("perspective"),hp=ei.core.reverting,dp=1)},vg=function(e){var t=e.ownerSVGElement,i=rh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),a;s.style.display="block",i.appendChild(s),Xo.appendChild(i);try{a=s.getBBox()}catch{}return i.removeChild(s),Xo.removeChild(i),a},xg=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Ev=function(e){var t,i;try{t=e.getBBox()}catch{t=vg(e),i=1}return t&&(t.width||t.height)||i||(t=vg(e)),t&&!t.width&&!t.x&&!t.y?{x:+xg(e,["x","cx","x1"])||0,y:+xg(e,["y","cy","y1"])||0,width:0,height:0}:t},Tv=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ev(e))},cs=function(e,t){if(t){var i=e.style,s;t in Er&&t!==Zn&&(t=Yt),i.removeProperty?(s=t.substr(0,2),(s==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(s==="--"?t:t.replace(pp,"-$1").toLowerCase())):i.removeAttribute(t)}},rs=function(e,t,i,s,a,u){var c=new Kn(e._pt,t,i,0,1,u?xv:vv);return e._pt=c,c.b=s,c.e=a,e._props.push(i),c},yg={deg:1,rad:1,turn:1},PM={grid:1,flex:1},fs=function o(e,t,i,s){var a=parseFloat(i)||0,u=(i+"").trim().substr((a+"").length)||"px",c=Gs.style,d=mM.test(t),h=e.tagName.toLowerCase()==="svg",p=(h?"client":"offset")+(d?"Width":"Height"),_=100,g=s==="px",S=s==="%",E,M,y,v;if(s===u||!a||yg[s]||yg[u])return a;if(u!=="px"&&!g&&(a=o(e,t,i,"px")),v=e.getCTM&&Tv(e),(S||u==="%")&&(Er[t]||~t.indexOf("adius")))return E=v?e.getBBox()[d?"width":"height"]:e[p],Jt(S?a/E*_:a/100*E);if(c[d?"width":"height"]=_+(g?u:s),M=s!=="rem"&&~t.indexOf("adius")||s==="em"&&e.appendChild&&!h?e:e.parentNode,v&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===is||!M.appendChild)&&(M=is.body),y=M._gsap,y&&S&&y.width&&d&&y.time===li.time&&!y.uncache)return Jt(a/y.width*_);if(S&&(t==="height"||t==="width")){var D=e.style[t];e.style[t]=_+s,E=e[p],D?e.style[t]=D:cs(e,t)}else(S||u==="%")&&!PM[ci(M,"display")]&&(c.position=ci(e,"position")),M===e&&(c.position="static"),M.appendChild(Gs),E=Gs[p],M.removeChild(Gs),c.position="absolute";return d&&S&&(y=js(M),y.time=li.time,y.width=M[p]),Jt(g?E*a/_:E&&a?_/E*a:0)},gr=function(e,t,i,s){var a;return dp||sh(),t in Ki&&t!=="transform"&&(t=Ki[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(a=ul(e,s),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:hc(ci(e,Zn))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||s||~(a+"").indexOf("calc("))&&(a=dc[t]&&dc[t](e,t,i)||ci(e,t)||H0(e,t)||(t==="opacity"?1:0))),i&&!~(a+"").trim().indexOf(" ")?fs(e,t,a,i)+i:a},bM=function(e,t,i,s){if(!i||i==="none"){var a=ea(t,e,1),u=a&&ci(e,a,1);u&&u!==i?(t=a,i=u):t==="borderColor"&&(i=ci(e,"borderTopColor"))}var c=new Kn(this._pt,e.style,t,0,1,mv),d=0,h=0,p,_,g,S,E,M,y,v,D,P,C,N;if(c.b=i,c.e=s,i+="",s+="",s.substring(0,6)==="var(--"&&(s=ci(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(M=e.style[t],e.style[t]=s,s=ci(e,t)||s,M?e.style[t]=M:cs(e,t)),p=[i,s],av(p),i=p[0],s=p[1],g=i.match(Vo)||[],N=s.match(Vo)||[],N.length){for(;_=Vo.exec(s);)y=_[0],D=s.substring(d,_.index),E?E=(E+1)%5:(D.substr(-5)==="rgba("||D.substr(-5)==="hsla(")&&(E=1),y!==(M=g[h++]||"")&&(S=parseFloat(M)||0,C=M.substr((S+"").length),y.charAt(1)==="="&&(y=Wo(S,y)+C),v=parseFloat(y),P=y.substr((v+"").length),d=Vo.lastIndex-P.length,P||(P=P||fi.units[t]||C,d===s.length&&(s+=P,c.e+=P)),C!==P&&(S=fs(e,t,M,P)||0),c._pt={_next:c._pt,p:D||h===1?D:",",s:S,c:v-S,m:E&&E<4||t==="zIndex"?Math.round:0});c.c=d<s.length?s.substring(d,s.length):""}else c.r=t==="display"&&s==="none"?xv:vv;return O0.test(s)&&(c.e=0),this._pt=c,c},Sg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},DM=function(e){var t=e.split(" "),i=t[0],s=t[1]||"50%";return(i==="top"||i==="bottom"||s==="left"||s==="right")&&(e=i,i=s,s=e),t[0]=Sg[i]||i,t[1]=Sg[s]||s,t.join(" ")},LM=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,s=i.style,a=t.u,u=i._gsap,c,d,h;if(a==="all"||a===!0)s.cssText="",d=1;else for(a=a.split(","),h=a.length;--h>-1;)c=a[h],Er[c]&&(d=1,c=c==="transformOrigin"?Zn:Yt),cs(i,c);d&&(cs(i,Yt),u&&(u.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",ul(i,1),u.uncache=1,yv(s)))}},dc={clearProps:function(e,t,i,s,a){if(a.data!=="isFromStart"){var u=e._pt=new Kn(e._pt,t,i,0,0,LM);return u.u=s,u.pr=-10,u.tween=a,e._props.push(i),1}}},ll=[1,0,0,1,0,0],wv={},Av=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Mg=function(e){var t=ci(e,Yt);return Av(t)?ll:t.substr(7).match(F0).map(Jt)},mp=function(e,t){var i=e._gsap||js(e),s=e.style,a=Mg(e),u,c,d,h;return i.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,a=[d.a,d.b,d.c,d.d,d.e,d.f],a.join(",")==="1,0,0,1,0,0"?ll:a):(a===ll&&!e.offsetParent&&e!==Xo&&!i.svg&&(d=s.display,s.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,c=e.nextElementSibling,Xo.appendChild(e)),a=Mg(e),d?s.display=d:cs(e,"display"),h&&(c?u.insertBefore(e,c):u?u.appendChild(e):Xo.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},oh=function(e,t,i,s,a,u){var c=e._gsap,d=a||mp(e,!0),h=c.xOrigin||0,p=c.yOrigin||0,_=c.xOffset||0,g=c.yOffset||0,S=d[0],E=d[1],M=d[2],y=d[3],v=d[4],D=d[5],P=t.split(" "),C=parseFloat(P[0])||0,N=parseFloat(P[1])||0,U,L,k,w;i?d!==ll&&(L=S*y-E*M)&&(k=C*(y/L)+N*(-M/L)+(M*D-y*v)/L,w=C*(-E/L)+N*(S/L)-(S*D-E*v)/L,C=k,N=w):(U=Ev(e),C=U.x+(~P[0].indexOf("%")?C/100*U.width:C),N=U.y+(~(P[1]||P[0]).indexOf("%")?N/100*U.height:N)),s||s!==!1&&c.smooth?(v=C-h,D=N-p,c.xOffset=_+(v*S+D*M)-v,c.yOffset=g+(v*E+D*y)-D):c.xOffset=c.yOffset=0,c.xOrigin=C,c.yOrigin=N,c.smooth=!!s,c.origin=t,c.originIsAbsolute=!!i,e.style[Zn]="0px 0px",u&&(rs(u,c,"xOrigin",h,C),rs(u,c,"yOrigin",p,N),rs(u,c,"xOffset",_,c.xOffset),rs(u,c,"yOffset",g,c.yOffset)),e.setAttribute("data-svg-origin",C+" "+N)},ul=function(e,t){var i=e._gsap||new uv(e);if("x"in i&&!t&&!i.uncache)return i;var s=e.style,a=i.scaleX<0,u="px",c="deg",d=getComputedStyle(e),h=ci(e,Zn)||"0",p,_,g,S,E,M,y,v,D,P,C,N,U,L,k,w,A,B,K,$,re,ce,ie,V,F,J,ne,z,se,Le,Q,de;return p=_=g=M=y=v=D=P=C=0,S=E=1,i.svg=!!(e.getCTM&&Tv(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(s[Yt]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[Yt]!=="none"?d[Yt]:"")),s.scale=s.rotate=s.translate="none"),L=mp(e,i.svg),i.svg&&(i.uncache?(F=e.getBBox(),h=i.xOrigin-F.x+"px "+(i.yOrigin-F.y)+"px",V=""):V=!t&&e.getAttribute("data-svg-origin"),oh(e,V||h,!!V||i.originIsAbsolute,i.smooth!==!1,L)),N=i.xOrigin||0,U=i.yOrigin||0,L!==ll&&(B=L[0],K=L[1],$=L[2],re=L[3],p=ce=L[4],_=ie=L[5],L.length===6?(S=Math.sqrt(B*B+K*K),E=Math.sqrt(re*re+$*$),M=B||K?wo(K,B)*ks:0,D=$||re?wo($,re)*ks+M:0,D&&(E*=Math.abs(Math.cos(D*jo))),i.svg&&(p-=N-(N*B+U*$),_-=U-(N*K+U*re))):(de=L[6],Le=L[7],ne=L[8],z=L[9],se=L[10],Q=L[11],p=L[12],_=L[13],g=L[14],k=wo(de,se),y=k*ks,k&&(w=Math.cos(-k),A=Math.sin(-k),V=ce*w+ne*A,F=ie*w+z*A,J=de*w+se*A,ne=ce*-A+ne*w,z=ie*-A+z*w,se=de*-A+se*w,Q=Le*-A+Q*w,ce=V,ie=F,de=J),k=wo(-$,se),v=k*ks,k&&(w=Math.cos(-k),A=Math.sin(-k),V=B*w-ne*A,F=K*w-z*A,J=$*w-se*A,Q=re*A+Q*w,B=V,K=F,$=J),k=wo(K,B),M=k*ks,k&&(w=Math.cos(k),A=Math.sin(k),V=B*w+K*A,F=ce*w+ie*A,K=K*w-B*A,ie=ie*w-ce*A,B=V,ce=F),y&&Math.abs(y)+Math.abs(M)>359.9&&(y=M=0,v=180-v),S=Jt(Math.sqrt(B*B+K*K+$*$)),E=Jt(Math.sqrt(ie*ie+de*de)),k=wo(ce,ie),D=Math.abs(k)>2e-4?k*ks:0,C=Q?1/(Q<0?-Q:Q):0),i.svg&&(V=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Av(ci(e,Yt)),V&&e.setAttribute("transform",V))),Math.abs(D)>90&&Math.abs(D)<270&&(a?(S*=-1,D+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,D+=D<=0?180:-180)),t=t||i.uncache,i.x=p-((i.xPercent=p&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+u,i.y=_-((i.yPercent=_&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-_)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+u,i.z=g+u,i.scaleX=Jt(S),i.scaleY=Jt(E),i.rotation=Jt(M)+c,i.rotationX=Jt(y)+c,i.rotationY=Jt(v)+c,i.skewX=D+c,i.skewY=P+c,i.transformPerspective=C+u,(i.zOrigin=parseFloat(h.split(" ")[2])||!t&&i.zOrigin||0)&&(s[Zn]=hc(h)),i.xOffset=i.yOffset=0,i.force3D=fi.force3D,i.renderTransform=i.svg?IM:Mv?Cv:NM,i.uncache=0,i},hc=function(e){return(e=e.split(" "))[0]+" "+e[1]},pd=function(e,t,i){var s=Rn(t);return Jt(parseFloat(t)+parseFloat(fs(e,"x",i+"px",s)))+s},NM=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Cv(e,t)},bs="0deg",Ga="0px",Ds=") ",Cv=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,u=i.x,c=i.y,d=i.z,h=i.rotation,p=i.rotationY,_=i.rotationX,g=i.skewX,S=i.skewY,E=i.scaleX,M=i.scaleY,y=i.transformPerspective,v=i.force3D,D=i.target,P=i.zOrigin,C="",N=v==="auto"&&e&&e!==1||v===!0;if(P&&(_!==bs||p!==bs)){var U=parseFloat(p)*jo,L=Math.sin(U),k=Math.cos(U),w;U=parseFloat(_)*jo,w=Math.cos(U),u=pd(D,u,L*w*-P),c=pd(D,c,-Math.sin(U)*-P),d=pd(D,d,k*w*-P+P)}y!==Ga&&(C+="perspective("+y+Ds),(s||a)&&(C+="translate("+s+"%, "+a+"%) "),(N||u!==Ga||c!==Ga||d!==Ga)&&(C+=d!==Ga||N?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+Ds),h!==bs&&(C+="rotate("+h+Ds),p!==bs&&(C+="rotateY("+p+Ds),_!==bs&&(C+="rotateX("+_+Ds),(g!==bs||S!==bs)&&(C+="skew("+g+", "+S+Ds),(E!==1||M!==1)&&(C+="scale("+E+", "+M+Ds),D.style[Yt]=C||"translate(0, 0)"},IM=function(e,t){var i=t||this,s=i.xPercent,a=i.yPercent,u=i.x,c=i.y,d=i.rotation,h=i.skewX,p=i.skewY,_=i.scaleX,g=i.scaleY,S=i.target,E=i.xOrigin,M=i.yOrigin,y=i.xOffset,v=i.yOffset,D=i.forceCSS,P=parseFloat(u),C=parseFloat(c),N,U,L,k,w;d=parseFloat(d),h=parseFloat(h),p=parseFloat(p),p&&(p=parseFloat(p),h+=p,d+=p),d||h?(d*=jo,h*=jo,N=Math.cos(d)*_,U=Math.sin(d)*_,L=Math.sin(d-h)*-g,k=Math.cos(d-h)*g,h&&(p*=jo,w=Math.tan(h-p),w=Math.sqrt(1+w*w),L*=w,k*=w,p&&(w=Math.tan(p),w=Math.sqrt(1+w*w),N*=w,U*=w)),N=Jt(N),U=Jt(U),L=Jt(L),k=Jt(k)):(N=_,k=g,U=L=0),(P&&!~(u+"").indexOf("px")||C&&!~(c+"").indexOf("px"))&&(P=fs(S,"x",u,"px"),C=fs(S,"y",c,"px")),(E||M||y||v)&&(P=Jt(P+E-(E*N+M*L)+y),C=Jt(C+M-(E*U+M*k)+v)),(s||a)&&(w=S.getBBox(),P=Jt(P+s/100*w.width),C=Jt(C+a/100*w.height)),w="matrix("+N+","+U+","+L+","+k+","+P+","+C+")",S.setAttribute("transform",w),D&&(S.style[Yt]=w)},UM=function(e,t,i,s,a){var u=360,c=mn(a),d=parseFloat(a)*(c&&~a.indexOf("rad")?ks:1),h=d-s,p=s+h+"deg",_,g;return c&&(_=a.split("_")[1],_==="short"&&(h%=u,h!==h%(u/2)&&(h+=h<0?u:-u)),_==="cw"&&h<0?h=(h+u*_g)%u-~~(h/u)*u:_==="ccw"&&h>0&&(h=(h-u*_g)%u-~~(h/u)*u)),e._pt=g=new Kn(e._pt,t,i,s,h,gM),g.e=p,g.u="deg",e._props.push(i),g},Eg=function(e,t){for(var i in t)e[i]=t[i];return e},FM=function(e,t,i){var s=Eg({},i._gsap),a="perspective,force3D,transformOrigin,svgOrigin",u=i.style,c,d,h,p,_,g,S,E;s.svg?(h=i.getAttribute("transform"),i.setAttribute("transform",""),u[Yt]=t,c=ul(i,1),cs(i,Yt),i.setAttribute("transform",h)):(h=getComputedStyle(i)[Yt],u[Yt]=t,c=ul(i,1),u[Yt]=h);for(d in Er)h=s[d],p=c[d],h!==p&&a.indexOf(d)<0&&(S=Rn(h),E=Rn(p),_=S!==E?fs(i,d,h,E):parseFloat(h),g=parseFloat(p),e._pt=new Kn(e._pt,c,d,_,g-_,ih),e._pt.u=E||0,e._props.push(d));Eg(c,s)};$n("padding,margin,Width,Radius",function(o,e){var t="Top",i="Right",s="Bottom",a="Left",u=(e<3?[t,i,s,a]:[t+a,t+i,s+i,s+a]).map(function(c){return e<2?o+c:"border"+c+o});dc[e>1?"border"+o:o]=function(c,d,h,p,_){var g,S;if(arguments.length<4)return g=u.map(function(E){return gr(c,E,h)}),S=g.join(" "),S.split(g[0]).length===5?g[0]:S;g=(p+"").split(" "),S={},u.forEach(function(E,M){return S[E]=g[M]=g[M]||g[(M-1)/2|0]}),c.init(d,S,_)}});var Rv={name:"css",register:sh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,s,a){var u=this._props,c=e.style,d=i.vars.startAt,h,p,_,g,S,E,M,y,v,D,P,C,N,U,L,k,w;dp||sh(),this.styles=this.styles||Sv(e),k=this.styles.props,this.tween=i;for(M in t)if(M!=="autoRound"&&(p=t[M],!(ai[M]&&cv(M,t,i,s,e,a)))){if(S=typeof p,E=dc[M],S==="function"&&(p=p.call(i,s,e,a),S=typeof p),S==="string"&&~p.indexOf("random(")&&(p=sl(p)),E)E(this,e,M,p,i)&&(L=1);else if(M.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(M)+"").trim(),p+="",os.lastIndex=0,os.test(h)||(y=Rn(h),v=Rn(p),v?y!==v&&(h=fs(e,M,h,v)+v):y&&(p+=y)),this.add(c,"setProperty",h,p,s,a,0,0,M),u.push(M),k.push(M,0,c[M]);else if(S!=="undefined"){if(d&&M in d?(h=typeof d[M]=="function"?d[M].call(i,s,e,a):d[M],mn(h)&&~h.indexOf("random(")&&(h=sl(h)),Rn(h+"")||h==="auto"||(h+=fi.units[M]||Rn(gr(e,M))||""),(h+"").charAt(1)==="="&&(h=gr(e,M))):h=gr(e,M),g=parseFloat(h),D=S==="string"&&p.charAt(1)==="="&&p.substr(0,2),D&&(p=p.substr(2)),_=parseFloat(p),M in Ki&&(M==="autoAlpha"&&(g===1&&gr(e,"visibility")==="hidden"&&_&&(g=0),k.push("visibility",0,c.visibility),rs(this,c,"visibility",g?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=Ki[M],~M.indexOf(",")&&(M=M.split(",")[0]))),P=M in Er,P){if(this.styles.save(M),w=p,S==="string"&&p.substring(0,6)==="var(--"){if(p=ci(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=p,p=ci(e,"perspective"),A?e.style.perspective=A:cs(e,"perspective")}_=parseFloat(p)}if(C||(N=e._gsap,N.renderTransform&&!t.parseTransform||ul(e,t.parseTransform),U=t.smoothOrigin!==!1&&N.smooth,C=this._pt=new Kn(this._pt,c,Yt,0,1,N.renderTransform,N,0,-1),C.dep=1),M==="scale")this._pt=new Kn(this._pt,N,"scaleY",N.scaleY,(D?Wo(N.scaleY,D+_):_)-N.scaleY||0,ih),this._pt.u=0,u.push("scaleY",M),M+="X";else if(M==="transformOrigin"){k.push(Zn,0,c[Zn]),p=DM(p),N.svg?oh(e,p,0,U,0,this):(v=parseFloat(p.split(" ")[2])||0,v!==N.zOrigin&&rs(this,N,"zOrigin",N.zOrigin,v),rs(this,c,M,hc(h),hc(p)));continue}else if(M==="svgOrigin"){oh(e,p,1,U,0,this);continue}else if(M in wv){UM(this,N,M,g,D?Wo(g,D+p):p);continue}else if(M==="smoothOrigin"){rs(this,N,"smooth",N.smooth,p);continue}else if(M==="force3D"){N[M]=p;continue}else if(M==="transform"){FM(this,p,e);continue}}else M in c||(M=ea(M)||M);if(P||(_||_===0)&&(g||g===0)&&!_M.test(p)&&M in c)y=(h+"").substr((g+"").length),_||(_=0),v=Rn(p)||(M in fi.units?fi.units[M]:y),y!==v&&(g=fs(e,M,h,v)),this._pt=new Kn(this._pt,P?N:c,M,g,(D?Wo(g,D+_):_)-g,!P&&(v==="px"||M==="zIndex")&&t.autoRound!==!1?yM:ih),this._pt.u=v||0,P&&w!==p?(this._pt.b=h,this._pt.e=w,this._pt.r=xM):y!==v&&v!=="%"&&(this._pt.b=h,this._pt.r=vM);else if(M in c)bM.call(this,e,M,h,D?D+p:p);else if(M in e)this.add(e,M,h||e[M],D?D+p:p,s,a);else if(M!=="parseTransform"){np(M,p);continue}P||(M in c?k.push(M,0,c[M]):typeof e[M]=="function"?k.push(M,2,e[M]()):k.push(M,1,h||e[M])),u.push(M)}}L&&_v(this)},render:function(e,t){if(t.tween._time||!hp())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:gr,aliases:Ki,getSetter:function(e,t,i){var s=Ki[t];return s&&s.indexOf(",")<0&&(t=s),t in Er&&t!==Zn&&(e._gsap.x||gr(e,"x"))?i&&mg===i?t==="scale"?TM:EM:(mg=i||{})&&(t==="scale"?wM:AM):e.style&&!Jh(e.style[t])?SM:~t.indexOf("-")?MM:cp(e,t)},core:{_removeProperty:cs,_getMatrix:mp}};ei.utils.checkPrefix=ea;ei.core.getStyleSaver=Sv;(function(o,e,t,i){var s=$n(o+","+e+","+t,function(a){Er[a]=1});$n(e,function(a){fi.units[a]="deg",wv[a]=1}),Ki[s[13]]=o+","+e,$n(i,function(a){var u=a.split(":");Ki[u[1]]=s[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");$n("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){fi.units[o]="px"});ei.registerPlugin(Rv);var Pv=ei.registerPlugin(Rv)||ei;Pv.core.Tween;const jn={brand:"私人灵感档案",signIn:"登录",subscribe:"订阅",loading:"加载中",loaderDescription:"进入你的作品档案，探索文字、影像、声音与地图体验",openPainting:"打开画面",back:"返回",scrollToExplore:"滚动探索",soundOn:"声音已开",soundOff:"声音关闭",menuToggle:"打开或关闭菜单",closeDialog:"关闭弹窗"},OM="山夏.Skill",Au={shadeOpacity:.28,sideShadeOpacity:.4,vignetteEdgeOpacity:.46,waterStainOpacity:.92},pc=[{code:"EXP-004",eyebrow:"",title:"美是未竟的。",lines:["每一件真正美的事物，都留有缺口。","断臂的维纳斯比完整时更令人心悸。","俳句在十七个音节后戛然而止，余韵却漫入整个房间。","落日不会慢慢熄灭，它猛地沉下去：没有看够，才美。","未竟，不是残缺，而是向观看者敞开的邀请。","美拒绝被穷尽，所以它永远有一扇门没有关上。"]},{code:"EXP-005",eyebrow:"",title:"美永不止息",lines:["花谢，美不会因此消失，它还存在。","存在在看花的人的眼睛里，","存在在“那年春天”这几个字里，","存在在下一朵花尚未开放的等待里。","美是流动的守恒：它从一个形式里离开，必在另一处重新燃起。","悲剧是美的，废墟是美的，沉默也是美的。","美甚至在潜伏，让人暂时看不到，","等待一个角度、","一段时间、","一双眼睛。"]}],Tg=[{id:"writing",label:"文字档案"},{id:"walking",label:"行走路线"},{id:"events",label:"现场活动"},{id:"speaking",label:"演讲合作"},{id:"creation",label:"共创项目"},{id:"store",label:"商店"}],kM=[{kicker:"第一屏文字",lines:pc[0].lines},{kicker:"延续文字",lines:pc[1].lines}],zM=[{title:"文字与笔记",text:"将你的文章、手稿、札记与片段整理成可搜索、可收藏的私人档案。"},{title:"影像与声音",text:"放入访谈、课程、朗读、短片和环境音，让内容拥有可停留的现场感。"},{title:"地图与路径",text:"用互动地图串联地点、路线、作品来源和个人经历。"}],BM=[{question:"这个页面可以换成我自己的主题吗？",answer:["可以。当前所有文字、图片、音频、纹理、会员按钮和页脚链接都已经拆成可替换元素。"]},{question:"我需要准备哪些图片和素材？",answer:["至少准备主视觉纹理、纸张或背景纹理、画面图集、品牌字体、三段体验文字、环境音频和订阅区文案。","如果你有 3D 模型，也可以放入预留的 GLB 位置替换当前生成场景。"]},{question:"鼠标跟随的水彩效果现在是怎样实现的？",answer:["页面使用低分辨率离屏画笔场记录鼠标轨迹，再由主画面着色器采样它来改变局部颜色、亮度、纹理和扩散感。"]},{question:"订阅和礼品按钮现在连接到哪里？",answer:["目前用中文弹层占位，避免点击无响应。接入支付后可替换为 Stripe、WooCommerce 或你自己的结账页面。"]},{question:"移动端会保留这些动效吗？",answer:["移动端保留滚动叙事和基础画面变化，鼠标专属的光标、水彩悬停和画笔场只在精细指针设备上启用。"]}],VM=[["文字档案","行走路线","现场活动"],["演讲合作","授权咨询","关于项目"],["隐私政策","服务条款"]],bv=[{id:"brand-copy",title:"01 品牌与基础文案",description:"控制站点名称、导航、按钮、弹层、页脚和通用提示语。",items:[{code:"BRAND-001",key:"brandName",name:"站点品牌名",current:"私人灵感档案",replaceWith:"你的品牌、项目、艺术家或机构名称",spec:"中文 2-8 字或英文短品牌名",path:"src/content.ts:siteText.brand"},{code:"BRAND-002",key:"navigationLabels",name:"顶部导航",current:"文字档案 / 行走路线 / 现场活动 / 演讲合作 / 共创项目 / 商店",replaceWith:"你的栏目结构",spec:"建议 5-7 个栏目，每项 2-6 个中文字符",path:"src/content.ts:navItems"},{code:"BRAND-003",key:"dialogCopy",name:"占位弹层文案",current:"生产路由、登录和结账流说明",replaceWith:"真实路由、客服说明或表单入口",spec:"每个弹层标题 4-12 字，正文 1-2 句",path:"src/App.tsx:openPlaceholder"}]},{id:"experience-text",title:"02 沉浸体验文字",description:"控制首屏滚动叙事、全文面板和鼠标 hover 提示。",items:[{code:"EXP-001",key:"experienceCopy",name:"开屏居中标题",current:"山夏.Skill",replaceWith:"你的项目名、品牌名或作品标题",spec:"建议 2-12 个中文字符；可含少量英文或符号",path:"src/content.ts:openingHeroTitle"},{code:"EXP-002",key:"poemPanel",name:"全文展开面板",current:"自动拼接两段开屏诗文",replaceWith:"完整长文、作品节选、策展声明",spec:"建议 120-320 个中文字符，过长需分段",path:"src/components/ExperienceStage.tsx:full-poem"},{code:"EXP-003",key:"paintingPanel",name:"画面展开面板",current:"说明当前生成水彩层可替换",replaceWith:"你的主图说明、作品介绍或图像标题",spec:"1 句主标题或 2 句短说明",path:"src/components/ExperienceStage.tsx:painting-panel"},{code:"EXP-004",key:"openingPoemPrimary",name:"第一屏小诗",current:"美是未竟的。",replaceWith:"你的开屏诗文、宣言或短文",spec:"1 个大标题，5-8 行正文；正文单行建议 14-32 个中文字符",path:"src/content.ts:openingPoems[0]"},{code:"EXP-005",key:"openingPoemSecondary",name:"第二屏延续小诗",current:"美永不止息",replaceWith:"第一屏文字的延续、第二段宣言或作品注释",spec:"1 个大标题，5-8 行正文；与第一屏保持同一排版体系",path:"src/content.ts:openingPoems[1]"}]},{id:"webgl-assets",title:"03 三维画布场景与鼠标水彩",description:"控制全屏画布、离屏画笔场、粒子、纸面和画面纹理。",items:[{code:"VIS-001",key:"sceneModel",name:"3D 场景模型",current:"程序生成的水彩平面",replaceWith:"你的 GLB/GLTF 场景、纸张、书页或空间模型",spec:"三维模型文件，建议小于 2MB，中心在原点附近",path:"public/authorized/xp/models/scene.glb"},{code:"VIS-002",key:"paperTexture",name:"纸张/背景纹理",current:"着色器生成的纸面噪声",replaceWith:"纸张、布料、墙面、自然纹理等",spec:"图片文件，2048x2048 或 4096x4096",path:"public/authorized/xp/textures/paper/texture.jpg"},{code:"COVER-001",key:"openingCoverOne",name:"第一屏封面图",current:"树冠与天空照片",replaceWith:"你的第一张开屏封面",spec:"建议横图 2560x1440 或更高，安全主体避开左侧诗文区",path:"public/authorized/xp/covers/opening-01.jpg"},{code:"COVER-002",key:"openingCoverTwo",name:"第二屏封面图",current:"湖边人物照片",replaceWith:"你的第二张开屏封面",spec:"建议横图 2560x1440 或更高，主体位于中右区域更稳定",path:"public/authorized/xp/covers/opening-02.jpg"},{code:"VIS-003",key:"paintingAtlas",name:"主画面图集",current:"生成的水彩颜色场",replaceWith:"你的绘画、照片、展览图、产品局部",spec:"图片文件，横向 2048px 以上",path:"public/authorized/xp/textures/atlas/texture.jpg"},{code:"VIS-004",key:"cursorFluidPackage",name:"??????????",current:"?????? dw-components/cursor-fluid.js?app.js ? cursor-fluid-min.css",replaceWith:"?????????????????????????????????????",spec:"?? public/cursor-fluid/ ???????????? app.js",path:"public/cursor-fluid/"}]},{id:"media-audio",title:"04 图片、视频与声音",description:"控制体验音轨、按钮声音、未来视频纹理和社交分享素材。",items:[{code:"MEDIA-001",key:"ambientMain",name:"主环境音",current:"浏览器音频生成的低频氛围音",replaceWith:"你的主循环音频",spec:"音频文件，30-90 秒无缝循环",path:"public/authorized/xp/sounds/loop-main.mp3"},{code:"MEDIA-002",key:"ambientPoem",name:"文字段落音轨",current:"浏览器音频生成的三角波氛围音",replaceWith:"朗读、环境声、乐器或空间声",spec:"音频文件，30-90 秒无缝循环",path:"public/authorized/xp/sounds/loop-poem.mp3"},{code:"MEDIA-003",key:"ambientPainting",name:"画面段落音轨",current:"浏览器音频生成的低频画面音",replaceWith:"更明亮或更具质感的场景音",spec:"音频文件，30-90 秒无缝循环",path:"public/authorized/xp/sounds/loop-painting.mp3"},{code:"MEDIA-004",key:"shareImage",name:"分享封面图",current:"暂无真实分享图",replaceWith:"你的社交分享主图",spec:"1200x630 图片文件",path:"public/authorized/social/share-cover.jpg"}]},{id:"commerce-content",title:"05 订阅、问答与转化模块",description:"控制权益、价格、常见问答、订阅和礼品按钮。",items:[{code:"BIZ-001",key:"benefits",name:"订阅权益三项",current:"文字与笔记 / 影像与声音 / 地图与路径",replaceWith:"你的服务权益、产品卖点或会员内容",spec:"3 项，每项标题 4-8 字，描述 20-45 字",path:"src/content.ts:benefits"},{code:"BIZ-002",key:"subscriptionCta",name:"订阅按钮与价格",current:"订阅 - ¥520 / 年",replaceWith:"你的价格、周期和结账链接",spec:"按钮文字建议 8-14 字",path:"src/App.tsx:SubscriptionSection"},{code:"BIZ-003",key:"faqItems",name:"常见问题",current:"5 条中文问题与回答",replaceWith:"你的购买说明、授权说明、会员说明",spec:"建议 4-7 条，每条回答 1-2 段",path:"src/content.ts:faqItems"}]},{id:"footer-routes",title:"06 页脚、奖项与外部链接",description:"控制页脚栏目、奖项徽标、政策链接和外部跳转。",items:[{code:"LINK-001",key:"footerLinks",name:"页脚链接组",current:"文字档案 / 行走路线 / 现场活动 / 演讲合作 / 授权咨询 / 关于项目",replaceWith:"你的站点页脚结构",spec:"2-3 组，每组 2-4 项",path:"src/content.ts:footerGroups"},{code:"LINK-002",key:"awards",name:"奖项/外链标签",current:"灵感站点 / 视觉收录 / 动效案例",replaceWith:"媒体报道、社交账号、合作伙伴",spec:"3 个以内，保持短标签",path:"src/App.tsx:Footer"}]}],wg={openingCoverOne:"/authorized/xp/covers/opening-01.jpg",openingCoverTwo:"/authorized/xp/covers/opening-02.jpg"};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _p="171",HM=0,Ag=1,GM=2,Dv=1,WM=2,mr=3,ds=0,Qn=1,vr=2,as=0,Yo=1,ah=2,Cg=3,Rg=4,XM=5,Vs=100,jM=101,YM=102,qM=103,$M=104,KM=200,ZM=201,QM=202,JM=203,lh=204,uh=205,eE=206,tE=207,nE=208,iE=209,rE=210,sE=211,oE=212,aE=213,lE=214,ch=0,fh=1,dh=2,ta=3,hh=4,ph=5,mh=6,_h=7,Lv=0,uE=1,cE=2,ls=0,fE=1,dE=2,hE=3,pE=4,mE=5,_E=6,gE=7,Nv=300,na=301,ia=302,gh=303,vh=304,Sc=306,xh=1e3,Ws=1001,yh=1002,Vi=1003,vE=1004,Cu=1005,Zi=1006,md=1007,Xs=1008,Tr=1009,Iv=1010,Uv=1011,cl=1012,gp=1013,Zs=1014,xr=1015,dl=1016,vp=1017,xp=1018,ra=1020,Fv=35902,Ov=1021,kv=1022,zi=1023,zv=1024,Bv=1025,qo=1026,sa=1027,Vv=1028,yp=1029,Hv=1030,Sp=1031,Mp=1033,ec=33776,tc=33777,nc=33778,ic=33779,Sh=35840,Mh=35841,Eh=35842,Th=35843,wh=36196,Ah=37492,Ch=37496,Rh=37808,Ph=37809,bh=37810,Dh=37811,Lh=37812,Nh=37813,Ih=37814,Uh=37815,Fh=37816,Oh=37817,kh=37818,zh=37819,Bh=37820,Vh=37821,rc=36492,Hh=36494,Gh=36495,Gv=36283,Wh=36284,Xh=36285,jh=36286,xE=3200,yE=3201,SE=0,ME=1,ts="",Mi="srgb",oa="srgb-linear",mc="linear",Dt="srgb",Ao=7680,Pg=519,EE=512,TE=513,wE=514,Wv=515,AE=516,CE=517,RE=518,PE=519,bg=35044,Dg="300 es",yr=2e3,_c=2001;class ua{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,u=s.length;a<u;a++)s[a].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=Math.PI/180,Yh=180/Math.PI;function hl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[o&255]+An[o>>8&255]+An[o>>16&255]+An[o>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function gt(o,e,t){return Math.max(e,Math.min(t,o))}function bE(o,e){return(o%e+e)%e}function gd(o,e,t){return(1-t)*o+t*e}function Wa(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Lt{constructor(e=0,t=0){Lt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*i-u*s+e.x,this.y=a*s+u*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,t,i,s,a,u,c,d,h){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,u,c,d,h)}set(e,t,i,s,a,u,c,d,h){const p=this.elements;return p[0]=e,p[1]=s,p[2]=c,p[3]=t,p[4]=a,p[5]=d,p[6]=i,p[7]=u,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,u=i[0],c=i[3],d=i[6],h=i[1],p=i[4],_=i[7],g=i[2],S=i[5],E=i[8],M=s[0],y=s[3],v=s[6],D=s[1],P=s[4],C=s[7],N=s[2],U=s[5],L=s[8];return a[0]=u*M+c*D+d*N,a[3]=u*y+c*P+d*U,a[6]=u*v+c*C+d*L,a[1]=h*M+p*D+_*N,a[4]=h*y+p*P+_*U,a[7]=h*v+p*C+_*L,a[2]=g*M+S*D+E*N,a[5]=g*y+S*P+E*U,a[8]=g*v+S*C+E*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return t*u*p-t*c*h-i*a*p+i*c*d+s*a*h-s*u*d}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],_=p*u-c*h,g=c*d-p*a,S=h*a-u*d,E=t*_+i*g+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=_*M,e[1]=(s*h-p*i)*M,e[2]=(c*i-s*u)*M,e[3]=g*M,e[4]=(p*t-s*d)*M,e[5]=(s*a-c*t)*M,e[6]=S*M,e[7]=(i*d-h*t)*M,e[8]=(u*t-i*a)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,u,c){const d=Math.cos(a),h=Math.sin(a);return this.set(i*d,i*h,-i*(d*u+h*c)+u+e,-s*h,s*d,-s*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(vd.makeScale(e,t)),this}rotate(e){return this.premultiply(vd.makeRotation(-e)),this}translate(e,t){return this.premultiply(vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vd=new at;function Xv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function gc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function DE(){const o=gc("canvas");return o.style.display="block",o}const Lg={};function Bo(o){o in Lg||(Lg[o]=!0,console.warn(o))}function LE(o,e,t){return new Promise(function(i,s){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function NE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function IE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ng=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ig=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UE(){const o={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(s,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===Dt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Dt&&(s.r=$o(s.r),s.g=$o(s.g),s.b=$o(s.b))),s},fromWorkingColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},toWorkingColorSpace:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?mc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,u){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[oa]:{primaries:e,whitePoint:i,transfer:mc,toXYZ:Ng,fromXYZ:Ig,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Ng,fromXYZ:Ig,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),o}const wt=UE();function Sr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function $o(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Co;class FE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Co===void 0&&(Co=gc("canvas")),Co.width=e.width,Co.height=e.height;const i=Co.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Co}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let u=0;u<a.length;u++)a[u]=Sr(a[u]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let OE=0;class jv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=hl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let u=0,c=s.length;u<c;u++)s[u].isDataTexture?a.push(xd(s[u].image)):a.push(xd(s[u]))}else a=xd(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?FE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kE=0;class On extends ua{constructor(e=On.DEFAULT_IMAGE,t=On.DEFAULT_MAPPING,i=Ws,s=Ws,a=Zi,u=Xs,c=zi,d=Tr,h=On.DEFAULT_ANISOTROPY,p=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=hl(),this.name="",this.source=new jv(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xh:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case yh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xh:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case yh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Nv;On.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,t=0,i=0,s=1){en.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*i+u[8]*s+u[12]*a,this.y=u[1]*t+u[5]*i+u[9]*s+u[13]*a,this.z=u[2]*t+u[6]*i+u[10]*s+u[14]*a,this.w=u[3]*t+u[7]*i+u[11]*s+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const d=e.elements,h=d[0],p=d[4],_=d[8],g=d[1],S=d[5],E=d[9],M=d[2],y=d[6],v=d[10];if(Math.abs(p-g)<.01&&Math.abs(_-M)<.01&&Math.abs(E-y)<.01){if(Math.abs(p+g)<.1&&Math.abs(_+M)<.1&&Math.abs(E+y)<.1&&Math.abs(h+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(h+1)/2,C=(S+1)/2,N=(v+1)/2,U=(p+g)/4,L=(_+M)/4,k=(E+y)/4;return P>C&&P>N?P<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(P),s=U/i,a=L/i):C>N?C<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(C),i=U/s,a=k/s):N<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(N),i=L/a,s=k/a),this.set(i,s,a,t),this}let D=Math.sqrt((y-E)*(y-E)+(_-M)*(_-M)+(g-p)*(g-p));return Math.abs(D)<.001&&(D=1),this.x=(y-E)/D,this.y=(_-M)/D,this.z=(g-p)/D,this.w=Math.acos((h+S+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zE extends ua{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new On(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const u=i.count;for(let c=0;c<u;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jv(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends zE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yv extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vi,this.minFilter=Vi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BE extends On{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vi,this.minFilter=Vi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pl{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,u,c){let d=i[s+0],h=i[s+1],p=i[s+2],_=i[s+3];const g=a[u+0],S=a[u+1],E=a[u+2],M=a[u+3];if(c===0){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=_;return}if(c===1){e[t+0]=g,e[t+1]=S,e[t+2]=E,e[t+3]=M;return}if(_!==M||d!==g||h!==S||p!==E){let y=1-c;const v=d*g+h*S+p*E+_*M,D=v>=0?1:-1,P=1-v*v;if(P>Number.EPSILON){const N=Math.sqrt(P),U=Math.atan2(N,v*D);y=Math.sin(y*U)/N,c=Math.sin(c*U)/N}const C=c*D;if(d=d*y+g*C,h=h*y+S*C,p=p*y+E*C,_=_*y+M*C,y===1-c){const N=1/Math.sqrt(d*d+h*h+p*p+_*_);d*=N,h*=N,p*=N,_*=N}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,i,s,a,u){const c=i[s],d=i[s+1],h=i[s+2],p=i[s+3],_=a[u],g=a[u+1],S=a[u+2],E=a[u+3];return e[t]=c*E+p*_+d*S-h*g,e[t+1]=d*E+p*g+h*_-c*S,e[t+2]=h*E+p*S+c*g-d*_,e[t+3]=p*E-c*_-d*g-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(i/2),p=c(s/2),_=c(a/2),g=d(i/2),S=d(s/2),E=d(a/2);switch(u){case"XYZ":this._x=g*p*_+h*S*E,this._y=h*S*_-g*p*E,this._z=h*p*E+g*S*_,this._w=h*p*_-g*S*E;break;case"YXZ":this._x=g*p*_+h*S*E,this._y=h*S*_-g*p*E,this._z=h*p*E-g*S*_,this._w=h*p*_+g*S*E;break;case"ZXY":this._x=g*p*_-h*S*E,this._y=h*S*_+g*p*E,this._z=h*p*E+g*S*_,this._w=h*p*_-g*S*E;break;case"ZYX":this._x=g*p*_-h*S*E,this._y=h*S*_+g*p*E,this._z=h*p*E-g*S*_,this._w=h*p*_+g*S*E;break;case"YZX":this._x=g*p*_+h*S*E,this._y=h*S*_+g*p*E,this._z=h*p*E-g*S*_,this._w=h*p*_-g*S*E;break;case"XZY":this._x=g*p*_-h*S*E,this._y=h*S*_-g*p*E,this._z=h*p*E+g*S*_,this._w=h*p*_+g*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],u=t[1],c=t[5],d=t[9],h=t[2],p=t[6],_=t[10],g=i+c+_;if(g>0){const S=.5/Math.sqrt(g+1);this._w=.25/S,this._x=(p-d)*S,this._y=(a-h)*S,this._z=(u-s)*S}else if(i>c&&i>_){const S=2*Math.sqrt(1+i-c-_);this._w=(p-d)/S,this._x=.25*S,this._y=(s+u)/S,this._z=(a+h)/S}else if(c>_){const S=2*Math.sqrt(1+c-i-_);this._w=(a-h)/S,this._x=(s+u)/S,this._y=.25*S,this._z=(d+p)/S}else{const S=2*Math.sqrt(1+_-i-c);this._w=(u-s)/S,this._x=(a+h)/S,this._y=(d+p)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,u=e._w,c=t._x,d=t._y,h=t._z,p=t._w;return this._x=i*p+u*c+s*h-a*d,this._y=s*p+u*d+a*c-i*h,this._z=a*p+u*h+i*d-s*c,this._w=u*p-i*c-s*d-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,u=this._w;let c=u*e._w+i*e._x+s*e._y+a*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=i,this._y=s,this._z=a,this;const d=1-c*c;if(d<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*i+t*this._x,this._y=S*s+t*this._y,this._z=S*a+t*this._z,this.normalize(),this}const h=Math.sqrt(d),p=Math.atan2(h,c),_=Math.sin((1-t)*p)/h,g=Math.sin(t*p)/h;return this._w=u*_+this._w*g,this._x=i*_+this._x*g,this._y=s*_+this._y*g,this._z=a*_+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ue{constructor(e=0,t=0,i=0){ue.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ug.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,u=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*u,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*u,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*u,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*s-c*i),p=2*(c*t-a*s),_=2*(a*i-u*t);return this.x=t+d*h+u*_-c*p,this.y=i+d*p+c*h-a*_,this.z=s+d*_+a*p-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,u=t.x,c=t.y,d=t.z;return this.x=s*d-a*c,this.y=a*u-i*d,this.z=i*c-s*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yd=new ue,Ug=new pl;class ml{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=a.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,Ui):Ui.fromBufferAttribute(a,u),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ru.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ru.copy(i.boundingBox)),Ru.applyMatrix4(e.matrixWorld),this.union(Ru)}const s=e.children;for(let a=0,u=s.length;a<u;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),Pu.subVectors(this.max,Xa),Ro.subVectors(e.a,Xa),Po.subVectors(e.b,Xa),bo.subVectors(e.c,Xa),$r.subVectors(Po,Ro),Kr.subVectors(bo,Po),Ls.subVectors(Ro,bo);let t=[0,-$r.z,$r.y,0,-Kr.z,Kr.y,0,-Ls.z,Ls.y,$r.z,0,-$r.x,Kr.z,0,-Kr.x,Ls.z,0,-Ls.x,-$r.y,$r.x,0,-Kr.y,Kr.x,0,-Ls.y,Ls.x,0];return!Sd(t,Ro,Po,bo,Pu)||(t=[1,0,0,0,1,0,0,0,1],!Sd(t,Ro,Po,bo,Pu))?!1:(bu.crossVectors($r,Kr),t=[bu.x,bu.y,bu.z],Sd(t,Ro,Po,bo,Pu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const cr=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Ui=new ue,Ru=new ml,Ro=new ue,Po=new ue,bo=new ue,$r=new ue,Kr=new ue,Ls=new ue,Xa=new ue,Pu=new ue,bu=new ue,Ns=new ue;function Sd(o,e,t,i,s){for(let a=0,u=o.length-3;a<=u;a+=3){Ns.fromArray(o,a);const c=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),d=e.dot(Ns),h=t.dot(Ns),p=i.dot(Ns);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const VE=new ml,ja=new ue,Md=new ue;class Mc{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):VE.setFromPoints(e).getCenter(i);let s=0;for(let a=0,u=e.length;a<u;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);const t=ja.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Md)),this.expandByPoint(ja.copy(e.center).sub(Md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fr=new ue,Ed=new ue,Du=new ue,Zr=new ue,Td=new ue,Lu=new ue,wd=new ue;class qv{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ed.copy(e).add(t).multiplyScalar(.5),Du.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(Ed);const a=e.distanceTo(t)*.5,u=-this.direction.dot(Du),c=Zr.dot(this.direction),d=-Zr.dot(Du),h=Zr.lengthSq(),p=Math.abs(1-u*u);let _,g,S,E;if(p>0)if(_=u*d-c,g=u*c-d,E=a*p,_>=0)if(g>=-E)if(g<=E){const M=1/p;_*=M,g*=M,S=_*(_+u*g+2*c)+g*(u*_+g+2*d)+h}else g=a,_=Math.max(0,-(u*g+c)),S=-_*_+g*(g+2*d)+h;else g=-a,_=Math.max(0,-(u*g+c)),S=-_*_+g*(g+2*d)+h;else g<=-E?(_=Math.max(0,-(-u*a+c)),g=_>0?-a:Math.min(Math.max(-a,-d),a),S=-_*_+g*(g+2*d)+h):g<=E?(_=0,g=Math.min(Math.max(-a,-d),a),S=g*(g+2*d)+h):(_=Math.max(0,-(u*a+c)),g=_>0?a:Math.min(Math.max(-a,-d),a),S=-_*_+g*(g+2*d)+h);else g=u>0?-a:a,_=Math.max(0,-(u*g+c)),S=-_*_+g*(g+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Ed).addScaledVector(Du,g),S}intersectSphere(e,t){fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),s=fr.dot(fr)-i*i,a=e.radius*e.radius;if(s>a)return null;const u=Math.sqrt(a-s),c=i-u,d=i+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,u,c,d;const h=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,s=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,s=(e.min.x-g.x)*h),p>=0?(a=(e.min.y-g.y)*p,u=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,u=(e.min.y-g.y)*p),i>u||a>s||((a>i||isNaN(i))&&(i=a),(u<s||isNaN(s))&&(s=u),_>=0?(c=(e.min.z-g.z)*_,d=(e.max.z-g.z)*_):(c=(e.max.z-g.z)*_,d=(e.min.z-g.z)*_),i>d||c>s)||((c>i||i!==i)&&(i=c),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,s,a){Td.subVectors(t,e),Lu.subVectors(i,e),wd.crossVectors(Td,Lu);let u=this.direction.dot(wd),c;if(u>0){if(s)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Zr.subVectors(this.origin,e);const d=c*this.direction.dot(Lu.crossVectors(Zr,Lu));if(d<0)return null;const h=c*this.direction.dot(Td.cross(Zr));if(h<0||d+h>u)return null;const p=-c*Zr.dot(wd);return p<0?null:this.at(p/u,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,t,i,s,a,u,c,d,h,p,_,g,S,E,M,y){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,u,c,d,h,p,_,g,S,E,M,y)}set(e,t,i,s,a,u,c,d,h,p,_,g,S,E,M,y){const v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=a,v[5]=u,v[9]=c,v[13]=d,v[2]=h,v[6]=p,v[10]=_,v[14]=g,v[3]=S,v[7]=E,v[11]=M,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Do.setFromMatrixColumn(e,0).length(),a=1/Do.setFromMatrixColumn(e,1).length(),u=1/Do.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*u,t[9]=i[9]*u,t[10]=i[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,u=Math.cos(i),c=Math.sin(i),d=Math.cos(s),h=Math.sin(s),p=Math.cos(a),_=Math.sin(a);if(e.order==="XYZ"){const g=u*p,S=u*_,E=c*p,M=c*_;t[0]=d*p,t[4]=-d*_,t[8]=h,t[1]=S+E*h,t[5]=g-M*h,t[9]=-c*d,t[2]=M-g*h,t[6]=E+S*h,t[10]=u*d}else if(e.order==="YXZ"){const g=d*p,S=d*_,E=h*p,M=h*_;t[0]=g+M*c,t[4]=E*c-S,t[8]=u*h,t[1]=u*_,t[5]=u*p,t[9]=-c,t[2]=S*c-E,t[6]=M+g*c,t[10]=u*d}else if(e.order==="ZXY"){const g=d*p,S=d*_,E=h*p,M=h*_;t[0]=g-M*c,t[4]=-u*_,t[8]=E+S*c,t[1]=S+E*c,t[5]=u*p,t[9]=M-g*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const g=u*p,S=u*_,E=c*p,M=c*_;t[0]=d*p,t[4]=E*h-S,t[8]=g*h+M,t[1]=d*_,t[5]=M*h+g,t[9]=S*h-E,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const g=u*d,S=u*h,E=c*d,M=c*h;t[0]=d*p,t[4]=M-g*_,t[8]=E*_+S,t[1]=_,t[5]=u*p,t[9]=-c*p,t[2]=-h*p,t[6]=S*_+E,t[10]=g-M*_}else if(e.order==="XZY"){const g=u*d,S=u*h,E=c*d,M=c*h;t[0]=d*p,t[4]=-_,t[8]=h*p,t[1]=g*_+M,t[5]=u*p,t[9]=S*_-E,t[2]=E*_-S,t[6]=c*p,t[10]=M*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HE,e,GE)}lookAt(e,t,i){const s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Qr.crossVectors(i,si),Qr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Qr.crossVectors(i,si)),Qr.normalize(),Nu.crossVectors(si,Qr),s[0]=Qr.x,s[4]=Nu.x,s[8]=si.x,s[1]=Qr.y,s[5]=Nu.y,s[9]=si.y,s[2]=Qr.z,s[6]=Nu.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,u=i[0],c=i[4],d=i[8],h=i[12],p=i[1],_=i[5],g=i[9],S=i[13],E=i[2],M=i[6],y=i[10],v=i[14],D=i[3],P=i[7],C=i[11],N=i[15],U=s[0],L=s[4],k=s[8],w=s[12],A=s[1],B=s[5],K=s[9],$=s[13],re=s[2],ce=s[6],ie=s[10],V=s[14],F=s[3],J=s[7],ne=s[11],z=s[15];return a[0]=u*U+c*A+d*re+h*F,a[4]=u*L+c*B+d*ce+h*J,a[8]=u*k+c*K+d*ie+h*ne,a[12]=u*w+c*$+d*V+h*z,a[1]=p*U+_*A+g*re+S*F,a[5]=p*L+_*B+g*ce+S*J,a[9]=p*k+_*K+g*ie+S*ne,a[13]=p*w+_*$+g*V+S*z,a[2]=E*U+M*A+y*re+v*F,a[6]=E*L+M*B+y*ce+v*J,a[10]=E*k+M*K+y*ie+v*ne,a[14]=E*w+M*$+y*V+v*z,a[3]=D*U+P*A+C*re+N*F,a[7]=D*L+P*B+C*ce+N*J,a[11]=D*k+P*K+C*ie+N*ne,a[15]=D*w+P*$+C*V+N*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],u=e[1],c=e[5],d=e[9],h=e[13],p=e[2],_=e[6],g=e[10],S=e[14],E=e[3],M=e[7],y=e[11],v=e[15];return E*(+a*d*_-s*h*_-a*c*g+i*h*g+s*c*S-i*d*S)+M*(+t*d*S-t*h*g+a*u*g-s*u*S+s*h*p-a*d*p)+y*(+t*h*_-t*c*S-a*u*_+i*u*S+a*c*p-i*h*p)+v*(-s*c*p-t*d*_+t*c*g+s*u*_-i*u*g+i*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],_=e[9],g=e[10],S=e[11],E=e[12],M=e[13],y=e[14],v=e[15],D=_*y*h-M*g*h+M*d*S-c*y*S-_*d*v+c*g*v,P=E*g*h-p*y*h-E*d*S+u*y*S+p*d*v-u*g*v,C=p*M*h-E*_*h+E*c*S-u*M*S-p*c*v+u*_*v,N=E*_*d-p*M*d-E*c*g+u*M*g+p*c*y-u*_*y,U=t*D+i*P+s*C+a*N;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/U;return e[0]=D*L,e[1]=(M*g*a-_*y*a-M*s*S+i*y*S+_*s*v-i*g*v)*L,e[2]=(c*y*a-M*d*a+M*s*h-i*y*h-c*s*v+i*d*v)*L,e[3]=(_*d*a-c*g*a-_*s*h+i*g*h+c*s*S-i*d*S)*L,e[4]=P*L,e[5]=(p*y*a-E*g*a+E*s*S-t*y*S-p*s*v+t*g*v)*L,e[6]=(E*d*a-u*y*a-E*s*h+t*y*h+u*s*v-t*d*v)*L,e[7]=(u*g*a-p*d*a+p*s*h-t*g*h-u*s*S+t*d*S)*L,e[8]=C*L,e[9]=(E*_*a-p*M*a-E*i*S+t*M*S+p*i*v-t*_*v)*L,e[10]=(u*M*a-E*c*a+E*i*h-t*M*h-u*i*v+t*c*v)*L,e[11]=(p*c*a-u*_*a-p*i*h+t*_*h+u*i*S-t*c*S)*L,e[12]=N*L,e[13]=(p*M*s-E*_*s+E*i*g-t*M*g-p*i*y+t*_*y)*L,e[14]=(E*c*s-u*M*s-E*i*d+t*M*d+u*i*y-t*c*y)*L,e[15]=(u*_*s-p*c*s+p*i*d-t*_*d-u*i*g+t*c*g)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,u=e.x,c=e.y,d=e.z,h=a*u,p=a*c;return this.set(h*u+i,h*c-s*d,h*d+s*c,0,h*c+s*d,p*c+i,p*d-s*u,0,h*d-s*c,p*d+s*u,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,u){return this.set(1,i,a,0,e,1,u,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,u=t._y,c=t._z,d=t._w,h=a+a,p=u+u,_=c+c,g=a*h,S=a*p,E=a*_,M=u*p,y=u*_,v=c*_,D=d*h,P=d*p,C=d*_,N=i.x,U=i.y,L=i.z;return s[0]=(1-(M+v))*N,s[1]=(S+C)*N,s[2]=(E-P)*N,s[3]=0,s[4]=(S-C)*U,s[5]=(1-(g+v))*U,s[6]=(y+D)*U,s[7]=0,s[8]=(E+P)*L,s[9]=(y-D)*L,s[10]=(1-(g+M))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=Do.set(s[0],s[1],s[2]).length();const u=Do.set(s[4],s[5],s[6]).length(),c=Do.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);const h=1/a,p=1/u,_=1/c;return Fi.elements[0]*=h,Fi.elements[1]*=h,Fi.elements[2]*=h,Fi.elements[4]*=p,Fi.elements[5]*=p,Fi.elements[6]*=p,Fi.elements[8]*=_,Fi.elements[9]*=_,Fi.elements[10]*=_,t.setFromRotationMatrix(Fi),i.x=a,i.y=u,i.z=c,this}makePerspective(e,t,i,s,a,u,c=yr){const d=this.elements,h=2*a/(t-e),p=2*a/(i-s),_=(t+e)/(t-e),g=(i+s)/(i-s);let S,E;if(c===yr)S=-(u+a)/(u-a),E=-2*u*a/(u-a);else if(c===_c)S=-u/(u-a),E=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=p,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,a,u,c=yr){const d=this.elements,h=1/(t-e),p=1/(i-s),_=1/(u-a),g=(t+e)*h,S=(i+s)*p;let E,M;if(c===yr)E=(u+a)*_,M=-2*_;else if(c===_c)E=a*_,M=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-g,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-S,d[2]=0,d[6]=0,d[10]=M,d[14]=-E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Do=new ue,Fi=new tn,HE=new ue(0,0,0),GE=new ue(1,1,1),Qr=new ue,Nu=new ue,si=new ue,Fg=new tn,Og=new pl;class wr{constructor(e=0,t=0,i=0,s=wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],u=s[4],c=s[8],d=s[1],h=s[5],p=s[9],_=s[2],g=s[6],S=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,S),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,S),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-gt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,S),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(c,S));break;case"XZY":this._z=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Og.setFromEuler(this),this.setFromQuaternion(Og,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wr.DEFAULT_ORDER="XYZ";class $v{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let WE=0;const kg=new ue,Lo=new pl,dr=new tn,Iu=new ue,Ya=new ue,XE=new ue,jE=new pl,zg=new ue(1,0,0),Bg=new ue(0,1,0),Vg=new ue(0,0,1),Hg={type:"added"},YE={type:"removed"},No={type:"childadded",child:null},Ad={type:"childremoved",child:null};class Jn extends ua{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=hl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jn.DEFAULT_UP.clone();const e=new ue,t=new wr,i=new pl,s=new ue(1,1,1);function a(){i.setFromEuler(t,!1)}function u(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new at}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $v,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(zg,e)}rotateY(e){return this.rotateOnAxis(Bg,e)}rotateZ(e){return this.rotateOnAxis(Vg,e)}translateOnAxis(e,t){return kg.copy(e).applyQuaternion(this.quaternion),this.position.add(kg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zg,e)}translateY(e){return this.translateOnAxis(Bg,e)}translateZ(e){return this.translateOnAxis(Vg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Iu.copy(e):Iu.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Ya,Iu,this.up):dr.lookAt(Iu,Ya,this.up),this.quaternion.setFromRotationMatrix(dr),s&&(dr.extractRotation(s.matrixWorld),Lo.setFromRotationMatrix(dr),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hg),No.child=e,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(YE),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hg),No.child=e,this.dispatchEvent(No),No.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const u=this.children[i].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,u=s.length;a<u;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,XE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,jE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,u=s.length;a<u;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const _=d[h];a(e.shapes,_)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(a(e.materials,this.material[d]));s.material=c}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];s.animations.push(a(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),p=u(e.images),_=u(e.shapes),g=u(e.skeletons),S=u(e.animations),E=u(e.nodes);c.length>0&&(i.geometries=c),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),p.length>0&&(i.images=p),_.length>0&&(i.shapes=_),g.length>0&&(i.skeletons=g),S.length>0&&(i.animations=S),E.length>0&&(i.nodes=E)}return i.object=s,i;function u(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Jn.DEFAULT_UP=new ue(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new ue,hr=new ue,Cd=new ue,pr=new ue,Io=new ue,Uo=new ue,Gg=new ue,Rd=new ue,Pd=new ue,bd=new ue,Dd=new en,Ld=new en,Nd=new en;class ki{constructor(e=new ue,t=new ue,i=new ue){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Oi.subVectors(e,t),s.cross(Oi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Oi.subVectors(s,t),hr.subVectors(i,t),Cd.subVectors(e,t);const u=Oi.dot(Oi),c=Oi.dot(hr),d=Oi.dot(Cd),h=hr.dot(hr),p=hr.dot(Cd),_=u*h-c*c;if(_===0)return a.set(0,0,0),null;const g=1/_,S=(h*d-c*p)*g,E=(u*p-c*d)*g;return a.set(1-S-E,E,S)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,i,s,a,u,c,d){return this.getBarycoord(e,t,i,s,pr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,pr.x),d.addScaledVector(u,pr.y),d.addScaledVector(c,pr.z),d)}static getInterpolatedAttribute(e,t,i,s,a,u){return Dd.setScalar(0),Ld.setScalar(0),Nd.setScalar(0),Dd.fromBufferAttribute(e,t),Ld.fromBufferAttribute(e,i),Nd.fromBufferAttribute(e,s),u.setScalar(0),u.addScaledVector(Dd,a.x),u.addScaledVector(Ld,a.y),u.addScaledVector(Nd,a.z),u}static isFrontFacing(e,t,i,s){return Oi.subVectors(i,t),hr.subVectors(e,t),Oi.cross(hr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Oi.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ki.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return ki.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let u,c;Io.subVectors(s,i),Uo.subVectors(a,i),Rd.subVectors(e,i);const d=Io.dot(Rd),h=Uo.dot(Rd);if(d<=0&&h<=0)return t.copy(i);Pd.subVectors(e,s);const p=Io.dot(Pd),_=Uo.dot(Pd);if(p>=0&&_<=p)return t.copy(s);const g=d*_-p*h;if(g<=0&&d>=0&&p<=0)return u=d/(d-p),t.copy(i).addScaledVector(Io,u);bd.subVectors(e,a);const S=Io.dot(bd),E=Uo.dot(bd);if(E>=0&&S<=E)return t.copy(a);const M=S*h-d*E;if(M<=0&&h>=0&&E<=0)return c=h/(h-E),t.copy(i).addScaledVector(Uo,c);const y=p*E-S*_;if(y<=0&&_-p>=0&&S-E>=0)return Gg.subVectors(a,s),c=(_-p)/(_-p+(S-E)),t.copy(s).addScaledVector(Gg,c);const v=1/(y+M+g);return u=M*v,c=g*v,t.copy(i).addScaledVector(Io,u).addScaledVector(Uo,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},Uu={h:0,s:0,l:0};function Id(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Ct{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=bE(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,u=2*i-a;this.r=Id(u,a,e+1/3),this.g=Id(u,a,e),this.b=Id(u,a,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const u=s[1],c=s[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){const i=Kv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return wt.fromWorkingColorSpace(Cn.copy(this),e),Math.round(gt(Cn.r*255,0,255))*65536+Math.round(gt(Cn.g*255,0,255))*256+Math.round(gt(Cn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(Cn.copy(this),t);const i=Cn.r,s=Cn.g,a=Cn.b,u=Math.max(i,s,a),c=Math.min(i,s,a);let d,h;const p=(c+u)/2;if(c===u)d=0,h=0;else{const _=u-c;switch(h=p<=.5?_/(u+c):_/(2-u-c),u){case i:d=(s-a)/_+(s<a?6:0);break;case s:d=(a-i)/_+2;break;case a:d=(i-s)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Mi){wt.fromWorkingColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,s=Cn.b;return e!==Mi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+t,Jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jr),e.getHSL(Uu);const i=gd(Jr.h,Uu.h,t),s=gd(Jr.s,Uu.s,t),a=gd(Jr.l,Uu.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Ct;Ct.NAMES=Kv;let qE=0;class _l extends ua{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=hl(),this.name="",this.type="Material",this.blending=Yo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=uh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yo&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lh&&(i.blendSrc=this.blendSrc),this.blendDst!==uh&&(i.blendDst=this.blendDst),this.blendEquation!==Vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ao&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ao&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ao&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const u=[];for(const c in a){const d=a[c];delete d.metadata,u.push(d)}return u}if(t){const a=s(e.textures),u=s(e.images);a.length>0&&(i.textures=a),u.length>0&&(i.images=u)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ep extends _l{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=Lv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rn=new ue,Fu=new Lt;class Ai{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bg,this.updateRanges=[],this.gpuType=xr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fu.fromBufferAttribute(this,t),Fu.applyMatrix3(e),this.setXY(t,Fu.x,Fu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array),s=Xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),i=Xn(i,this.array),s=Xn(s,this.array),a=Xn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bg&&(e.usage=this.usage),e}}class Zv extends Ai{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qv extends Ai{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ks extends Ai{constructor(e,t,i){super(new Float32Array(e),t,i)}}let $E=0;const yi=new tn,Ud=new Jn,Fo=new ue,oi=new ml,qa=new ml,pn=new ue;class Cr extends ua{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=hl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xv(e)?Qv:Zv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new at().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Ud.lookAt(e),Ud.updateMatrix(),this.applyMatrix4(Ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const u=e[s];i.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ks(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ml);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];oi.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){const i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){const c=t[a];qa.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(oi.min,qa.min),oi.expandByPoint(pn),pn.addVectors(oi.max,qa.max),oi.expandByPoint(pn)):(oi.expandByPoint(qa.min),oi.expandByPoint(qa.max))}oi.getCenter(i);let s=0;for(let a=0,u=e.count;a<u;a++)pn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let a=0,u=t.length;a<u;a++){const c=t[a],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)pn.fromBufferAttribute(c,h),d&&(Fo.fromBufferAttribute(e,h),pn.add(Fo)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*i.count),4));const u=this.getAttribute("tangent"),c=[],d=[];for(let k=0;k<i.count;k++)c[k]=new ue,d[k]=new ue;const h=new ue,p=new ue,_=new ue,g=new Lt,S=new Lt,E=new Lt,M=new ue,y=new ue;function v(k,w,A){h.fromBufferAttribute(i,k),p.fromBufferAttribute(i,w),_.fromBufferAttribute(i,A),g.fromBufferAttribute(a,k),S.fromBufferAttribute(a,w),E.fromBufferAttribute(a,A),p.sub(h),_.sub(h),S.sub(g),E.sub(g);const B=1/(S.x*E.y-E.x*S.y);isFinite(B)&&(M.copy(p).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(B),y.copy(_).multiplyScalar(S.x).addScaledVector(p,-E.x).multiplyScalar(B),c[k].add(M),c[w].add(M),c[A].add(M),d[k].add(y),d[w].add(y),d[A].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let k=0,w=D.length;k<w;++k){const A=D[k],B=A.start,K=A.count;for(let $=B,re=B+K;$<re;$+=3)v(e.getX($+0),e.getX($+1),e.getX($+2))}const P=new ue,C=new ue,N=new ue,U=new ue;function L(k){N.fromBufferAttribute(s,k),U.copy(N);const w=c[k];P.copy(w),P.sub(N.multiplyScalar(N.dot(w))).normalize(),C.crossVectors(U,w);const B=C.dot(d[k])<0?-1:1;u.setXYZW(k,P.x,P.y,P.z,B)}for(let k=0,w=D.length;k<w;++k){const A=D[k],B=A.start,K=A.count;for(let $=B,re=B+K;$<re;$+=3)L(e.getX($+0)),L(e.getX($+1)),L(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ai(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,S=i.count;g<S;g++)i.setXYZ(g,0,0,0);const s=new ue,a=new ue,u=new ue,c=new ue,d=new ue,h=new ue,p=new ue,_=new ue;if(e)for(let g=0,S=e.count;g<S;g+=3){const E=e.getX(g+0),M=e.getX(g+1),y=e.getX(g+2);s.fromBufferAttribute(t,E),a.fromBufferAttribute(t,M),u.fromBufferAttribute(t,y),p.subVectors(u,a),_.subVectors(s,a),p.cross(_),c.fromBufferAttribute(i,E),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),c.add(p),d.add(p),h.add(p),i.setXYZ(E,c.x,c.y,c.z),i.setXYZ(M,d.x,d.y,d.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,S=t.count;g<S;g+=3)s.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),p.subVectors(u,a),_.subVectors(s,a),p.cross(_),i.setXYZ(g+0,p.x,p.y,p.z),i.setXYZ(g+1,p.x,p.y,p.z),i.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,_=c.normalized,g=new h.constructor(d.length*p);let S=0,E=0;for(let M=0,y=d.length;M<y;M++){c.isInterleavedBufferAttribute?S=d[M]*c.data.stride+c.offset:S=d[M]*p;for(let v=0;v<p;v++)g[E++]=h[S++]}return new Ai(g,p,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cr,i=this.index.array,s=this.attributes;for(const c in s){const d=s[c],h=e(d,i);t.setAttribute(c,h)}const a=this.morphAttributes;for(const c in a){const d=[],h=a[c];for(let p=0,_=h.length;p<_;p++){const g=h[p],S=e(g,i);d.push(S)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const h=i[d];e.data.attributes[d]=h.toJSON(e.data)}const s={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let _=0,g=h.length;_<g;_++){const S=h[_];p.push(S.toJSON(e.data))}p.length>0&&(s[d]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const h in s){const p=s[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],_=a[h];for(let g=0,S=_.length;g<S;g++)p.push(_[g].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,p=u.length;h<p;h++){const _=u[h];this.addGroup(_.start,_.count,_.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wg=new tn,Is=new qv,Ou=new Mc,Xg=new ue,ku=new ue,zu=new ue,Bu=new ue,Fd=new ue,Vu=new ue,jg=new ue,Hu=new ue;class Bi extends Jn{constructor(e=new Cr,t=new Ep){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=s.length;a<u;a++){const c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,u=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(a&&c){Vu.set(0,0,0);for(let d=0,h=a.length;d<h;d++){const p=c[d],_=a[d];p!==0&&(Fd.fromBufferAttribute(_,e),u?Vu.addScaledVector(Fd,p):Vu.addScaledVector(Fd.sub(t),p))}t.add(Vu)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ou.copy(i.boundingSphere),Ou.applyMatrix4(a),Is.copy(e.ray).recast(e.near),!(Ou.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ou,Xg)===null||Is.origin.distanceToSquared(Xg)>(e.far-e.near)**2))&&(Wg.copy(a).invert(),Is.copy(e.ray).applyMatrix4(Wg),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s;const a=this.geometry,u=this.material,c=a.index,d=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,_=a.attributes.normal,g=a.groups,S=a.drawRange;if(c!==null)if(Array.isArray(u))for(let E=0,M=g.length;E<M;E++){const y=g[E],v=u[y.materialIndex],D=Math.max(y.start,S.start),P=Math.min(c.count,Math.min(y.start+y.count,S.start+S.count));for(let C=D,N=P;C<N;C+=3){const U=c.getX(C),L=c.getX(C+1),k=c.getX(C+2);s=Gu(this,v,e,i,h,p,_,U,L,k),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const E=Math.max(0,S.start),M=Math.min(c.count,S.start+S.count);for(let y=E,v=M;y<v;y+=3){const D=c.getX(y),P=c.getX(y+1),C=c.getX(y+2);s=Gu(this,u,e,i,h,p,_,D,P,C),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(u))for(let E=0,M=g.length;E<M;E++){const y=g[E],v=u[y.materialIndex],D=Math.max(y.start,S.start),P=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let C=D,N=P;C<N;C+=3){const U=C,L=C+1,k=C+2;s=Gu(this,v,e,i,h,p,_,U,L,k),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const E=Math.max(0,S.start),M=Math.min(d.count,S.start+S.count);for(let y=E,v=M;y<v;y+=3){const D=y,P=y+1,C=y+2;s=Gu(this,u,e,i,h,p,_,D,P,C),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}}function KE(o,e,t,i,s,a,u,c){let d;if(e.side===Qn?d=i.intersectTriangle(u,a,s,!0,c):d=i.intersectTriangle(s,a,u,e.side===ds,c),d===null)return null;Hu.copy(c),Hu.applyMatrix4(o.matrixWorld);const h=t.ray.origin.distanceTo(Hu);return h<t.near||h>t.far?null:{distance:h,point:Hu.clone(),object:o}}function Gu(o,e,t,i,s,a,u,c,d,h){o.getVertexPosition(c,ku),o.getVertexPosition(d,zu),o.getVertexPosition(h,Bu);const p=KE(o,e,t,i,ku,zu,Bu,jg);if(p){const _=new ue;ki.getBarycoord(jg,ku,zu,Bu,_),s&&(p.uv=ki.getInterpolatedAttribute(s,c,d,h,_,new Lt)),a&&(p.uv1=ki.getInterpolatedAttribute(a,c,d,h,_,new Lt)),u&&(p.normal=ki.getInterpolatedAttribute(u,c,d,h,_,new ue),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const g={a:c,b:d,c:h,normal:new ue,materialIndex:0};ki.getNormal(ku,zu,Bu,g.normal),p.face=g,p.barycoord=_}return p}class gl extends Cr{constructor(e=1,t=1,i=1,s=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:u};const c=this;s=Math.floor(s),a=Math.floor(a),u=Math.floor(u);const d=[],h=[],p=[],_=[];let g=0,S=0;E("z","y","x",-1,-1,i,t,e,u,a,0),E("z","y","x",1,-1,i,t,-e,u,a,1),E("x","z","y",1,1,e,i,t,s,u,2),E("x","z","y",1,-1,e,i,-t,s,u,3),E("x","y","z",1,-1,e,t,i,s,a,4),E("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(d),this.setAttribute("position",new Ks(h,3)),this.setAttribute("normal",new Ks(p,3)),this.setAttribute("uv",new Ks(_,2));function E(M,y,v,D,P,C,N,U,L,k,w){const A=C/L,B=N/k,K=C/2,$=N/2,re=U/2,ce=L+1,ie=k+1;let V=0,F=0;const J=new ue;for(let ne=0;ne<ie;ne++){const z=ne*B-$;for(let se=0;se<ce;se++){const Le=se*A-K;J[M]=Le*D,J[y]=z*P,J[v]=re,h.push(J.x,J.y,J.z),J[M]=0,J[y]=0,J[v]=U>0?1:-1,p.push(J.x,J.y,J.z),_.push(se/L),_.push(1-ne/k),V+=1}}for(let ne=0;ne<k;ne++)for(let z=0;z<L;z++){const se=g+z+ce*ne,Le=g+z+ce*(ne+1),Q=g+(z+1)+ce*(ne+1),de=g+(z+1)+ce*ne;d.push(se,Le,de),d.push(Le,Q,de),F+=6}c.addGroup(S,F,w),S+=F,g+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function aa(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const s=o[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Fn(o){const e={};for(let t=0;t<o.length;t++){const i=aa(o[t]);for(const s in i)e[s]=i[s]}return e}function ZE(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Jv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const QE={clone:aa,merge:Fn};var JE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ar extends _l{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JE,this.fragmentShader=e1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=ZE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const u=this.uniforms[s].value;u&&u.isTexture?t.uniforms[s]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[s]={type:"m4",value:u.toArray()}:t.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ex extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=yr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const es=new ue,Yg=new Lt,qg=new Lt;class Ei extends ex{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Yh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_d*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yh*2*Math.atan(Math.tan(_d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Yg,qg),t.subVectors(qg,Yg)}setViewOffset(e,t,i,s,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_d*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;a+=u.offsetX*s/d,t-=u.offsetY*i/h,s*=u.width/d,i*=u.height/h}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Oo=-90,ko=1;class t1 extends Jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ei(Oo,ko,e,t);s.layers=this.layers,this.add(s);const a=new Ei(Oo,ko,e,t);a.layers=this.layers,this.add(a);const u=new Ei(Oo,ko,e,t);u.layers=this.layers,this.add(u);const c=new Ei(Oo,ko,e,t);c.layers=this.layers,this.add(c);const d=new Ei(Oo,ko,e,t);d.layers=this.layers,this.add(d);const h=new Ei(Oo,ko,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,u,c,d]=t;for(const h of t)this.remove(h);if(e===yr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===_c)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,u,c,d,h,p]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,u),e.setRenderTarget(i,2,s),e.render(t,c),e.setRenderTarget(i,3,s),e.render(t,d),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(_,g,S),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class tx extends On{constructor(e,t,i,s,a,u,c,d,h,p){e=e!==void 0?e:[],t=t!==void 0?t:na,super(e,t,i,s,a,u,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n1 extends Qs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new tx(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gl(5,5,5),a=new Ar({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:as});a.uniforms.tEquirect.value=t;const u=new Bi(s,a),c=t.minFilter;return t.minFilter===Xs&&(t.minFilter=Zi),new t1(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,i,s);e.setRenderTarget(a)}}class Tp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(e),this.density=t}clone(){return new Tp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class i1 extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Od=new ue,r1=new ue,s1=new at;class zs{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Od.subVectors(i,t).cross(r1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Od),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||s1.getNormalMatrix(e),s=this.coplanarPoint(Od).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Us=new Mc,Wu=new ue;class nx{constructor(e=new zs,t=new zs,i=new zs,s=new zs,a=new zs,u=new zs){this.planes=[e,t,i,s,a,u]}set(e,t,i,s,a,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(a),c[5].copy(u),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yr){const i=this.planes,s=e.elements,a=s[0],u=s[1],c=s[2],d=s[3],h=s[4],p=s[5],_=s[6],g=s[7],S=s[8],E=s[9],M=s[10],y=s[11],v=s[12],D=s[13],P=s[14],C=s[15];if(i[0].setComponents(d-a,g-h,y-S,C-v).normalize(),i[1].setComponents(d+a,g+h,y+S,C+v).normalize(),i[2].setComponents(d+u,g+p,y+E,C+D).normalize(),i[3].setComponents(d-u,g-p,y-E,C-D).normalize(),i[4].setComponents(d-c,g-_,y-M,C-P).normalize(),t===yr)i[5].setComponents(d+c,g+_,y+M,C+P).normalize();else if(t===_c)i[5].setComponents(c,_,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Wu.x=s.normal.x>0?e.max.x:e.min.x,Wu.y=s.normal.y>0?e.max.y:e.min.y,Wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ix extends _l{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $g=new tn,qh=new qv,Xu=new Mc,ju=new ue;class o1 extends Jn{constructor(e=new Cr,t=new ix){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,u=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xu.copy(i.boundingSphere),Xu.applyMatrix4(s),Xu.radius+=a,e.ray.intersectsSphere(Xu)===!1)return;$g.copy(s).invert(),qh.copy(e.ray).applyMatrix4($g);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,h=i.index,_=i.attributes.position;if(h!==null){const g=Math.max(0,u.start),S=Math.min(h.count,u.start+u.count);for(let E=g,M=S;E<M;E++){const y=h.getX(E);ju.fromBufferAttribute(_,y),Kg(ju,y,d,s,e,t,this)}}else{const g=Math.max(0,u.start),S=Math.min(_.count,u.start+u.count);for(let E=g,M=S;E<M;E++)ju.fromBufferAttribute(_,E),Kg(ju,E,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=s.length;a<u;a++){const c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Kg(o,e,t,i,s,a,u){const c=qh.distanceSqToPoint(o);if(c<t){const d=new ue;qh.closestPointToPoint(o,d),d.applyMatrix4(i);const h=s.ray.origin.distanceTo(d);if(h<s.near||h>s.far)return;a.push({distance:h,distanceToRay:Math.sqrt(c),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Yu extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class a1 extends On{constructor(e,t,i,s,a,u,c,d,h){super(e,t,i,s,a,u,c,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rx extends On{constructor(e,t,i,s,a,u,c,d,h,p=qo){if(p!==qo&&p!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===qo&&(i=Zs),i===void 0&&p===sa&&(i=ra),super(null,s,a,u,c,d,p,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Vi,this.minFilter=d!==void 0?d:Vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class la extends Cr{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,u=t/2,c=Math.floor(i),d=Math.floor(s),h=c+1,p=d+1,_=e/c,g=t/d,S=[],E=[],M=[],y=[];for(let v=0;v<p;v++){const D=v*g-u;for(let P=0;P<h;P++){const C=P*_-a;E.push(C,-D,0),M.push(0,0,1),y.push(P/c),y.push(1-v/d)}}for(let v=0;v<d;v++)for(let D=0;D<c;D++){const P=D+h*v,C=D+h*(v+1),N=D+1+h*(v+1),U=D+1+h*v;S.push(P,C,U),S.push(C,N,U)}this.setIndex(S),this.setAttribute("position",new Ks(E,3)),this.setAttribute("normal",new Ks(M,3)),this.setAttribute("uv",new Ks(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.width,e.height,e.widthSegments,e.heightSegments)}}class l1 extends _l{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class u1 extends _l{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class c1 extends ex{constructor(e=-1,t=1,i=1,s=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,u=i+e,c=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,u=a+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,u,c,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class f1 extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class d1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Zg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Zg(){return performance.now()}function Qg(o,e,t,i){const s=h1(i);switch(t){case Ov:return o*e;case zv:return o*e;case Bv:return o*e*2;case Vv:return o*e/s.components*s.byteLength;case yp:return o*e/s.components*s.byteLength;case Hv:return o*e*2/s.components*s.byteLength;case Sp:return o*e*2/s.components*s.byteLength;case kv:return o*e*3/s.components*s.byteLength;case zi:return o*e*4/s.components*s.byteLength;case Mp:return o*e*4/s.components*s.byteLength;case ec:case tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Th:return Math.max(o,16)*Math.max(e,8)/4;case Sh:case Eh:return Math.max(o,8)*Math.max(e,8)/2;case wh:case Ah:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ch:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case zh:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case rc:case Hh:case Gh:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Gv:case Wh:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Xh:case jh:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h1(o){switch(o){case Tr:case Iv:return{byteLength:1,components:1};case cl:case Uv:case dl:return{byteLength:2,components:1};case vp:case xp:return{byteLength:2,components:4};case Zs:case gp:case xr:return{byteLength:4,components:1};case Fv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_p}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_p);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sx(){let o=null,e=!1,t=null,i=null;function s(a,u){t(a,u),i=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function p1(o){const e=new WeakMap;function t(c,d){const h=c.array,p=c.usage,_=h.byteLength,g=o.createBuffer();o.bindBuffer(d,g),o.bufferData(d,h,p),c.onUploadCallback();let S;if(h instanceof Float32Array)S=o.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)S=o.SHORT;else if(h instanceof Uint32Array)S=o.UNSIGNED_INT;else if(h instanceof Int32Array)S=o.INT;else if(h instanceof Int8Array)S=o.BYTE;else if(h instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:S,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:_}}function i(c,d,h){const p=d.array,_=d.updateRanges;if(o.bindBuffer(h,c),_.length===0)o.bufferSubData(h,0,p);else{_.sort((S,E)=>S.start-E.start);let g=0;for(let S=1;S<_.length;S++){const E=_[g],M=_[S];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++g,_[g]=M)}_.length=g+1;for(let S=0,E=_.length;S<E;S++){const M=_[S];o.bufferSubData(h,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(o.deleteBuffer(d.buffer),e.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,d),h.version=c.version}}return{get:s,remove:a,update:u}}var m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S1=`#ifdef USE_AOMAP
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
#endif`,M1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k1=`#define PI 3.141592653589793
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
} // validated`,z1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X1="gl_FragColor = linearToOutputTexel( gl_FragColor );",j1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nT=`#ifdef USE_GRADIENTMAP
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
}`,iT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oT=`uniform bool receiveShadow;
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
#endif`,aT=`#ifdef USE_ENVMAP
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
#endif`,lT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dT=`PhysicalMaterial material;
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
#endif`,hT=`struct PhysicalMaterial {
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
}`,pT=`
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
#endif`,mT=`#if defined( RE_IndirectDiffuse )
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
#endif`,_T=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ST=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ET=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TT=`#if defined( USE_POINTS_UV )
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
#endif`,wT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,PT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bT=`#ifdef USE_MORPHTARGETS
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
#endif`,DT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OT=`#ifdef USE_NORMALMAP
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
#endif`,kT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$T=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JT=`float getShadowMask() {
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
}`,ew=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tw=`#ifdef USE_SKINNING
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
#endif`,nw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iw=`#ifdef USE_SKINNING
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
#endif`,rw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ow=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lw=`#ifdef USE_TRANSMISSION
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
#endif`,uw=`#ifdef USE_TRANSMISSION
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mw=`uniform sampler2D t2D;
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
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yw=`#include <common>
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
}`,Sw=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,Ew=`#define DISTANCE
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
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Aw=`uniform float scale;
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
}`,Cw=`uniform vec3 diffuse;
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
}`,Rw=`#include <common>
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
}`,Pw=`uniform vec3 diffuse;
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
}`,bw=`#define LAMBERT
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
}`,Dw=`#define LAMBERT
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
}`,Lw=`#define MATCAP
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
}`,Nw=`#define MATCAP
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
}`,Iw=`#define NORMAL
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
}`,Uw=`#define NORMAL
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
}`,Fw=`#define PHONG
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
}`,Ow=`#define PHONG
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
}`,kw=`#define STANDARD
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
}`,zw=`#define STANDARD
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
}`,Bw=`#define TOON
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
}`,Vw=`#define TOON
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
}`,Hw=`uniform float size;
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Ww=`#include <common>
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
}`,Xw=`uniform vec3 color;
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
}`,jw=`uniform float rotation;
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
}`,Yw=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:m1,alphahash_pars_fragment:_1,alphamap_fragment:g1,alphamap_pars_fragment:v1,alphatest_fragment:x1,alphatest_pars_fragment:y1,aomap_fragment:S1,aomap_pars_fragment:M1,batching_pars_vertex:E1,batching_vertex:T1,begin_vertex:w1,beginnormal_vertex:A1,bsdfs:C1,iridescence_fragment:R1,bumpmap_pars_fragment:P1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:N1,color_fragment:I1,color_pars_fragment:U1,color_pars_vertex:F1,color_vertex:O1,common:k1,cube_uv_reflection_fragment:z1,defaultnormal_vertex:B1,displacementmap_pars_vertex:V1,displacementmap_vertex:H1,emissivemap_fragment:G1,emissivemap_pars_fragment:W1,colorspace_fragment:X1,colorspace_pars_fragment:j1,envmap_fragment:Y1,envmap_common_pars_fragment:q1,envmap_pars_fragment:$1,envmap_pars_vertex:K1,envmap_physical_pars_fragment:aT,envmap_vertex:Z1,fog_vertex:Q1,fog_pars_vertex:J1,fog_fragment:eT,fog_pars_fragment:tT,gradientmap_pars_fragment:nT,lightmap_pars_fragment:iT,lights_lambert_fragment:rT,lights_lambert_pars_fragment:sT,lights_pars_begin:oT,lights_toon_fragment:lT,lights_toon_pars_fragment:uT,lights_phong_fragment:cT,lights_phong_pars_fragment:fT,lights_physical_fragment:dT,lights_physical_pars_fragment:hT,lights_fragment_begin:pT,lights_fragment_maps:mT,lights_fragment_end:_T,logdepthbuf_fragment:gT,logdepthbuf_pars_fragment:vT,logdepthbuf_pars_vertex:xT,logdepthbuf_vertex:yT,map_fragment:ST,map_pars_fragment:MT,map_particle_fragment:ET,map_particle_pars_fragment:TT,metalnessmap_fragment:wT,metalnessmap_pars_fragment:AT,morphinstance_vertex:CT,morphcolor_vertex:RT,morphnormal_vertex:PT,morphtarget_pars_vertex:bT,morphtarget_vertex:DT,normal_fragment_begin:LT,normal_fragment_maps:NT,normal_pars_fragment:IT,normal_pars_vertex:UT,normal_vertex:FT,normalmap_pars_fragment:OT,clearcoat_normal_fragment_begin:kT,clearcoat_normal_fragment_maps:zT,clearcoat_pars_fragment:BT,iridescence_pars_fragment:VT,opaque_fragment:HT,packing:GT,premultiplied_alpha_fragment:WT,project_vertex:XT,dithering_fragment:jT,dithering_pars_fragment:YT,roughnessmap_fragment:qT,roughnessmap_pars_fragment:$T,shadowmap_pars_fragment:KT,shadowmap_pars_vertex:ZT,shadowmap_vertex:QT,shadowmask_pars_fragment:JT,skinbase_vertex:ew,skinning_pars_vertex:tw,skinning_vertex:nw,skinnormal_vertex:iw,specularmap_fragment:rw,specularmap_pars_fragment:sw,tonemapping_fragment:ow,tonemapping_pars_fragment:aw,transmission_fragment:lw,transmission_pars_fragment:uw,uv_pars_fragment:cw,uv_pars_vertex:fw,uv_vertex:dw,worldpos_vertex:hw,background_vert:pw,background_frag:mw,backgroundCube_vert:_w,backgroundCube_frag:gw,cube_vert:vw,cube_frag:xw,depth_vert:yw,depth_frag:Sw,distanceRGBA_vert:Mw,distanceRGBA_frag:Ew,equirect_vert:Tw,equirect_frag:ww,linedashed_vert:Aw,linedashed_frag:Cw,meshbasic_vert:Rw,meshbasic_frag:Pw,meshlambert_vert:bw,meshlambert_frag:Dw,meshmatcap_vert:Lw,meshmatcap_frag:Nw,meshnormal_vert:Iw,meshnormal_frag:Uw,meshphong_vert:Fw,meshphong_frag:Ow,meshphysical_vert:kw,meshphysical_frag:zw,meshtoon_vert:Bw,meshtoon_frag:Vw,points_vert:Hw,points_frag:Gw,shadow_vert:Ww,shadow_frag:Xw,sprite_vert:jw,sprite_frag:Yw},Pe={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},qi={basic:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Fn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Fn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Fn([Pe.points,Pe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Fn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Fn([Pe.common,Pe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Fn([Pe.sprite,Pe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Fn([Pe.common,Pe.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Fn([Pe.lights,Pe.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};qi.physical={uniforms:Fn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const qu={r:0,b:0,g:0},Fs=new wr,qw=new tn;function $w(o,e,t,i,s,a,u){const c=new Ct(0);let d=a===!0?0:1,h,p,_=null,g=0,S=null;function E(P){let C=P.isScene===!0?P.background:null;return C&&C.isTexture&&(C=(P.backgroundBlurriness>0?t:e).get(C)),C}function M(P){let C=!1;const N=E(P);N===null?v(c,d):N&&N.isColor&&(v(N,1),C=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,u):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||C)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,C){const N=E(C);N&&(N.isCubeTexture||N.mapping===Sc)?(p===void 0&&(p=new Bi(new gl(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:aa(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),Fs.copy(C.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),p.material.uniforms.envMap.value=N,p.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(qw.makeRotationFromEuler(Fs)),p.material.toneMapped=wt.getTransfer(N.colorSpace)!==Dt,(_!==N||g!==N.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,_=N,g=N.version,S=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):N&&N.isTexture&&(h===void 0&&(h=new Bi(new la(2,2),new Ar({name:"BackgroundMaterial",uniforms:aa(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=N,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=wt.getTransfer(N.colorSpace)!==Dt,N.matrixAutoUpdate===!0&&N.updateMatrix(),h.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||g!==N.version||S!==o.toneMapping)&&(h.material.needsUpdate=!0,_=N,g=N.version,S=o.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function v(P,C){P.getRGB(qu,Jv(o)),i.buffers.color.setClear(qu.r,qu.g,qu.b,C,u)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return c},setClearColor:function(P,C=1){c.set(P),d=C,v(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,v(c,d)},render:M,addToRenderList:y,dispose:D}}function Kw(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},s=g(null);let a=s,u=!1;function c(A,B,K,$,re){let ce=!1;const ie=_($,K,B);a!==ie&&(a=ie,h(a.object)),ce=S(A,$,K,re),ce&&E(A,$,K,re),re!==null&&e.update(re,o.ELEMENT_ARRAY_BUFFER),(ce||u)&&(u=!1,C(A,B,K,$),re!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function d(){return o.createVertexArray()}function h(A){return o.bindVertexArray(A)}function p(A){return o.deleteVertexArray(A)}function _(A,B,K){const $=K.wireframe===!0;let re=i[A.id];re===void 0&&(re={},i[A.id]=re);let ce=re[B.id];ce===void 0&&(ce={},re[B.id]=ce);let ie=ce[$];return ie===void 0&&(ie=g(d()),ce[$]=ie),ie}function g(A){const B=[],K=[],$=[];for(let re=0;re<t;re++)B[re]=0,K[re]=0,$[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:K,attributeDivisors:$,object:A,attributes:{},index:null}}function S(A,B,K,$){const re=a.attributes,ce=B.attributes;let ie=0;const V=K.getAttributes();for(const F in V)if(V[F].location>=0){const ne=re[F];let z=ce[F];if(z===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),ne===void 0||ne.attribute!==z||z&&ne.data!==z.data)return!0;ie++}return a.attributesNum!==ie||a.index!==$}function E(A,B,K,$){const re={},ce=B.attributes;let ie=0;const V=K.getAttributes();for(const F in V)if(V[F].location>=0){let ne=ce[F];ne===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor));const z={};z.attribute=ne,ne&&ne.data&&(z.data=ne.data),re[F]=z,ie++}a.attributes=re,a.attributesNum=ie,a.index=$}function M(){const A=a.newAttributes;for(let B=0,K=A.length;B<K;B++)A[B]=0}function y(A){v(A,0)}function v(A,B){const K=a.newAttributes,$=a.enabledAttributes,re=a.attributeDivisors;K[A]=1,$[A]===0&&(o.enableVertexAttribArray(A),$[A]=1),re[A]!==B&&(o.vertexAttribDivisor(A,B),re[A]=B)}function D(){const A=a.newAttributes,B=a.enabledAttributes;for(let K=0,$=B.length;K<$;K++)B[K]!==A[K]&&(o.disableVertexAttribArray(K),B[K]=0)}function P(A,B,K,$,re,ce,ie){ie===!0?o.vertexAttribIPointer(A,B,K,re,ce):o.vertexAttribPointer(A,B,K,$,re,ce)}function C(A,B,K,$){M();const re=$.attributes,ce=K.getAttributes(),ie=B.defaultAttributeValues;for(const V in ce){const F=ce[V];if(F.location>=0){let J=re[V];if(J===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){const ne=J.normalized,z=J.itemSize,se=e.get(J);if(se===void 0)continue;const Le=se.buffer,Q=se.type,de=se.bytesPerElement,Ee=Q===o.INT||Q===o.UNSIGNED_INT||J.gpuType===gp;if(J.isInterleavedBufferAttribute){const xe=J.data,we=xe.stride,Ue=J.offset;if(xe.isInstancedInterleavedBuffer){for(let Je=0;Je<F.locationSize;Je++)v(F.location+Je,xe.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Je=0;Je<F.locationSize;Je++)y(F.location+Je);o.bindBuffer(o.ARRAY_BUFFER,Le);for(let Je=0;Je<F.locationSize;Je++)P(F.location+Je,z/F.locationSize,Q,ne,we*de,(Ue+z/F.locationSize*Je)*de,Ee)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<F.locationSize;xe++)v(F.location+xe,J.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<F.locationSize;xe++)y(F.location+xe);o.bindBuffer(o.ARRAY_BUFFER,Le);for(let xe=0;xe<F.locationSize;xe++)P(F.location+xe,z/F.locationSize,Q,ne,z*de,z/F.locationSize*xe*de,Ee)}}else if(ie!==void 0){const ne=ie[V];if(ne!==void 0)switch(ne.length){case 2:o.vertexAttrib2fv(F.location,ne);break;case 3:o.vertexAttrib3fv(F.location,ne);break;case 4:o.vertexAttrib4fv(F.location,ne);break;default:o.vertexAttrib1fv(F.location,ne)}}}}D()}function N(){k();for(const A in i){const B=i[A];for(const K in B){const $=B[K];for(const re in $)p($[re].object),delete $[re];delete B[K]}delete i[A]}}function U(A){if(i[A.id]===void 0)return;const B=i[A.id];for(const K in B){const $=B[K];for(const re in $)p($[re].object),delete $[re];delete B[K]}delete i[A.id]}function L(A){for(const B in i){const K=i[B];if(K[A.id]===void 0)continue;const $=K[A.id];for(const re in $)p($[re].object),delete $[re];delete K[A.id]}}function k(){w(),u=!0,a!==s&&(a=s,h(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:k,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:y,disableUnusedAttributes:D}}function Zw(o,e,t){let i;function s(h){i=h}function a(h,p){o.drawArrays(i,h,p),t.update(p,i,1)}function u(h,p,_){_!==0&&(o.drawArraysInstanced(i,h,p,_),t.update(p,i,_))}function c(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,p,0,_);let S=0;for(let E=0;E<_;E++)S+=p[E];t.update(S,i,1)}function d(h,p,_,g){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<h.length;E++)u(h[E],p[E],g[E]);else{S.multiDrawArraysInstancedWEBGL(i,h,0,p,0,g,0,_);let E=0;for(let M=0;M<_;M++)E+=p[M]*g[M];t.update(E,i,1)}}this.setMode=s,this.render=a,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Qw(o,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(L){return!(L!==zi&&i.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(L){const k=L===dl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Tr&&i.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==xr&&!k)}function d(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const _=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),N=E>0,U=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:_,reverseDepthBuffer:g,maxTextures:S,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:D,maxVaryings:P,maxFragmentUniforms:C,vertexTextures:N,maxSamples:U}}function Jw(o){const e=this;let t=null,i=0,s=!1,a=!1;const u=new zs,c=new at,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const S=_.length!==0||g||i!==0||s;return s=g,i=_.length,S},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,g){t=p(_,g,0)},this.setState=function(_,g,S){const E=_.clippingPlanes,M=_.clipIntersection,y=_.clipShadows,v=o.get(_);if(!s||E===null||E.length===0||a&&!y)a?p(null):h();else{const D=a?0:i,P=D*4;let C=v.clippingState||null;d.value=C,C=p(E,g,P,S);for(let N=0;N!==P;++N)C[N]=t[N];v.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=D}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(_,g,S,E){const M=_!==null?_.length:0;let y=null;if(M!==0){if(y=d.value,E!==!0||y===null){const v=S+M*4,D=g.matrixWorldInverse;c.getNormalMatrix(D),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,C=S;P!==M;++P,C+=4)u.copy(_[P]).applyMatrix4(D,c),u.normal.toArray(y,C),y[C+3]=u.constant}d.value=y,d.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function eA(o){let e=new WeakMap;function t(u,c){return c===gh?u.mapping=na:c===vh&&(u.mapping=ia),u}function i(u){if(u&&u.isTexture){const c=u.mapping;if(c===gh||c===vh)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const h=new n1(d.height);return h.fromEquirectangularTexture(o,u),e.set(u,h),u.addEventListener("dispose",s),t(h.texture,u.mapping)}else return null}}return u}function s(u){const c=u.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const Go=4,Jg=[.125,.215,.35,.446,.526,.582],Hs=20,kd=new c1,e0=new Ct;let zd=null,Bd=0,Vd=0,Hd=!1;const Bs=(1+Math.sqrt(5))/2,zo=1/Bs,t0=[new ue(-Bs,zo,0),new ue(Bs,zo,0),new ue(-zo,0,Bs),new ue(zo,0,Bs),new ue(0,Bs,-zo),new ue(0,Bs,zo),new ue(-1,1,-1),new ue(1,1,-1),new ue(-1,1,1),new ue(1,1,1)];class n0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){zd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zd,Bd,Vd),this._renderer.xr.enabled=Hd,e.scissorTest=!1,$u(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===na||e.mapping===ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zd=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:dl,format:zi,colorSpace:oa,depthBuffer:!1},s=i0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tA(a)),this._blurMaterial=nA(a,e,t)}return s}_compileMaterial(e){const t=new Bi(this._lodPlanes[0],e);this._renderer.compile(t,kd)}_sceneToCubeUV(e,t,i,s){const c=new Ei(90,1,t,i),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,g=p.toneMapping;p.getClearColor(e0),p.toneMapping=ls,p.autoClear=!1;const S=new Ep({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),E=new Bi(new gl,S);let M=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,M=!0):(S.color.copy(e0),M=!0);for(let v=0;v<6;v++){const D=v%3;D===0?(c.up.set(0,d[v],0),c.lookAt(h[v],0,0)):D===1?(c.up.set(0,0,d[v]),c.lookAt(0,h[v],0)):(c.up.set(0,d[v],0),c.lookAt(0,0,h[v]));const P=this._cubeSize;$u(s,D*P,v>2?P:0,P,P),p.setRenderTarget(s),M&&p.render(E,c),p.render(e,c)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=g,p.autoClear=_,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===na||e.mapping===ia;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r0());const a=s?this._cubemapMaterial:this._equirectMaterial,u=new Bi(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=e;const d=this._cubeSize;$u(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(u,kd)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const u=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=t0[(s-a-1)%t0.length];this._blur(e,a-1,a,u,c)}t.autoClear=i}_blur(e,t,i,s,a){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,i,s,"latitudinal",a),this._halfBlur(u,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,_=new Bi(this._lodPlanes[s],h),g=h.uniforms,S=this._sizeLods[i]-1,E=isFinite(a)?Math.PI/(2*S):2*Math.PI/(2*Hs-1),M=a/E,y=isFinite(a)?1+Math.floor(p*M):Hs;y>Hs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hs}`);const v=[];let D=0;for(let L=0;L<Hs;++L){const k=L/M,w=Math.exp(-k*k/2);v.push(w),L===0?D+=w:L<y&&(D+=2*w)}for(let L=0;L<v.length;L++)v[L]=v[L]/D;g.envMap.value=e.texture,g.samples.value=y,g.weights.value=v,g.latitudinal.value=u==="latitudinal",c&&(g.poleAxis.value=c);const{_lodMax:P}=this;g.dTheta.value=E,g.mipInt.value=P-i;const C=this._sizeLods[s],N=3*C*(s>P-Go?s-P+Go:0),U=4*(this._cubeSize-C);$u(t,N,U,3*C,2*C),d.setRenderTarget(t),d.render(_,kd)}}function tA(o){const e=[],t=[],i=[];let s=o;const a=o-Go+1+Jg.length;for(let u=0;u<a;u++){const c=Math.pow(2,s);t.push(c);let d=1/c;u>o-Go?d=Jg[u-o+Go-1]:u===0&&(d=0),i.push(d);const h=1/(c-2),p=-h,_=1+h,g=[p,p,_,p,_,_,p,p,_,_,p,_],S=6,E=6,M=3,y=2,v=1,D=new Float32Array(M*E*S),P=new Float32Array(y*E*S),C=new Float32Array(v*E*S);for(let U=0;U<S;U++){const L=U%3*2/3-1,k=U>2?0:-1,w=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];D.set(w,M*E*U),P.set(g,y*E*U);const A=[U,U,U,U,U,U];C.set(A,v*E*U)}const N=new Cr;N.setAttribute("position",new Ai(D,M)),N.setAttribute("uv",new Ai(P,y)),N.setAttribute("faceIndex",new Ai(C,v)),e.push(N),s>Go&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function i0(o,e,t){const i=new Qs(o,e,t);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $u(o,e,t,i,s){o.viewport.set(e,t,i,s),o.scissor.set(e,t,i,s)}function nA(o,e,t){const i=new Float32Array(Hs),s=new ue(0,1,0);return new Ar({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wp(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function r0(){return new Ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function s0(){return new Ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function wp(){return`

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
	`}function iA(o){let e=new WeakMap,t=null;function i(c){if(c&&c.isTexture){const d=c.mapping,h=d===gh||d===vh,p=d===na||d===ia;if(h||p){let _=e.get(c);const g=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return t===null&&(t=new n0(o)),_=h?t.fromEquirectangular(c,_):t.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,e.set(c,_),_.texture;if(_!==void 0)return _.texture;{const S=c.image;return h&&S&&S.height>0||p&&S&&s(S)?(t===null&&(t=new n0(o)),_=h?t.fromEquirectangular(c):t.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,e.set(c,_),c.addEventListener("dispose",a),_.texture):null}}}return c}function s(c){let d=0;const h=6;for(let p=0;p<h;p++)c[p]!==void 0&&d++;return d===h}function a(c){const d=c.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:u}}function rA(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sA(o,e,t,i){const s={},a=new WeakMap;function u(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const E in g.attributes)e.remove(g.attributes[E]);g.removeEventListener("dispose",u),delete s[g.id];const S=a.get(g);S&&(e.remove(S),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(_,g){return s[g.id]===!0||(g.addEventListener("dispose",u),s[g.id]=!0,t.memory.geometries++),g}function d(_){const g=_.attributes;for(const S in g)e.update(g[S],o.ARRAY_BUFFER)}function h(_){const g=[],S=_.index,E=_.attributes.position;let M=0;if(S!==null){const D=S.array;M=S.version;for(let P=0,C=D.length;P<C;P+=3){const N=D[P+0],U=D[P+1],L=D[P+2];g.push(N,U,U,L,L,N)}}else if(E!==void 0){const D=E.array;M=E.version;for(let P=0,C=D.length/3-1;P<C;P+=3){const N=P+0,U=P+1,L=P+2;g.push(N,U,U,L,L,N)}}else return;const y=new(Xv(g)?Qv:Zv)(g,1);y.version=M;const v=a.get(_);v&&e.remove(v),a.set(_,y)}function p(_){const g=a.get(_);if(g){const S=_.index;S!==null&&g.version<S.version&&h(_)}else h(_);return a.get(_)}return{get:c,update:d,getWireframeAttribute:p}}function oA(o,e,t){let i;function s(g){i=g}let a,u;function c(g){a=g.type,u=g.bytesPerElement}function d(g,S){o.drawElements(i,S,a,g*u),t.update(S,i,1)}function h(g,S,E){E!==0&&(o.drawElementsInstanced(i,S,a,g*u,E),t.update(S,i,E))}function p(g,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,a,g,0,E);let y=0;for(let v=0;v<E;v++)y+=S[v];t.update(y,i,1)}function _(g,S,E,M){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<g.length;v++)h(g[v]/u,S[v],M[v]);else{y.multiDrawElementsInstancedWEBGL(i,S,0,a,g,0,M,0,E);let v=0;for(let D=0;D<E;D++)v+=S[D]*M[D];t.update(v,i,1)}}this.setMode=s,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=_}function aA(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,u,c){switch(t.calls++,u){case o.TRIANGLES:t.triangles+=c*(a/3);break;case o.LINES:t.lines+=c*(a/2);break;case o.LINE_STRIP:t.lines+=c*(a-1);break;case o.LINE_LOOP:t.lines+=c*a;break;case o.POINTS:t.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lA(o,e,t){const i=new WeakMap,s=new en;function a(u,c,d){const h=u.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=p!==void 0?p.length:0;let g=i.get(c);if(g===void 0||g.count!==_){let A=function(){k.dispose(),i.delete(c),c.removeEventListener("dispose",A)};var S=A;g!==void 0&&g.texture.dispose();const E=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],D=c.morphAttributes.normal||[],P=c.morphAttributes.color||[];let C=0;E===!0&&(C=1),M===!0&&(C=2),y===!0&&(C=3);let N=c.attributes.position.count*C,U=1;N>e.maxTextureSize&&(U=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const L=new Float32Array(N*U*4*_),k=new Yv(L,N,U,_);k.type=xr,k.needsUpdate=!0;const w=C*4;for(let B=0;B<_;B++){const K=v[B],$=D[B],re=P[B],ce=N*U*4*B;for(let ie=0;ie<K.count;ie++){const V=ie*w;E===!0&&(s.fromBufferAttribute(K,ie),L[ce+V+0]=s.x,L[ce+V+1]=s.y,L[ce+V+2]=s.z,L[ce+V+3]=0),M===!0&&(s.fromBufferAttribute($,ie),L[ce+V+4]=s.x,L[ce+V+5]=s.y,L[ce+V+6]=s.z,L[ce+V+7]=0),y===!0&&(s.fromBufferAttribute(re,ie),L[ce+V+8]=s.x,L[ce+V+9]=s.y,L[ce+V+10]=s.z,L[ce+V+11]=re.itemSize===4?s.w:1)}}g={count:_,texture:k,size:new Lt(N,U)},i.set(c,g),c.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(o,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const M=c.morphTargetsRelative?1:1-E;d.getUniforms().setValue(o,"morphTargetBaseInfluence",M),d.getUniforms().setValue(o,"morphTargetInfluences",h)}d.getUniforms().setValue(o,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:a}}function uA(o,e,t,i){let s=new WeakMap;function a(d){const h=i.render.frame,p=d.geometry,_=e.get(d,p);if(s.get(_)!==h&&(e.update(_),s.set(_,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),s.get(d)!==h&&(t.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,o.ARRAY_BUFFER),s.set(d,h))),d.isSkinnedMesh){const g=d.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return _}function u(){s=new WeakMap}function c(d){const h=d.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:u}}const ox=new On,o0=new rx(1,1),ax=new Yv,lx=new BE,ux=new tx,a0=[],l0=[],u0=new Float32Array(16),c0=new Float32Array(9),f0=new Float32Array(4);function ca(o,e,t){const i=o[0];if(i<=0||i>0)return o;const s=e*t;let a=a0[s];if(a===void 0&&(a=new Float32Array(s),a0[s]=a),e!==0){i.toArray(a,0);for(let u=1,c=0;u!==e;++u)c+=t,o[u].toArray(a,c)}return a}function un(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function cn(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function Ec(o,e){let t=l0[e];t===void 0&&(t=new Int32Array(e),l0[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function cA(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function fA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;o.uniform2fv(this.addr,e),cn(t,e)}}function dA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;o.uniform3fv(this.addr,e),cn(t,e)}}function hA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;o.uniform4fv(this.addr,e),cn(t,e)}}function pA(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;f0.set(i),o.uniformMatrix2fv(this.addr,!1,f0),cn(t,i)}}function mA(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;c0.set(i),o.uniformMatrix3fv(this.addr,!1,c0),cn(t,i)}}function _A(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(un(t,i))return;u0.set(i),o.uniformMatrix4fv(this.addr,!1,u0),cn(t,i)}}function gA(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function vA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;o.uniform2iv(this.addr,e),cn(t,e)}}function xA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;o.uniform3iv(this.addr,e),cn(t,e)}}function yA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;o.uniform4iv(this.addr,e),cn(t,e)}}function SA(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function MA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;o.uniform2uiv(this.addr,e),cn(t,e)}}function EA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;o.uniform3uiv(this.addr,e),cn(t,e)}}function TA(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;o.uniform4uiv(this.addr,e),cn(t,e)}}function wA(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s);let a;this.type===o.SAMPLER_2D_SHADOW?(o0.compareFunction=Wv,a=o0):a=ox,t.setTexture2D(e||a,s)}function AA(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lx,s)}function CA(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ux,s)}function RA(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ax,s)}function PA(o){switch(o){case 5126:return cA;case 35664:return fA;case 35665:return dA;case 35666:return hA;case 35674:return pA;case 35675:return mA;case 35676:return _A;case 5124:case 35670:return gA;case 35667:case 35671:return vA;case 35668:case 35672:return xA;case 35669:case 35673:return yA;case 5125:return SA;case 36294:return MA;case 36295:return EA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return wA;case 35679:case 36299:case 36307:return AA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return RA}}function bA(o,e){o.uniform1fv(this.addr,e)}function DA(o,e){const t=ca(e,this.size,2);o.uniform2fv(this.addr,t)}function LA(o,e){const t=ca(e,this.size,3);o.uniform3fv(this.addr,t)}function NA(o,e){const t=ca(e,this.size,4);o.uniform4fv(this.addr,t)}function IA(o,e){const t=ca(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function UA(o,e){const t=ca(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function FA(o,e){const t=ca(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function OA(o,e){o.uniform1iv(this.addr,e)}function kA(o,e){o.uniform2iv(this.addr,e)}function zA(o,e){o.uniform3iv(this.addr,e)}function BA(o,e){o.uniform4iv(this.addr,e)}function VA(o,e){o.uniform1uiv(this.addr,e)}function HA(o,e){o.uniform2uiv(this.addr,e)}function GA(o,e){o.uniform3uiv(this.addr,e)}function WA(o,e){o.uniform4uiv(this.addr,e)}function XA(o,e,t){const i=this.cache,s=e.length,a=Ec(t,s);un(i,a)||(o.uniform1iv(this.addr,a),cn(i,a));for(let u=0;u!==s;++u)t.setTexture2D(e[u]||ox,a[u])}function jA(o,e,t){const i=this.cache,s=e.length,a=Ec(t,s);un(i,a)||(o.uniform1iv(this.addr,a),cn(i,a));for(let u=0;u!==s;++u)t.setTexture3D(e[u]||lx,a[u])}function YA(o,e,t){const i=this.cache,s=e.length,a=Ec(t,s);un(i,a)||(o.uniform1iv(this.addr,a),cn(i,a));for(let u=0;u!==s;++u)t.setTextureCube(e[u]||ux,a[u])}function qA(o,e,t){const i=this.cache,s=e.length,a=Ec(t,s);un(i,a)||(o.uniform1iv(this.addr,a),cn(i,a));for(let u=0;u!==s;++u)t.setTexture2DArray(e[u]||ax,a[u])}function $A(o){switch(o){case 5126:return bA;case 35664:return DA;case 35665:return LA;case 35666:return NA;case 35674:return IA;case 35675:return UA;case 35676:return FA;case 5124:case 35670:return OA;case 35667:case 35671:return kA;case 35668:case 35672:return zA;case 35669:case 35673:return BA;case 5125:return VA;case 36294:return HA;case 36295:return GA;case 36296:return WA;case 35678:case 36198:case 36298:case 36306:case 35682:return XA;case 35679:case 36299:case 36307:return jA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return qA}}class KA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=PA(t.type)}}class ZA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$A(t.type)}}class QA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,u=s.length;a!==u;++a){const c=s[a];c.setValue(e,t[c.id],i)}}}const Gd=/(\w+)(\])?(\[|\.)?/g;function d0(o,e){o.seq.push(e),o.map[e.id]=e}function JA(o,e,t){const i=o.name,s=i.length;for(Gd.lastIndex=0;;){const a=Gd.exec(i),u=Gd.lastIndex;let c=a[1];const d=a[2]==="]",h=a[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===s){d0(t,h===void 0?new KA(c,o,e):new ZA(c,o,e));break}else{let _=t.map[c];_===void 0&&(_=new QA(c),d0(t,_)),t=_}}}class sc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),u=e.getUniformLocation(t,a.name);JA(a,u,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,u=t.length;a!==u;++a){const c=t[a],d=i[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const u=e[s];u.id in t&&i.push(u)}return i}}function h0(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const eC=37297;let tC=0;function nC(o,e){const t=o.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=s;u<a;u++){const c=u+1;i.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return i.join(`
`)}const p0=new at;function iC(o){wt._getMatrix(p0,wt.workingColorSpace,o);const e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(o)){case mc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function m0(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const u=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+nC(o.getShaderSource(e),u)}else return s}function rC(o,e){const t=iC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sC(o,e){let t;switch(e){case fE:t="Linear";break;case dE:t="Reinhard";break;case hE:t="Cineon";break;case pE:t="ACESFilmic";break;case _E:t="AgX";break;case gE:t="Neutral";break;case mE:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ku=new ue;function oC(){wt.getLuminanceCoefficients(Ku);const o=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function lC(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uC(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=o.getActiveAttrib(e,s),u=a.name;let c=1;a.type===o.FLOAT_MAT2&&(c=2),a.type===o.FLOAT_MAT3&&(c=3),a.type===o.FLOAT_MAT4&&(c=4),t[u]={type:a.type,location:o.getAttribLocation(e,u),locationSize:c}}return t}function Qa(o){return o!==""}function _0(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g0(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cC=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(o){return o.replace(cC,dC)}const fC=new Map;function dC(o,e){let t=lt[e];if(t===void 0){const i=fC.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $h(t)}const hC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(o){return o.replace(hC,pC)}function pC(o,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function x0(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Dv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===WM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===mr&&(e="SHADOWMAP_TYPE_VSM"),e}function _C(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case na:case ia:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ia:e="ENVMAP_MODE_REFRACTION";break}return e}function vC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Lv:e="ENVMAP_BLENDING_MULTIPLY";break;case uE:e="ENVMAP_BLENDING_MIX";break;case cE:e="ENVMAP_BLENDING_ADD";break}return e}function xC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yC(o,e,t,i){const s=o.getContext(),a=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=mC(t),h=_C(t),p=gC(t),_=vC(t),g=xC(t),S=aC(t),E=lC(a),M=s.createProgram();let y,v,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Qa).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Qa).join(`
`),v.length>0&&(v+=`
`)):(y=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),v=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?lt.tonemapping_pars_fragment:"",t.toneMapping!==ls?sC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,rC("linearToOutputTexel",t.outputColorSpace),oC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),u=$h(u),u=_0(u,t),u=g0(u,t),c=$h(c),c=_0(c,t),c=g0(c,t),u=v0(u),c=v0(c),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===Dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=D+y+u,C=D+v+c,N=h0(s,s.VERTEX_SHADER,P),U=h0(s,s.FRAGMENT_SHADER,C);s.attachShader(M,N),s.attachShader(M,U),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function L(B){if(o.debug.checkShaderErrors){const K=s.getProgramInfoLog(M).trim(),$=s.getShaderInfoLog(N).trim(),re=s.getShaderInfoLog(U).trim();let ce=!0,ie=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ce=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,M,N,U);else{const V=m0(s,N,"vertex"),F=m0(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+V+`
`+F)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):($===""||re==="")&&(ie=!1);ie&&(B.diagnostics={runnable:ce,programLog:K,vertexShader:{log:$,prefix:y},fragmentShader:{log:re,prefix:v}})}s.deleteShader(N),s.deleteShader(U),k=new sc(s,M),w=uC(s,M)}let k;this.getUniforms=function(){return k===void 0&&L(this),k};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(M,eC)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tC++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=U,this}let SC=0;class MC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),u=this._getShaderCacheForMaterial(e);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new EC(e),t.set(e,i)),i}}class EC{constructor(e){this.id=SC++,this.code=e,this.usedTimes=0}}function TC(o,e,t,i,s,a,u){const c=new $v,d=new MC,h=new Set,p=[],_=s.logarithmicDepthBuffer,g=s.vertexTextures;let S=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(w){return h.add(w),w===0?"uv":`uv${w}`}function y(w,A,B,K,$){const re=K.fog,ce=$.geometry,ie=w.isMeshStandardMaterial?K.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||ie),F=V&&V.mapping===Sc?V.image.height:null,J=E[w.type];w.precision!==null&&(S=s.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const ne=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,z=ne!==void 0?ne.length:0;let se=0;ce.morphAttributes.position!==void 0&&(se=1),ce.morphAttributes.normal!==void 0&&(se=2),ce.morphAttributes.color!==void 0&&(se=3);let Le,Q,de,Ee;if(J){const yt=qi[J];Le=yt.vertexShader,Q=yt.fragmentShader}else Le=w.vertexShader,Q=w.fragmentShader,d.update(w),de=d.getVertexShaderID(w),Ee=d.getFragmentShaderID(w);const xe=o.getRenderTarget(),we=o.state.buffers.depth.getReversed(),Ue=$.isInstancedMesh===!0,Je=$.isBatchedMesh===!0,Pt=!!w.map,mt=!!w.matcap,Ut=!!V,G=!!w.aoMap,bn=!!w.lightMap,ht=!!w.bumpMap,ct=!!w.normalMap,Ye=!!w.displacementMap,Rt=!!w.emissiveMap,Xe=!!w.metalnessMap,I=!!w.roughnessMap,R=w.anisotropy>0,te=w.clearcoat>0,me=w.dispersion>0,ge=w.iridescence>0,he=w.sheen>0,Ge=w.transmission>0,Ae=R&&!!w.anisotropyMap,Fe=te&&!!w.clearcoatMap,ut=te&&!!w.clearcoatNormalMap,Me=te&&!!w.clearcoatRoughnessMap,ze=ge&&!!w.iridescenceMap,Ke=ge&&!!w.iridescenceThicknessMap,et=he&&!!w.sheenColorMap,Be=he&&!!w.sheenRoughnessMap,ft=!!w.specularMap,rt=!!w.specularColorMap,At=!!w.specularIntensityMap,Y=Ge&&!!w.transmissionMap,Ce=Ge&&!!w.thicknessMap,fe=!!w.gradientMap,pe=!!w.alphaMap,De=w.alphaTest>0,be=!!w.alphaHash,st=!!w.extensions;let Ot=ls;w.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ot=o.toneMapping);const on={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Le,fragmentShader:Q,defines:w.defines,customVertexShaderID:de,customFragmentShaderID:Ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:Je,batchingColor:Je&&$._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&$.instanceColor!==null,instancingMorph:Ue&&$.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:xe===null?o.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:oa,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:mt,envMap:Ut,envMapMode:Ut&&V.mapping,envMapCubeUVHeight:F,aoMap:G,lightMap:bn,bumpMap:ht,normalMap:ct,displacementMap:g&&Ye,emissiveMap:Rt,normalMapObjectSpace:ct&&w.normalMapType===ME,normalMapTangentSpace:ct&&w.normalMapType===SE,metalnessMap:Xe,roughnessMap:I,anisotropy:R,anisotropyMap:Ae,clearcoat:te,clearcoatMap:Fe,clearcoatNormalMap:ut,clearcoatRoughnessMap:Me,dispersion:me,iridescence:ge,iridescenceMap:ze,iridescenceThicknessMap:Ke,sheen:he,sheenColorMap:et,sheenRoughnessMap:Be,specularMap:ft,specularColorMap:rt,specularIntensityMap:At,transmission:Ge,transmissionMap:Y,thicknessMap:Ce,gradientMap:fe,opaque:w.transparent===!1&&w.blending===Yo&&w.alphaToCoverage===!1,alphaMap:pe,alphaTest:De,alphaHash:be,combine:w.combine,mapUv:Pt&&M(w.map.channel),aoMapUv:G&&M(w.aoMap.channel),lightMapUv:bn&&M(w.lightMap.channel),bumpMapUv:ht&&M(w.bumpMap.channel),normalMapUv:ct&&M(w.normalMap.channel),displacementMapUv:Ye&&M(w.displacementMap.channel),emissiveMapUv:Rt&&M(w.emissiveMap.channel),metalnessMapUv:Xe&&M(w.metalnessMap.channel),roughnessMapUv:I&&M(w.roughnessMap.channel),anisotropyMapUv:Ae&&M(w.anisotropyMap.channel),clearcoatMapUv:Fe&&M(w.clearcoatMap.channel),clearcoatNormalMapUv:ut&&M(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&M(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&M(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&M(w.iridescenceThicknessMap.channel),sheenColorMapUv:et&&M(w.sheenColorMap.channel),sheenRoughnessMapUv:Be&&M(w.sheenRoughnessMap.channel),specularMapUv:ft&&M(w.specularMap.channel),specularColorMapUv:rt&&M(w.specularColorMap.channel),specularIntensityMapUv:At&&M(w.specularIntensityMap.channel),transmissionMapUv:Y&&M(w.transmissionMap.channel),thicknessMapUv:Ce&&M(w.thicknessMap.channel),alphaMapUv:pe&&M(w.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(ct||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ce.attributes.uv&&(Pt||pe),fog:!!re,useFog:w.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:we,skinning:$.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:se,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&wt.getTransfer(w.map.colorSpace)===Dt,decodeVideoTextureEmissive:Rt&&w.emissiveMap.isVideoTexture===!0&&wt.getTransfer(w.emissiveMap.colorSpace)===Dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vr,flipSided:w.side===Qn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:st&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&w.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return on.vertexUv1s=h.has(1),on.vertexUv2s=h.has(2),on.vertexUv3s=h.has(3),h.clear(),on}function v(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const B in w.defines)A.push(B),A.push(w.defines[B]);return w.isRawShaderMaterial===!1&&(D(A,w),P(A,w),A.push(o.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function D(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function P(w,A){c.disableAll(),A.supportsVertexTextures&&c.enable(0),A.instancing&&c.enable(1),A.instancingColor&&c.enable(2),A.instancingMorph&&c.enable(3),A.matcap&&c.enable(4),A.envMap&&c.enable(5),A.normalMapObjectSpace&&c.enable(6),A.normalMapTangentSpace&&c.enable(7),A.clearcoat&&c.enable(8),A.iridescence&&c.enable(9),A.alphaTest&&c.enable(10),A.vertexColors&&c.enable(11),A.vertexAlphas&&c.enable(12),A.vertexUv1s&&c.enable(13),A.vertexUv2s&&c.enable(14),A.vertexUv3s&&c.enable(15),A.vertexTangents&&c.enable(16),A.anisotropy&&c.enable(17),A.alphaHash&&c.enable(18),A.batching&&c.enable(19),A.dispersion&&c.enable(20),A.batchingColor&&c.enable(21),w.push(c.mask),c.disableAll(),A.fog&&c.enable(0),A.useFog&&c.enable(1),A.flatShading&&c.enable(2),A.logarithmicDepthBuffer&&c.enable(3),A.reverseDepthBuffer&&c.enable(4),A.skinning&&c.enable(5),A.morphTargets&&c.enable(6),A.morphNormals&&c.enable(7),A.morphColors&&c.enable(8),A.premultipliedAlpha&&c.enable(9),A.shadowMapEnabled&&c.enable(10),A.doubleSided&&c.enable(11),A.flipSided&&c.enable(12),A.useDepthPacking&&c.enable(13),A.dithering&&c.enable(14),A.transmission&&c.enable(15),A.sheen&&c.enable(16),A.opaque&&c.enable(17),A.pointsUvs&&c.enable(18),A.decodeVideoTexture&&c.enable(19),A.decodeVideoTextureEmissive&&c.enable(20),A.alphaToCoverage&&c.enable(21),w.push(c.mask)}function C(w){const A=E[w.type];let B;if(A){const K=qi[A];B=QE.clone(K.uniforms)}else B=w.uniforms;return B}function N(w,A){let B;for(let K=0,$=p.length;K<$;K++){const re=p[K];if(re.cacheKey===A){B=re,++B.usedTimes;break}}return B===void 0&&(B=new yC(o,A,w,a),p.push(B)),B}function U(w){if(--w.usedTimes===0){const A=p.indexOf(w);p[A]=p[p.length-1],p.pop(),w.destroy()}}function L(w){d.remove(w)}function k(){d.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:C,acquireProgram:N,releaseProgram:U,releaseShaderCache:L,programs:p,dispose:k}}function wC(){let o=new WeakMap;function e(u){return o.has(u)}function t(u){let c=o.get(u);return c===void 0&&(c={},o.set(u,c)),c}function i(u){o.delete(u)}function s(u,c,d){o.get(u)[c]=d}function a(){o=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function AC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function y0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function S0(){const o=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function u(_,g,S,E,M,y){let v=o[e];return v===void 0?(v={id:_.id,object:_,geometry:g,material:S,groupOrder:E,renderOrder:_.renderOrder,z:M,group:y},o[e]=v):(v.id=_.id,v.object=_,v.geometry=g,v.material=S,v.groupOrder=E,v.renderOrder=_.renderOrder,v.z=M,v.group=y),e++,v}function c(_,g,S,E,M,y){const v=u(_,g,S,E,M,y);S.transmission>0?i.push(v):S.transparent===!0?s.push(v):t.push(v)}function d(_,g,S,E,M,y){const v=u(_,g,S,E,M,y);S.transmission>0?i.unshift(v):S.transparent===!0?s.unshift(v):t.unshift(v)}function h(_,g){t.length>1&&t.sort(_||AC),i.length>1&&i.sort(g||y0),s.length>1&&s.sort(g||y0)}function p(){for(let _=e,g=o.length;_<g;_++){const S=o[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:c,unshift:d,finish:p,sort:h}}function CC(){let o=new WeakMap;function e(i,s){const a=o.get(i);let u;return a===void 0?(u=new S0,o.set(i,[u])):s>=a.length?(u=new S0,a.push(u)):u=a[s],u}function t(){o=new WeakMap}return{get:e,dispose:t}}function RC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ue,color:new Ct};break;case"SpotLight":t={position:new ue,direction:new ue,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return o[e.id]=t,t}}}function PC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let bC=0;function DC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function LC(o){const e=new RC,t=PC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ue);const s=new ue,a=new tn,u=new tn;function c(h){let p=0,_=0,g=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let S=0,E=0,M=0,y=0,v=0,D=0,P=0,C=0,N=0,U=0,L=0;h.sort(DC);for(let w=0,A=h.length;w<A;w++){const B=h[w],K=B.color,$=B.intensity,re=B.distance,ce=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)p+=K.r*$,_+=K.g*$,g+=K.b*$;else if(B.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(B.sh.coefficients[ie],$);L++}else if(B.isDirectionalLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const V=B.shadow,F=t.get(B);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[S]=F,i.directionalShadowMap[S]=ce,i.directionalShadowMatrix[S]=B.shadow.matrix,D++}i.directional[S]=ie,S++}else if(B.isSpotLight){const ie=e.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(K).multiplyScalar($),ie.distance=re,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,i.spot[M]=ie;const V=B.shadow;if(B.map&&(i.spotLightMap[N]=B.map,N++,V.updateMatrices(B),B.castShadow&&U++),i.spotLightMatrix[M]=V.matrix,B.castShadow){const F=t.get(B);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[M]=F,i.spotShadowMap[M]=ce,C++}M++}else if(B.isRectAreaLight){const ie=e.get(B);ie.color.copy(K).multiplyScalar($),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),i.rectArea[y]=ie,y++}else if(B.isPointLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){const V=B.shadow,F=t.get(B);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[E]=F,i.pointShadowMap[E]=ce,i.pointShadowMatrix[E]=B.shadow.matrix,P++}i.point[E]=ie,E++}else if(B.isHemisphereLight){const ie=e.get(B);ie.skyColor.copy(B.color).multiplyScalar($),ie.groundColor.copy(B.groundColor).multiplyScalar($),i.hemi[v]=ie,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=_,i.ambient[2]=g;const k=i.hash;(k.directionalLength!==S||k.pointLength!==E||k.spotLength!==M||k.rectAreaLength!==y||k.hemiLength!==v||k.numDirectionalShadows!==D||k.numPointShadows!==P||k.numSpotShadows!==C||k.numSpotMaps!==N||k.numLightProbes!==L)&&(i.directional.length=S,i.spot.length=M,i.rectArea.length=y,i.point.length=E,i.hemi.length=v,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=C+N-U,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=L,k.directionalLength=S,k.pointLength=E,k.spotLength=M,k.rectAreaLength=y,k.hemiLength=v,k.numDirectionalShadows=D,k.numPointShadows=P,k.numSpotShadows=C,k.numSpotMaps=N,k.numLightProbes=L,i.version=bC++)}function d(h,p){let _=0,g=0,S=0,E=0,M=0;const y=p.matrixWorldInverse;for(let v=0,D=h.length;v<D;v++){const P=h[v];if(P.isDirectionalLight){const C=i.directional[_];C.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(y),_++}else if(P.isSpotLight){const C=i.spot[S];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(y),S++}else if(P.isRectAreaLight){const C=i.rectArea[E];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(y),u.identity(),a.copy(P.matrixWorld),a.premultiply(y),u.extractRotation(a),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),E++}else if(P.isPointLight){const C=i.point[g];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(y),g++}else if(P.isHemisphereLight){const C=i.hemi[M];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(y),M++}}}return{setup:c,setupView:d,state:i}}function M0(o){const e=new LC(o),t=[],i=[];function s(p){h.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function u(p){i.push(p)}function c(){e.setup(t)}function d(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:u}}function NC(o){let e=new WeakMap;function t(s,a=0){const u=e.get(s);let c;return u===void 0?(c=new M0(o),e.set(s,[c])):a>=u.length?(c=new M0(o),u.push(c)):c=u[a],c}function i(){e=new WeakMap}return{get:t,dispose:i}}const IC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UC=`uniform sampler2D shadow_pass;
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
}`;function FC(o,e,t){let i=new nx;const s=new Lt,a=new Lt,u=new en,c=new l1({depthPacking:yE}),d=new u1,h={},p=t.maxTextureSize,_={[ds]:Qn,[Qn]:ds,[vr]:vr},g=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:IC,fragmentShader:UC}),S=g.clone();S.defines.HORIZONTAL_PASS=1;const E=new Cr;E.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Bi(E,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dv;let v=this.type;this.render=function(U,L,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const w=o.getRenderTarget(),A=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),K=o.state;K.setBlending(as),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const $=v!==mr&&this.type===mr,re=v===mr&&this.type!==mr;for(let ce=0,ie=U.length;ce<ie;ce++){const V=U[ce],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const J=F.getFrameExtents();if(s.multiply(J),a.copy(F.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/J.x),s.x=a.x*J.x,F.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/J.y),s.y=a.y*J.y,F.mapSize.y=a.y)),F.map===null||$===!0||re===!0){const z=this.type!==mr?{minFilter:Vi,magFilter:Vi}:{};F.map!==null&&F.map.dispose(),F.map=new Qs(s.x,s.y,z),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}o.setRenderTarget(F.map),o.clear();const ne=F.getViewportCount();for(let z=0;z<ne;z++){const se=F.getViewport(z);u.set(a.x*se.x,a.y*se.y,a.x*se.z,a.y*se.w),K.viewport(u),F.updateMatrices(V,z),i=F.getFrustum(),C(L,k,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===mr&&D(F,k),F.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(w,A,B)};function D(U,L){const k=e.update(M);g.defines.VSM_SAMPLES!==U.blurSamples&&(g.defines.VSM_SAMPLES=U.blurSamples,S.defines.VSM_SAMPLES=U.blurSamples,g.needsUpdate=!0,S.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Qs(s.x,s.y)),g.uniforms.shadow_pass.value=U.map.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(L,null,k,g,M,null),S.uniforms.shadow_pass.value=U.mapPass.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(L,null,k,S,M,null)}function P(U,L,k,w){let A=null;const B=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)A=B;else if(A=k.isPointLight===!0?d:c,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const K=A.uuid,$=L.uuid;let re=h[K];re===void 0&&(re={},h[K]=re);let ce=re[$];ce===void 0&&(ce=A.clone(),re[$]=ce,L.addEventListener("dispose",N)),A=ce}if(A.visible=L.visible,A.wireframe=L.wireframe,w===mr?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:_[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,k.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const K=o.properties.get(A);K.light=k}return A}function C(U,L,k,w,A){if(U.visible===!1)return;if(U.layers.test(L.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&A===mr)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const $=e.update(U),re=U.material;if(Array.isArray(re)){const ce=$.groups;for(let ie=0,V=ce.length;ie<V;ie++){const F=ce[ie],J=re[F.materialIndex];if(J&&J.visible){const ne=P(U,J,w,A);U.onBeforeShadow(o,U,L,k,$,ne,F),o.renderBufferDirect(k,null,$,ne,U,F),U.onAfterShadow(o,U,L,k,$,ne,F)}}}else if(re.visible){const ce=P(U,re,w,A);U.onBeforeShadow(o,U,L,k,$,ce,null),o.renderBufferDirect(k,null,$,ce,U,null),U.onAfterShadow(o,U,L,k,$,ce,null)}}const K=U.children;for(let $=0,re=K.length;$<re;$++)C(K[$],L,k,w,A)}function N(U){U.target.removeEventListener("dispose",N);for(const k in h){const w=h[k],A=U.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}const OC={[ch]:fh,[dh]:mh,[hh]:_h,[ta]:ph,[fh]:ch,[mh]:dh,[_h]:hh,[ph]:ta};function kC(o,e){function t(){let Y=!1;const Ce=new en;let fe=null;const pe=new en(0,0,0,0);return{setMask:function(De){fe!==De&&!Y&&(o.colorMask(De,De,De,De),fe=De)},setLocked:function(De){Y=De},setClear:function(De,be,st,Ot,on){on===!0&&(De*=Ot,be*=Ot,st*=Ot),Ce.set(De,be,st,Ot),pe.equals(Ce)===!1&&(o.clearColor(De,be,st,Ot),pe.copy(Ce))},reset:function(){Y=!1,fe=null,pe.set(-1,0,0,0)}}}function i(){let Y=!1,Ce=!1,fe=null,pe=null,De=null;return{setReversed:function(be){if(Ce!==be){const st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);const Ot=De;De=null,this.setClear(Ot)}Ce=be},getReversed:function(){return Ce},setTest:function(be){be?xe(o.DEPTH_TEST):we(o.DEPTH_TEST)},setMask:function(be){fe!==be&&!Y&&(o.depthMask(be),fe=be)},setFunc:function(be){if(Ce&&(be=OC[be]),pe!==be){switch(be){case ch:o.depthFunc(o.NEVER);break;case fh:o.depthFunc(o.ALWAYS);break;case dh:o.depthFunc(o.LESS);break;case ta:o.depthFunc(o.LEQUAL);break;case hh:o.depthFunc(o.EQUAL);break;case ph:o.depthFunc(o.GEQUAL);break;case mh:o.depthFunc(o.GREATER);break;case _h:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}pe=be}},setLocked:function(be){Y=be},setClear:function(be){De!==be&&(Ce&&(be=1-be),o.clearDepth(be),De=be)},reset:function(){Y=!1,fe=null,pe=null,De=null,Ce=!1}}}function s(){let Y=!1,Ce=null,fe=null,pe=null,De=null,be=null,st=null,Ot=null,on=null;return{setTest:function(yt){Y||(yt?xe(o.STENCIL_TEST):we(o.STENCIL_TEST))},setMask:function(yt){Ce!==yt&&!Y&&(o.stencilMask(yt),Ce=yt)},setFunc:function(yt,kn,Dn){(fe!==yt||pe!==kn||De!==Dn)&&(o.stencilFunc(yt,kn,Dn),fe=yt,pe=kn,De=Dn)},setOp:function(yt,kn,Dn){(be!==yt||st!==kn||Ot!==Dn)&&(o.stencilOp(yt,kn,Dn),be=yt,st=kn,Ot=Dn)},setLocked:function(yt){Y=yt},setClear:function(yt){on!==yt&&(o.clearStencil(yt),on=yt)},reset:function(){Y=!1,Ce=null,fe=null,pe=null,De=null,be=null,st=null,Ot=null,on=null}}}const a=new t,u=new i,c=new s,d=new WeakMap,h=new WeakMap;let p={},_={},g=new WeakMap,S=[],E=null,M=!1,y=null,v=null,D=null,P=null,C=null,N=null,U=null,L=new Ct(0,0,0),k=0,w=!1,A=null,B=null,K=null,$=null,re=null;const ce=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,V=0;const F=o.getParameter(o.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),ie=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),ie=V>=2);let J=null,ne={};const z=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),Le=new en().fromArray(z),Q=new en().fromArray(se);function de(Y,Ce,fe,pe){const De=new Uint8Array(4),be=o.createTexture();o.bindTexture(Y,be),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let st=0;st<fe;st++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(Ce,0,o.RGBA,1,1,pe,0,o.RGBA,o.UNSIGNED_BYTE,De):o.texImage2D(Ce+st,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,De);return be}const Ee={};Ee[o.TEXTURE_2D]=de(o.TEXTURE_2D,o.TEXTURE_2D,1),Ee[o.TEXTURE_CUBE_MAP]=de(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[o.TEXTURE_2D_ARRAY]=de(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ee[o.TEXTURE_3D]=de(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),c.setClear(0),xe(o.DEPTH_TEST),u.setFunc(ta),ht(!1),ct(Ag),xe(o.CULL_FACE),G(as);function xe(Y){p[Y]!==!0&&(o.enable(Y),p[Y]=!0)}function we(Y){p[Y]!==!1&&(o.disable(Y),p[Y]=!1)}function Ue(Y,Ce){return _[Y]!==Ce?(o.bindFramebuffer(Y,Ce),_[Y]=Ce,Y===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Ce),Y===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Je(Y,Ce){let fe=S,pe=!1;if(Y){fe=g.get(Ce),fe===void 0&&(fe=[],g.set(Ce,fe));const De=Y.textures;if(fe.length!==De.length||fe[0]!==o.COLOR_ATTACHMENT0){for(let be=0,st=De.length;be<st;be++)fe[be]=o.COLOR_ATTACHMENT0+be;fe.length=De.length,pe=!0}}else fe[0]!==o.BACK&&(fe[0]=o.BACK,pe=!0);pe&&o.drawBuffers(fe)}function Pt(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const mt={[Vs]:o.FUNC_ADD,[jM]:o.FUNC_SUBTRACT,[YM]:o.FUNC_REVERSE_SUBTRACT};mt[qM]=o.MIN,mt[$M]=o.MAX;const Ut={[KM]:o.ZERO,[ZM]:o.ONE,[QM]:o.SRC_COLOR,[lh]:o.SRC_ALPHA,[rE]:o.SRC_ALPHA_SATURATE,[nE]:o.DST_COLOR,[eE]:o.DST_ALPHA,[JM]:o.ONE_MINUS_SRC_COLOR,[uh]:o.ONE_MINUS_SRC_ALPHA,[iE]:o.ONE_MINUS_DST_COLOR,[tE]:o.ONE_MINUS_DST_ALPHA,[sE]:o.CONSTANT_COLOR,[oE]:o.ONE_MINUS_CONSTANT_COLOR,[aE]:o.CONSTANT_ALPHA,[lE]:o.ONE_MINUS_CONSTANT_ALPHA};function G(Y,Ce,fe,pe,De,be,st,Ot,on,yt){if(Y===as){M===!0&&(we(o.BLEND),M=!1);return}if(M===!1&&(xe(o.BLEND),M=!0),Y!==XM){if(Y!==y||yt!==w){if((v!==Vs||C!==Vs)&&(o.blendEquation(o.FUNC_ADD),v=Vs,C=Vs),yt)switch(Y){case Yo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ah:o.blendFunc(o.ONE,o.ONE);break;case Cg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Rg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Yo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ah:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Cg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Rg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}D=null,P=null,N=null,U=null,L.set(0,0,0),k=0,y=Y,w=yt}return}De=De||Ce,be=be||fe,st=st||pe,(Ce!==v||De!==C)&&(o.blendEquationSeparate(mt[Ce],mt[De]),v=Ce,C=De),(fe!==D||pe!==P||be!==N||st!==U)&&(o.blendFuncSeparate(Ut[fe],Ut[pe],Ut[be],Ut[st]),D=fe,P=pe,N=be,U=st),(Ot.equals(L)===!1||on!==k)&&(o.blendColor(Ot.r,Ot.g,Ot.b,on),L.copy(Ot),k=on),y=Y,w=!1}function bn(Y,Ce){Y.side===vr?we(o.CULL_FACE):xe(o.CULL_FACE);let fe=Y.side===Qn;Ce&&(fe=!fe),ht(fe),Y.blending===Yo&&Y.transparent===!1?G(as):G(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),u.setFunc(Y.depthFunc),u.setTest(Y.depthTest),u.setMask(Y.depthWrite),a.setMask(Y.colorWrite);const pe=Y.stencilWrite;c.setTest(pe),pe&&(c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Rt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?xe(o.SAMPLE_ALPHA_TO_COVERAGE):we(o.SAMPLE_ALPHA_TO_COVERAGE)}function ht(Y){A!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),A=Y)}function ct(Y){Y!==HM?(xe(o.CULL_FACE),Y!==B&&(Y===Ag?o.cullFace(o.BACK):Y===GM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):we(o.CULL_FACE),B=Y}function Ye(Y){Y!==K&&(ie&&o.lineWidth(Y),K=Y)}function Rt(Y,Ce,fe){Y?(xe(o.POLYGON_OFFSET_FILL),($!==Ce||re!==fe)&&(o.polygonOffset(Ce,fe),$=Ce,re=fe)):we(o.POLYGON_OFFSET_FILL)}function Xe(Y){Y?xe(o.SCISSOR_TEST):we(o.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=o.TEXTURE0+ce-1),J!==Y&&(o.activeTexture(Y),J=Y)}function R(Y,Ce,fe){fe===void 0&&(J===null?fe=o.TEXTURE0+ce-1:fe=J);let pe=ne[fe];pe===void 0&&(pe={type:void 0,texture:void 0},ne[fe]=pe),(pe.type!==Y||pe.texture!==Ce)&&(J!==fe&&(o.activeTexture(fe),J=fe),o.bindTexture(Y,Ce||Ee[Y]),pe.type=Y,pe.texture=Ce)}function te(){const Y=ne[J];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function me(){try{o.compressedTexImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{o.compressedTexImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(){try{o.texSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{o.texSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Fe(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{o.texStorage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{o.texStorage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ze(){try{o.texImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{o.texImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(Y){Le.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),Le.copy(Y))}function Be(Y){Q.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function ft(Y,Ce){let fe=h.get(Ce);fe===void 0&&(fe=new WeakMap,h.set(Ce,fe));let pe=fe.get(Y);pe===void 0&&(pe=o.getUniformBlockIndex(Ce,Y.name),fe.set(Y,pe))}function rt(Y,Ce){const pe=h.get(Ce).get(Y);d.get(Ce)!==pe&&(o.uniformBlockBinding(Ce,pe,Y.__bindingPointIndex),d.set(Ce,pe))}function At(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),u.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),p={},J=null,ne={},_={},g=new WeakMap,S=[],E=null,M=!1,y=null,v=null,D=null,P=null,C=null,N=null,U=null,L=new Ct(0,0,0),k=0,w=!1,A=null,B=null,K=null,$=null,re=null,Le.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),a.reset(),u.reset(),c.reset()}return{buffers:{color:a,depth:u,stencil:c},enable:xe,disable:we,bindFramebuffer:Ue,drawBuffers:Je,useProgram:Pt,setBlending:G,setMaterial:bn,setFlipSided:ht,setCullFace:ct,setLineWidth:Ye,setPolygonOffset:Rt,setScissorTest:Xe,activeTexture:I,bindTexture:R,unbindTexture:te,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:ze,texImage3D:Ke,updateUBOMapping:ft,uniformBlockBinding:rt,texStorage2D:ut,texStorage3D:Me,texSubImage2D:he,texSubImage3D:Ge,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Fe,scissor:et,viewport:Be,reset:At}}function zC(o,e,t,i,s,a,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Lt,p=new WeakMap;let _;const g=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,R){return S?new OffscreenCanvas(I,R):gc("canvas")}function M(I,R,te){let me=1;const ge=Xe(I);if((ge.width>te||ge.height>te)&&(me=te/Math.max(ge.width,ge.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const he=Math.floor(me*ge.width),Ge=Math.floor(me*ge.height);_===void 0&&(_=E(he,Ge));const Ae=R?E(he,Ge):_;return Ae.width=he,Ae.height=Ge,Ae.getContext("2d").drawImage(I,0,0,he,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+he+"x"+Ge+")."),Ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function y(I){return I.generateMipmaps}function v(I){o.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(I,R,te,me,ge=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he=R;if(R===o.RED&&(te===o.FLOAT&&(he=o.R32F),te===o.HALF_FLOAT&&(he=o.R16F),te===o.UNSIGNED_BYTE&&(he=o.R8)),R===o.RED_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.R8UI),te===o.UNSIGNED_SHORT&&(he=o.R16UI),te===o.UNSIGNED_INT&&(he=o.R32UI),te===o.BYTE&&(he=o.R8I),te===o.SHORT&&(he=o.R16I),te===o.INT&&(he=o.R32I)),R===o.RG&&(te===o.FLOAT&&(he=o.RG32F),te===o.HALF_FLOAT&&(he=o.RG16F),te===o.UNSIGNED_BYTE&&(he=o.RG8)),R===o.RG_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RG8UI),te===o.UNSIGNED_SHORT&&(he=o.RG16UI),te===o.UNSIGNED_INT&&(he=o.RG32UI),te===o.BYTE&&(he=o.RG8I),te===o.SHORT&&(he=o.RG16I),te===o.INT&&(he=o.RG32I)),R===o.RGB_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RGB8UI),te===o.UNSIGNED_SHORT&&(he=o.RGB16UI),te===o.UNSIGNED_INT&&(he=o.RGB32UI),te===o.BYTE&&(he=o.RGB8I),te===o.SHORT&&(he=o.RGB16I),te===o.INT&&(he=o.RGB32I)),R===o.RGBA_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),te===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),te===o.UNSIGNED_INT&&(he=o.RGBA32UI),te===o.BYTE&&(he=o.RGBA8I),te===o.SHORT&&(he=o.RGBA16I),te===o.INT&&(he=o.RGBA32I)),R===o.RGB&&te===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),R===o.RGBA){const Ge=ge?mc:wt.getTransfer(me);te===o.FLOAT&&(he=o.RGBA32F),te===o.HALF_FLOAT&&(he=o.RGBA16F),te===o.UNSIGNED_BYTE&&(he=Ge===Dt?o.SRGB8_ALPHA8:o.RGBA8),te===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),te===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function C(I,R){let te;return I?R===null||R===Zs||R===ra?te=o.DEPTH24_STENCIL8:R===xr?te=o.DEPTH32F_STENCIL8:R===cl&&(te=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zs||R===ra?te=o.DEPTH_COMPONENT24:R===xr?te=o.DEPTH_COMPONENT32F:R===cl&&(te=o.DEPTH_COMPONENT16),te}function N(I,R){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vi&&I.minFilter!==Zi?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function U(I){const R=I.target;R.removeEventListener("dispose",U),k(R),R.isVideoTexture&&p.delete(R)}function L(I){const R=I.target;R.removeEventListener("dispose",L),A(R)}function k(I){const R=i.get(I);if(R.__webglInit===void 0)return;const te=I.source,me=g.get(te);if(me){const ge=me[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(I),Object.keys(me).length===0&&g.delete(te)}i.remove(I)}function w(I){const R=i.get(I);o.deleteTexture(R.__webglTexture);const te=I.source,me=g.get(te);delete me[R.__cacheKey],u.memory.textures--}function A(I){const R=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let ge=0;ge<R.__webglFramebuffer[me].length;ge++)o.deleteFramebuffer(R.__webglFramebuffer[me][ge]);else o.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)o.deleteFramebuffer(R.__webglFramebuffer[me]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const te=I.textures;for(let me=0,ge=te.length;me<ge;me++){const he=i.get(te[me]);he.__webglTexture&&(o.deleteTexture(he.__webglTexture),u.memory.textures--),i.remove(te[me])}i.remove(I)}let B=0;function K(){B=0}function $(){const I=B;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function re(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function ce(I,R){const te=i.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){const me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(te,I,R);return}}t.bindTexture(o.TEXTURE_2D,te.__webglTexture,o.TEXTURE0+R)}function ie(I,R){const te=i.get(I);if(I.version>0&&te.__version!==I.version){Q(te,I,R);return}t.bindTexture(o.TEXTURE_2D_ARRAY,te.__webglTexture,o.TEXTURE0+R)}function V(I,R){const te=i.get(I);if(I.version>0&&te.__version!==I.version){Q(te,I,R);return}t.bindTexture(o.TEXTURE_3D,te.__webglTexture,o.TEXTURE0+R)}function F(I,R){const te=i.get(I);if(I.version>0&&te.__version!==I.version){de(te,I,R);return}t.bindTexture(o.TEXTURE_CUBE_MAP,te.__webglTexture,o.TEXTURE0+R)}const J={[xh]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[yh]:o.MIRRORED_REPEAT},ne={[Vi]:o.NEAREST,[vE]:o.NEAREST_MIPMAP_NEAREST,[Cu]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[md]:o.LINEAR_MIPMAP_NEAREST,[Xs]:o.LINEAR_MIPMAP_LINEAR},z={[EE]:o.NEVER,[PE]:o.ALWAYS,[TE]:o.LESS,[Wv]:o.LEQUAL,[wE]:o.EQUAL,[RE]:o.GEQUAL,[AE]:o.GREATER,[CE]:o.NOTEQUAL};function se(I,R){if(R.type===xr&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Zi||R.magFilter===md||R.magFilter===Cu||R.magFilter===Xs||R.minFilter===Zi||R.minFilter===md||R.minFilter===Cu||R.minFilter===Xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,J[R.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,J[R.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,J[R.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,ne[R.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,ne[R.minFilter]),R.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Vi||R.minFilter!==Cu&&R.minFilter!==Xs||R.type===xr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Le(I,R){let te=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",U));const me=R.source;let ge=g.get(me);ge===void 0&&(ge={},g.set(me,ge));const he=re(R);if(he!==I.__cacheKey){ge[he]===void 0&&(ge[he]={texture:o.createTexture(),usedTimes:0},u.memory.textures++,te=!0),ge[he].usedTimes++;const Ge=ge[I.__cacheKey];Ge!==void 0&&(ge[I.__cacheKey].usedTimes--,Ge.usedTimes===0&&w(R)),I.__cacheKey=he,I.__webglTexture=ge[he].texture}return te}function Q(I,R,te){let me=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(me=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(me=o.TEXTURE_3D);const ge=Le(I,R),he=R.source;t.bindTexture(me,I.__webglTexture,o.TEXTURE0+te);const Ge=i.get(he);if(he.version!==Ge.__version||ge===!0){t.activeTexture(o.TEXTURE0+te);const Ae=wt.getPrimaries(wt.workingColorSpace),Fe=R.colorSpace===ts?null:wt.getPrimaries(R.colorSpace),ut=R.colorSpace===ts||Ae===Fe?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Me=M(R.image,!1,s.maxTextureSize);Me=Rt(R,Me);const ze=a.convert(R.format,R.colorSpace),Ke=a.convert(R.type);let et=P(R.internalFormat,ze,Ke,R.colorSpace,R.isVideoTexture);se(me,R);let Be;const ft=R.mipmaps,rt=R.isVideoTexture!==!0,At=Ge.__version===void 0||ge===!0,Y=he.dataReady,Ce=N(R,Me);if(R.isDepthTexture)et=C(R.format===sa,R.type),At&&(rt?t.texStorage2D(o.TEXTURE_2D,1,et,Me.width,Me.height):t.texImage2D(o.TEXTURE_2D,0,et,Me.width,Me.height,0,ze,Ke,null));else if(R.isDataTexture)if(ft.length>0){rt&&At&&t.texStorage2D(o.TEXTURE_2D,Ce,et,ft[0].width,ft[0].height);for(let fe=0,pe=ft.length;fe<pe;fe++)Be=ft[fe],rt?Y&&t.texSubImage2D(o.TEXTURE_2D,fe,0,0,Be.width,Be.height,ze,Ke,Be.data):t.texImage2D(o.TEXTURE_2D,fe,et,Be.width,Be.height,0,ze,Ke,Be.data);R.generateMipmaps=!1}else rt?(At&&t.texStorage2D(o.TEXTURE_2D,Ce,et,Me.width,Me.height),Y&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Me.width,Me.height,ze,Ke,Me.data)):t.texImage2D(o.TEXTURE_2D,0,et,Me.width,Me.height,0,ze,Ke,Me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){rt&&At&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ce,et,ft[0].width,ft[0].height,Me.depth);for(let fe=0,pe=ft.length;fe<pe;fe++)if(Be=ft[fe],R.format!==zi)if(ze!==null)if(rt){if(Y)if(R.layerUpdates.size>0){const De=Qg(Be.width,Be.height,R.format,R.type);for(const be of R.layerUpdates){const st=Be.data.subarray(be*De/Be.data.BYTES_PER_ELEMENT,(be+1)*De/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,fe,0,0,be,Be.width,Be.height,1,ze,st)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,fe,0,0,0,Be.width,Be.height,Me.depth,ze,Be.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,fe,et,Be.width,Be.height,Me.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Y&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,fe,0,0,0,Be.width,Be.height,Me.depth,ze,Ke,Be.data):t.texImage3D(o.TEXTURE_2D_ARRAY,fe,et,Be.width,Be.height,Me.depth,0,ze,Ke,Be.data)}else{rt&&At&&t.texStorage2D(o.TEXTURE_2D,Ce,et,ft[0].width,ft[0].height);for(let fe=0,pe=ft.length;fe<pe;fe++)Be=ft[fe],R.format!==zi?ze!==null?rt?Y&&t.compressedTexSubImage2D(o.TEXTURE_2D,fe,0,0,Be.width,Be.height,ze,Be.data):t.compressedTexImage2D(o.TEXTURE_2D,fe,et,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Y&&t.texSubImage2D(o.TEXTURE_2D,fe,0,0,Be.width,Be.height,ze,Ke,Be.data):t.texImage2D(o.TEXTURE_2D,fe,et,Be.width,Be.height,0,ze,Ke,Be.data)}else if(R.isDataArrayTexture)if(rt){if(At&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ce,et,Me.width,Me.height,Me.depth),Y)if(R.layerUpdates.size>0){const fe=Qg(Me.width,Me.height,R.format,R.type);for(const pe of R.layerUpdates){const De=Me.data.subarray(pe*fe/Me.data.BYTES_PER_ELEMENT,(pe+1)*fe/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,pe,Me.width,Me.height,1,ze,Ke,De)}R.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ze,Ke,Me.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,et,Me.width,Me.height,Me.depth,0,ze,Ke,Me.data);else if(R.isData3DTexture)rt?(At&&t.texStorage3D(o.TEXTURE_3D,Ce,et,Me.width,Me.height,Me.depth),Y&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ze,Ke,Me.data)):t.texImage3D(o.TEXTURE_3D,0,et,Me.width,Me.height,Me.depth,0,ze,Ke,Me.data);else if(R.isFramebufferTexture){if(At)if(rt)t.texStorage2D(o.TEXTURE_2D,Ce,et,Me.width,Me.height);else{let fe=Me.width,pe=Me.height;for(let De=0;De<Ce;De++)t.texImage2D(o.TEXTURE_2D,De,et,fe,pe,0,ze,Ke,null),fe>>=1,pe>>=1}}else if(ft.length>0){if(rt&&At){const fe=Xe(ft[0]);t.texStorage2D(o.TEXTURE_2D,Ce,et,fe.width,fe.height)}for(let fe=0,pe=ft.length;fe<pe;fe++)Be=ft[fe],rt?Y&&t.texSubImage2D(o.TEXTURE_2D,fe,0,0,ze,Ke,Be):t.texImage2D(o.TEXTURE_2D,fe,et,ze,Ke,Be);R.generateMipmaps=!1}else if(rt){if(At){const fe=Xe(Me);t.texStorage2D(o.TEXTURE_2D,Ce,et,fe.width,fe.height)}Y&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,ze,Ke,Me)}else t.texImage2D(o.TEXTURE_2D,0,et,ze,Ke,Me);y(R)&&v(me),Ge.__version=he.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function de(I,R,te){if(R.image.length!==6)return;const me=Le(I,R),ge=R.source;t.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+te);const he=i.get(ge);if(ge.version!==he.__version||me===!0){t.activeTexture(o.TEXTURE0+te);const Ge=wt.getPrimaries(wt.workingColorSpace),Ae=R.colorSpace===ts?null:wt.getPrimaries(R.colorSpace),Fe=R.colorSpace===ts||Ge===Ae?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ut=R.isCompressedTexture||R.image[0].isCompressedTexture,Me=R.image[0]&&R.image[0].isDataTexture,ze=[];for(let pe=0;pe<6;pe++)!ut&&!Me?ze[pe]=M(R.image[pe],!0,s.maxCubemapSize):ze[pe]=Me?R.image[pe].image:R.image[pe],ze[pe]=Rt(R,ze[pe]);const Ke=ze[0],et=a.convert(R.format,R.colorSpace),Be=a.convert(R.type),ft=P(R.internalFormat,et,Be,R.colorSpace),rt=R.isVideoTexture!==!0,At=he.__version===void 0||me===!0,Y=ge.dataReady;let Ce=N(R,Ke);se(o.TEXTURE_CUBE_MAP,R);let fe;if(ut){rt&&At&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ce,ft,Ke.width,Ke.height);for(let pe=0;pe<6;pe++){fe=ze[pe].mipmaps;for(let De=0;De<fe.length;De++){const be=fe[De];R.format!==zi?et!==null?rt?Y&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,be.width,be.height,et,be.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,ft,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Y&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,0,0,be.width,be.height,et,Be,be.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De,ft,be.width,be.height,0,et,Be,be.data)}}}else{if(fe=R.mipmaps,rt&&At){fe.length>0&&Ce++;const pe=Xe(ze[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ce,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){rt?Y&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ze[pe].width,ze[pe].height,et,Be,ze[pe].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,ze[pe].width,ze[pe].height,0,et,Be,ze[pe].data);for(let De=0;De<fe.length;De++){const st=fe[De].image[pe].image;rt?Y&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,st.width,st.height,et,Be,st.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,ft,st.width,st.height,0,et,Be,st.data)}}else{rt?Y&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,et,Be,ze[pe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,et,Be,ze[pe]);for(let De=0;De<fe.length;De++){const be=fe[De];rt?Y&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,0,0,et,Be,be.image[pe]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De+1,ft,et,Be,be.image[pe])}}}y(R)&&v(o.TEXTURE_CUBE_MAP),he.__version=ge.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Ee(I,R,te,me,ge,he){const Ge=a.convert(te.format,te.colorSpace),Ae=a.convert(te.type),Fe=P(te.internalFormat,Ge,Ae,te.colorSpace),ut=i.get(R),Me=i.get(te);if(Me.__renderTarget=R,!ut.__hasExternalTextures){const ze=Math.max(1,R.width>>he),Ke=Math.max(1,R.height>>he);ge===o.TEXTURE_3D||ge===o.TEXTURE_2D_ARRAY?t.texImage3D(ge,he,Fe,ze,Ke,R.depth,0,Ge,Ae,null):t.texImage2D(ge,he,Fe,ze,Ke,0,Ge,Ae,null)}t.bindFramebuffer(o.FRAMEBUFFER,I),ct(R)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,me,ge,Me.__webglTexture,0,ht(R)):(ge===o.TEXTURE_2D||ge>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,me,ge,Me.__webglTexture,he),t.bindFramebuffer(o.FRAMEBUFFER,null)}function xe(I,R,te){if(o.bindRenderbuffer(o.RENDERBUFFER,I),R.depthBuffer){const me=R.depthTexture,ge=me&&me.isDepthTexture?me.type:null,he=C(R.stencilBuffer,ge),Ge=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ae=ht(R);ct(R)?c.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ae,he,R.width,R.height):te?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ae,he,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,he,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ge,o.RENDERBUFFER,I)}else{const me=R.textures;for(let ge=0;ge<me.length;ge++){const he=me[ge],Ge=a.convert(he.format,he.colorSpace),Ae=a.convert(he.type),Fe=P(he.internalFormat,Ge,Ae,he.colorSpace),ut=ht(R);te&&ct(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ut,Fe,R.width,R.height):ct(R)?c.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ut,Fe,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Fe,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function we(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=i.get(R.depthTexture);me.__renderTarget=R,(!me.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ce(R.depthTexture,0);const ge=me.__webglTexture,he=ht(R);if(R.depthTexture.format===qo)ct(R)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ge,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ge,0);else if(R.depthTexture.format===sa)ct(R)?c.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ge,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Ue(I){const R=i.get(I),te=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),me){const ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,me.removeEventListener("dispose",ge)};me.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=me}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");we(R.__webglFramebuffer,I)}else if(te){R.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[me]),R.__webglDepthbuffer[me]===void 0)R.__webglDepthbuffer[me]=o.createRenderbuffer(),xe(R.__webglDepthbuffer[me],I,!1);else{const ge=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,he=R.__webglDepthbuffer[me];o.bindRenderbuffer(o.RENDERBUFFER,he),o.framebufferRenderbuffer(o.FRAMEBUFFER,ge,o.RENDERBUFFER,he)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),xe(R.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ge),o.framebufferRenderbuffer(o.FRAMEBUFFER,me,o.RENDERBUFFER,ge)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function Je(I,R,te){const me=i.get(I);R!==void 0&&Ee(me.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),te!==void 0&&Ue(I)}function Pt(I){const R=I.texture,te=i.get(I),me=i.get(R);I.addEventListener("dispose",L);const ge=I.textures,he=I.isWebGLCubeRenderTarget===!0,Ge=ge.length>1;if(Ge||(me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture()),me.__version=R.version,u.memory.textures++),he){te.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0){te.__webglFramebuffer[Ae]=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)te.__webglFramebuffer[Ae][Fe]=o.createFramebuffer()}else te.__webglFramebuffer[Ae]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)te.__webglFramebuffer[Ae]=o.createFramebuffer()}else te.__webglFramebuffer=o.createFramebuffer();if(Ge)for(let Ae=0,Fe=ge.length;Ae<Fe;Ae++){const ut=i.get(ge[Ae]);ut.__webglTexture===void 0&&(ut.__webglTexture=o.createTexture(),u.memory.textures++)}if(I.samples>0&&ct(I)===!1){te.__webglMultisampledFramebuffer=o.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ge.length;Ae++){const Fe=ge[Ae];te.__webglColorRenderbuffer[Ae]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,te.__webglColorRenderbuffer[Ae]);const ut=a.convert(Fe.format,Fe.colorSpace),Me=a.convert(Fe.type),ze=P(Fe.internalFormat,ut,Me,Fe.colorSpace,I.isXRRenderTarget===!0),Ke=ht(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ke,ze,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ae,o.RENDERBUFFER,te.__webglColorRenderbuffer[Ae])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(te.__webglDepthRenderbuffer=o.createRenderbuffer(),xe(te.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(he){t.bindTexture(o.TEXTURE_CUBE_MAP,me.__webglTexture),se(o.TEXTURE_CUBE_MAP,R);for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)Ee(te.__webglFramebuffer[Ae][Fe],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Fe);else Ee(te.__webglFramebuffer[Ae],I,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);y(R)&&v(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Ae=0,Fe=ge.length;Ae<Fe;Ae++){const ut=ge[Ae],Me=i.get(ut);t.bindTexture(o.TEXTURE_2D,Me.__webglTexture),se(o.TEXTURE_2D,ut),Ee(te.__webglFramebuffer,I,ut,o.COLOR_ATTACHMENT0+Ae,o.TEXTURE_2D,0),y(ut)&&v(o.TEXTURE_2D)}t.unbindTexture()}else{let Ae=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),se(Ae,R),R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)Ee(te.__webglFramebuffer[Fe],I,R,o.COLOR_ATTACHMENT0,Ae,Fe);else Ee(te.__webglFramebuffer,I,R,o.COLOR_ATTACHMENT0,Ae,0);y(R)&&v(Ae),t.unbindTexture()}I.depthBuffer&&Ue(I)}function mt(I){const R=I.textures;for(let te=0,me=R.length;te<me;te++){const ge=R[te];if(y(ge)){const he=D(I),Ge=i.get(ge).__webglTexture;t.bindTexture(he,Ge),v(he),t.unbindTexture()}}}const Ut=[],G=[];function bn(I){if(I.samples>0){if(ct(I)===!1){const R=I.textures,te=I.width,me=I.height;let ge=o.COLOR_BUFFER_BIT;const he=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ge=i.get(I),Ae=R.length>1;if(Ae)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(o.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Ge.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=o.STENCIL_BUFFER_BIT)),Ae){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ut=i.get(R[Fe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ut,0)}o.blitFramebuffer(0,0,te,me,0,0,te,me,ge,o.NEAREST),d===!0&&(Ut.length=0,G.length=0,Ut.push(o.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ut.push(he),G.push(he),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ae)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(o.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ut=i.get(R[Fe]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Ge.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Fe,o.TEXTURE_2D,ut,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&d){const R=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function ht(I){return Math.min(s.maxSamples,I.samples)}function ct(I){const R=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ye(I){const R=u.render.frame;p.get(I)!==R&&(p.set(I,R),I.update())}function Rt(I,R){const te=I.colorSpace,me=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||te!==oa&&te!==ts&&(wt.getTransfer(te)===Dt?(me!==zi||ge!==Tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),R}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=K,this.setTexture2D=ce,this.setTexture2DArray=ie,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Je,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=bn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ct}function BC(o,e){function t(i,s=ts){let a;const u=wt.getTransfer(s);if(i===Tr)return o.UNSIGNED_BYTE;if(i===vp)return o.UNSIGNED_SHORT_4_4_4_4;if(i===xp)return o.UNSIGNED_SHORT_5_5_5_1;if(i===Fv)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Iv)return o.BYTE;if(i===Uv)return o.SHORT;if(i===cl)return o.UNSIGNED_SHORT;if(i===gp)return o.INT;if(i===Zs)return o.UNSIGNED_INT;if(i===xr)return o.FLOAT;if(i===dl)return o.HALF_FLOAT;if(i===Ov)return o.ALPHA;if(i===kv)return o.RGB;if(i===zi)return o.RGBA;if(i===zv)return o.LUMINANCE;if(i===Bv)return o.LUMINANCE_ALPHA;if(i===qo)return o.DEPTH_COMPONENT;if(i===sa)return o.DEPTH_STENCIL;if(i===Vv)return o.RED;if(i===yp)return o.RED_INTEGER;if(i===Hv)return o.RG;if(i===Sp)return o.RG_INTEGER;if(i===Mp)return o.RGBA_INTEGER;if(i===ec||i===tc||i===nc||i===ic)if(u===Dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ec)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ec)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===Mh||i===Eh||i===Th)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Sh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===Ah||i===Ch)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===wh||i===Ah)return u===Dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ch)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rh||i===Ph||i===bh||i===Dh||i===Lh||i===Nh||i===Ih||i===Uh||i===Fh||i===Oh||i===kh||i===zh||i===Bh||i===Vh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Rh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vh)return u===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===Hh||i===Gh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===rc)return u===Dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gv||i===Wh||i===Xh||i===jh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===rc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}const VC={type:"move"};class Wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,i),v=this._getHandJoint(h,M);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const p=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=p.position.distanceTo(_.position),S=.02,E=.005;h.inputState.pinching&&g>S+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=S-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(VC)))}return c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yu;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const HC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GC=`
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

}`;class WC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new On,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ar({vertexShader:HC,fragmentShader:GC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bi(new la(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class XC extends ua{constructor(e,t){super();const i=this;let s=null,a=1,u=null,c="local-floor",d=1,h=null,p=null,_=null,g=null,S=null,E=null;const M=new WC,y=t.getContextAttributes();let v=null,D=null;const P=[],C=[],N=new Lt;let U=null;const L=new Ei;L.viewport=new en;const k=new Ei;k.viewport=new en;const w=[L,k],A=new f1;let B=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=P[Q];return de===void 0&&(de=new Wd,P[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=P[Q];return de===void 0&&(de=new Wd,P[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=P[Q];return de===void 0&&(de=new Wd,P[Q]=de),de.getHandSpace()};function $(Q){const de=C.indexOf(Q.inputSource);if(de===-1)return;const Ee=P[de];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,h||u),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function re(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",ce);for(let Q=0;Q<P.length;Q++){const de=C[Q];de!==null&&(C[Q]=null,P[Q].disconnect(de))}B=null,K=null,M.reset(),e.setRenderTarget(v),S=null,g=null,_=null,s=null,D=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return g!==null?g:S},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",re),s.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};S=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new Qs(S.framebufferWidth,S.framebufferHeight,{format:zi,type:Tr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let de=null,Ee=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?sa:qo,Ee=y.stencil?ra:Zs);const we={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};_=new XRWebGLBinding(s,t),g=_.createProjectionLayer(we),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new Qs(g.textureWidth,g.textureHeight,{format:zi,type:Tr,depthTexture:new rx(g.textureWidth,g.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await s.requestReferenceSpace(c),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ce(Q){for(let de=0;de<Q.removed.length;de++){const Ee=Q.removed[de],xe=C.indexOf(Ee);xe>=0&&(C[xe]=null,P[xe].disconnect(Ee))}for(let de=0;de<Q.added.length;de++){const Ee=Q.added[de];let xe=C.indexOf(Ee);if(xe===-1){for(let Ue=0;Ue<P.length;Ue++)if(Ue>=C.length){C.push(Ee),xe=Ue;break}else if(C[Ue]===null){C[Ue]=Ee,xe=Ue;break}if(xe===-1)break}const we=P[xe];we&&we.connect(Ee)}}const ie=new ue,V=new ue;function F(Q,de,Ee){ie.setFromMatrixPosition(de.matrixWorld),V.setFromMatrixPosition(Ee.matrixWorld);const xe=ie.distanceTo(V),we=de.projectionMatrix.elements,Ue=Ee.projectionMatrix.elements,Je=we[14]/(we[10]-1),Pt=we[14]/(we[10]+1),mt=(we[9]+1)/we[5],Ut=(we[9]-1)/we[5],G=(we[8]-1)/we[0],bn=(Ue[8]+1)/Ue[0],ht=Je*G,ct=Je*bn,Ye=xe/(-G+bn),Rt=Ye*-G;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Rt),Q.translateZ(Ye),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),we[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Xe=Je+Ye,I=Pt+Ye,R=ht-Rt,te=ct+(xe-Rt),me=mt*Pt/I*Xe,ge=Ut*Pt/I*Xe;Q.projectionMatrix.makePerspective(R,te,me,ge,Xe,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function J(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,Ee=Q.far;M.texture!==null&&(M.depthNear>0&&(de=M.depthNear),M.depthFar>0&&(Ee=M.depthFar)),A.near=k.near=L.near=de,A.far=k.far=L.far=Ee,(B!==A.near||K!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),B=A.near,K=A.far),L.layers.mask=Q.layers.mask|2,k.layers.mask=Q.layers.mask|4,A.layers.mask=L.layers.mask|k.layers.mask;const xe=Q.parent,we=A.cameras;J(A,xe);for(let Ue=0;Ue<we.length;Ue++)J(we[Ue],xe);we.length===2?F(A,L,k):A.projectionMatrix.copy(L.projectionMatrix),ne(Q,A,xe)};function ne(Q,de,Ee){Ee===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Yh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(g===null&&S===null))return d},this.setFoveation=function(Q){d=Q,g!==null&&(g.fixedFoveation=Q),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)};let z=null;function se(Q,de){if(p=de.getViewerPose(h||u),E=de,p!==null){const Ee=p.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let xe=!1;Ee.length!==A.cameras.length&&(A.cameras.length=0,xe=!0);for(let Ue=0;Ue<Ee.length;Ue++){const Je=Ee[Ue];let Pt=null;if(S!==null)Pt=S.getViewport(Je);else{const Ut=_.getViewSubImage(g,Je);Pt=Ut.viewport,Ue===0&&(e.setRenderTargetTextures(D,Ut.colorTexture,g.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(D))}let mt=w[Ue];mt===void 0&&(mt=new Ei,mt.layers.enable(Ue),mt.viewport=new en,w[Ue]=mt),mt.matrix.fromArray(Je.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Je.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Ue===0&&(A.matrix.copy(mt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),xe===!0&&A.cameras.push(mt)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){const Ue=_.getDepthInformation(Ee[0]);Ue&&Ue.isValid&&Ue.texture&&M.init(e,Ue,s.renderState)}}for(let Ee=0;Ee<P.length;Ee++){const xe=C[Ee],we=P[Ee];xe!==null&&we!==void 0&&we.update(xe,de,h||u)}z&&z(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),E=null}const Le=new sx;Le.setAnimationLoop(se),this.setAnimationLoop=function(Q){z=Q},this.dispose=function(){}}}const Os=new wr,jC=new tn;function YC(o,e){function t(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,Jv(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,D,P,C){v.isMeshBasicMaterial||v.isMeshLambertMaterial?a(y,v):v.isMeshToonMaterial?(a(y,v),_(y,v)):v.isMeshPhongMaterial?(a(y,v),p(y,v)):v.isMeshStandardMaterial?(a(y,v),g(y,v),v.isMeshPhysicalMaterial&&S(y,v,C)):v.isMeshMatcapMaterial?(a(y,v),E(y,v)):v.isMeshDepthMaterial?a(y,v):v.isMeshDistanceMaterial?(a(y,v),M(y,v)):v.isMeshNormalMaterial?a(y,v):v.isLineBasicMaterial?(u(y,v),v.isLineDashedMaterial&&c(y,v)):v.isPointsMaterial?d(y,v,D,P):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,t(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Qn&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,t(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Qn&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,t(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,t(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const D=e.get(v),P=D.envMap,C=D.envMapRotation;P&&(y.envMap.value=P,Os.copy(C),Os.x*=-1,Os.y*=-1,Os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),y.envMapRotation.value.setFromMatrix4(jC.makeRotationFromEuler(Os)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,y.aoMapTransform))}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform))}function c(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function d(y,v,D,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*D,y.scale.value=P*.5,v.map&&(y.map.value=v.map,t(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,t(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,t(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function S(y,v,D){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Qn&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,v){v.matcap&&(y.matcap.value=v.matcap)}function M(y,v){const D=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qC(o,e,t,i){let s={},a={},u=[];const c=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function d(D,P){const C=P.program;i.uniformBlockBinding(D,C)}function h(D,P){let C=s[D.id];C===void 0&&(E(D),C=p(D),s[D.id]=C,D.addEventListener("dispose",y));const N=P.program;i.updateUBOMapping(D,N);const U=e.render.frame;a[D.id]!==U&&(g(D),a[D.id]=U)}function p(D){const P=_();D.__bindingPointIndex=P;const C=o.createBuffer(),N=D.__size,U=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,N,U),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,C),C}function _(){for(let D=0;D<c;D++)if(u.indexOf(D)===-1)return u.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(D){const P=s[D.id],C=D.uniforms,N=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let U=0,L=C.length;U<L;U++){const k=Array.isArray(C[U])?C[U]:[C[U]];for(let w=0,A=k.length;w<A;w++){const B=k[w];if(S(B,U,w,N)===!0){const K=B.__offset,$=Array.isArray(B.value)?B.value:[B.value];let re=0;for(let ce=0;ce<$.length;ce++){const ie=$[ce],V=M(ie);typeof ie=="number"||typeof ie=="boolean"?(B.__data[0]=ie,o.bufferSubData(o.UNIFORM_BUFFER,K+re,B.__data)):ie.isMatrix3?(B.__data[0]=ie.elements[0],B.__data[1]=ie.elements[1],B.__data[2]=ie.elements[2],B.__data[3]=0,B.__data[4]=ie.elements[3],B.__data[5]=ie.elements[4],B.__data[6]=ie.elements[5],B.__data[7]=0,B.__data[8]=ie.elements[6],B.__data[9]=ie.elements[7],B.__data[10]=ie.elements[8],B.__data[11]=0):(ie.toArray(B.__data,re),re+=V.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,K,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(D,P,C,N){const U=D.value,L=P+"_"+C;if(N[L]===void 0)return typeof U=="number"||typeof U=="boolean"?N[L]=U:N[L]=U.clone(),!0;{const k=N[L];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return N[L]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function E(D){const P=D.uniforms;let C=0;const N=16;for(let L=0,k=P.length;L<k;L++){const w=Array.isArray(P[L])?P[L]:[P[L]];for(let A=0,B=w.length;A<B;A++){const K=w[A],$=Array.isArray(K.value)?K.value:[K.value];for(let re=0,ce=$.length;re<ce;re++){const ie=$[re],V=M(ie),F=C%N,J=F%V.boundary,ne=F+J;C+=J,ne!==0&&N-ne<V.storage&&(C+=N-ne),K.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=C,C+=V.storage}}}const U=C%N;return U>0&&(C+=N-U),D.__size=C,D.__cache={},this}function M(D){const P={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(P.boundary=4,P.storage=4):D.isVector2?(P.boundary=8,P.storage=8):D.isVector3||D.isColor?(P.boundary=16,P.storage=12):D.isVector4?(P.boundary=16,P.storage=16):D.isMatrix3?(P.boundary=48,P.storage=48):D.isMatrix4?(P.boundary=64,P.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),P}function y(D){const P=D.target;P.removeEventListener("dispose",y);const C=u.indexOf(P.__bindingPointIndex);u.splice(C,1),o.deleteBuffer(s[P.id]),delete s[P.id],delete a[P.id]}function v(){for(const D in s)o.deleteBuffer(s[D]);u=[],s={},a={}}return{bind:d,update:h,dispose:v}}class $C{constructor(e={}){const{canvas:t=DE(),context:i=null,depth:s=!0,stencil:a=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=u;const E=new Uint32Array(4),M=new Int32Array(4);let y=null,v=null;const D=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=ls,this.toneMappingExposure=1;const C=this;let N=!1,U=0,L=0,k=null,w=-1,A=null;const B=new en,K=new en;let $=null;const re=new Ct(0);let ce=0,ie=t.width,V=t.height,F=1,J=null,ne=null;const z=new en(0,0,ie,V),se=new en(0,0,ie,V);let Le=!1;const Q=new nx;let de=!1,Ee=!1;const xe=new tn,we=new tn,Ue=new ue,Je=new en,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Ut(){return k===null?F:1}let G=i;function bn(b,q){return t.getContext(b,q)}try{const b={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_p}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),G===null){const q="webgl2";if(G=bn(q,b),G===null)throw bn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ht,ct,Ye,Rt,Xe,I,R,te,me,ge,he,Ge,Ae,Fe,ut,Me,ze,Ke,et,Be,ft,rt,At,Y;function Ce(){ht=new rA(G),ht.init(),rt=new BC(G,ht),ct=new Qw(G,ht,e,rt),Ye=new kC(G,ht),ct.reverseDepthBuffer&&g&&Ye.buffers.depth.setReversed(!0),Rt=new aA(G),Xe=new wC,I=new zC(G,ht,Ye,Xe,ct,rt,Rt),R=new eA(C),te=new iA(C),me=new p1(G),At=new Kw(G,me),ge=new sA(G,me,Rt,At),he=new uA(G,ge,me,Rt),et=new lA(G,ct,I),Me=new Jw(Xe),Ge=new TC(C,R,te,ht,ct,At,Me),Ae=new YC(C,Xe),Fe=new CC,ut=new NC(ht),Ke=new $w(C,R,te,Ye,he,S,d),ze=new FC(C,he,ct),Y=new qC(G,Rt,ct,Ye),Be=new Zw(G,ht,Rt),ft=new oA(G,ht,Rt),Rt.programs=Ge.programs,C.capabilities=ct,C.extensions=ht,C.properties=Xe,C.renderLists=Fe,C.shadowMap=ze,C.state=Ye,C.info=Rt}Ce();const fe=new XC(C,G);this.xr=fe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=ht.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ht.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(b){b!==void 0&&(F=b,this.setSize(ie,V,!1))},this.getSize=function(b){return b.set(ie,V)},this.setSize=function(b,q,ae=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=b,V=q,t.width=Math.floor(b*F),t.height=Math.floor(q*F),ae===!0&&(t.style.width=b+"px",t.style.height=q+"px"),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(ie*F,V*F).floor()},this.setDrawingBufferSize=function(b,q,ae){ie=b,V=q,F=ae,t.width=Math.floor(b*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,b,q)},this.getCurrentViewport=function(b){return b.copy(B)},this.getViewport=function(b){return b.copy(z)},this.setViewport=function(b,q,ae,le){b.isVector4?z.set(b.x,b.y,b.z,b.w):z.set(b,q,ae,le),Ye.viewport(B.copy(z).multiplyScalar(F).round())},this.getScissor=function(b){return b.copy(se)},this.setScissor=function(b,q,ae,le){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,q,ae,le),Ye.scissor(K.copy(se).multiplyScalar(F).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(b){Ye.setScissorTest(Le=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){ne=b},this.getClearColor=function(b){return b.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(b=!0,q=!0,ae=!0){let le=0;if(b){let W=!1;if(k!==null){const Se=k.texture.format;W=Se===Mp||Se===Sp||Se===yp}if(W){const Se=k.texture.type,Re=Se===Tr||Se===Zs||Se===cl||Se===ra||Se===vp||Se===xp,Ie=Ke.getClearColor(),Oe=Ke.getClearAlpha(),tt=Ie.r,nt=Ie.g,je=Ie.b;Re?(E[0]=tt,E[1]=nt,E[2]=je,E[3]=Oe,G.clearBufferuiv(G.COLOR,0,E)):(M[0]=tt,M[1]=nt,M[2]=je,M[3]=Oe,G.clearBufferiv(G.COLOR,0,M))}else le|=G.COLOR_BUFFER_BIT}q&&(le|=G.DEPTH_BUFFER_BIT),ae&&(le|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ke.dispose(),Fe.dispose(),ut.dispose(),Xe.dispose(),R.dispose(),te.dispose(),he.dispose(),At.dispose(),Y.dispose(),Ge.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",eo),fe.removeEventListener("sessionend",Rr),Ji.stop()};function pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const b=Rt.autoReset,q=ze.enabled,ae=ze.autoUpdate,le=ze.needsUpdate,W=ze.type;Ce(),Rt.autoReset=b,ze.enabled=q,ze.autoUpdate=ae,ze.needsUpdate=le,ze.type=W}function be(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){const q=b.target;q.removeEventListener("dispose",st),Ot(q)}function Ot(b){on(b),Xe.remove(b)}function on(b){const q=Xe.get(b).programs;q!==void 0&&(q.forEach(function(ae){Ge.releaseProgram(ae)}),b.isShaderMaterial&&Ge.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,ae,le,W,Se){q===null&&(q=Pt);const Re=W.isMesh&&W.matrixWorld.determinant()<0,Ie=yl(b,q,ae,le,W);Ye.setMaterial(le,Re);let Oe=ae.index,tt=1;if(le.wireframe===!0){if(Oe=ge.getWireframeAttribute(ae),Oe===void 0)return;tt=2}const nt=ae.drawRange,je=ae.attributes.position;let ot=nt.start*tt,Mt=(nt.start+nt.count)*tt;Se!==null&&(ot=Math.max(ot,Se.start*tt),Mt=Math.min(Mt,(Se.start+Se.count)*tt)),Oe!==null?(ot=Math.max(ot,0),Mt=Math.min(Mt,Oe.count)):je!=null&&(ot=Math.max(ot,0),Mt=Math.min(Mt,je.count));const Et=Mt-ot;if(Et<0||Et===1/0)return;At.setup(W,le,Ie,ae,Oe);let Bt,xt=Be;if(Oe!==null&&(Bt=me.get(Oe),xt=ft,xt.setIndex(Bt)),W.isMesh)le.wireframe===!0?(Ye.setLineWidth(le.wireframeLinewidth*Ut()),xt.setMode(G.LINES)):xt.setMode(G.TRIANGLES);else if(W.isLine){let $e=le.linewidth;$e===void 0&&($e=1),Ye.setLineWidth($e*Ut()),W.isLineSegments?xt.setMode(G.LINES):W.isLineLoop?xt.setMode(G.LINE_LOOP):xt.setMode(G.LINE_STRIP)}else W.isPoints?xt.setMode(G.POINTS):W.isSprite&&xt.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const $e=W._multiDrawStarts,qt=W._multiDrawCounts,_t=W._multiDrawCount,_n=Oe?me.get(Oe).bytesPerElement:1,Ri=Xe.get(le).currentProgram.getUniforms();for(let Ln=0;Ln<_t;Ln++)Ri.setValue(G,"_gl_DrawID",Ln),xt.render($e[Ln]/_n,qt[Ln])}else if(W.isInstancedMesh)xt.renderInstances(ot,Et,W.count);else if(ae.isInstancedBufferGeometry){const $e=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qt=Math.min(ae.instanceCount,$e);xt.renderInstances(ot,Et,qt)}else xt.render(ot,Et)};function yt(b,q,ae){b.transparent===!0&&b.side===vr&&b.forceSinglePass===!1?(b.side=Qn,b.needsUpdate=!0,to(b,q,ae),b.side=ds,b.needsUpdate=!0,to(b,q,ae),b.side=vr):to(b,q,ae)}this.compile=function(b,q,ae=null){ae===null&&(ae=b),v=ut.get(ae),v.init(q),P.push(v),ae.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),b!==ae&&b.traverseVisible(function(W){W.isLight&&W.layers.test(q.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const le=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Se=W.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){const Ie=Se[Re];yt(Ie,ae,W),le.add(Ie)}else yt(Se,ae,W),le.add(Se)}),P.pop(),v=null,le},this.compileAsync=function(b,q,ae=null){const le=this.compile(b,q,ae);return new Promise(W=>{function Se(){if(le.forEach(function(Re){Xe.get(Re).currentProgram.isReady()&&le.delete(Re)}),le.size===0){W(b);return}setTimeout(Se,10)}ht.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let kn=null;function Dn(b){kn&&kn(b)}function eo(){Ji.stop()}function Rr(){Ji.start()}const Ji=new sx;Ji.setAnimationLoop(Dn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(b){kn=b,fe.setAnimationLoop(b),b===null?Ji.stop():Ji.start()},fe.addEventListener("sessionstart",eo),fe.addEventListener("sessionend",Rr),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(q),q=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,q,k),v=ut.get(b,P.length),v.init(q),P.push(v),we.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q.setFromProjectionMatrix(we),Ee=this.localClippingEnabled,de=Me.init(this.clippingPlanes,Ee),y=Fe.get(b,D.length),y.init(),D.push(y),fe.enabled===!0&&fe.isPresenting===!0){const Se=C.xr.getDepthSensingMesh();Se!==null&&er(Se,q,-1/0,C.sortObjects)}er(b,q,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(J,ne),mt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,mt&&Ke.addToRenderList(y,b),this.info.render.frame++,de===!0&&Me.beginShadows();const ae=v.state.shadowsArray;ze.render(ae,b,q),de===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=y.opaque,W=y.transmissive;if(v.setupLights(),q.isArrayCamera){const Se=q.cameras;if(W.length>0)for(let Re=0,Ie=Se.length;Re<Ie;Re++){const Oe=Se[Re];ms(le,W,b,Oe)}mt&&Ke.render(b);for(let Re=0,Ie=Se.length;Re<Ie;Re++){const Oe=Se[Re];ps(y,b,Oe,Oe.viewport)}}else W.length>0&&ms(le,W,b,q),mt&&Ke.render(b),ps(y,b,q);k!==null&&(I.updateMultisampleRenderTarget(k),I.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(C,b,q),At.resetDefaultState(),w=-1,A=null,P.pop(),P.length>0?(v=P[P.length-1],de===!0&&Me.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,D.pop(),D.length>0?y=D[D.length-1]:y=null};function er(b,q,ae,le){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){le&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);const Re=he.update(b),Ie=b.material;Ie.visible&&y.push(b,Re,Ie,ae,Je.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){const Re=he.update(b),Ie=b.material;if(le&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Je.copy(Re.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(Ie)){const Oe=Re.groups;for(let tt=0,nt=Oe.length;tt<nt;tt++){const je=Oe[tt],ot=Ie[je.materialIndex];ot&&ot.visible&&y.push(b,Re,ot,ae,Je.z,je)}}else Ie.visible&&y.push(b,Re,Ie,ae,Je.z,null)}}const Se=b.children;for(let Re=0,Ie=Se.length;Re<Ie;Re++)er(Se[Re],q,ae,le)}function ps(b,q,ae,le){const W=b.opaque,Se=b.transmissive,Re=b.transparent;v.setupLightsView(ae),de===!0&&Me.setGlobalState(C.clippingPlanes,ae),le&&Ye.viewport(B.copy(le)),W.length>0&&Pr(W,q,ae),Se.length>0&&Pr(Se,q,ae),Re.length>0&&Pr(Re,q,ae),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function ms(b,q,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[le.id]===void 0&&(v.state.transmissionRenderTarget[le.id]=new Qs(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?dl:Tr,minFilter:Xs,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const Se=v.state.transmissionRenderTarget[le.id],Re=le.viewport||B;Se.setSize(Re.z,Re.w);const Ie=C.getRenderTarget();C.setRenderTarget(Se),C.getClearColor(re),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),mt&&Ke.render(ae);const Oe=C.toneMapping;C.toneMapping=ls;const tt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),v.setupLightsView(le),de===!0&&Me.setGlobalState(C.clippingPlanes,le),Pr(b,ae,le),I.updateMultisampleRenderTarget(Se),I.updateRenderTargetMipmap(Se),ht.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let je=0,ot=q.length;je<ot;je++){const Mt=q[je],Et=Mt.object,Bt=Mt.geometry,xt=Mt.material,$e=Mt.group;if(xt.side===vr&&Et.layers.test(le.layers)){const qt=xt.side;xt.side=Qn,xt.needsUpdate=!0,vl(Et,ae,le,Bt,xt,$e),xt.side=qt,xt.needsUpdate=!0,nt=!0}}nt===!0&&(I.updateMultisampleRenderTarget(Se),I.updateRenderTargetMipmap(Se))}C.setRenderTarget(Ie),C.setClearColor(re,ce),tt!==void 0&&(le.viewport=tt),C.toneMapping=Oe}function Pr(b,q,ae){const le=q.isScene===!0?q.overrideMaterial:null;for(let W=0,Se=b.length;W<Se;W++){const Re=b[W],Ie=Re.object,Oe=Re.geometry,tt=le===null?Re.material:le,nt=Re.group;Ie.layers.test(ae.layers)&&vl(Ie,q,ae,Oe,tt,nt)}}function vl(b,q,ae,le,W,Se){b.onBeforeRender(C,q,ae,le,W,Se),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(C,q,ae,le,b,Se),W.transparent===!0&&W.side===vr&&W.forceSinglePass===!1?(W.side=Qn,W.needsUpdate=!0,C.renderBufferDirect(ae,q,le,W,b,Se),W.side=ds,W.needsUpdate=!0,C.renderBufferDirect(ae,q,le,W,b,Se),W.side=vr):C.renderBufferDirect(ae,q,le,W,b,Se),b.onAfterRender(C,q,ae,le,W,Se)}function to(b,q,ae){q.isScene!==!0&&(q=Pt);const le=Xe.get(b),W=v.state.lights,Se=v.state.shadowsArray,Re=W.state.version,Ie=Ge.getParameters(b,W.state,Se,q,ae),Oe=Ge.getProgramCacheKey(Ie);let tt=le.programs;le.environment=b.isMeshStandardMaterial?q.environment:null,le.fog=q.fog,le.envMap=(b.isMeshStandardMaterial?te:R).get(b.envMap||le.environment),le.envMapRotation=le.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,tt===void 0&&(b.addEventListener("dispose",st),tt=new Map,le.programs=tt);let nt=tt.get(Oe);if(nt!==void 0){if(le.currentProgram===nt&&le.lightsStateVersion===Re)return Hi(b,Ie),nt}else Ie.uniforms=Ge.getUniforms(b),b.onBeforeCompile(Ie,C),nt=Ge.acquireProgram(Ie,Oe),tt.set(Oe,nt),le.uniforms=Ie.uniforms;const je=le.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(je.clippingPlanes=Me.uniform),Hi(b,Ie),le.needsLights=Tc(b),le.lightsStateVersion=Re,le.needsLights&&(je.ambientLightColor.value=W.state.ambient,je.lightProbe.value=W.state.probe,je.directionalLights.value=W.state.directional,je.directionalLightShadows.value=W.state.directionalShadow,je.spotLights.value=W.state.spot,je.spotLightShadows.value=W.state.spotShadow,je.rectAreaLights.value=W.state.rectArea,je.ltc_1.value=W.state.rectAreaLTC1,je.ltc_2.value=W.state.rectAreaLTC2,je.pointLights.value=W.state.point,je.pointLightShadows.value=W.state.pointShadow,je.hemisphereLights.value=W.state.hemi,je.directionalShadowMap.value=W.state.directionalShadowMap,je.directionalShadowMatrix.value=W.state.directionalShadowMatrix,je.spotShadowMap.value=W.state.spotShadowMap,je.spotLightMatrix.value=W.state.spotLightMatrix,je.spotLightMap.value=W.state.spotLightMap,je.pointShadowMap.value=W.state.pointShadowMap,je.pointShadowMatrix.value=W.state.pointShadowMatrix),le.currentProgram=nt,le.uniformsList=null,nt}function xl(b){if(b.uniformsList===null){const q=b.currentProgram.getUniforms();b.uniformsList=sc.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function Hi(b,q){const ae=Xe.get(b);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function yl(b,q,ae,le,W){q.isScene!==!0&&(q=Pt),I.resetTextureUnits();const Se=q.fog,Re=le.isMeshStandardMaterial?q.environment:null,Ie=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:oa,Oe=(le.isMeshStandardMaterial?te:R).get(le.envMap||Re),tt=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,nt=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),je=!!ae.morphAttributes.position,ot=!!ae.morphAttributes.normal,Mt=!!ae.morphAttributes.color;let Et=ls;le.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Et=C.toneMapping);const Bt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,xt=Bt!==void 0?Bt.length:0,$e=Xe.get(le),qt=v.state.lights;if(de===!0&&(Ee===!0||b!==A)){const Zt=b===A&&le.id===w;Me.setState(le,b,Zt)}let _t=!1;le.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==qt.state.version||$e.outputColorSpace!==Ie||W.isBatchedMesh&&$e.batching===!1||!W.isBatchedMesh&&$e.batching===!0||W.isBatchedMesh&&$e.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&$e.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&$e.instancing===!1||!W.isInstancedMesh&&$e.instancing===!0||W.isSkinnedMesh&&$e.skinning===!1||!W.isSkinnedMesh&&$e.skinning===!0||W.isInstancedMesh&&$e.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&$e.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&$e.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&$e.instancingMorph===!1&&W.morphTexture!==null||$e.envMap!==Oe||le.fog===!0&&$e.fog!==Se||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Me.numPlanes||$e.numIntersection!==Me.numIntersection)||$e.vertexAlphas!==tt||$e.vertexTangents!==nt||$e.morphTargets!==je||$e.morphNormals!==ot||$e.morphColors!==Mt||$e.toneMapping!==Et||$e.morphTargetsCount!==xt)&&(_t=!0):(_t=!0,$e.__version=le.version);let _n=$e.currentProgram;_t===!0&&(_n=to(le,q,W));let Ri=!1,Ln=!1,_s=!1;const bt=_n.getUniforms(),Nn=$e.uniforms;if(Ye.useProgram(_n.program)&&(Ri=!0,Ln=!0,_s=!0),le.id!==w&&(w=le.id,Ln=!0),Ri||A!==b){Ye.buffers.depth.getReversed()?(xe.copy(b.projectionMatrix),NE(xe),IE(xe),bt.setValue(G,"projectionMatrix",xe)):bt.setValue(G,"projectionMatrix",b.projectionMatrix),bt.setValue(G,"viewMatrix",b.matrixWorldInverse);const Sn=bt.map.cameraPosition;Sn!==void 0&&Sn.setValue(G,Ue.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&bt.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&bt.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),A!==b&&(A=b,Ln=!0,_s=!0)}if(W.isSkinnedMesh){bt.setOptional(G,W,"bindMatrix"),bt.setOptional(G,W,"bindMatrixInverse");const Zt=W.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),bt.setValue(G,"boneTexture",Zt.boneTexture,I))}W.isBatchedMesh&&(bt.setOptional(G,W,"batchingTexture"),bt.setValue(G,"batchingTexture",W._matricesTexture,I),bt.setOptional(G,W,"batchingIdTexture"),bt.setValue(G,"batchingIdTexture",W._indirectTexture,I),bt.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&bt.setValue(G,"batchingColorTexture",W._colorsTexture,I));const yn=ae.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&et.update(W,ae,_n),(Ln||$e.receiveShadow!==W.receiveShadow)&&($e.receiveShadow=W.receiveShadow,bt.setValue(G,"receiveShadow",W.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Nn.envMap.value=Oe,Nn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&q.environment!==null&&(Nn.envMapIntensity.value=q.environmentIntensity),Ln&&(bt.setValue(G,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&Sl(Nn,_s),Se&&le.fog===!0&&Ae.refreshFogUniforms(Nn,Se),Ae.refreshMaterialUniforms(Nn,le,F,V,v.state.transmissionRenderTarget[b.id]),sc.upload(G,xl($e),Nn,I)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(sc.upload(G,xl($e),Nn,I),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&bt.setValue(G,"center",W.center),bt.setValue(G,"modelViewMatrix",W.modelViewMatrix),bt.setValue(G,"normalMatrix",W.normalMatrix),bt.setValue(G,"modelMatrix",W.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Zt=le.uniformsGroups;for(let Sn=0,gs=Zt.length;Sn<gs;Sn++){const pt=Zt[Sn];Y.update(pt,_n),Y.bind(pt,_n)}}return _n}function Sl(b,q){b.ambientLightColor.needsUpdate=q,b.lightProbe.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function Tc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,q,ae){Xe.get(b.texture).__webglTexture=q,Xe.get(b.depthTexture).__webglTexture=ae;const le=Xe.get(b);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,q){const ae=Xe.get(b);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(b,q=0,ae=0){k=b,U=q,L=ae;let le=!0,W=null,Se=!1,Re=!1;if(b){const Oe=Xe.get(b);if(Oe.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(G.FRAMEBUFFER,null),le=!1;else if(Oe.__webglFramebuffer===void 0)I.setupRenderTarget(b);else if(Oe.__hasExternalTextures)I.rebindTextures(b,Xe.get(b.texture).__webglTexture,Xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Oe.__boundDepthTexture!==je){if(je!==null&&Xe.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(b)}}const tt=b.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Re=!0);const nt=Xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?W=nt[q][ae]:W=nt[q],Se=!0):b.samples>0&&I.useMultisampledRTT(b)===!1?W=Xe.get(b).__webglMultisampledFramebuffer:Array.isArray(nt)?W=nt[ae]:W=nt,B.copy(b.viewport),K.copy(b.scissor),$=b.scissorTest}else B.copy(z).multiplyScalar(F).floor(),K.copy(se).multiplyScalar(F).floor(),$=Le;if(Ye.bindFramebuffer(G.FRAMEBUFFER,W)&&le&&Ye.drawBuffers(b,W),Ye.viewport(B),Ye.scissor(K),Ye.setScissorTest($),Se){const Oe=Xe.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Oe.__webglTexture,ae)}else if(Re){const Oe=Xe.get(b.texture),tt=q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.__webglTexture,ae||0,tt)}w=-1},this.readRenderTargetPixels=function(b,q,ae,le,W,Se,Re){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){Ye.bindFramebuffer(G.FRAMEBUFFER,Ie);try{const Oe=b.texture,tt=Oe.format,nt=Oe.type;if(!ct.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-le&&ae>=0&&ae<=b.height-W&&G.readPixels(q,ae,le,W,rt.convert(tt),rt.convert(nt),Se)}finally{const Oe=k!==null?Xe.get(k).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(b,q,ae,le,W,Se,Re){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Re!==void 0&&(Ie=Ie[Re]),Ie){const Oe=b.texture,tt=Oe.format,nt=Oe.type;if(!ct.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=b.width-le&&ae>=0&&ae<=b.height-W){Ye.bindFramebuffer(G.FRAMEBUFFER,Ie);const je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),G.readPixels(q,ae,le,W,rt.convert(tt),rt.convert(nt),0);const ot=k!==null?Xe.get(k).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,ot);const Mt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await LE(G,Mt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.deleteBuffer(je),G.deleteSync(Mt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,q=null,ae=0){b.isTexture!==!0&&(Bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1]);const le=Math.pow(2,-ae),W=Math.floor(b.image.width*le),Se=Math.floor(b.image.height*le),Re=q!==null?q.x:0,Ie=q!==null?q.y:0;I.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,ae,0,0,Re,Ie,W,Se),Ye.unbindTexture()};const Ml=G.createFramebuffer(),El=G.createFramebuffer();this.copyTextureToTexture=function(b,q,ae=null,le=null,W=0,Se=null){b.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,b=arguments[1],q=arguments[2],Se=arguments[3]||0,ae=null),Se===null&&(W!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=W,W=0):Se=0);let Re,Ie,Oe,tt,nt,je,ot,Mt,Et;const Bt=b.isCompressedTexture?b.mipmaps[Se]:b.image;if(ae!==null)Re=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,Oe=ae.isBox3?ae.max.z-ae.min.z:1,tt=ae.min.x,nt=ae.min.y,je=ae.isBox3?ae.min.z:0;else{const yn=Math.pow(2,-W);Re=Math.floor(Bt.width*yn),Ie=Math.floor(Bt.height*yn),b.isDataArrayTexture?Oe=Bt.depth:b.isData3DTexture?Oe=Math.floor(Bt.depth*yn):Oe=1,tt=0,nt=0,je=0}le!==null?(ot=le.x,Mt=le.y,Et=le.z):(ot=0,Mt=0,Et=0);const xt=rt.convert(q.format),$e=rt.convert(q.type);let qt;q.isData3DTexture?(I.setTexture3D(q,0),qt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),qt=G.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),qt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);const _t=G.getParameter(G.UNPACK_ROW_LENGTH),_n=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ri=G.getParameter(G.UNPACK_SKIP_PIXELS),Ln=G.getParameter(G.UNPACK_SKIP_ROWS),_s=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Bt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,tt),G.pixelStorei(G.UNPACK_SKIP_ROWS,nt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,je);const bt=b.isDataArrayTexture||b.isData3DTexture,Nn=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){const yn=Xe.get(b),Zt=Xe.get(q),Sn=Xe.get(yn.__renderTarget),gs=Xe.get(Zt.__renderTarget);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let pt=0;pt<Oe;pt++)bt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(b).__webglTexture,W,je+pt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(q).__webglTexture,Se,Et+pt)),G.blitFramebuffer(tt,nt,Re,Ie,ot,Mt,Re,Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Xe.has(b)){const yn=Xe.get(b),Zt=Xe.get(q);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,Ml),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,El);for(let Sn=0;Sn<Oe;Sn++)bt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yn.__webglTexture,W,je+Sn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yn.__webglTexture,W),Nn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Zt.__webglTexture,Se,Et+Sn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Zt.__webglTexture,Se),W!==0?G.blitFramebuffer(tt,nt,Re,Ie,ot,Mt,Re,Ie,G.COLOR_BUFFER_BIT,G.NEAREST):Nn?G.copyTexSubImage3D(qt,Se,ot,Mt,Et+Sn,tt,nt,Re,Ie):G.copyTexSubImage2D(qt,Se,ot,Mt,tt,nt,Re,Ie);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Nn?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(qt,Se,ot,Mt,Et,Re,Ie,Oe,xt,$e,Bt.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,Se,ot,Mt,Et,Re,Ie,Oe,xt,Bt.data):G.texSubImage3D(qt,Se,ot,Mt,Et,Re,Ie,Oe,xt,$e,Bt):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,ot,Mt,Re,Ie,xt,$e,Bt.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,ot,Mt,Bt.width,Bt.height,xt,Bt.data):G.texSubImage2D(G.TEXTURE_2D,Se,ot,Mt,Re,Ie,xt,$e,Bt);G.pixelStorei(G.UNPACK_ROW_LENGTH,_t),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_n),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ri),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ln),G.pixelStorei(G.UNPACK_SKIP_IMAGES,_s),Se===0&&q.generateMipmaps&&G.generateMipmap(qt),Ye.unbindTexture()},this.copyTextureToTexture3D=function(b,q,ae=null,le=null,W=0){return b.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,b=arguments[2],q=arguments[3],W=arguments[4]||0),Bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,q,ae,le,W)},this.initRenderTarget=function(b){Xe.get(b).__webglFramebuffer===void 0&&I.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?I.setTextureCube(b,0):b.isData3DTexture?I.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?I.setTexture2DArray(b,0):I.setTexture2D(b,0),Ye.unbindTexture()},this.resetState=function(){U=0,L=0,k=null,Ye.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}function KC(){let o=null,e=null,t=null,i=null,s=null,a=null,u=null,c=null,d=0;const h=()=>{o||(o=new AudioContext,e=o.createGain(),e.gain.value=0,e.connect(o.destination),t=o.createOscillator(),i=o.createOscillator(),s=o.createOscillator(),t.type="sine",i.type="triangle",s.type="sawtooth",t.frequency.value=74,i.frequency.value=110,s.frequency.value=55,a=o.createGain(),u=o.createGain(),c=o.createGain(),a.gain.value=0,u.gain.value=0,c.gain.value=0,t.connect(a).connect(e),i.connect(u).connect(e),s.connect(c).connect(e),t.start(),i.start(),s.start())},p=_=>{if(d=_,!o||!a||!u||!c)return;const g=o.currentTime;a.gain.linearRampToValueAtTime(.035*(1-Math.min(1,_*1.7)),g+.2),u.gain.linearRampToValueAtTime(.025*E0(_,.28,.7),g+.2),c.gain.linearRampToValueAtTime(.018*E0(_,.56,1),g+.2)};return{start(){h(),!(!o||!e)&&(o.resume(),e.gain.linearRampToValueAtTime(.55,o.currentTime+.55),p(d))},stop(){!o||!e||e.gain.linearRampToValueAtTime(0,o.currentTime+.35)},setScene:p}}function E0(o,e,t){const i=Math.min(1,Math.max(0,(o-e)/(t-e)));return i*i*(3-2*i)}function ZC({soundEnabled:o,onSoundChange:e}){const t=qe.useRef(null),i=qe.useRef(null),[s,a]=qe.useState(0),[u,c]=qe.useState(!1),[d,h]=qe.useState("scroll"),p=qe.useMemo(()=>KC(),[]);qe.useEffect(()=>{const M=window.setTimeout(()=>c(!0),1450);return()=>window.clearTimeout(M)},[]),qe.useEffect(()=>{const M=t.current;if(!M)return;const y=()=>{const v=M.getBoundingClientRect(),D=v.height-window.innerHeight,P=Math.min(1,Math.max(0,-v.top/D));a(P),p.setScene(P)};return y(),window.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",y),()=>{window.removeEventListener("scroll",y),window.removeEventListener("resize",y)}},[p]),qe.useEffect(()=>{o?p.start():p.stop()},[o,p]),qe.useEffect(()=>{const M=i.current;if(!M||matchMedia("(pointer: coarse)").matches)return;const y=D=>{const P=M.getBoundingClientRect(),C=((D.clientX-P.left)/P.width-.5)*2,N=((D.clientY-P.top)/P.height-.5)*2;M.style.setProperty("--pointer-x",C.toFixed(4)),M.style.setProperty("--pointer-y",N.toFixed(4))},v=()=>{M.style.setProperty("--pointer-x","0"),M.style.setProperty("--pointer-y","0")};return window.addEventListener("pointermove",y,{passive:!0}),window.addEventListener("pointerleave",v),()=>{window.removeEventListener("pointermove",y),window.removeEventListener("pointerleave",v)}},[]);const _=u?"experience-loader hidden":"experience-loader",g=`experience-shell ${u?"loaded":""} is-${d}`,S=oc(s,.42,.88),E={"--stage-progress":s.toFixed(4),"--title-scatter":S.toFixed(4),"--opening-shade-opacity":Au.shadeOpacity,"--opening-side-shade-opacity":Au.sideShadeOpacity,"--opening-vignette-edge-opacity":Au.vignetteEdgeOpacity,"--water-stain-opacity":Au.waterStainOpacity};return j.jsxs("section",{ref:t,className:g,"data-asset-code":"VIS-001 VIS-002 VIS-003 VIS-004",children:[j.jsxs("div",{className:_,"data-asset-code":"BRAND-001",children:[j.jsxs("div",{className:"loader-lockup",children:[j.jsx("div",{className:"loader-mark",children:jn.brand}),j.jsx("div",{className:"loader-line",children:j.jsx("span",{})}),j.jsx("p",{children:jn.loading})]}),j.jsx("p",{className:"loader-description",children:jn.loaderDescription})]}),j.jsxs("div",{ref:i,className:"experience-sticky",style:E,children:[j.jsx(JC,{progress:s,view:d}),j.jsxs("div",{className:"opening-cover-stack","aria-hidden":"true",children:[j.jsx("figure",{className:"opening-cover opening-cover-one","data-asset-code":"COVER-001",children:j.jsx("img",{src:wg.openingCoverOne,alt:""})}),j.jsx("figure",{className:"opening-cover opening-cover-two","data-asset-code":"COVER-002",children:j.jsx("img",{src:wg.openingCoverTwo,alt:""})})]}),j.jsx("div",{className:"opening-paper-wash","aria-hidden":"true"}),j.jsx("div",{className:"experience-vignette"}),j.jsx(T0,{poem:pc[0],className:"opening-poem-primary"}),j.jsx(QC,{text:OM}),j.jsx(T0,{poem:pc[1],className:"opening-poem-secondary"}),j.jsxs("div",{className:d==="poem"?"immersive-panel active":"immersive-panel","aria-hidden":d!=="poem","data-asset-code":"EXP-002",children:[j.jsx("button",{className:"xp-back magnetic",type:"button",onClick:()=>h("scroll"),children:jn.back}),j.jsx("div",{className:"full-poem",children:kM.flatMap(M=>M.lines).map((M,y)=>j.jsx("span",{children:M||" "},`${M}-${y}`))})]}),j.jsxs("div",{className:d==="painting"?"painting-panel active":"painting-panel","aria-hidden":d!=="painting","data-asset-code":"EXP-003",children:[j.jsx("button",{className:"xp-back magnetic",type:"button",onClick:()=>h("scroll"),children:jn.back}),j.jsx("p",{children:"这是一层会被鼠标染开的水彩画面；你可以把它换成自己的图片、纹理或作品图集。"})]}),j.jsx("button",{className:s>.45?"scroll-cue magnetic is-hidden":"scroll-cue magnetic",type:"button",onClick:()=>h("painting"),"data-cursor":jn.openPainting,children:j.jsx("span",{children:jn.scrollToExplore})})]})]})}function QC({text:o}){const e=Array.from(o),t=Array.from({length:42},(i,s)=>s);return j.jsxs("div",{className:"opening-title","data-asset-code":"EXP-001","aria-label":o,children:[j.jsx("h1",{children:e.map((i,s)=>{const a=s-(e.length-1)/2,u=Math.round(a*46+Math.sin(s*1.9)*58),c=Math.round((s%2===0?-1:1)*(42+s*7)),d=Math.round((a*6+Math.sin(s)*12)*10)/10;return j.jsx("span",{className:"opening-title-glyph",style:{"--dx":u,"--dy":c,"--rot":d},"aria-hidden":"true",children:i},`${i}-${s}`)})}),j.jsx("div",{className:"opening-title-dust","aria-hidden":"true",children:t.map(i=>{const s=i*137.5*(Math.PI/180),a=42+i%9*18,u=Math.round(Math.cos(s)*a),c=Math.round(Math.sin(s)*a),d=2+i%4;return j.jsx("i",{style:{"--dx":u,"--dy":c,"--size":d,"--delay":i%7}},i)})})]})}function T0({poem:o,className:e}){return j.jsxs("article",{className:`opening-poem ${e}`,"data-asset-code":o.code,children:[o.eyebrow?j.jsx("span",{children:o.eyebrow}):null,j.jsx("h2",{children:o.title}),o.lines.map(t=>j.jsx("p",{children:t},t))]})}function JC({progress:o,view:e}){const t=qe.useRef(null),i=qe.useRef(o),s=qe.useRef(e),a=qe.useRef({x:0,y:0}),u=qe.useRef({x:0,y:0});return qe.useEffect(()=>{i.current=o},[o]),qe.useEffect(()=>{s.current=e},[e]),qe.useEffect(()=>{const c=t.current;if(!c)return;const d=new $C({canvas:c,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});d.setPixelRatio(Math.min(window.devicePixelRatio,1.7)),d.setClearColor(262914,1);const h=new i1;h.fog=new Tp(328707,.045);const p=new Ei(36,window.innerWidth/window.innerHeight,.1,80);p.position.set(0,.25,7);const _={uTime:{value:0},uProgress:{value:0},uMode:{value:0},uResolution:{value:new Lt(window.innerWidth,window.innerHeight)}},g=new Bi(new la(18,12,160,100),new Ar({uniforms:_,vertexShader:`
          uniform float uTime;
          uniform float uProgress;
          varying vec2 vUv;
          varying float vWave;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
          float noise(vec2 p){
            vec2 i=floor(p); vec2 f=fract(p);
            float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
            vec2 u=f*f*(3.-2.*f);
            return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
          }
          void main(){
            vUv = uv;
            vec3 pos = position;
            float n = noise(uv * 8.0 + uTime * 0.045);
            float swell = sin((uv.x + uTime * 0.03) * 10.0) * 0.045;
            pos.z += (n - .5) * .18 + swell * (0.14 + uProgress * 0.22);
            vWave = n;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uProgress;
          uniform float uMode;
          uniform vec2 uResolution;
          varying vec2 vUv;
          varying float vWave;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
          float noise(vec2 p){
            vec2 i=floor(p); vec2 f=fract(p);
            float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
            vec2 u=f*f*(3.-2.*f);
            return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
          }
          void main(){
            vec2 uv = vUv;
            float grain = noise(uv * 240.0 + uTime);
            float wash = noise(uv * vec2(3.0, 5.5) + vec2(uTime * .025, -uTime * .012));
            float bloom = smoothstep(.18, .92, wash + uProgress * .34);
            vec3 ink = vec3(.018, .015, .013);
            vec3 umber = vec3(.36, .28, .20);
            vec3 moss = vec3(.14, .23, .19);
            vec3 paper = vec3(.77, .70, .60);
            vec3 dusk = vec3(.055, .08, .095);
            vec3 color = mix(ink, dusk, smoothstep(.08,.54,uProgress));
            color = mix(color, moss, bloom * .22);
            color = mix(color, umber, smoothstep(.36,.82,uProgress) * wash * .38);
            color = mix(color, paper, smoothstep(.58,.92,uProgress) * smoothstep(.48,.78, uv.y) * .68);
            color += (grain - .5) * .075;
            float vignette = smoothstep(.78, .18, distance(uv, vec2(.5)));
            color *= .58 + vignette * .62;
            color = mix(color, vec3(.74,.84,.78), uMode * .18 * bloom);
            gl_FragColor = vec4(color, 1.0);
          }
        `}));g.position.z=-1.1,h.add(g);const S=document.createElement("canvas");S.width=1024,S.height=1024;const E=S.getContext("2d");E.fillStyle="rgba(0,0,0,0)",E.fillRect(0,0,S.width,S.height),E.strokeStyle="rgba(250,243,226,.36)",E.lineWidth=9,E.lineCap="round";for(let w=0;w<12;w+=1){const A=150+w*58,B=470+Math.sin(w*1.7)*150;E.beginPath(),E.moveTo(130,A),E.bezierCurveTo(240,A-18,360,A+20,130+B,A+Math.sin(w)*12),E.stroke()}const M=new a1(S),y=new Bi(new la(3.8,3.8),new Ep({map:M,transparent:!0,opacity:0}));y.position.set(.9,-.05,1.2),y.rotation.set(-.12,-.18,.04),h.add(y);const v=eR();h.add(v.points);const D=()=>{d.setSize(window.innerWidth,window.innerHeight),p.aspect=window.innerWidth/window.innerHeight,p.updateProjectionMatrix(),_.uResolution.value.set(window.innerWidth,window.innerHeight)},P=w=>{w.pointerType!=="touch"&&(a.current.x=(w.clientX/window.innerWidth-.5)*2,a.current.y=(w.clientY/window.innerHeight-.5)*2)},C=()=>{a.current.x=0,a.current.y=0};D(),window.addEventListener("resize",D),window.addEventListener("pointermove",P,{passive:!0}),window.addEventListener("pointerleave",C);let N=0,U=0;const L=new d1,k=()=>{const w=L.getElapsedTime(),A=i.current,B=s.current==="painting"?1:0,K=u.current;K.x+=(a.current.x-K.x)*.07,K.y+=(a.current.y-K.y)*.07,N+=1,_.uTime.value=w,_.uProgress.value=A,_.uMode.value=B,p.position.x=Math.sin(A*Math.PI*1.35)*.85+K.x*.38,p.position.y=.25+Math.sin(A*Math.PI*2)*.22-K.y*.24,p.position.z=7-A*2.65+(s.current==="poem"?-.55:0),p.lookAt(K.x*.2,-K.y*.14,0),g.rotation.x=-K.y*.025,g.rotation.y=K.x*.032,g.rotation.z=Math.sin(w*.08)*.012+K.x*.01,g.scale.setScalar(1+A*.16+B*.08),y.material.opacity=oc(A,.42,.74)*(1-oc(A,.78,.94))*(s.current==="painting"?.18:.12),y.position.x=.9+K.x*.12,y.position.y=-.12+Math.sin(w*.32)*.025-K.y*.08,y.rotation.y=-.18+K.x*.05,y.rotation.x=-.12-K.y*.04,v.material.opacity=.08+oc(A,.28,.9)*.48+B*.18,v.points.rotation.y+=55e-5+K.x*16e-5,v.points.rotation.x=Math.sin(w*.12)*.06-K.y*.05,N%2===0&&d.render(h,p),U=requestAnimationFrame(k)};return k(),()=>{cancelAnimationFrame(U),window.removeEventListener("resize",D),window.removeEventListener("pointermove",P),window.removeEventListener("pointerleave",C),d.dispose(),g.geometry.dispose(),g.material.dispose(),y.geometry.dispose(),M.dispose(),y.material.dispose(),v.geometry.dispose(),v.material.dispose()}},[]),j.jsx("canvas",{ref:t,className:"experience-canvas","data-asset-code":"VIS-001 VIS-002 VIS-003 VIS-004"})}function eR(){const e=new Float32Array(2550),t=new Float32Array(850*3);for(let a=0;a<850;a+=1){const u=a*3,c=2.2+Math.random()*6.4,d=Math.random()*Math.PI*2;e[u]=Math.cos(d)*c,e[u+1]=(Math.random()-.5)*5.8,e[u+2]=Math.sin(d)*c-1.5,t[u]=.55+Math.random()*.35,t[u+1]=.38+Math.random()*.22,t[u+2]=.18+Math.random()*.14}const i=new Cr;i.setAttribute("position",new Ai(e,3)),i.setAttribute("color",new Ai(t,3));const s=new ix({size:.024,vertexColors:!0,transparent:!0,opacity:.15,depthWrite:!1,blending:ah});return{points:new o1(i,s),geometry:i,material:s}}function oc(o,e,t){const i=Math.min(1,Math.max(0,(o-e)/(t-e)));return i*i*(3-2*i)}const w0="/cursor-fluid/cursor-fluid.js";function tR(){return qe.useEffect(()=>{if(window.matchMedia("(pointer: coarse)").matches)return;let o=!1,e;const t=()=>{var c,d,h,p,_,g;if(o)return;const s=document.getElementById("cf-root"),a=s==null?void 0:s.querySelector(".xp-canvas"),u=s==null?void 0:s.querySelector(".hover-text span");s==null||s.setAttribute("aria-hidden","true"),s==null||s.setAttribute("data-asset-code","VIS-004"),a==null||a.setAttribute("data-asset-code","VIS-004"),u&&(u.textContent="查看文字"),(d=(c=window.CursorFluid)==null?void 0:c.setCursorColor)==null||d.call(c,"rgba(72, 68, 60, 0.94)"),(p=(h=window.CursorFluid)==null?void 0:h.setFluidSize)==null||p.call(h,1.05),(g=(_=window.CursorFluid)==null?void 0:_.setFluidRange)==null||g.call(_,1.28),document.documentElement.classList.add("cursor-fluid-source-active")},i=()=>{o||!window.CursorFluid||(document.getElementById("cf-root")||window.CursorFluid.init({watercolor:!0,cursor:!0,fluid:!0,leaves:!0,hoverSelector:".magnetic, [data-cursor], [data-hover]"}),window.CursorFluid.onReady(t),t())};if(window.CursorFluid)i();else{const s=document.querySelector("script[data-cursor-fluid-source]");if(s)s.addEventListener("load",i,{once:!0}),e=()=>s.removeEventListener("load",i);else{const a=document.createElement("script");a.src=w0,a.async=!0,a.dataset.cursorFluidSource="true",a.addEventListener("load",i,{once:!0}),a.addEventListener("error",()=>{console.error("[CursorFluid] Failed to load source script:",w0)}),document.body.appendChild(a),e=()=>a.removeEventListener("load",i)}}return()=>{o=!0,e==null||e()}},[]),null}const cx="experience-change-annotations-v2",$a={code:"NEW-000",intent:"add",note:""},A0={modify:"修改已有",add:"新增内容",remove:"删除/隐藏",question:"问题/待确认"};function nR(){const[o,e]=qe.useState(!1),[t,i]=qe.useState([]),[s,a]=qe.useState(null),[u,c]=qe.useState(null),[d,h]=qe.useState(null),[p,_]=qe.useState(null),[g,S]=qe.useState($a),[E,M]=qe.useState({x:0,y:0}),[y,v]=qe.useState("未标注"),[D,P]=qe.useState([]),[C,N]=qe.useState("选择主体后会高亮页面中对应部分"),U=qe.useRef(null),L=qe.useRef(!1),k=qe.useMemo(()=>{const V=bv.flatMap(F=>F.items.map(J=>({code:J.code,label:`${J.code} ${J.name}`})));return[{code:"NEW-000",label:"NEW-000 新增内容/无关联区域"},{code:"PAGE-000",label:"PAGE-000 页面整体/页面状态"},...V]},[]);qe.useEffect(()=>{const V=()=>M({x:window.scrollX,y:window.scrollY});return V(),window.addEventListener("scroll",V,{passive:!0}),window.addEventListener("resize",V),()=>{window.removeEventListener("scroll",V),window.removeEventListener("resize",V)}},[]),qe.useEffect(()=>{(async()=>{const F=rR();F.length&&(i(F),v(`已读取 ${F.length} 条本地标注`));try{const J=await fetch("/api/annotations");if(!J.ok)return;const ne=await J.json();Array.isArray(ne.annotations)&&ne.annotations.length>=F.length&&(i(ne.annotations),v(ne.annotations.length?`已读取 ${ne.annotations.length} 条文件标注`:"未标注"))}catch{v(F.length?"已读取浏览器标注":"未标注")}finally{L.current=!0}})()},[]),qe.useEffect(()=>{if(!L.current)return;localStorage.setItem(cx,JSON.stringify(t));const V=window.setTimeout(()=>{sR(t,v)},240);return()=>window.clearTimeout(V)},[t]),qe.useEffect(()=>(document.body.classList.toggle("annotation-mode",o),()=>document.body.classList.remove("annotation-mode")),[o]),qe.useEffect(()=>{if(!u&&!p){P([]),N("选择主体后会高亮页面中对应部分");return}const V=()=>{if(g.code==="NEW-000"){P([]),N("新增内容将按框选位置和页面状态定位");return}if(g.code==="PAGE-000"){P([{x:window.scrollX,y:window.scrollY,width:window.innerWidth,height:window.innerHeight}]),N("已高亮当前视口，标注会按页面整体状态定位");return}const F=Array.from(document.querySelectorAll("[data-asset-code]")).filter(J=>(J.dataset.assetCode||"").split(/\s+/).includes(g.code)&&cR(J));P(F.map(J=>aR(J))),N(F.length?`已高亮 ${F.length} 个关联主体`:"当前页面状态下未显示该主体；标注仍会保存当前位置")};return V(),window.addEventListener("scroll",V,{passive:!0}),window.addEventListener("resize",V),()=>{window.removeEventListener("scroll",V),window.removeEventListener("resize",V)}},[g.code,u,p]);const w=V=>{var ne;const F=jd(V),J=(ne=F.target)==null?void 0:ne.assetCode.split(/\s+/).find(Boolean);c(V),h(F),_(null),S(J?{code:J,intent:"modify",note:""}:$a)},A=V=>{_(V),c(V.rect),h(V.context||jd(V.rect)),S({code:V.code,intent:V.intent||"modify",note:V.note}),e(!1)},B=()=>{const V=u,F=g.note.trim();if(!V||!F)return;const J=jd(V);i(p?ne=>ne.map(z=>z.id===p.id?{...z,code:g.code,intent:g.intent,note:F,rect:V,context:J}:z):ne=>[...ne,{id:`ANNO-${Date.now().toString(36)}`,code:g.code,intent:g.intent,note:F,rect:V,context:J,createdAt:new Date().toISOString()}]),c(null),h(null),_(null),S($a),v("正在保存")},K=()=>{p&&(i(V=>V.filter(F=>F.id!==p.id)),c(null),h(null),_(null),S($a),v("正在保存"))},$=async()=>{const V=JSON.stringify({version:2,annotations:t},null,2);try{await navigator.clipboard.writeText(V),v("已复制标注 JSON")}catch{v("复制失败，可下载 JSON")}},re=()=>{const V=new Blob([JSON.stringify({version:2,annotations:t},null,2)],{type:"application/json"}),F=URL.createObjectURL(V),J=document.createElement("a");J.href=F,J.download="experience-annotations.json",J.click(),URL.revokeObjectURL(F)},ce=()=>{i([]),c(null),h(null),_(null),S($a),v("正在保存")},ie=V=>{S(F=>({...F,code:V,intent:V==="NEW-000"?"add":F.intent==="add"?"modify":F.intent}))};return j.jsxs(j.Fragment,{children:[j.jsxs("div",{className:"annotation-dock annotation-ui",children:[j.jsxs("button",{className:o?"annotation-main is-active":"annotation-main",type:"button",onClick:()=>e(V=>!V),children:[j.jsx(hS,{size:16}),o?"正在标注":"标注"]}),j.jsxs("span",{children:[t.length," 条"]}),j.jsx("button",{type:"button",onClick:$,"aria-label":"复制标注",children:j.jsx(cS,{size:15})}),j.jsx("button",{type:"button",onClick:re,"aria-label":"下载标注",children:j.jsx(fS,{size:15})}),j.jsx("button",{type:"button",onClick:ce,"aria-label":"清空标注",children:j.jsx(sg,{size:15})})]}),j.jsxs("div",{className:o?"annotation-hint annotation-ui active":"annotation-hint annotation-ui",children:["拖拽框选要修改的位置",j.jsx("span",{children:y})]}),o&&j.jsx("div",{className:"annotation-capture",onPointerDown:V=>{if(V.button!==0)return;const F={x:V.clientX+window.scrollX,y:V.clientY+window.scrollY};U.current=F,a({x:F.x,y:F.y,width:0,height:0}),V.currentTarget.setPointerCapture(V.pointerId),V.preventDefault()},onPointerMove:V=>{const F=U.current;F&&a(C0(F,{x:V.clientX+window.scrollX,y:V.clientY+window.scrollY}))},onPointerUp:V=>{const F=U.current;if(!F)return;const J=C0(F,{x:V.clientX+window.scrollX,y:V.clientY+window.scrollY});U.current=null,a(null),w(oR(J))}}),D.map((V,F)=>j.jsx("div",{className:"annotation-subject-highlight annotation-ui",style:Xd(V,E),children:j.jsx("span",{children:g.code})},`${g.code}-${F}`)),(s||u)&&j.jsx("div",{className:u?"annotation-rect is-pending":"annotation-rect",style:Xd(u||s,E)}),t.map((V,F)=>j.jsxs("button",{className:"annotation-marker annotation-ui",type:"button",style:Xd(V.rect,E),onClick:()=>A(V),title:V.note,children:[j.jsx("span",{children:F+1}),j.jsx("strong",{children:V.code})]},V.id)),(u||p)&&j.jsxs("div",{className:"annotation-form annotation-ui",role:"dialog","aria-modal":"true","aria-label":"编辑页面标注",children:[j.jsx("button",{className:"annotation-close",type:"button",onClick:()=>{c(null),h(null),_(null)},children:j.jsx(Zh,{size:16})}),j.jsx("p",{children:p?"编辑标注":"新增标注"}),j.jsxs("label",{children:["关联主体",j.jsx("select",{value:g.code,onChange:V=>ie(V.target.value),children:k.map(V=>j.jsx("option",{value:V.code,children:V.label},V.code))})]}),j.jsx("div",{className:"annotation-meta",children:C}),j.jsxs("label",{children:["操作类型",j.jsx("select",{value:g.intent,onChange:V=>S(F=>({...F,intent:V.target.value})),children:Object.keys(A0).map(V=>j.jsx("option",{value:V,children:A0[V]},V))})]}),j.jsxs("label",{children:["修改说明",j.jsx("textarea",{value:g.note,onChange:V=>S(F=>({...F,note:V.target.value})),placeholder:"例如：这里新增一张产品图；或把关联主体改成……"})]}),d&&j.jsx(iR,{context:d}),j.jsxs("div",{className:"annotation-actions",children:[p&&j.jsxs("button",{type:"button",className:"annotation-danger",onClick:K,children:[j.jsx(sg,{size:15}),"删除"]}),j.jsxs("button",{type:"button",onClick:B,disabled:!g.note.trim(),children:[p?j.jsx(mS,{size:15}):j.jsx(uS,{size:15}),"保存"]})]})]})]})}function iR({context:o}){var e,t;return j.jsxs("div",{className:"annotation-context",children:[j.jsx("span",{children:"定位信息"}),j.jsxs("p",{children:["视口：",Math.round(o.centerViewport.x),", ",Math.round(o.centerViewport.y)," / 滚动：",Math.round(o.scroll.y)]}),j.jsxs("p",{children:["命中：",((e=o.target)==null?void 0:e.selector)||"无明确元素"]}),j.jsxs("p",{children:["区块：",((t=o.section)==null?void 0:t.selector)||"无明确区块"]})]})}function rR(){try{const o=localStorage.getItem(cx)||localStorage.getItem("experience-change-annotations-v1");if(!o)return[];const e=JSON.parse(o);return Array.isArray(e)?e:[]}catch{return[]}}async function sR(o,e){try{const t=await fetch("/api/annotations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({annotations:o})});e(t.ok?`已保存 ${o.length} 条到文件`:"浏览器已保存，文件同步失败")}catch{e("浏览器已保存，文件同步失败")}}function C0(o,e){const t=Math.min(o.x,e.x),i=Math.min(o.y,e.y);return{x:t,y:i,width:Math.abs(e.x-o.x),height:Math.abs(e.y-o.y)}}function oR(o){return o.width>=14&&o.height>=14?o:{x:o.x-90,y:o.y-60,width:180,height:120}}function Xd(o,e){return{left:`${o.x-e.x}px`,top:`${o.y-e.y}px`,width:`${o.width}px`,height:`${o.height}px`}}function aR(o){const e=o.getBoundingClientRect();return{x:e.left+window.scrollX,y:e.top+window.scrollY,width:e.width,height:e.height}}function jd(o){const e={x:o.x+o.width/2,y:o.y+o.height/2},t={x:e.x-window.scrollX,y:e.y-window.scrollY},i=lR(t.x,t.y),s=(i==null?void 0:i.closest("section, header, footer, main"))||null,a=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),u=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight);return{url:window.location.href,title:document.title,createdFromViewport:{width:window.innerWidth,height:window.innerHeight},scroll:{x:window.scrollX,y:window.scrollY},documentSize:{width:a,height:u},rectDocument:o,rectViewport:{x:o.x-window.scrollX,y:o.y-window.scrollY,width:o.width,height:o.height},rectPercent:{x:a?o.x/a:0,y:u?o.y/u:0,width:a?o.width/a:0,height:u?o.height/u:0},centerViewport:t,centerDocument:e,target:i?R0(i):null,section:s instanceof HTMLElement?R0(s):null}}function lR(o,e){const t=Math.min(Math.max(o,0),window.innerWidth-1),i=Math.min(Math.max(e,0),window.innerHeight-1);return document.elementsFromPoint(t,i).find(a=>!(a instanceof HTMLElement)||a.closest(".annotation-ui")||a.classList.contains("annotation-capture")?!1:a!==document.body&&a!==document.documentElement)}function R0(o){const e=o.closest("[data-asset-code]");return{selector:uR(o),tagName:o.tagName.toLowerCase(),id:o.id||"",className:String(o.className||""),text:(o.textContent||"").replace(/\s+/g," ").trim().slice(0,120),assetCode:(e==null?void 0:e.dataset.assetCode)||""}}function uR(o){if(o.id)return`#${o.id}`;if(o.dataset.assetCode)return`[data-asset-code="${o.dataset.assetCode}"]`;const e=String(o.className||"").split(/\s+/).filter(Boolean).slice(0,3).join(".");return e?`${o.tagName.toLowerCase()}.${e}`:o.tagName.toLowerCase()}function cR(o){const e=getComputedStyle(o),t=o.getBoundingClientRect();return e.display!=="none"&&e.visibility!=="hidden"&&Number(e.opacity)>.01&&t.width>0&&t.height>0}function fR(){const[o,e]=qe.useState(!1),[t,i]=qe.useState(!1),[s,a]=qe.useState(null),u=qe.useRef(null);qe.useEffect(()=>{const h=new sS({duration:1.25,easing:g=>Math.min(1,1.001-Math.pow(2,-10*g)),wheelMultiplier:.82,touchMultiplier:1.15});u.current=h;let p=0;const _=g=>{h.raf(g),p=requestAnimationFrame(_)};return p=requestAnimationFrame(_),()=>{cancelAnimationFrame(p),h.destroy()}},[]);const c=o?"site-header menu-open":"site-header",d=(h,p="这里预留给你的正式页面、登录流程、结账流程或外部链接。")=>{e(!1),a({title:h,body:p})};return j.jsxs(j.Fragment,{children:[j.jsx(tR,{}),j.jsx(nR,{}),j.jsxs("header",{className:c,children:[j.jsx("div",{className:"brand-placeholder","aria-hidden":"true"}),j.jsx("nav",{className:"desktop-nav","aria-label":"主导航","data-asset-code":"BRAND-002",children:Tg.map(h=>j.jsx("a",{className:"magnetic",href:`#${h.id}`,onClick:p=>{p.preventDefault(),d(h.label)},children:h.label},h.id))}),j.jsxs("div",{className:"header-actions",children:[j.jsx("button",{className:"text-button magnetic",type:"button",onClick:()=>d("登录","接入账号系统后，这里会进入你的会员登录流程。"),children:jn.signIn}),j.jsx("a",{className:"pill-button magnetic",href:"#subscribe",children:jn.subscribe}),j.jsx("button",{className:"icon-button mobile-only",type:"button",onClick:()=>e(h=>!h),"aria-label":jn.menuToggle,children:o?j.jsx(Zh,{size:19}):j.jsx(dS,{size:19})})]})]}),j.jsxs("div",{className:o?"mobile-menu active":"mobile-menu","data-asset-code":"BRAND-002",children:[Tg.map(h=>j.jsx("a",{href:`#${h.id}`,onClick:p=>{p.preventDefault(),d(h.label)},children:h.label},h.id)),j.jsx("a",{href:"#subscribe",onClick:()=>e(!1),children:jn.subscribe})]}),j.jsxs("main",{id:"top",children:[j.jsx(ZC,{soundEnabled:t,onSoundChange:i}),j.jsx(dR,{onPlaceholder:d}),j.jsx(hR,{}),j.jsx(pR,{}),j.jsx(mR,{onRestart:()=>{var h;return(h=u.current)==null?void 0:h.scrollTo(0,{duration:1.45})},soundEnabled:t,onSoundChange:i})]}),j.jsx(_R,{onPlaceholder:d}),j.jsx(gR,{dialog:s,onClose:()=>a(null)})]})}function dR({onPlaceholder:o}){return j.jsx("section",{id:"subscribe",className:"advantages-section","data-section-surface":"light",children:j.jsxs("div",{className:"advantages-shell",children:[j.jsxs("div",{className:"advantages-intro reveal-panel","data-asset-code":"BIZ-001",children:[j.jsx("h1",{children:"成为你自己作品宇宙的同行者"}),j.jsx("p",{children:"这是一个可重新填充的沉浸式档案页：你可以放入自己的文字、图像、声音、视频、地图和会员内容。"})]}),j.jsxs("div",{className:"benefits-grid","data-asset-code":"BIZ-001",children:[j.jsx("h2",{children:"可替换的内容权益"}),zM.map((e,t)=>j.jsxs("article",{className:"benefit-row",children:[j.jsx("span",{children:String(t+1).padStart(2,"0")}),j.jsx("h3",{children:e.title}),j.jsx("p",{children:e.text})]},e.title)),j.jsxs("div",{className:"offer-card","data-asset-code":"BIZ-002",children:[j.jsx("span",{children:"年度访问权益，支持试用或预约"}),j.jsxs("a",{className:"cta-line magnetic",href:"#checkout",onClick:e=>{e.preventDefault(),o("订阅 - ¥520 / 年","接入支付系统后，这里会进入你的订阅结账流程。")},children:["订阅 - ¥520 / 年 ",j.jsx(rg,{size:16})]})]}),j.jsxs("div",{className:"offer-card gift","data-asset-code":"BIZ-002",children:[j.jsx("span",{children:"赠送访问权益给他人"}),j.jsxs("a",{className:"cta-line magnetic",href:"#gift",onClick:e=>{e.preventDefault(),o("赠送 - ¥520 / 年","接入支付系统后，这里会进入你的礼品订阅结账流程。")},children:["赠送 - ¥520 / 年 ",j.jsx(rg,{size:16})]})]})]})]})})}function hR(){const[o,e]=qe.useState(-1),t=qe.useRef([]);return qe.useEffect(()=>{t.current.forEach((i,s)=>{i&&Pv.to(i,{height:o===s?i.scrollHeight:0,duration:.62,ease:"power3.inOut"})})},[o]),j.jsx("section",{className:"faq-section","data-asset-code":"BIZ-003",children:j.jsxs("div",{className:"faq-shell",children:[j.jsx("h2",{children:"常见问题"}),j.jsx("div",{className:"faq-list",children:BM.map((i,s)=>j.jsxs("article",{className:o===s?"faq-item open":"faq-item",children:[j.jsxs("button",{className:"faq-trigger magnetic",type:"button",onClick:()=>e(o===s?-1:s),children:[j.jsx("span",{children:i.question}),j.jsx("strong",{children:o===s?"收起":"查看"})]}),j.jsx("div",{className:"faq-answer",ref:a=>t.current[s]=a,children:j.jsx("div",{children:i.answer.map(a=>j.jsx("p",{children:a},a))})})]},i.question))})]})})}function pR(){return j.jsx("section",{id:"asset-inventory",className:"asset-section",children:j.jsxs("div",{className:"asset-shell",children:[j.jsxs("div",{className:"asset-heading",children:[j.jsx("p",{children:"替换清单"}),j.jsx("h2",{children:"当前所有填充元素分组"}),j.jsx("span",{children:"每个可替换元素都有唯一编码；你后续只要引用编码，我就能准确定位并替换。"})]}),j.jsx("div",{className:"asset-groups",children:bv.map(o=>j.jsxs("article",{className:"asset-group",children:[j.jsxs("div",{className:"asset-group__title",children:[j.jsx("h3",{children:o.title}),j.jsx("p",{children:o.description})]}),j.jsx("div",{className:"asset-items",children:o.items.map(e=>j.jsxs("div",{className:"asset-item",children:[j.jsxs("div",{className:"asset-item__topline",children:[j.jsx("span",{children:"可替换项"}),j.jsx("strong",{children:e.code})]}),j.jsx("h4",{children:e.name}),j.jsxs("p",{children:[j.jsx("strong",{children:"编码："}),e.code]}),j.jsxs("p",{children:[j.jsx("strong",{children:"当前："}),e.current]}),j.jsxs("p",{children:[j.jsx("strong",{children:"替换："}),e.replaceWith]}),j.jsxs("p",{children:[j.jsx("strong",{children:"规格："}),e.spec]}),j.jsx("code",{children:e.path})]},e.code))})]},o.id))})]})})}function mR({onRestart:o,soundEnabled:e,onSoundChange:t}){return j.jsxs("section",{className:"share-section","data-asset-code":"MEDIA-004",children:[j.jsx("p",{children:"分享这段体验"}),j.jsxs("div",{className:"share-actions",children:[j.jsxs("button",{className:"outline-button magnetic",type:"button",onClick:o,children:[j.jsx(gS,{size:16}),"重新开始体验"]}),j.jsxs("button",{className:"outline-button magnetic",type:"button",onClick:()=>t(!e),"data-asset-code":"MEDIA-001 MEDIA-002 MEDIA-003",children:[e?j.jsx(pS,{size:15}):j.jsx(_S,{size:15}),e?jn.soundOn:jn.soundOff]})]})]})}function _R({onPlaceholder:o}){const e=qe.useMemo(()=>VM,[]);return j.jsxs("footer",{className:"site-footer",children:[j.jsxs("div",{"data-asset-code":"LINK-002",children:[j.jsx("a",{className:"award magnetic",href:"#awards",onClick:t=>{t.preventDefault(),o("灵感站点")},children:"灵感站点"}),j.jsx("a",{className:"award magnetic",href:"#awards",onClick:t=>{t.preventDefault(),o("视觉收录")},children:"视觉收录"}),j.jsx("a",{className:"award magnetic",href:"#awards",onClick:t=>{t.preventDefault(),o("动效案例")},children:"动效案例"})]}),j.jsx("div",{className:"footer-grid","data-asset-code":"LINK-001",children:e.map((t,i)=>j.jsx("nav",{"aria-label":`页脚链接组 ${i+1}`,children:t.map(s=>j.jsx("a",{className:"magnetic",href:`#${vR(s)}`,onClick:a=>{a.preventDefault(),o(s)},children:s},s))},i))}),j.jsx("p",{children:"版权所有 2026"})]})}function gR({dialog:o,onClose:e}){return qe.useEffect(()=>{if(!o)return;const t=i=>{i.key==="Escape"&&e()};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[o,e]),j.jsx("div",{className:o?"interaction-dialog active":"interaction-dialog","aria-hidden":!o,onClick:e,children:j.jsxs("div",{className:"interaction-dialog__panel",role:"dialog","aria-modal":"true","aria-label":(o==null?void 0:o.title)||"交互提示","data-asset-code":"BRAND-003",onClick:t=>t.stopPropagation(),children:[j.jsx("button",{className:"icon-button magnetic",type:"button","aria-label":jn.closeDialog,onClick:e,children:j.jsx(Zh,{size:18})}),j.jsx("h2",{children:o==null?void 0:o.title}),j.jsx("p",{children:o==null?void 0:o.body})]})})}function vR(o){return encodeURIComponent(o.trim().toLowerCase().replace(/\s+/g,"-"))}tS.createRoot(document.getElementById("root")).render(j.jsx(qy.StrictMode,{children:j.jsx(fR,{})}));
