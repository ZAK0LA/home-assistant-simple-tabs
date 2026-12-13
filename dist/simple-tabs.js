function t(t,e,i,n){var o,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(r<3?o(s):r>3?o(e,i,s):o(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),o=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const s=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new r(i,t,n)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,n))(e)})(t):t,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,f=g.trustedTypes,b=f?f.emptyScript:"",_=g.reactiveElementPolyfillSupport,m=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?b:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!c(t,e),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&l(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const r=n?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{if(i)t.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of n){const n=document.createElement("style"),o=e.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,t.appendChild(n)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=n;const r=o.fromAttribute(e,t.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const r=this.constructor;if(!1===n&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??y)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[m("elementProperties")]=new Map,x[m("finalized")]=new Map,_?.({ReactiveElement:x}),(g.reactiveElementVersions??=[]).push("2.1.2");const C=globalThis,A=t=>t,k=C.trustedTypes,$=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,T="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,I="?"+S,E=`<${I}>`,O=document,M=()=>O.createComment(""),L=t=>null===t||"object"!=typeof t&&"function"!=typeof t,B=Array.isArray,R="[ \t\n\f\r]",P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,j=/>/g,F=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,U=/"/g,z=/^(?:script|style|textarea|title)$/i,H=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),q=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),Y=new WeakMap,K=O.createTreeWalker(O,129);function W(t,e){if(!B(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==$?$.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,n=[];let o,r=2===e?"<svg>":3===e?"<math>":"",s=P;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(s.lastIndex=d,c=s.exec(i),null!==c);)d=s.lastIndex,s===P?"!--"===c[1]?s=N:void 0!==c[1]?s=j:void 0!==c[2]?(z.test(c[2])&&(o=RegExp("</"+c[2],"g")),s=F):void 0!==c[3]&&(s=F):s===F?">"===c[0]?(s=o??P,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,a=c[1],s=void 0===c[3]?F:'"'===c[3]?U:D):s===U||s===D?s=F:s===N||s===j?s=P:(s=F,o=void 0);const h=s===F&&t[e+1].startsWith("/>")?" ":"";r+=s===P?i+E:l>=0?(n.push(a),i.slice(0,l)+T+i.slice(l)+S+h):i+S+(-2===l?e:h)}return[W(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class G{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0;const s=t.length-1,a=this.parts,[c,l]=X(t,e);if(this.el=G.createElement(c,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=K.nextNode())&&a.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(T)){const e=l[r++],i=n.getAttribute(t).split(S),s=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?et:"?"===s[1]?it:"@"===s[1]?nt:tt}),n.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:o}),n.removeAttribute(t));if(z.test(n.tagName)){const t=n.textContent.split(S),e=t.length-1;if(e>0){n.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],M()),K.nextNode(),a.push({type:2,index:++o});n.append(t[e],M())}}}else if(8===n.nodeType)if(n.data===I)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(S,t+1));)a.push({type:7,index:o}),t+=S.length-1}o++}}static createElement(t,e){const i=O.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,n){if(e===q)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const r=L(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,n)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??O).importNode(e,!0);K.currentNode=n;let o=K.nextNode(),r=0,s=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new Q(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new ot(o,this,t)),this._$AV.push(e),a=i[++s]}r!==a?.index&&(o=K.nextNode(),r++)}return K.currentNode=O,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),L(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>B(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&L(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=G.createElement(W(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new J(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Y.get(t.strings);return void 0===e&&Y.set(t.strings,e=new G(t)),e}k(t){B(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new Q(this.O(M()),this.O(M()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,n){const o=this.strings;let r=!1;if(void 0===o)t=Z(this,t,e,0),r=!L(t)||t!==this._$AH&&t!==q,r&&(this._$AH=t);else{const n=t;let s,a;for(t=o[0],s=0;s<o.length-1;s++)a=Z(this,n[i+s],e,s),a===q&&(a=this._$AH[s]),r||=!L(a)||a!==this._$AH[s],a===V?t=V:t!==V&&(t+=(a??"")+o[s+1]),this._$AH[s]=a}r&&!n&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class nt extends tt{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??V)===q)return;const i=this._$AH,n=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==V&&(i===V||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const rt=C.litHtmlPolyfillSupport;rt?.(G,Q),(C.litHtmlVersions??=[]).push("3.3.3");const st=globalThis;let at=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new Q(e.insertBefore(M(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};at._$litElement$=!0,at.finalized=!0,st.litElementHydrateSupport?.({LitElement:at});const ct=st.litElementPolyfillSupport;ct?.({LitElement:at}),(st.litElementVersions??=[]).push("4.2.2");const lt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},dt={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},ht=(t=dt,e,i)=>{const{kind:n,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,o,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];e.call(this,i),this.requestUpdate(n,o,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function pt(t){return(e,i)=>"object"==typeof i?ht(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ut(t){return pt({...t,state:!0,attribute:!1})}const gt=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i);function ft(t,e){return(i,n,o)=>{const r=e=>e.renderRoot?.querySelector(t)??null;if(e){const{get:t,set:e}="object"==typeof n?i:o??(()=>{const t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return gt(i,n,{get(){let i=t.call(this);return void 0===i&&(i=r(this),(null!==i||this.hasUpdated)&&e.call(this,i)),i}})}return gt(i,n,{get(){return r(this)}})}}var bt,_t;!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(bt||(bt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(_t||(_t={}));var mt=function(t,e,i,n){n=n||{},i=null==i?{}:i;var o=new Event(e,{bubbles:void 0===n.bubbles||n.bubbles,cancelable:Boolean(n.cancelable),composed:void 0===n.composed||n.composed});return o.detail=i,t.dispatchEvent(o),o};function vt(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var yt,wt,xt,Ct,At,kt,$t,Tt,St,It,Et,Ot,Mt,Lt,Bt,Rt,Pt,Nt,jt,Ft,Dt,Ut,zt,Ht,qt,Vt,Yt,Kt,Wt,Xt,Gt,Zt,Jt,Qt,te,ee,ie,ne,oe,re,se,ae,ce,le,de={},he={},pe={};function ue(){if(yt)return pe;function t(t){return null==t}return yt=1,pe.isNothing=t,pe.isObject=function(t){return"object"==typeof t&&null!==t},pe.toArray=function(e){return Array.isArray(e)?e:t(e)?[]:[e]},pe.repeat=function(t,e){let i="";for(let n=0;n<e;n+=1)i+=t;return i},pe.isNegativeZero=function(t){return 0===t&&Number.NEGATIVE_INFINITY===1/t},pe.extend=function(t,e){if(e){const i=Object.keys(e);for(let n=0,o=i.length;n<o;n+=1){const o=i[n];t[o]=e[o]}}return t},pe}function ge(){if(xt)return wt;function t(t,e){let i="";const n=t.reason||"(unknown reason)";return t.mark?(t.mark.name&&(i+='in "'+t.mark.name+'" '),i+="("+(t.mark.line+1)+":"+(t.mark.column+1)+")",!e&&t.mark.snippet&&(i+="\n\n"+t.mark.snippet),n+" "+i):n}function e(e,i){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=i,this.message=t(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=(new Error).stack||""}return xt=1,e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e.prototype.toString=function(e){return this.name+": "+t(this,e)},wt=e}function fe(){if($t)return kt;$t=1;const t=ge(),e=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],i=["scalar","sequence","mapping"];return kt=function(n,o){if(o=o||{},Object.keys(o).forEach(function(i){if(-1===e.indexOf(i))throw new t('Unknown option "'+i+'" is met in definition of "'+n+'" YAML type.')}),this.options=o,this.tag=n,this.kind=o.kind||null,this.resolve=o.resolve||function(){return!0},this.construct=o.construct||function(t){return t},this.instanceOf=o.instanceOf||null,this.predicate=o.predicate||null,this.represent=o.represent||null,this.representName=o.representName||null,this.defaultStyle=o.defaultStyle||null,this.multi=o.multi||!1,this.styleAliases=function(t){const e={};return null!==t&&Object.keys(t).forEach(function(i){t[i].forEach(function(t){e[String(t)]=i})}),e}(o.styleAliases||null),-1===i.indexOf(this.kind))throw new t('Unknown kind "'+this.kind+'" is specified for "'+n+'" YAML type.')}}function be(){if(St)return Tt;St=1;const t=ge(),e=fe();function i(t,e){const i=[];return t[e].forEach(function(t){let e=i.length;i.forEach(function(i,n){i.tag===t.tag&&i.kind===t.kind&&i.multi===t.multi&&(e=n)}),i[e]=t}),i}function n(t){return this.extend(t)}return n.prototype.extend=function(o){let r=[],s=[];if(o instanceof e)s.push(o);else if(Array.isArray(o))s=s.concat(o);else{if(!o||!Array.isArray(o.implicit)&&!Array.isArray(o.explicit))throw new t("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");o.implicit&&(r=r.concat(o.implicit)),o.explicit&&(s=s.concat(o.explicit))}r.forEach(function(i){if(!(i instanceof e))throw new t("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(i.loadKind&&"scalar"!==i.loadKind)throw new t("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(i.multi)throw new t("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),s.forEach(function(i){if(!(i instanceof e))throw new t("Specified list of YAML types (or a single Type object) contains a non-Type object.")});const a=Object.create(n.prototype);return a.implicit=(this.implicit||[]).concat(r),a.explicit=(this.explicit||[]).concat(s),a.compiledImplicit=i(a,"implicit"),a.compiledExplicit=i(a,"explicit"),a.compiledTypeMap=function(){const t={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}};function e(e){e.multi?(t.multi[e.kind].push(e),t.multi.fallback.push(e)):t[e.kind][e.tag]=t.fallback[e.tag]=e}for(let t=0,i=arguments.length;t<i;t+=1)arguments[t].forEach(e);return t}(a.compiledImplicit,a.compiledExplicit),a},Tt=n}function _e(){if(Et)return It;Et=1;const t=fe();return It=new t("tag:yaml.org,2002:str",{kind:"scalar",construct:function(t){return null!==t?t:""}})}function me(){if(Mt)return Ot;Mt=1;const t=fe();return Ot=new t("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(t){return null!==t?t:[]}})}function ve(){if(Bt)return Lt;Bt=1;const t=fe();return Lt=new t("tag:yaml.org,2002:map",{kind:"mapping",construct:function(t){return null!==t?t:{}}})}function ye(){if(Pt)return Rt;Pt=1;const t=be();return Rt=new t({explicit:[_e(),me(),ve()]})}function we(){if(jt)return Nt;jt=1;const t=fe();return Nt=new t("tag:yaml.org,2002:null",{kind:"scalar",resolve:function(t){if(null===t)return!0;const e=t.length;return 1===e&&"~"===t||4===e&&("null"===t||"Null"===t||"NULL"===t)},construct:function(){return null},predicate:function(t){return null===t},represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"})}function xe(){if(Dt)return Ft;Dt=1;const t=fe();return Ft=new t("tag:yaml.org,2002:bool",{kind:"scalar",resolve:function(t){if(null===t)return!1;const e=t.length;return 4===e&&("true"===t||"True"===t||"TRUE"===t)||5===e&&("false"===t||"False"===t||"FALSE"===t)},construct:function(t){return"true"===t||"True"===t||"TRUE"===t},predicate:function(t){return"[object Boolean]"===Object.prototype.toString.call(t)},represent:{lowercase:function(t){return t?"true":"false"},uppercase:function(t){return t?"TRUE":"FALSE"},camelcase:function(t){return t?"True":"False"}},defaultStyle:"lowercase"})}function Ce(){if(zt)return Ut;zt=1;const t=ue(),e=fe();function i(t){return t>=48&&t<=57||t>=65&&t<=70||t>=97&&t<=102}function n(t){return t>=48&&t<=55}function o(t){return t>=48&&t<=57}function r(t){let e=t,i=1,n=e[0];if("-"!==n&&"+"!==n||("-"===n&&(i=-1),e=e.slice(1),n=e[0]),"0"===e)return 0;if("0"===n){if("b"===e[1])return i*parseInt(e.slice(2),2);if("x"===e[1])return i*parseInt(e.slice(2),16);if("o"===e[1])return i*parseInt(e.slice(2),8)}return i*parseInt(e,10)}return Ut=new e("tag:yaml.org,2002:int",{kind:"scalar",resolve:function(t){if(null===t)return!1;const e=t.length;let s=0,a=!1;if(!e)return!1;let c=t[s];if("-"!==c&&"+"!==c||(c=t[++s]),"0"===c){if(s+1===e)return!0;if(c=t[++s],"b"===c){for(s++;s<e;s++){if(c=t[s],"0"!==c&&"1"!==c)return!1;a=!0}return a&&isFinite(r(t))}if("x"===c){for(s++;s<e;s++){if(!i(t.charCodeAt(s)))return!1;a=!0}return a&&isFinite(r(t))}if("o"===c){for(s++;s<e;s++){if(!n(t.charCodeAt(s)))return!1;a=!0}return a&&isFinite(r(t))}}for(;s<e;s++){if(!o(t.charCodeAt(s)))return!1;a=!0}return!!a&&isFinite(r(t))},construct:function(t){return r(t)},predicate:function(e){return"[object Number]"===Object.prototype.toString.call(e)&&e%1==0&&!t.isNegativeZero(e)},represent:{binary:function(t){return t>=0?"0b"+t.toString(2):"-0b"+t.toString(2).slice(1)},octal:function(t){return t>=0?"0o"+t.toString(8):"-0o"+t.toString(8).slice(1)},decimal:function(t){return t.toString(10)},hexadecimal:function(t){return t>=0?"0x"+t.toString(16).toUpperCase():"-0x"+t.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}})}function Ae(){if(qt)return Ht;qt=1;const t=ue(),e=fe(),i=new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),n=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");const o=/^[-+]?[0-9]+e/;return Ht=new e("tag:yaml.org,2002:float",{kind:"scalar",resolve:function(t){return null!==t&&(!!i.test(t)&&(!!isFinite(parseFloat(t,10))||n.test(t)))},construct:function(t){let e=t.toLowerCase();const i="-"===e[0]?-1:1;return"+-".indexOf(e[0])>=0&&(e=e.slice(1)),".inf"===e?1===i?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:".nan"===e?NaN:i*parseFloat(e,10)},predicate:function(e){return"[object Number]"===Object.prototype.toString.call(e)&&(e%1!=0||t.isNegativeZero(e))},represent:function(e,i){if(isNaN(e))switch(i){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===e)switch(i){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===e)switch(i){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(t.isNegativeZero(e))return"-0.0";const n=e.toString(10);return o.test(n)?n.replace("e",".e"):n},defaultStyle:"lowercase"})}function ke(){return Yt?Vt:(Yt=1,Vt=ye().extend({implicit:[we(),xe(),Ce(),Ae()]}))}function $e(){return Wt?Kt:(Wt=1,Kt=ke())}function Te(){if(Gt)return Xt;Gt=1;const t=fe(),e=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),i=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");return Xt=new t("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:function(t){return null!==t&&(null!==e.exec(t)||null!==i.exec(t))},construct:function(t){let n=0,o=null,r=e.exec(t);if(null===r&&(r=i.exec(t)),null===r)throw new Error("Date resolve error");const s=+r[1],a=+r[2]-1,c=+r[3];if(!r[4])return new Date(Date.UTC(s,a,c));const l=+r[4],d=+r[5],h=+r[6];if(r[7]){for(n=r[7].slice(0,3);n.length<3;)n+="0";n=+n}if(r[9]){o=6e4*(60*+r[10]+ +(r[11]||0)),"-"===r[9]&&(o=-o)}const p=new Date(Date.UTC(s,a,c,l,d,h,n));return o&&p.setTime(p.getTime()-o),p},instanceOf:Date,represent:function(t){return t.toISOString()}})}function Se(){if(Jt)return Zt;Jt=1;const t=fe();return Zt=new t("tag:yaml.org,2002:merge",{kind:"scalar",resolve:function(t){return"<<"===t||null===t}})}function Ie(){if(te)return Qt;te=1;const t=fe(),e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";return Qt=new t("tag:yaml.org,2002:binary",{kind:"scalar",resolve:function(t){if(null===t)return!1;let i=0;const n=t.length,o=e;for(let e=0;e<n;e++){const n=o.indexOf(t.charAt(e));if(!(n>64)){if(n<0)return!1;i+=6}}return i%8==0},construct:function(t){const i=t.replace(/[\r\n=]/g,""),n=i.length,o=e;let r=0;const s=[];for(let t=0;t<n;t++)t%4==0&&t&&(s.push(r>>16&255),s.push(r>>8&255),s.push(255&r)),r=r<<6|o.indexOf(i.charAt(t));const a=n%4*6;return 0===a?(s.push(r>>16&255),s.push(r>>8&255),s.push(255&r)):18===a?(s.push(r>>10&255),s.push(r>>2&255)):12===a&&s.push(r>>4&255),new Uint8Array(s)},predicate:function(t){return"[object Uint8Array]"===Object.prototype.toString.call(t)},represent:function(t){let i="",n=0;const o=t.length,r=e;for(let e=0;e<o;e++)e%3==0&&e&&(i+=r[n>>18&63],i+=r[n>>12&63],i+=r[n>>6&63],i+=r[63&n]),n=(n<<8)+t[e];const s=o%3;return 0===s?(i+=r[n>>18&63],i+=r[n>>12&63],i+=r[n>>6&63],i+=r[63&n]):2===s?(i+=r[n>>10&63],i+=r[n>>4&63],i+=r[n<<2&63],i+=r[64]):1===s&&(i+=r[n>>2&63],i+=r[n<<4&63],i+=r[64],i+=r[64]),i}})}function Ee(){if(ie)return ee;ie=1;const t=fe(),e=Object.prototype.hasOwnProperty,i=Object.prototype.toString;return ee=new t("tag:yaml.org,2002:omap",{kind:"sequence",resolve:function(t){if(null===t)return!0;const n={},o=t;for(let t=0,r=o.length;t<r;t+=1){const r=o[t];let s,a=!1;if("[object Object]"!==i.call(r))return!1;for(s in r)if(e.call(r,s)){if(a)return!1;a=!0}if(!a)return!1;if(e.call(n,s))return!1;Object.defineProperty(n,s,{value:!0})}return!0},construct:function(t){return null!==t?t:[]}})}function Oe(){if(oe)return ne;oe=1;const t=fe(),e=Object.prototype.toString;return ne=new t("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:function(t){if(null===t)return!0;const i=t,n=new Array(i.length);for(let t=0,o=i.length;t<o;t+=1){const o=i[t];if("[object Object]"!==e.call(o))return!1;const r=Object.keys(o);if(1!==r.length)return!1;n[t]=[r[0],o[r[0]]]}return!0},construct:function(t){if(null===t)return[];const e=t,i=new Array(e.length);for(let t=0,n=e.length;t<n;t+=1){const n=e[t],o=Object.keys(n);i[t]=[o[0],n[o[0]]]}return i}})}function Me(){if(se)return re;se=1;const t=fe(),e=Object.prototype.hasOwnProperty;return re=new t("tag:yaml.org,2002:set",{kind:"mapping",resolve:function(t){if(null===t)return!0;const i=t;for(const t in i)if(e.call(i,t)&&null!==i[t])return!1;return!0},construct:function(t){return null!==t?t:{}}})}function Le(){return ce?ae:(ce=1,ae=$e().extend({implicit:[Te(),Se()],explicit:[Ie(),Ee(),Oe(),Me()]}))}function Be(){if(le)return he;le=1;const t=ue(),e=ge(),i=function(){if(At)return Ct;At=1;const t=ue();function e(t,e,i,n,o){let r="",s="";const a=Math.floor(o/2)-1;return n-e>a&&(r=" ... ",e=n-a+r.length),i-n>a&&(s=" ...",i=n+a-s.length),{str:r+t.slice(e,i).replace(/\t/g,"→")+s,pos:n-e+r.length}}function i(e,i){return t.repeat(" ",i-e.length)+e}return Ct=function(n,o){if(o=Object.create(o||null),!n.buffer)return null;o.maxLength||(o.maxLength=79),"number"!=typeof o.indent&&(o.indent=1),"number"!=typeof o.linesBefore&&(o.linesBefore=3),"number"!=typeof o.linesAfter&&(o.linesAfter=2);const r=/\r?\n|\r|\0/g,s=[0],a=[];let c,l=-1;for(;c=r.exec(n.buffer);)a.push(c.index),s.push(c.index+c[0].length),n.position<=c.index&&l<0&&(l=s.length-2);l<0&&(l=s.length-1);let d="";const h=Math.min(n.line+o.linesAfter,a.length).toString().length,p=o.maxLength-(o.indent+h+3);for(let r=1;r<=o.linesBefore&&!(l-r<0);r++){const c=e(n.buffer,s[l-r],a[l-r],n.position-(s[l]-s[l-r]),p);d=t.repeat(" ",o.indent)+i((n.line-r+1).toString(),h)+" | "+c.str+"\n"+d}const u=e(n.buffer,s[l],a[l],n.position,p);d+=t.repeat(" ",o.indent)+i((n.line+1).toString(),h)+" | "+u.str+"\n",d+=t.repeat("-",o.indent+h+3+u.pos)+"^\n";for(let r=1;r<=o.linesAfter&&!(l+r>=a.length);r++){const c=e(n.buffer,s[l+r],a[l+r],n.position-(s[l]-s[l+r]),p);d+=t.repeat(" ",o.indent)+i((n.line+r+1).toString(),h)+" | "+c.str+"\n"}return d.replace(/\n$/,"")},Ct}(),n=Le(),o=Object.prototype.hasOwnProperty,r=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,s=/[\x85\u2028\u2029]/,a=/[,\[\]{}]/,c=/^(?:!|!!|![0-9A-Za-z-]+!)$/,l=/^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;function d(t){return Object.prototype.toString.call(t)}function h(t){return 10===t||13===t}function p(t){return 9===t||32===t}function u(t){return 9===t||32===t||10===t||13===t}function g(t){return 44===t||91===t||93===t||123===t||125===t}function f(t){if(t>=48&&t<=57)return t-48;const e=32|t;return e>=97&&e<=102?e-97+10:-1}function b(t){return 120===t?2:117===t?4:85===t?8:0}function _(t){return t>=48&&t<=57?t-48:-1}function m(t){switch(t){case 48:return"\0";case 97:return"";case 98:return"\b";case 116:case 9:return"\t";case 110:return"\n";case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"";case 95:return" ";case 76:return"\u2028";case 80:return"\u2029";default:return""}}function v(t){return t<=65535?String.fromCharCode(t):String.fromCharCode(55296+(t-65536>>10),56320+(t-65536&1023))}function y(t,e,i){"__proto__"===e?Object.defineProperty(t,e,{configurable:!0,enumerable:!0,writable:!0,value:i}):t[e]=i}const w=new Array(256),x=new Array(256);for(let t=0;t<256;t++)w[t]=m(t)?1:0,x[t]=m(t);function C(t,e){this.input=t,this.filename=e.filename||null,this.schema=e.schema||n,this.onWarning=e.onWarning||null,this.legacy=e.legacy||!1,this.json=e.json||!1,this.listener=e.listener||null,this.maxDepth="number"==typeof e.maxDepth?e.maxDepth:100,this.maxTotalMergeKeys="number"==typeof e.maxTotalMergeKeys?e.maxTotalMergeKeys:1e4,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=t.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.depth=0,this.totalMergeKeys=0,this.firstTabInLine=-1,this.documents=[],this.anchorMapTransactions=[]}function A(t,n){const o={name:t.filename,buffer:t.input.slice(0,-1),position:t.position,line:t.line,column:t.position-t.lineStart};return o.snippet=i(o),new e(n,o)}function k(t,e){throw A(t,e)}function $(t,e){t.onWarning&&t.onWarning.call(null,A(t,e))}function T(t,e,i){const n=t.anchorMapTransactions;if(0!==n.length){const i=n[n.length-1];o.call(i,e)||(i[e]={existed:o.call(t.anchorMap,e),value:t.anchorMap[e]})}t.anchorMap[e]=i}function S(t){return{position:t.position,line:t.line,lineStart:t.lineStart,lineIndent:t.lineIndent,firstTabInLine:t.firstTabInLine,tag:t.tag,anchor:t.anchor,kind:t.kind,result:t.result}}function I(t,e){t.position=e.position,t.line=e.line,t.lineStart=e.lineStart,t.lineIndent=e.lineIndent,t.firstTabInLine=e.firstTabInLine,t.tag=e.tag,t.anchor=e.anchor,t.kind=e.kind,t.result=e.result}const E={YAML:function(t,e,i){null!==t.version&&k(t,"duplication of %YAML directive"),1!==i.length&&k(t,"YAML directive accepts exactly one argument");const n=/^([0-9]+)\.([0-9]+)$/.exec(i[0]);null===n&&k(t,"ill-formed argument of the YAML directive");const o=parseInt(n[1],10),r=parseInt(n[2],10);1!==o&&k(t,"unacceptable YAML version of the document"),t.version=i[0],t.checkLineBreaks=r<2,1!==r&&2!==r&&$(t,"unsupported YAML version of the document")},TAG:function(t,e,i){let n;2!==i.length&&k(t,"TAG directive accepts exactly two arguments");const r=i[0];n=i[1],c.test(r)||k(t,"ill-formed tag handle (first argument) of the TAG directive"),o.call(t.tagMap,r)&&k(t,'there is a previously declared suffix for "'+r+'" tag handle'),l.test(n)||k(t,"ill-formed tag prefix (second argument) of the TAG directive");try{n=decodeURIComponent(n)}catch(e){k(t,"tag prefix is malformed: "+n)}t.tagMap[r]=n}};function O(t,e,i,n){if(e<i){const o=t.input.slice(e,i);if(n)for(let e=0,i=o.length;e<i;e+=1){const i=o.charCodeAt(e);9===i||i>=32&&i<=1114111||k(t,"expected valid JSON character")}else r.test(o)&&k(t,"the stream contains non-printable characters");t.result+=o}}function M(t){t.totalMergeKeys++,-1!==t.maxTotalMergeKeys&&t.totalMergeKeys>t.maxTotalMergeKeys&&k(t,"merge keys exceeded maxTotalMergeKeys ("+t.maxTotalMergeKeys+")")}function L(e,i,n,r){t.isObject(n)||k(e,"cannot merge mappings; the provided source object is unacceptable"),M(e);const s=Object.keys(n);for(let t=0,a=s.length;t<a;t+=1){const a=s[t];M(e),o.call(i,a)||(y(i,a,n[a]),r[a]=!0)}}function B(t,e,i,n,r,s,a,c,l){if(Array.isArray(r))for(let e=0,i=(r=Array.prototype.slice.call(r)).length;e<i;e+=1)Array.isArray(r[e])&&k(t,"nested arrays are not supported inside keys"),"object"==typeof r&&"[object Object]"===d(r[e])&&(r[e]="[object Object]");if("object"==typeof r&&"[object Object]"===d(r)&&(r="[object Object]"),r=String(r),null===e&&(e={}),"tag:yaml.org,2002:merge"===n)if(Array.isArray(s)){s.length>100&&k(t,"abnormal merge sequence size");for(let n=0,o=s.length;n<o;n+=1)L(t,e,s[n],i)}else L(t,e,s,i);else t.json||o.call(i,r)||!o.call(e,r)||(t.line=a||t.line,t.lineStart=c||t.lineStart,t.position=l||t.position,k(t,"duplicated mapping key")),y(e,r,s),delete i[r];return e}function R(t){const e=t.input.charCodeAt(t.position);10===e?t.position++:13===e?(t.position++,10===t.input.charCodeAt(t.position)&&t.position++):k(t,"a line break is expected"),t.line+=1,t.lineStart=t.position,t.firstTabInLine=-1}function P(t,e,i){let n=0,o=t.input.charCodeAt(t.position);for(;0!==o;){for(;p(o);)9===o&&-1===t.firstTabInLine&&(t.firstTabInLine=t.position),o=t.input.charCodeAt(++t.position);if(e&&35===o)do{o=t.input.charCodeAt(++t.position)}while(10!==o&&13!==o&&0!==o);if(!h(o))break;for(R(t),o=t.input.charCodeAt(t.position),n++,t.lineIndent=0;32===o;)t.lineIndent++,o=t.input.charCodeAt(++t.position)}return-1!==i&&0!==n&&t.lineIndent<i&&$(t,"deficient indentation"),n}function N(t){let e=t.position,i=t.input.charCodeAt(e);return!(45!==i&&46!==i||i!==t.input.charCodeAt(e+1)||i!==t.input.charCodeAt(e+2)||(e+=3,i=t.input.charCodeAt(e),0!==i&&!u(i)))}function j(e,i){1===i?e.result+=" ":i>1&&(e.result+=t.repeat("\n",i-1))}function F(t,e){const i=t.tag,n=t.anchor,o=[];let r=!1;if(-1!==t.firstTabInLine)return!1;null!==t.anchor&&T(t,t.anchor,o);let s=t.input.charCodeAt(t.position);for(;0!==s&&(-1!==t.firstTabInLine&&(t.position=t.firstTabInLine,k(t,"tab characters must not be used in indentation")),45===s);){if(!u(t.input.charCodeAt(t.position+1)))break;if(r=!0,t.position++,P(t,!0,-1)&&t.lineIndent<=e){o.push(null),s=t.input.charCodeAt(t.position);continue}const i=t.line;if(q(t,e,3,!1,!0),o.push(t.result),P(t,!0,-1),s=t.input.charCodeAt(t.position),(t.line===i||t.lineIndent>e)&&0!==s)k(t,"bad indentation of a sequence entry");else if(t.lineIndent<e)break}return!!r&&(t.tag=i,t.anchor=n,t.kind="sequence",t.result=o,!0)}function D(t,e,i){let n,o,r,s;const a=t.tag,c=t.anchor,l={},d=Object.create(null);let h=null,g=null,f=null,b=!1,_=!1;if(-1!==t.firstTabInLine)return!1;null!==t.anchor&&T(t,t.anchor,l);let m=t.input.charCodeAt(t.position);for(;0!==m;){b||-1===t.firstTabInLine||(t.position=t.firstTabInLine,k(t,"tab characters must not be used in indentation"));const v=t.input.charCodeAt(t.position+1),y=t.line;if(63!==m&&58!==m||!u(v)){if(o=t.line,r=t.lineStart,s=t.position,!q(t,i,2,!1,!0))break;if(t.line===y){for(m=t.input.charCodeAt(t.position);p(m);)m=t.input.charCodeAt(++t.position);if(58===m)m=t.input.charCodeAt(++t.position),u(m)||k(t,"a whitespace character is expected after the key-value separator within a block mapping"),b&&(B(t,l,d,h,g,null,o,r,s),h=g=f=null),_=!0,b=!1,n=!1,h=t.tag,g=t.result;else{if(!_)return t.tag=a,t.anchor=c,!0;k(t,"can not read an implicit mapping pair; a colon is missed")}}else{if(!_)return t.tag=a,t.anchor=c,!0;k(t,"can not read a block mapping entry; a multiline key may not be an implicit key")}}else 63===m?(b&&(B(t,l,d,h,g,null,o,r,s),h=g=f=null),_=!0,b=!0,n=!0):b?(b=!1,n=!0):k(t,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),t.position+=1,m=v;if((t.line===y||t.lineIndent>e)&&(b&&(o=t.line,r=t.lineStart,s=t.position),q(t,e,4,!0,n)&&(b?g=t.result:f=t.result),b||(B(t,l,d,h,g,f,o,r,s),h=g=f=null),P(t,!0,-1),m=t.input.charCodeAt(t.position)),(t.line===y||t.lineIndent>e)&&0!==m)k(t,"bad indentation of a mapping entry");else if(t.lineIndent<e)break}return b&&B(t,l,d,h,g,null,o,r,s),_&&(t.tag=a,t.anchor=c,t.kind="mapping",t.result=l),_}function U(t){let e,i,n=!1,r=!1,s=t.input.charCodeAt(t.position);if(33!==s)return!1;null!==t.tag&&k(t,"duplication of a tag property"),s=t.input.charCodeAt(++t.position),60===s?(n=!0,s=t.input.charCodeAt(++t.position)):33===s?(r=!0,e="!!",s=t.input.charCodeAt(++t.position)):e="!";let d=t.position;if(n){do{s=t.input.charCodeAt(++t.position)}while(0!==s&&62!==s);t.position<t.length?(i=t.input.slice(d,t.position),s=t.input.charCodeAt(++t.position)):k(t,"unexpected end of the stream within a verbatim tag")}else{for(;0!==s&&!u(s);)33===s&&(r?k(t,"tag suffix cannot contain exclamation marks"):(e=t.input.slice(d-1,t.position+1),c.test(e)||k(t,"named tag handle cannot contain such characters"),r=!0,d=t.position+1)),s=t.input.charCodeAt(++t.position);i=t.input.slice(d,t.position),a.test(i)&&k(t,"tag suffix cannot contain flow indicator characters")}i&&!l.test(i)&&k(t,"tag name cannot contain such characters: "+i);try{i=decodeURIComponent(i)}catch(e){k(t,"tag name is malformed: "+i)}return n?t.tag=i:o.call(t.tagMap,e)?t.tag=t.tagMap[e]+i:"!"===e?t.tag="!"+i:"!!"===e?t.tag="tag:yaml.org,2002:"+i:k(t,'undeclared tag handle "'+e+'"'),!0}function z(t){let e=t.input.charCodeAt(t.position);if(38!==e)return!1;null!==t.anchor&&k(t,"duplication of an anchor property"),e=t.input.charCodeAt(++t.position);const i=t.position;for(;0!==e&&!u(e)&&!g(e);)e=t.input.charCodeAt(++t.position);return t.position===i&&k(t,"name of an anchor node must contain at least one character"),t.anchor=t.input.slice(i,t.position),!0}function H(t,e,i,n){const r=S(t);return function(t){t.anchorMapTransactions.push(Object.create(null))}(t),I(t,e),t.tag=null,t.anchor=null,t.kind=null,t.result=null,D(t,i,n)&&"mapping"===t.kind?(function(t){const e=t.anchorMapTransactions.pop(),i=t.anchorMapTransactions;if(0===i.length)return;const n=i[i.length-1],r=Object.keys(e);for(let t=0,i=r.length;t<i;t+=1){const i=r[t];o.call(n,i)||(n[i]=e[i])}}(t),!0):(function(t){const e=t.anchorMapTransactions.pop(),i=Object.keys(e);for(let n=i.length-1;n>=0;n-=1){const o=e[i[n]];o.existed?t.anchorMap[i[n]]=o.value:delete t.anchorMap[i[n]]}}(t),I(t,r),!1)}function q(e,i,n,r,s){let a,c,l,d,m,y=1,C=!1,A=!1,$=null;e.depth>=e.maxDepth&&k(e,"nesting exceeded maxDepth ("+e.maxDepth+")"),e.depth+=1,null!==e.listener&&e.listener("open",e),e.tag=null,e.anchor=null,e.kind=null,e.result=null;const I=a=c=4===n||3===n;if(r&&P(e,!0,-1)&&(C=!0,e.lineIndent>i?y=1:e.lineIndent===i?y=0:e.lineIndent<i&&(y=-1)),1===y)for(;;){const t=e.input.charCodeAt(e.position),n=S(e);if(C&&(33===t&&null!==e.tag||38===t&&null!==e.anchor))break;if(!U(e)&&!z(e))break;null===$&&($=n),P(e,!0,-1)?(C=!0,c=I,e.lineIndent>i?y=1:e.lineIndent===i?y=0:e.lineIndent<i&&(y=-1)):c=!1}if(c&&(c=C||s),1===y||4===n)if(d=1===n||2===n?i:i+1,m=e.position-e.lineStart,1===y)if(c&&(F(e,m)||D(e,m,d))||function(t,e){let i,n,o,r=!0;const s=t.tag;let a;const c=t.anchor;let l,d,h,p;const g=Object.create(null);let f,b,_,m=t.input.charCodeAt(t.position);if(91===m)l=93,p=!1,a=[];else{if(123!==m)return!1;l=125,p=!0,a={}}for(null!==t.anchor&&T(t,t.anchor,a),m=t.input.charCodeAt(++t.position);0!==m;){if(P(t,!0,e),m=t.input.charCodeAt(t.position),m===l)return t.position++,t.tag=s,t.anchor=c,t.kind=p?"mapping":"sequence",t.result=a,!0;r?44===m&&k(t,"expected the node content, but found ','"):k(t,"missed comma between flow collection entries"),b=f=_=null,d=h=!1,63===m&&u(t.input.charCodeAt(t.position+1))&&(d=h=!0,t.position++,P(t,!0,e)),i=t.line,n=t.lineStart,o=t.position,q(t,e,1,!1,!0),b=t.tag,f=t.result,P(t,!0,e),m=t.input.charCodeAt(t.position),!h&&t.line!==i||58!==m||(d=!0,m=t.input.charCodeAt(++t.position),P(t,!0,e),q(t,e,1,!1,!0),_=t.result),p?B(t,a,g,b,f,_,i,n,o):d?a.push(B(t,null,g,b,f,_,i,n,o)):a.push(f),P(t,!0,e),m=t.input.charCodeAt(t.position),44===m?(r=!0,m=t.input.charCodeAt(++t.position)):r=!1}k(t,"unexpected end of the stream within a flow collection")}(e,d))A=!0;else{const i=e.input.charCodeAt(e.position);null!==$&&I&&!c&&124!==i&&62!==i&&H(e,$,$.position-$.lineStart,d)||a&&function(e,i){let n,o,r=1,s=!1,a=!1,c=i,l=0,d=!1,u=e.input.charCodeAt(e.position);if(124===u)n=!1;else{if(62!==u)return!1;n=!0}for(e.kind="scalar",e.result="";0!==u;)if(u=e.input.charCodeAt(++e.position),43===u||45===u)1===r?r=43===u?3:2:k(e,"repeat of a chomping mode identifier");else{if(!((o=_(u))>=0))break;0===o?k(e,"bad explicit indentation width of a block scalar; it cannot be less than one"):a?k(e,"repeat of an indentation width identifier"):(c=i+o-1,a=!0)}if(p(u)){do{u=e.input.charCodeAt(++e.position)}while(p(u));if(35===u)do{u=e.input.charCodeAt(++e.position)}while(!h(u)&&0!==u)}for(;0!==u;){for(R(e),e.lineIndent=0,u=e.input.charCodeAt(e.position);(!a||e.lineIndent<c)&&32===u;)e.lineIndent++,u=e.input.charCodeAt(++e.position);if(!a&&e.lineIndent>c&&(c=e.lineIndent),h(u)){l++;continue}if(a||0!==c||k(e,"missing indentation for block scalar"),e.lineIndent<c){3===r?e.result+=t.repeat("\n",s?1+l:l):1===r&&s&&(e.result+="\n");break}n?p(u)?(d=!0,e.result+=t.repeat("\n",s?1+l:l)):d?(d=!1,e.result+=t.repeat("\n",l+1)):0===l?s&&(e.result+=" "):e.result+=t.repeat("\n",l):e.result+=t.repeat("\n",s?1+l:l),s=!0,a=!0,l=0;const i=e.position;for(;!h(u)&&0!==u;)u=e.input.charCodeAt(++e.position);O(e,i,e.position,!1)}return!0}(e,d)||function(t,e){let i,n,o=t.input.charCodeAt(t.position);if(39!==o)return!1;for(t.kind="scalar",t.result="",t.position++,i=n=t.position;0!==(o=t.input.charCodeAt(t.position));)if(39===o){if(O(t,i,t.position,!0),o=t.input.charCodeAt(++t.position),39!==o)return!0;i=t.position,t.position++,n=t.position}else h(o)?(O(t,i,n,!0),j(t,P(t,!1,e)),i=n=t.position):t.position===t.lineStart&&N(t)?k(t,"unexpected end of the document within a single quoted scalar"):(t.position++,p(o)||(n=t.position));k(t,"unexpected end of the stream within a single quoted scalar")}(e,d)||function(t,e){let i,n,o,r=t.input.charCodeAt(t.position);if(34!==r)return!1;for(t.kind="scalar",t.result="",t.position++,i=n=t.position;0!==(r=t.input.charCodeAt(t.position));){if(34===r)return O(t,i,t.position,!0),t.position++,!0;if(92===r){if(O(t,i,t.position,!0),r=t.input.charCodeAt(++t.position),h(r))P(t,!1,e);else if(r<256&&w[r])t.result+=x[r],t.position++;else if((o=b(r))>0){let e=o,i=0;for(;e>0;e--)r=t.input.charCodeAt(++t.position),(o=f(r))>=0?i=(i<<4)+o:k(t,"expected hexadecimal character");t.result+=v(i),t.position++}else k(t,"unknown escape sequence");i=n=t.position}else h(r)?(O(t,i,n,!0),j(t,P(t,!1,e)),i=n=t.position):t.position===t.lineStart&&N(t)?k(t,"unexpected end of the document within a double quoted scalar"):(t.position++,p(r)||(n=t.position))}k(t,"unexpected end of the stream within a double quoted scalar")}(e,d)?A=!0:!function(t){let e=t.input.charCodeAt(t.position);if(42!==e)return!1;e=t.input.charCodeAt(++t.position);const i=t.position;for(;0!==e&&!u(e)&&!g(e);)e=t.input.charCodeAt(++t.position);t.position===i&&k(t,"name of an alias node must contain at least one character");const n=t.input.slice(i,t.position);return o.call(t.anchorMap,n)||k(t,'unidentified alias "'+n+'"'),t.result=t.anchorMap[n],P(t,!0,-1),!0}(e)?function(t,e,i){let n,o,r,s,a,c;const l=t.kind,d=t.result;let f=t.input.charCodeAt(t.position);if(u(f)||g(f)||35===f||38===f||42===f||33===f||124===f||62===f||39===f||34===f||37===f||64===f||96===f)return!1;if(63===f||45===f){const e=t.input.charCodeAt(t.position+1);if(u(e)||i&&g(e))return!1}for(t.kind="scalar",t.result="",n=o=t.position,r=!1;0!==f;){if(58===f){const e=t.input.charCodeAt(t.position+1);if(u(e)||i&&g(e))break}else if(35===f){if(u(t.input.charCodeAt(t.position-1)))break}else{if(t.position===t.lineStart&&N(t)||i&&g(f))break;if(h(f)){if(s=t.line,a=t.lineStart,c=t.lineIndent,P(t,!1,-1),t.lineIndent>=e){r=!0,f=t.input.charCodeAt(t.position);continue}t.position=o,t.line=s,t.lineStart=a,t.lineIndent=c;break}}r&&(O(t,n,o,!1),j(t,t.line-s),n=o=t.position,r=!1),p(f)||(o=t.position+1),f=t.input.charCodeAt(++t.position)}return O(t,n,o,!1),!!t.result||(t.kind=l,t.result=d,!1)}(e,d,1===n)&&(A=!0,null===e.tag&&(e.tag="?")):(A=!0,null===e.tag&&null===e.anchor||k(e,"alias node should not have any properties")),null!==e.anchor&&T(e,e.anchor,e.result)}else 0===y&&(A=c&&F(e,m));if(null===e.tag)null!==e.anchor&&T(e,e.anchor,e.result);else if("?"===e.tag){null!==e.result&&"scalar"!==e.kind&&k(e,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+e.kind+'"');for(let t=0,i=e.implicitTypes.length;t<i;t+=1)if(l=e.implicitTypes[t],l.resolve(e.result)){e.result=l.construct(e.result),e.tag=l.tag,null!==e.anchor&&T(e,e.anchor,e.result);break}}else if("!"!==e.tag){if(o.call(e.typeMap[e.kind||"fallback"],e.tag))l=e.typeMap[e.kind||"fallback"][e.tag];else{l=null;const t=e.typeMap.multi[e.kind||"fallback"];for(let i=0,n=t.length;i<n;i+=1)if(e.tag.slice(0,t[i].tag.length)===t[i].tag){l=t[i];break}}l||k(e,"unknown tag !<"+e.tag+">"),null!==e.result&&l.kind!==e.kind&&k(e,"unacceptable node kind for !<"+e.tag+'> tag; it should be "'+l.kind+'", not "'+e.kind+'"'),l.resolve(e.result,e.tag)?(e.result=l.construct(e.result,e.tag),null!==e.anchor&&T(e,e.anchor,e.result)):k(e,"cannot resolve a node with !<"+e.tag+"> explicit tag")}return null!==e.listener&&e.listener("close",e),e.depth-=1,null!==e.tag||null!==e.anchor||A}function V(t){const e=t.position;let i,n=!1;for(t.version=null,t.checkLineBreaks=t.legacy,t.tagMap=Object.create(null),t.anchorMap=Object.create(null);0!==(i=t.input.charCodeAt(t.position))&&(P(t,!0,-1),i=t.input.charCodeAt(t.position),!(t.lineIndent>0||37!==i));){n=!0,i=t.input.charCodeAt(++t.position);let e=t.position;for(;0!==i&&!u(i);)i=t.input.charCodeAt(++t.position);const r=t.input.slice(e,t.position),s=[];for(r.length<1&&k(t,"directive name must not be less than one character in length");0!==i;){for(;p(i);)i=t.input.charCodeAt(++t.position);if(35===i){do{i=t.input.charCodeAt(++t.position)}while(0!==i&&!h(i));break}if(h(i))break;for(e=t.position;0!==i&&!u(i);)i=t.input.charCodeAt(++t.position);s.push(t.input.slice(e,t.position))}0!==i&&R(t),o.call(E,r)?E[r](t,r,s):$(t,'unknown document directive "'+r+'"')}P(t,!0,-1),0===t.lineIndent&&45===t.input.charCodeAt(t.position)&&45===t.input.charCodeAt(t.position+1)&&45===t.input.charCodeAt(t.position+2)?(t.position+=3,P(t,!0,-1)):n&&k(t,"directives end mark is expected"),q(t,t.lineIndent-1,4,!1,!0),P(t,!0,-1),t.checkLineBreaks&&s.test(t.input.slice(e,t.position))&&$(t,"non-ASCII line breaks are interpreted as content"),t.documents.push(t.result),t.position===t.lineStart&&N(t)?46===t.input.charCodeAt(t.position)&&(t.position+=3,P(t,!0,-1)):t.position<t.length-1&&k(t,"end of the stream or a document separator is expected")}function Y(t,e){e=e||{},0!==(t=String(t)).length&&(10!==t.charCodeAt(t.length-1)&&13!==t.charCodeAt(t.length-1)&&(t+="\n"),65279===t.charCodeAt(0)&&(t=t.slice(1)));const i=new C(t,e),n=t.indexOf("\0");for(-1!==n&&(i.position=n,k(i,"null byte is not allowed in input")),i.input+="\0";32===i.input.charCodeAt(i.position);)i.lineIndent+=1,i.position+=1;for(;i.position<i.length-1;)V(i);return i.documents}return he.loadAll=function(t,e,i){null!==e&&"object"==typeof e&&void 0===i&&(i=e,e=null);const n=Y(t,i);if("function"!=typeof e)return n;for(let t=0,i=n.length;t<i;t+=1)e(n[t])},he.load=function(t,i){const n=Y(t,i);if(0!==n.length){if(1===n.length)return n[0];throw new e("expected a single document in the stream, but found more")}},he}var Re,Pe,Ne={};function je(){if(Re)return Ne;Re=1;const t=ue(),e=ge(),i=Le(),n=Object.prototype.toString,o=Object.prototype.hasOwnProperty,r=65279,s={0:"\\0",7:"\\a",8:"\\b",9:"\\t",10:"\\n",11:"\\v",12:"\\f",13:"\\r",27:"\\e",34:'\\"',92:"\\\\",133:"\\N",160:"\\_",8232:"\\L",8233:"\\P"},a=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],c=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function l(i){let n,o;const r=i.toString(16).toUpperCase();if(i<=255)n="x",o=2;else if(i<=65535)n="u",o=4;else{if(!(i<=4294967295))throw new e("code point within a string may not be greater than 0xFFFFFFFF");n="U",o=8}return"\\"+n+t.repeat("0",o-r.length)+r}function d(e){this.schema=e.schema||i,this.indent=Math.max(1,e.indent||2),this.noArrayIndent=e.noArrayIndent||!1,this.skipInvalid=e.skipInvalid||!1,this.flowLevel=t.isNothing(e.flowLevel)?-1:e.flowLevel,this.styleMap=function(t,e){if(null===e)return{};const i={},n=Object.keys(e);for(let r=0,s=n.length;r<s;r+=1){let s=n[r],a=String(e[s]);"!!"===s.slice(0,2)&&(s="tag:yaml.org,2002:"+s.slice(2));const c=t.compiledTypeMap.fallback[s];c&&o.call(c.styleAliases,a)&&(a=c.styleAliases[a]),i[s]=a}return i}(this.schema,e.styles||null),this.sortKeys=e.sortKeys||!1,this.lineWidth=e.lineWidth||80,this.noRefs=e.noRefs||!1,this.noCompatMode=e.noCompatMode||!1,this.condenseFlow=e.condenseFlow||!1,this.quotingType='"'===e.quotingType?2:1,this.forceQuotes=e.forceQuotes||!1,this.replacer="function"==typeof e.replacer?e.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function h(e,i){const n=t.repeat(" ",i);let o=0,r="";const s=e.length;for(;o<s;){let t;const i=e.indexOf("\n",o);-1===i?(t=e.slice(o),o=s):(t=e.slice(o,i+1),o=i+1),t.length&&"\n"!==t&&(r+=n),r+=t}return r}function p(e,i){return"\n"+t.repeat(" ",e.indent*i)}function u(t){return 32===t||9===t}function g(t){return t>=32&&t<=126||t>=161&&t<=55295&&8232!==t&&8233!==t||t>=57344&&t<=65533&&t!==r||t>=65536&&t<=1114111}function f(t){return g(t)&&t!==r&&13!==t&&10!==t}function b(t,e,i){const n=f(t),o=n&&!u(t);return(i?n:n&&44!==t&&91!==t&&93!==t&&123!==t&&125!==t)&&35!==t&&!(58===e&&!o)||f(e)&&!u(e)&&35===t||58===e&&o}function _(t,e){const i=t.charCodeAt(e);let n;return i>=55296&&i<=56319&&e+1<t.length&&(n=t.charCodeAt(e+1),n>=56320&&n<=57343)?1024*(i-55296)+n-56320+65536:i}function m(t){return/^\n* /.test(t)}function v(t,e,i,n,o,s,a,c){let l,d=0,h=null,p=!1,f=!1;const v=-1!==n;let y=-1,w=function(t){return g(t)&&t!==r&&!u(t)&&45!==t&&63!==t&&58!==t&&44!==t&&91!==t&&93!==t&&123!==t&&125!==t&&35!==t&&38!==t&&42!==t&&33!==t&&124!==t&&61!==t&&62!==t&&39!==t&&34!==t&&37!==t&&64!==t&&96!==t}(_(t,0))&&function(t){return!u(t)&&58!==t}(_(t,t.length-1));if(e||a)for(l=0;l<t.length;d>=65536?l+=2:l++){if(d=_(t,l),!g(d))return 5;w=w&&b(d,h,c),h=d}else{for(l=0;l<t.length;d>=65536?l+=2:l++){if(d=_(t,l),10===d)p=!0,v&&(f=f||l-y-1>n&&" "!==t[y+1],y=l);else if(!g(d))return 5;w=w&&b(d,h,c),h=d}f=f||v&&l-y-1>n&&" "!==t[y+1]}return p||f?i>9&&m(t)?5:a?2===s?5:2:f?4:3:!w||a||o(t)?2===s?5:2:1}function y(t,i,n,o,r){t.dump=function(){if(0===i.length)return 2===t.quotingType?'""':"''";if(!t.noCompatMode&&(-1!==a.indexOf(i)||c.test(i)))return 2===t.quotingType?'"'+i+'"':"'"+i+"'";const d=t.indent*Math.max(1,n),p=-1===t.lineWidth?-1:Math.max(Math.min(t.lineWidth,40),t.lineWidth-d),u=o||t.flowLevel>-1&&n>=t.flowLevel;switch(v(i,u,t.indent,p,function(e){return function(t,e){for(let i=0,n=t.implicitTypes.length;i<n;i+=1)if(t.implicitTypes[i].resolve(e))return!0;return!1}(t,e)},t.quotingType,t.forceQuotes&&!o,r)){case 1:return i;case 2:return"'"+i.replace(/'/g,"''")+"'";case 3:return"|"+w(i,t.indent)+x(h(i,d));case 4:return">"+w(i,t.indent)+x(h(function(t,e){const i=/(\n+)([^\n]*)/g;let n,o,r=function(){let n=t.indexOf("\n");return n=-1!==n?n:t.length,i.lastIndex=n,C(t.slice(0,n),e)}(),s="\n"===t[0]||" "===t[0];for(;o=i.exec(t);){const t=o[1],i=o[2];n=" "===i[0],r+=t+(s||n||""===i?"":"\n")+C(i,e),s=n}return r}(i,p),d));case 5:return'"'+function(t){let e="",i=0;for(let n=0;n<t.length;i>=65536?n+=2:n++){i=_(t,n);const o=s[i];!o&&g(i)?(e+=t[n],i>=65536&&(e+=t[n+1])):e+=o||l(i)}return e}(i)+'"';default:throw new e("impossible error: invalid scalar style")}}()}function w(t,e){const i=m(t)?String(e):"",n="\n"===t[t.length-1];return i+(n&&("\n"===t[t.length-2]||"\n"===t)?"+":n?"":"-")+"\n"}function x(t){return"\n"===t[t.length-1]?t.slice(0,-1):t}function C(t,e){if(""===t||" "===t[0])return t;const i=/ [^ ]/g;let n,o,r=0,s=0,a=0,c="";for(;n=i.exec(t);)a=n.index,a-r>e&&(o=s>r?s:a,c+="\n"+t.slice(r,o),r=o+1),s=a;return c+="\n",t.length-r>e&&s>r?c+=t.slice(r,s)+"\n"+t.slice(s+1):c+=t.slice(r),c.slice(1)}function A(t,e,i,n){let o="";const r=t.tag;for(let r=0,s=i.length;r<s;r+=1){let s=i[r];t.replacer&&(s=t.replacer.call(i,String(r),s)),($(t,e+1,s,!0,!0,!1,!0)||void 0===s&&$(t,e+1,null,!0,!0,!1,!0))&&(n&&""===o||(o+=p(t,e)),t.dump&&10===t.dump.charCodeAt(0)?o+="-":o+="- ",o+=t.dump)}t.tag=r,t.dump=o||"[]"}function k(t,i,r){const s=r?t.explicitTypes:t.implicitTypes;for(let a=0,c=s.length;a<c;a+=1){const c=s[a];if((c.instanceOf||c.predicate)&&(!c.instanceOf||"object"==typeof i&&i instanceof c.instanceOf)&&(!c.predicate||c.predicate(i))){if(r?c.multi&&c.representName?t.tag=c.representName(i):t.tag=c.tag:t.tag="?",c.represent){const r=t.styleMap[c.tag]||c.defaultStyle;let s;if("[object Function]"===n.call(c.represent))s=c.represent(i,r);else{if(!o.call(c.represent,r))throw new e("!<"+c.tag+'> tag resolver accepts not "'+r+'" style');s=c.represent[r](i,r)}t.dump=s}return!0}}return!1}function $(t,i,o,r,s,a,c){t.tag=null,t.dump=o,k(t,o,!1)||k(t,o,!0);const l=n.call(t.dump),d=r;r&&(r=t.flowLevel<0||t.flowLevel>i);const h="[object Object]"===l||"[object Array]"===l;let u,g;if(h&&(u=t.duplicates.indexOf(o),g=-1!==u),(null!==t.tag&&"?"!==t.tag||g||2!==t.indent&&i>0)&&(s=!1),g&&t.usedDuplicates[u])t.dump="*ref_"+u;else{if(h&&g&&!t.usedDuplicates[u]&&(t.usedDuplicates[u]=!0),"[object Object]"===l)r&&0!==Object.keys(t.dump).length?(!function(t,i,n,o){let r="";const s=t.tag,a=Object.keys(n);if(!0===t.sortKeys)a.sort();else if("function"==typeof t.sortKeys)a.sort(t.sortKeys);else if(t.sortKeys)throw new e("sortKeys must be a boolean or a function");for(let e=0,s=a.length;e<s;e+=1){let s="";o&&""===r||(s+=p(t,i));const c=a[e];let l=n[c];if(t.replacer&&(l=t.replacer.call(n,c,l)),!$(t,i+1,c,!0,!0,!0))continue;const d=null!==t.tag&&"?"!==t.tag||t.dump&&t.dump.length>1024;d&&(t.dump&&10===t.dump.charCodeAt(0)?s+="?":s+="? "),s+=t.dump,d&&(s+=p(t,i)),$(t,i+1,l,!0,d)&&(t.dump&&10===t.dump.charCodeAt(0)?s+=":":s+=": ",s+=t.dump,r+=s)}t.tag=s,t.dump=r||"{}"}(t,i,t.dump,s),g&&(t.dump="&ref_"+u+t.dump)):(!function(t,e,i){let n="";const o=t.tag,r=Object.keys(i);for(let o=0,s=r.length;o<s;o+=1){let s="";""!==n&&(s+=", "),t.condenseFlow&&(s+='"');const a=r[o];let c=i[a];t.replacer&&(c=t.replacer.call(i,a,c)),$(t,e,a,!1,!1)&&(t.dump.length>1024&&(s+="? "),s+=t.dump+(t.condenseFlow?'"':"")+":"+(t.condenseFlow?"":" "),$(t,e,c,!1,!1)&&(s+=t.dump,n+=s))}t.tag=o,t.dump="{"+n+"}"}(t,i,t.dump),g&&(t.dump="&ref_"+u+" "+t.dump));else if("[object Array]"===l)r&&0!==t.dump.length?(t.noArrayIndent&&!c&&i>0?A(t,i-1,t.dump,s):A(t,i,t.dump,s),g&&(t.dump="&ref_"+u+t.dump)):(!function(t,e,i){let n="";const o=t.tag;for(let o=0,r=i.length;o<r;o+=1){let r=i[o];t.replacer&&(r=t.replacer.call(i,String(o),r)),($(t,e,r,!1,!1)||void 0===r&&$(t,e,null,!1,!1))&&(""!==n&&(n+=","+(t.condenseFlow?"":" ")),n+=t.dump)}t.tag=o,t.dump="["+n+"]"}(t,i,t.dump),g&&(t.dump="&ref_"+u+" "+t.dump));else{if("[object String]"!==l){if("[object Undefined]"===l)return!1;if(t.skipInvalid)return!1;throw new e("unacceptable kind of an object to dump "+l)}"?"!==t.tag&&y(t,t.dump,i,a,d)}if(null!==t.tag&&"?"!==t.tag){let e=encodeURI("!"===t.tag[0]?t.tag.slice(1):t.tag).replace(/!/g,"%21");e="!"===t.tag[0]?"!"+e:"tag:yaml.org,2002:"===e.slice(0,18)?"!!"+e.slice(18):"!<"+e+">",t.dump=e+" "+t.dump}}return!0}function T(t,e){const i=[],n=[];S(t,i,n);const o=n.length;for(let t=0;t<o;t+=1)e.duplicates.push(i[n[t]]);e.usedDuplicates=new Array(o)}function S(t,e,i){if(null!==t&&"object"==typeof t){const n=e.indexOf(t);if(-1!==n)-1===i.indexOf(n)&&i.push(n);else if(e.push(t),Array.isArray(t))for(let n=0,o=t.length;n<o;n+=1)S(t[n],e,i);else{const n=Object.keys(t);for(let o=0,r=n.length;o<r;o+=1)S(t[n[o]],e,i)}}}return Ne.dump=function(t,e){const i=new d(e=e||{});i.noRefs||T(t,i);let n=t;return i.replacer&&(n=i.replacer.call({"":n},"",n)),$(i,0,n,!0,!0)?i.dump+"\n":""},Ne}const Fe=vt(function(){if(Pe)return de;Pe=1;const t=Be(),e=je();function i(t,e){return function(){throw new Error("Function yaml."+t+" is removed in js-yaml 4. Use yaml."+e+" instead, which is now safe by default.")}}return de.Type=fe(),de.Schema=be(),de.FAILSAFE_SCHEMA=ye(),de.JSON_SCHEMA=ke(),de.CORE_SCHEMA=$e(),de.DEFAULT_SCHEMA=Le(),de.load=t.load,de.loadAll=t.loadAll,de.dump=e.dump,de.YAMLException=ge(),de.types={binary:Ie(),float:Ae(),map:ve(),null:we(),pairs:Oe(),set:Me(),timestamp:Te(),bool:xe(),int:Ce(),merge:Se(),omap:Ee(),seq:me(),str:_e()},de.safeLoad=i("safeLoad","load"),de.safeLoadAll=i("safeLoadAll","loadAll"),de.safeDump=i("safeDump","dump"),de}()),{Type:De,Schema:Ue,FAILSAFE_SCHEMA:ze,JSON_SCHEMA:He,CORE_SCHEMA:qe,DEFAULT_SCHEMA:Ve,load:Ye,loadAll:Ke,dump:We,YAMLException:Xe,types:Ge,safeLoad:Ze,safeLoadAll:Je,safeDump:Qe}=Fe,ti=[{type:"tile",name:"Tile",description:"Show an entity as a compact tile.",config:{type:"tile",entity:""}},{type:"entities",name:"Entities",description:"Show a list of entities.",config:{type:"entities",entities:[]}},{type:"markdown",name:"Markdown",description:"Render Markdown text.",config:{type:"markdown",content:"## New card"}},{type:"button",name:"Button",description:"Show a tappable entity button.",config:{type:"button",entity:""}},{type:"entity",name:"Entity",description:"Show the state of one entity.",config:{type:"entity",entity:""}},{type:"gauge",name:"Gauge",description:"Show a numeric entity as a gauge.",config:{type:"gauge",entity:""}},{type:"history-graph",name:"History Graph",description:"Show entity history over time.",config:{type:"history-graph",entities:[]}},{type:"statistics-graph",name:"Statistics Graph",description:"Show long-term statistics.",config:{type:"statistics-graph",entities:[]}},{type:"media-control",name:"Media Control",description:"Control a media player.",config:{type:"media-control",entity:""}},{type:"picture",name:"Picture",description:"Show an image.",config:{type:"picture",image:""}},{type:"picture-entity",name:"Picture Entity",description:"Show an entity with an image.",config:{type:"picture-entity",entity:""}},{type:"picture-elements",name:"Picture Elements",description:"Place elements over an image.",config:{type:"picture-elements",image:"",elements:[]}},{type:"horizontal-stack",name:"Horizontal Stack",description:"Stack cards side by side.",config:{type:"horizontal-stack",cards:[]}},{type:"vertical-stack",name:"Vertical Stack",description:"Stack cards vertically.",config:{type:"vertical-stack",cards:[]}},{type:"grid",name:"Grid",description:"Arrange cards in a grid.",config:{type:"grid",columns:2,square:!1,cards:[]}},{type:"conditional",name:"Conditional",description:"Show a card only when conditions match.",config:{type:"conditional",conditions:[],card:{type:"markdown",content:"Conditional card"}}},{type:"custom",name:"Manual / Custom YAML",description:"Start with a YAML-friendly custom card placeholder.",config:{type:"custom:"}}];let ei=class extends at{constructor(){super(...arguments),this._openCardPickers=[],this._openCardEditors=[],this._cardPickerFilter="",this._initialized=!1}setConfig(t){this._config=t,this._initialized=!0}_valueChanged(t){this._config=t,mt(this,"config-changed",{config:t},{bubbles:!0,composed:!0})}_toggleHideInactive(t){if(!this._config)return;const e=t.target;this._valueChanged({...this._config,hide_inactive_tab_titles:e.checked})}_toggleEnableSwipe(t){if(!this._config)return;const e=t.target;this._valueChanged({...this._config,enable_swipe:e.checked})}_toggleSwipeAnimation(t){if(!this._config)return;const e=t.target;this._valueChanged({...this._config,swipe_animation:e.checked})}_toggleTabClickAnimation(t){if(!this._config)return;const e=t.target;this._valueChanged({...this._config,tab_click_animation:e.checked})}_toggleOption(t,e){if(!this._config)return;const i=t.target;this._valueChanged({...this._config,[e]:i.checked})}_toggleHaptic(t){if(!this._config)return;const e=t.target;this._valueChanged({...this._config,haptic_feedback:e.checked})}_handleSelectChange(t,e){if(!this._config)return;const i=t.target;this._valueChanged({...this._config,[e]:i.value})}_handleConfigInput(t,e){if(!this._config)return;const i=t.target;this._valueChanged({...this._config,[e]:i.value})}_renderConfigInput(t,e,i=""){return H`
      <ha-input
        .label=${e}
        .value=${String(this._config?.[t]??"")}
        .name=${String(t)}
        .placeholder=${i}
        @input=${e=>this._handleConfigInput(e,t)}
      ></ha-input>
    `}_isMultiCardTab(t){return"cards"in t&&Array.isArray(t.cards)}_getTabCard(t){return"cards"in t&&Array.isArray(t.cards)?{type:"grid",columns:1,square:!1,cards:t.cards}:t.card}_handleTabChange(t,e){if(!this._config)return;const i=t.target,n=[...this._config.tabs];let o;const r=t.detail?.value??i.value,s=i.name;if("card"===s)try{const t=r.split("\n").map(t=>`  ${t}`).join("\n");o=Ye(t),null!==o&&"object"==typeof o||(o={type:""})}catch(t){o=r}else o=r;n[e]={...n[e],[s]:o},this._valueChanged({...this._config,tabs:n})}_addTab(){if(!this._config)return;const t=[...this._config.tabs||[],{title:"New Tab",icon:"mdi:new-box",card:{type:"markdown",content:"## New Tab Content"}}];this._valueChanged({...this._config,tabs:t})}_removeTab(t){if(!this._config)return;const e=this._config.tabs.filter((e,i)=>i!==t);this._valueChanged({...this._config,tabs:e})}_getTabCards(t){return"cards"in t&&Array.isArray(t.cards)?[...t.cards]:t.card?[t.card]:[]}_getBadgeTemplates(t){return Array.isArray(t.badge_templates)&&t.badge_templates.length>0?t.badge_templates:t.badge?[t.badge]:[]}_setBadgeConfig(t,e){if(!this._config)return;const i=[...this._config.tabs],n=this._getBadgeTemplates(i[t]),o={...i[t],badge_templates:e.badge_templates??n,badge_display:e.badge_display??i[t].badge_display,badge:void 0};delete o.badge,o.badge_templates?.length||delete o.badge_templates,o.badge_display||delete o.badge_display,i[t]=o,this._valueChanged({...this._config,tabs:i})}_handleBadgeTemplateChange(t,e,i){const n=t.target,o=[...this._getBadgeTemplates(this._config.tabs[e])];o[i]=n.value,this._setBadgeConfig(e,{badge_templates:o})}_addBadgeTemplate(t){const e=[...this._getBadgeTemplates(this._config.tabs[t]),""];this._setBadgeConfig(t,{badge_templates:e})}_removeBadgeTemplate(t,e){const i=this._getBadgeTemplates(this._config.tabs[t]).filter((t,i)=>i!==e);this._setBadgeConfig(t,{badge_templates:i})}_handleActiveTapActionChange(t,e){if(!this._config)return;const i=t.detail?.value,n=[...this._config.tabs],o={...n[e]};i&&"object"==typeof i&&Object.keys(i).length>0?o.active_tap_action=i:delete o.active_tap_action,n[e]=o,this._valueChanged({...this._config,tabs:n})}_handleBadgeDisplayChange(t,e){const i=t.target;this._setBadgeConfig(e,{badge_display:i.value})}_setTabCards(t,e){if(!this._config)return;const i=[...this._config.tabs],n=i[t];if(e.length<=1){const o={...n,card:e[0]??{type:"markdown",content:"New card content"},cards:void 0};delete o.cards,i[t]=o}else{const o={...n,cards:e,card:void 0};delete o.card,i[t]=o}this._valueChanged({...this._config,tabs:i})}_cardEditorKey(t,e){return`${t}:${e}`}_removeCard(t,e){if(!this._config)return;const i=this._config.tabs[t],n=this._getTabCards(i);n.length<=1||(n.splice(e,1),this._setTabCards(t,n))}_moveCard(t,e,i){if(!this._config)return;const n=this._config.tabs[t],o=this._getTabCards(n),r="up"===i?e-1:e+1;r>=0&&r<o.length&&([o[e],o[r]]=[o[r],o[e]],this._setTabCards(t,o))}_toggleCardEditor(t,e){const i=this._cardEditorKey(t,e);this._openCardEditors=this._openCardEditors.includes(i)?this._openCardEditors.filter(t=>t!==i):[i]}_handleInlineCardChanged(t,e,i){if(!this._config)return;t.stopPropagation();const n=t.detail?.config;if(!n||"object"!=typeof n)return;const o=this._getTabCards(this._config.tabs[e]);o[i]=n,this._setTabCards(e,o)}_cardPickerOptions(){const t=(window.customCards||[]).filter(t=>t.type&&"simple-tabs"!==t.type).map(t=>({type:`custom:${t.type}`,name:t.name||t.type,description:t.description||`Custom card: ${t.type}`,config:{type:`custom:${t.type}`},custom:!0}));return[...ti,...t].sort((t,e)=>t.name.localeCompare(e.name))}_filteredCardPickerOptions(){const t=this._cardPickerFilter.trim().toLowerCase(),e=this._cardPickerOptions();return t?e.filter(e=>e.name.toLowerCase().includes(t)||e.type.toLowerCase().includes(t)||e.description.toLowerCase().includes(t)):e}_handleCardPickerFilter(t){this._cardPickerFilter=t.target.value}_addPickedCard(t,e){if(!this._config)return;const i=this._getTabCards(this._config.tabs[t]);i.push(JSON.parse(JSON.stringify(e))),this._setTabCards(t,i),this._openCardPickers=this._openCardPickers.filter(e=>e!==t),this._openCardEditors=[this._cardEditorKey(t,i.length-1)],this._cardPickerFilter=""}_cardTypeLabel(t){const e=(t.type||"Unknown").replace(/^custom:/,"").replace(/-/g," ");return e.charAt(0).toUpperCase()+e.slice(1)}_toggleCardPicker(t){const e=this._openCardPickers.includes(t);this._openCardPickers=e?this._openCardPickers.filter(e=>e!==t):[t],e&&(this._cardPickerFilter="")}_moveTab(t,e){if(!this._config)return;const i=[...this._config.tabs],[n]=i.splice(t,1),o="up"===e?t-1:t+1;i.splice(o,0,n),this._valueChanged({...this._config,tabs:i})}render(){return this.hass&&this._config?H`
      <div class="card-config">
        <div class="global-options">
          <ha-expansion-panel .expanded=${!0}>
            <div slot="header" class="panel-header">General</div>
            <div class="panel-body">
              <div class="setting-row">
                <span>Hide titles on inactive tabs</span>
                <ha-switch
                  .checked=${this._config.hide_inactive_tab_titles||!1}
                  @change=${this._toggleHideInactive}
                ></ha-switch>
              </div>
              <div class="two-column-grid">
                <div class="select-group compact-group">
                  <label class="select-label">Tab Position</label>
                  <select
                    class="ha-like-select"
                    .value=${this._config.tab_position||"top"}
                    @change=${t=>this._handleSelectChange(t,"tab_position")}
                  >
                    <option value="top">Top</option>
                    <option value="bottom">Bottom</option>
                  </select>
                </div>
                <div class="select-group compact-group">
                  <label class="select-label">Tab Alignment</label>
                  <select
                    class="ha-like-select"
                    .value=${(this._config.tabs_alignment??this._config.alignment)||"center"}
                    @change=${t=>this._handleSelectChange(t,"tabs_alignment")}
                  >
                    <option value="start">Start (Left)</option>
                    <option value="center">Center</option>
                    <option value="end">End (Right)</option>
                  </select>
                </div>
              </div>
              <div class="setting-row">
                <span>Keep active tab at the alignment position</span>
                <ha-switch
                  .checked=${this._config.align_active_tab||!1}
                  @change=${t=>this._toggleOption(t,"align_active_tab")}
                ></ha-switch>
              </div>
              <div class="select-group compact-group">
                <label class="select-label">Remember last tab</label>
                <select
                  class="ha-like-select"
                  .value=${String(this._config.remember_tab||"false")}
                  @change=${t=>this._handleSelectChange(t,"remember_tab")}
                >
                  <option value="false">Off</option>
                  <option value="true">On</option>
                  <option value="per_device">Per Device</option>
                </select>
              </div>
            </div>
          </ha-expansion-panel>

          <ha-expansion-panel>
            <div slot="header" class="panel-header">Interactions</div>
            <div class="panel-body">
              <div class="setting-row">
                <span>Enable swipe gestures</span>
                <ha-switch
                  .checked=${this._config.enable_swipe??!0}
                  @change=${this._toggleEnableSwipe}
                ></ha-switch>
              </div>
              <div class="setting-row">
                <span>Animate swipe gestures</span>
                <ha-switch
                  .checked=${this._config.swipe_animation??!0}
                  @change=${this._toggleSwipeAnimation}
                ></ha-switch>
              </div>
              <div class="setting-row">
                <span>Animate tab clicks</span>
                <ha-switch
                  .checked=${this._config.tab_click_animation??this._config.swipe_animation??!0}
                  @change=${this._toggleTabClickAnimation}
                ></ha-switch>
              </div>
              <div class="setting-row">
                <span>Haptic feedback</span>
                <ha-switch
                  .checked=${this._config.haptic_feedback||!1}
                  @change=${this._toggleHaptic}
                ></ha-switch>
              </div>
            </div>
          </ha-expansion-panel>

          <ha-expansion-panel>
            <div slot="header" class="panel-header">Card Shell</div>
            <div class="panel-body">
              <div class="config-grid">
                ${this._renderConfigInput("card_background","Card Background","transparent")}
                ${this._renderConfigInput("card_border_radius","Card Border Radius","32px")}
                ${this._renderConfigInput("card_padding","Card Padding","12px 0 12px 0")}
                ${this._renderConfigInput("margin","Card Margin","0")}
                ${this._renderConfigInput("margin-bottom","Card Margin Bottom","0")}
              </div>
            </div>
          </ha-expansion-panel>

          <ha-expansion-panel>
            <div slot="header" class="panel-header">Tab Bar</div>
            <div class="panel-body">
              <div class="setting-row">
                <span>Show arrows when tabs overflow</span>
                <ha-switch
                  .checked=${this._config.show_arrows||!1}
                  @change=${t=>this._toggleOption(t,"show_arrows")}
                ></ha-switch>
              </div>
              <div class="config-grid">
                ${this._config.show_arrows?H`
                  ${this._renderConfigInput("arrow_color","Arrow Color","var(--primary-text-color)")}
                  ${this._renderConfigInput("arrow_size","Arrow Size","24px")}
                `:""}
                ${this._renderConfigInput("bar_background","Bar Background","transparent")}
                ${this._renderConfigInput("bar_border","Bar Border","1px solid rgba(255,255,255,0.12)")}
                ${this._renderConfigInput("bar_padding","Bar Padding","4px")}
                ${this._renderConfigInput("bar_border_radius","Bar Border Radius","999px")}
                ${this._renderConfigInput("tabs_gap","Gap Between Buttons","6px")}
              </div>
            </div>
          </ha-expansion-panel>

          <ha-expansion-panel>
            <div slot="header" class="panel-header">Buttons</div>
            <div class="panel-body">
              <div class="config-grid">
                ${this._renderConfigInput("button_background","Button Background","transparent")}
                ${this._renderConfigInput("button_border_color","Button Border Color","transparent")}
                ${this._renderConfigInput("button_text_color","Button Text Color","var(--secondary-text-color)")}
                ${this._renderConfigInput("button_hover_color","Button Hover Text Color","var(--primary-text-color)")}
                ${this._renderConfigInput("button_hover_border_color","Button Hover Border Color","var(--primary-text-color)")}
                ${this._renderConfigInput("button_active_background","Active Button Background","var(--primary-color)")}
                ${this._renderConfigInput("button_active_text_color","Active Button Text Color","var(--text-primary-color)")}
                ${this._renderConfigInput("button_padding","Button Padding","8px 16px")}
                ${this._renderConfigInput("tab_width","Tab Width","auto")}
                ${this._renderConfigInput("icon_height","Icon Size","24px")}
              </div>
            </div>
          </ha-expansion-panel>
        </div>

        <div class="tabs-list">
        ${this._config.tabs.map((t,e)=>H`
            <ha-expansion-panel>
                <div slot="header" class="summary-header">
                    <div class="reorder-controls">
                        <ha-icon
                            class="reorder-btn"
                            icon="mdi:arrow-up"
                            title="Move Up"
                            .disabled=${0===e}
                            @click=${t=>{t.stopPropagation(),this._moveTab(e,"up")}}
                        ></ha-icon>
                        <ha-icon
                            class="reorder-btn"
                            icon="mdi:arrow-down"
                            title="Move Down"
                            .disabled=${e===(this._config?.tabs.length||0)-1}
                            @click=${t=>{t.stopPropagation(),this._moveTab(e,"down")}}
                        ></ha-icon>
                    </div>
                    <ha-input
                        class="summary-title"
                        .name=${"title"}
                        .value=${t.title||""}
                        placeholder="Tab Title"
                        @input=${t=>this._handleTabChange(t,e)}
                        @click=${t=>t.stopPropagation()}
                        @keydown=${t=>t.stopPropagation()}
                    ></ha-input>
                    <ha-icon
                        class="remove-icon"
                        icon="mdi:delete"
                        title="Remove Tab"
                        @click=${t=>{t.stopPropagation(),this._removeTab(e)}}
                    ></ha-icon>
                </div>

                <div class="card-content">
                    <div class="tab-settings-row">
                        <ha-icon-picker
                            .label=${"Icon"}
                            .value=${t.icon||""}
                            .name=${"icon"}
                            @value-changed=${t=>this._handleTabChange(t,e)}
                        ></ha-icon-picker>
                        <ha-input
                            .label=${"Tab ID (for deep linking)"}
                            .value=${t.id||""}
                            .name=${"id"}
                            @input=${t=>this._handleTabChange(t,e)}
                        ></ha-input>
                    </div>
                    <ha-selector
                        class="active-tap-action"
                        .hass=${this.hass}
                        .label=${"Action when tapping the active tab"}
                        .selector=${{ui_action:{}}}
                        .value=${t.active_tap_action}
                        @value-changed=${t=>this._handleActiveTapActionChange(t,e)}
                    ></ha-selector>
                    <div class="badge-settings">
                      <div class="badge-settings-header">
                        <h3>Badge</h3>
                        <button
                          class="secondary-btn"
                          type="button"
                          @click=${()=>this._addBadgeTemplate(e)}
                        >Add Badge Rule</button>
                      </div>
                      <div class="select-group badge-display-group">
                        <label class="select-label">Badge Display</label>
                        <select
                          class="ha-like-select"
                          .value=${t.badge_display||"dot"}
                          @change=${t=>this._handleBadgeDisplayChange(t,e)}
                        >
                          <option value="dot">Dot</option>
                          <option value="count">Count True Rules</option>
                          <option value="exclamation">Exclamation Mark</option>
                        </select>
                      </div>
                      ${this._getBadgeTemplates(t).length>0?this._getBadgeTemplates(t).map((t,i)=>H`
                        <div class="badge-rule-row">
                          <ha-input
                            .label=${`Badge Rule ${i+1} (Jinja)`}
                            .value=${t}
                            placeholder="{{ is_state('light.kitchen', 'on') }}"
                            @input=${t=>this._handleBadgeTemplateChange(t,e,i)}
                          ></ha-input>
                          <button
                            class="icon-btn danger-btn"
                            type="button"
                            title="Remove Badge Rule"
                            @click=${()=>this._removeBadgeTemplate(e,i)}
                          >
                            <ha-icon icon="mdi:delete"></ha-icon>
                          </button>
                        </div>
                      `):H`<p class="badge-empty-state">No badge rules yet. Add one to control the badge.</p>`}
                    </div>

                    <div style="margin-top: 16px;">
                      <h3 style="margin: 0 0 12px 0;">Cards</h3>
                      ${this._getTabCards(t).map((t,i,n)=>H`
                        <div class="card-list-row">
                          <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
                            <span style="opacity: 0.7;">${i+1}</span>
                            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${this._cardTypeLabel(t)}</span>
                          </div>
                          <div style="display: flex; align-items: center; gap: 0;">
                            <ha-icon-button
                              .label=${"Move Up"}
                              .path=${"M7,15L12,10L17,15H7Z"}
                              ?disabled=${0===i}
                              @click=${()=>this._moveCard(e,i,"up")}
                            ></ha-icon-button>
                            <ha-icon-button
                              .label=${"Move Down"}
                              .path=${"M7,9L12,14L17,9H7Z"}
                              ?disabled=${i===n.length-1}
                              @click=${()=>this._moveCard(e,i,"down")}
                            ></ha-icon-button>
                            <ha-icon-button
                              .label=${"Edit Card"}
                              .path=${"M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"}
                              @click=${()=>this._toggleCardEditor(e,i)}
                            ></ha-icon-button>
                            <ha-icon-button
                              .label=${"Delete Card"}
                              .path=${"M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"}
                              ?disabled=${n.length<=1}
                              style="color: var(--error-color);"
                              @click=${()=>this._removeCard(e,i)}
                            ></ha-icon-button>
                          </div>
                        </div>
                        ${this._openCardEditors.includes(this._cardEditorKey(e,i))?H`
                          <div class="inline-card-editor">
                            <hui-card-element-editor
                              .hass=${this.hass}
                              .lovelace=${this.lovelace}
                              .value=${t}
                              @config-changed=${t=>this._handleInlineCardChanged(t,e,i)}
                            ></hui-card-element-editor>
                          </div>
                        `:""}
                      `)}
                      <button
                        class="picker-toggle-btn"
                        @click=${()=>this._toggleCardPicker(e)}
                      >
                        ${this._openCardPickers.includes(e)?"Close Card Picker":"Add Card"}
                      </button>
                      ${this._openCardPickers.includes(e)?H`
                        <div class="card-picker-shell">
                          <input
                            class="card-picker-search"
                            type="search"
                            placeholder="Search cards"
                            .value=${this._cardPickerFilter}
                            @input=${this._handleCardPickerFilter}
                          />
                          <div class="card-picker-grid">
                            ${this._filteredCardPickerOptions().map(t=>H`
                              <button
                                class="card-picker-option"
                                type="button"
                                @click=${()=>this._addPickedCard(e,t.config)}
                              >
                                <span class="card-picker-option-name">${t.name}</span>
                                <span class="card-picker-option-type">${t.type}</span>
                                <span class="card-picker-option-description">${t.description}</span>
                              </button>
                            `)}
                          </div>
                        </div>
                      `:""}
                    </div>
                </div>
            </ha-expansion-panel>
        `)}
        </div>
        <mwc-button @click=${this._addTab} raised class="add-btn">
          <ha-icon icon="mdi:plus" style="margin-right: 8px;"></ha-icon>
          Add Tab
        </mwc-button>
      </div>
    `:H``}};ei.styles=s`
    .card-config {
      padding: 16px;
    }
    .global-options {
      display: grid;
      gap: 8px;
      margin-bottom: 24px;
    }
    .panel-header {
      font-weight: 500;
    }
    .panel-body {
      display: grid;
      gap: 14px;
      padding: 16px;
    }
    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 44px;
      padding: 0 2px;
      border-bottom: 1px solid color-mix(in srgb, var(--divider-color) 70%, transparent 30%);
    }
    .setting-row:last-of-type {
      border-bottom: none;
    }
    .select-group {
      display: grid;
      gap: 8px;
      margin-top: 14px;
    }
    .compact-group {
      margin-top: 0;
    }
    .two-column-grid,
    .config-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px 16px;
    }
    .select-label {
      font-size: 0.95rem;
      color: var(--secondary-text-color);
    }
    .ha-like-select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--divider-color);
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--card-background-color, var(--ha-card-background, #1f1f1f)) 88%, black 12%);
      font: inherit;
    }
    .tabs-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 16px;
    }
    ha-expansion-panel {
      border-radius: 6px;
      --expansion-panel-content-padding: 0;
      background: var(--sidebar-background-color);
    }
    p {margin: 12px 0 0 0;}
    .summary-header {
      display: flex;
      align-items: center;
      width: 100%;
    }
    .summary-title {
      flex: 1;
      --mdc-text-field-fill-color: transparent; 
      --text-field-border-width: 0px;
    }
    .remove-icon {
      color: var(--secondary-text-color);
      padding: 0 8px;
    }
    .add-btn {
        background: var(--accent-color);
        padding: 8px 16px 8px 8px;
        border-radius: 20px;
        cursor: pointer;
        color: var(--mdc-theme-on-secondary);
    }
    .card-content {
      display: grid;
      gap: 16px;
      overflow: auto;
      margin: 16px;
    }
    .active-tap-action {
      display: block;
      margin-bottom: 16px;
    }
    .badge-settings {
      display: grid;
      gap: 12px;
      padding: 14px;
      border-radius: 14px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, rgba(0,0,0,0.12));
    }
    .badge-settings-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .badge-settings-header h3 {
      margin: 0;
      font-size: 1rem;
    }
    .badge-display-group {
      margin-top: 0;
    }
    .badge-rule-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 10px;
      align-items: end;
    }
    .badge-empty-state {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 0.95rem;
    }
    .secondary-btn,
    .icon-btn {
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, rgba(0, 0, 0, 0.16));
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
    .secondary-btn {
      padding: 8px 12px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .icon-btn {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .danger-btn {
      color: var(--error-color);
    }
    .card-list-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      padding: 8px 12px;
      border-radius: 20px;
      background: var(--ha-card-background, rgba(0,0,0,0.16));
      border: 1px solid var(--divider-color);
    }
    .card-picker-shell {
      display: grid;
      gap: 12px;
      margin-top: 12px;
      padding: 12px;
      border-radius: 16px;
      background: color-mix(in srgb, var(--card-background-color, var(--ha-card-background, #1f1f1f)) 84%, black 16%);
      border: 1px solid var(--divider-color);
    }
    .picker-toggle-btn {
      width: 100%;
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, rgba(0, 0, 0, 0.16));
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
      text-align: center;
    }
    .card-picker-search {
      box-sizing: border-box;
      width: 100%;
      min-height: 42px;
      padding: 8px 12px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background, #1f1f1f));
      color: var(--primary-text-color);
      font: inherit;
    }
    .card-picker-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 8px;
      max-height: 420px;
      overflow: auto;
      padding-right: 2px;
    }
    .card-picker-option {
      display: grid;
      gap: 4px;
      min-height: 96px;
      padding: 12px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--ha-card-background, rgba(0, 0, 0, 0.14));
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .card-picker-option:hover,
    .card-picker-option:focus-visible {
      border-color: var(--accent-color);
      outline: none;
    }
    .card-picker-option-name {
      font-weight: 500;
    }
    .card-picker-option-type,
    .card-picker-option-description {
      color: var(--secondary-text-color);
      font-size: 0.9rem;
      line-height: 1.25;
    }
    .inline-card-editor {
      display: block;
      margin: -2px 0 12px 0;
      padding: 12px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--card-background-color, var(--ha-card-background, #1f1f1f)) 88%, black 12%);
      border: 1px solid var(--divider-color);
    }
    .inline-card-editor hui-card-element-editor {
      display: block;
    }
    .tab-settings-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
    }
    .reorder-controls {
        display: flex;
        align-items: center;
        padding-left: 8px;
    }
    .reorder-btn {
        cursor: pointer;
        color: var(--secondary-text-color);
    }
    .reorder-btn[disabled] {
        opacity: 0.3;
        pointer-events: none;
    }

    @media (max-width: 720px) {
      .two-column-grid,
      .config-grid,
      .tab-settings-row {
        grid-template-columns: 1fr;
      }
    }
  `,t([pt({attribute:!1})],ei.prototype,"hass",void 0),t([pt({attribute:!1})],ei.prototype,"lovelace",void 0),t([ut()],ei.prototype,"_config",void 0),t([ut()],ei.prototype,"_helpers",void 0),t([ut()],ei.prototype,"_openCardPickers",void 0),t([ut()],ei.prototype,"_openCardEditors",void 0),t([ut()],ei.prototype,"_cardPickerFilter",void 0),ei=t([lt("simple-tabs-editor")],ei);const ii=1;let ni=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const oi="important",ri=" !"+oi,si=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends ni{constructor(t){if(super(t),t.type!==ii||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const n=t[i];return null==n?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const n=e[t];if(null!=n){this.ft.add(t);const e="string"==typeof n&&n.endsWith(ri);t.includes("-")||e?i.setProperty(t,e?n.slice(0,-11):n,e?oi:""):i[t]=n}}return q}});let ai=class extends at{constructor(){super(...arguments),this._cards=[],this._selectedTabIndex=0,this._prevSelectedTabIndex=0,this._transitionDirection="none",this._tabTemplateConditionResults=[],this._visibleIndices=[],this._renderedTitles=[],this._renderedIcons=[],this._renderedBadges=[],this._renderedBadgeContents=[],this._templateUnsubscribers=[],this._scrollIndicatorFrame=0,this._hassSet=!1,this._initialized=!1,this._lastCheckedUrl="",this._badgeRuleResults=[],this._defaultTabTemplateResults=[],this._autoSelectTemplateResults=[],this._autoSelectActive=[],this._touchStartX=null,this._touchStartY=null,this._touchStartTime=0,this._isSwiping=!1,this._blockSwipeForGesture=!1,this._handleDeepLink=()=>{requestAnimationFrame(()=>this._checkDeepLink())},this._scheduleScrollIndicatorUpdate=()=>{this._config?.show_arrows&&!this._scrollIndicatorFrame&&(this._scrollIndicatorFrame=requestAnimationFrame(()=>{this._scrollIndicatorFrame=0,this._updateScrollIndicators()}))},this._handleTouchStart=t=>{if(!this._config?.enable_swipe)return;const e=t.touches[0];this._touchStartX=e.clientX,this._touchStartY=e.clientY,this._touchStartTime=Date.now(),this._isSwiping=!1,this._blockSwipeForGesture=this._shouldAlwaysBlockSwipe(t)},this._handleTouchMove=t=>{if(!this._config?.enable_swipe||null===this._touchStartX||null===this._touchStartY)return;if(this._blockSwipeForGesture)return;const e=t.touches[0],i=e.clientX-this._touchStartX,n=e.clientY-this._touchStartY;if(Math.abs(i)>2*Math.abs(n)&&Math.abs(i)>10){if(this._shouldYieldToNestedHorizontalScroll(t,i))return;this._isSwiping=!0,t.preventDefault()}},this._handleTouchEnd=t=>{if(!this._config?.enable_swipe||null===this._touchStartX||null===this._touchStartY||!this._isSwiping)return this._touchStartX=null,this._touchStartY=null,this._isSwiping=!1,void(this._blockSwipeForGesture=!1);const e=t.changedTouches[0],i=e.clientX-this._touchStartX,n=e.clientY-this._touchStartY,o=Date.now()-this._touchStartTime,r=this._config.swipe_threshold??50;if(this._touchStartX=null,this._touchStartY=null,this._isSwiping=!1,this._blockSwipeForGesture=!1,Math.abs(i)<r||o>500)return;if(Math.abs(n)>Math.abs(i)/2)return;const s=this._visibleIndices.indexOf(this._selectedTabIndex);if(-1===s)return;let a=s;i<0&&s<this._visibleIndices.length-1?a=s+1:i>0&&s>0&&(a=s-1),a!==s&&this._selectTab(this._visibleIndices[a],!0,"swipe")}}static async getConfigElement(){return document.createElement("simple-tabs-editor")}static getStubConfig(){return{type:"custom:simple-tabs",tabs:[{title:"Tab 1",icon:"mdi:home",id:"tab1",card:{type:"markdown",content:"Content 1"}},{title:"Tab 2",icon:"mdi:cog",id:"tab2",card:{type:"markdown",content:"Content 2"}}]}}_loadHelpers(){return this._helpers?Promise.resolve():(this._helpersPromise||(this._helpersPromise=new Promise(async(t,e)=>{try{this._helpers=await(window.loadCardHelpers?.()),t()}catch(t){console.error("[Simple Tabs] Helpers error:",t),e(t)}})),this._helpersPromise)}connectedCallback(){super.connectedCallback(),this._disconnectCleanupTimeout&&(clearTimeout(this._disconnectCleanupTimeout),this._disconnectCleanupTimeout=void 0),window.addEventListener("hashchange",this._handleDeepLink,{passive:!0}),window.addEventListener("popstate",this._handleDeepLink,{passive:!0}),window.addEventListener("location-changed",this._handleDeepLink,{passive:!0}),this._handleDeepLink(),this.hasUpdated&&this._syncTabBarObservers()}async disconnectedCallback(){super.disconnectedCallback(),this._stopTabBarObservers(),window.removeEventListener("hashchange",this._handleDeepLink),window.removeEventListener("popstate",this._handleDeepLink),window.removeEventListener("location-changed",this._handleDeepLink),this._disconnectCleanupTimeout=window.setTimeout(()=>{this.isConnected||this._unsubscribeTemplates()},0)}_triggerHaptic(){this._config?.haptic_feedback&&(!function(t){mt(window,"haptic",t)}("selection"),"vibrate"in navigator&&navigator.vibrate(10))}_getConfigFingerprint(){if(!this._config?.tabs?.length)return"default";const t=JSON.stringify(this._config.tabs.map((t,e)=>({index:e,id:t.id??"",title:t.title??"",icon:t.icon??""})));let e=0;for(let i=0;i<t.length;i+=1)e=(e<<5)-e+t.charCodeAt(i)|0;return Math.abs(e).toString(36)}_getStorageKey(){const t=`simple-tabs-${this._getConfigFingerprint()}-last-tab`;if("per_device"===this._config?.remember_tab){return`${t}-${btoa(navigator.userAgent).substring(0,10)}`}return t}_saveTabToMemory(t){if(this._config?.remember_tab)try{localStorage.setItem(this._getStorageKey(),String(t))}catch(t){console.error("[Simple Tabs] Failed to save tab memory:",t)}}_loadTabFromMemory(){if(!this._config?.remember_tab)return null;try{const t=localStorage.getItem(this._getStorageKey());if(null!==t){const e=parseInt(t,10);if(!isNaN(e)&&e>=0&&e<this._config.tabs.length)return e}}catch(t){console.error("[Simple Tabs] Failed to load tab memory:",t)}return null}_isFormControl(t){const e=t.tagName.toLowerCase();return"input"===e||"textarea"===e||"select"===e||t.isContentEditable}_hasHorizontalScroll(t){const e=window.getComputedStyle(t).overflowX;return("auto"===e||"scroll"===e||"overlay"===e||"hidden"===e&&t.scrollWidth>t.clientWidth+1)&&t.scrollWidth>t.clientWidth+1}_canTargetConsumeHorizontalSwipe(t,e){if(!this._hasHorizontalScroll(t))return!1;const i=t.scrollWidth-t.clientWidth;if(i<=0)return!1;return e<0?t.scrollLeft<i-1:e>0&&t.scrollLeft>1}_shouldAlwaysBlockSwipe(t){const e=t.composedPath();for(const t of e){if(!(t instanceof HTMLElement))continue;if(t===this._contentEl)break;const e=t.tagName.toLowerCase(),i=t.classList;if(this._isFormControl(t)||"ha-slider"===e||"mwc-slider"===e||i.contains("slider")||i.contains("swiper")||t.hasAttribute("data-no-swipe"))return!0}return!1}_shouldYieldToNestedHorizontalScroll(t,e){const i=t.composedPath();for(const t of i)if(t instanceof HTMLElement){if(t===this._contentEl)break;if(this._canTargetConsumeHorizontalSwipe(t,e))return!0}return!1}_unsubscribeTemplates(){this._templateUnsubscribers.forEach(t=>t?.()),this._templateUnsubscribers=[]}async setConfig(t){if(!t||!t.tabs)throw new Error("Invalid configuration");if(e=this._config,i=t,e&&JSON.stringify(e)===JSON.stringify(i))return;var e,i;this._loadHelpers(),this._unsubscribeTemplates(),this._config={tabs_alignment:t.tabs_alignment??t.alignment??"center",button_background:t.button_background??t["background-color"],button_border_color:t.button_border_color??t["border-color"],button_text_color:t.button_text_color??t["text-color"],button_hover_color:t.button_hover_color??t["hover-color"],button_hover_border_color:t.button_hover_border_color??t["hover-border-color"]??t.button_hover_color??t["hover-color"],button_active_text_color:t.button_active_text_color??t["active-text-color"],button_active_background:t.button_active_background??t["active-background"],card_background:t.card_background??t.container_background,card_padding:t.card_padding??t.container_padding,card_border_radius:t.card_border_radius??t.container_rounding,bar_background:t.bar_background??t.tab_buttons_background,bar_border:t.bar_border??t.tab_buttons_border,bar_padding:t.bar_padding??t.tab_buttons_padding,bar_border_radius:t.bar_border_radius??t.tab_buttons_rounding,"pre-load":!1,tab_position:"top",enable_swipe:!0,swipe_animation:!0,tab_click_animation:t.tab_click_animation??t.swipe_animation??!0,swipe_threshold:50,remember_tab:!1,haptic_feedback:!1,...t};const n=t.tabs.length;this._cards=new Array(n).fill(null),this._tabTemplateConditionResults=t.tabs.map(t=>(t.conditions??[]).map(t=>!("template"in t))),this._renderedTitles=t.tabs.map(t=>t.title),this._renderedIcons=t.tabs.map(t=>t.icon),this._renderedBadges=new Array(n).fill(!1),this._renderedBadgeContents=new Array(n).fill(""),this._badgeRuleResults=t.tabs.map(t=>new Array(this._getBadgeTemplates(t).length).fill(!1)),this._defaultTabTemplateResults=Array.isArray(t.default_tab)?t.default_tab.map(t=>(t.conditions??[]).map(t=>!("template"in t))):[],this._autoSelectTemplateResults=(t.auto_select??[]).map(()=>[]),this._autoSelectActive=[],this._visibleIndices=t.tabs.map((t,e)=>e),this._initialized=!1,this._hassSet&&this._subscribeToTemplates(this._config.tabs),this._config["pre-load"]&&this._createCards(this._config.tabs).then(t=>{this._cards=t})}_isTemplate(t){return"string"==typeof t&&(t.includes("{{")||t.includes("{%"))}_getConfigValue(...t){return t.find(t=>void 0!==t)}_getCssOption(t){if(null==t)return;const e=String(t).trim();return e?/^\d+(\.\d+)?$/.test(e)?`${e}px`:e:void 0}_getBadgeTemplates(t){return Array.isArray(t.badge_templates)&&t.badge_templates.length>0?t.badge_templates.filter(t=>"string"==typeof t):t.badge?[t.badge]:[]}_getBadgeDisplay(t){return t.badge_display??"dot"}_shouldAnimateTransitions(t){return"swipe"===t?!!this._config?.enable_swipe&&!!this._config?.swipe_animation:!!this._config?.tab_click_animation}_hasAnimatedTransitionsEnabled(){return!!this._config?.tab_click_animation||!!this._config?.enable_swipe&&!!this._config?.swipe_animation}_isTruthyTemplateResult(t){if(!0===t)return!0;if("number"==typeof t)return t>0;if("string"==typeof t){const e=t.trim().toLowerCase();return"true"===e||"on"===e||""!==e&&"false"!==e&&"off"!==e&&"0"!==e}return!1}_getBadgeContent(t,e){switch(this._getBadgeDisplay(t)){case"count":return String(e);case"exclamation":return"!";default:return""}}_setBadgeRuleResult(t,e,i,n){const o=this._badgeRuleResults[t]??[];if(o[e]===i)return;const r=[...o];r[e]=i,this._badgeRuleResults[t]=r,this._updateBadgeState(t,n)}_updateBadgeState(t,e){const i=(this._badgeRuleResults[t]??[]).filter(Boolean).length,n=i>0,o=n?this._getBadgeContent(e,i):"";if(this._renderedBadges[t]!==n){const e=[...this._renderedBadges];e[t]=n,this._renderedBadges=e}if(this._renderedBadgeContents[t]!==o){const e=[...this._renderedBadgeContents];e[t]=o,this._renderedBadgeContents=e}}_setTabTemplateConditionResult(t,e,i){const n=this._tabTemplateConditionResults[t]??[];if(n[e]===i)return;const o=[...n];o[e]=i;const r=[...this._tabTemplateConditionResults];r[t]=o,this._tabTemplateConditionResults=r}_setDefaultTabTemplateResult(t,e,i){const n=this._defaultTabTemplateResults[t]??[];if(n[e]===i)return;const o=[...n];if(o[e]=i,this._defaultTabTemplateResults[t]=o,!this._initialized){const t=this._calculateDefaultTab();null!==t&&(this._selectedTabIndex=t)}}_evaluateAutoSelect(){this._config?.auto_select?.forEach((t,e)=>{const i=this._autoSelectTemplateResults[e]??[],n=t.conditions?.some((t,e)=>"template"in t&&void 0===i[e]);if(n)return;const o=this._areConditionsMet(t.conditions,i),r=this._autoSelectActive[e];this._autoSelectActive[e]=o;const s=t.tab-1;o&&!1===r&&this._visibleIndices.includes(s)&&this._selectTab(s)})}_areConditionsMet(t,e=[]){return!t?.length||t.every((t,i)=>"template"in t?e[i]??!1:this._checkCondition(t))}async _subscribeToTemplates(t){const e=async(t,e)=>{try{const i=await this.hass.connection.subscribeMessage(e,{type:"render_template",template:t});this._templateUnsubscribers.push(i)}catch(t){console.error("[Simple Tabs] Template error:",t)}},i=[];t.forEach((t,n)=>{const o=(t,e)=>{if(this[t][n]!==e){const i=[...this[t]];i[n]=e,this[t]=i}};this._isTemplate(t.title)&&i.push(e(t.title,t=>o("_renderedTitles",t.result))),this._isTemplate(t.icon)&&i.push(e(t.icon,t=>o("_renderedIcons",t.result)));const r=this._getBadgeTemplates(t);r.length>0?(this._badgeRuleResults[n]=new Array(r.length).fill(!1),r.forEach((o,r)=>{this._isTemplate(o)?i.push(e(o,e=>{this._setBadgeRuleResult(n,r,this._isTruthyTemplateResult(e.result),t)})):this._setBadgeRuleResult(n,r,this._isTruthyTemplateResult(o),t)})):this._updateBadgeState(n,t),t.conditions?.forEach((t,o)=>{"template"in t&&i.push(e(t.template,t=>{this._setTabTemplateConditionResult(n,o,this._isTruthyTemplateResult(t.result))}))})}),Array.isArray(this._config.default_tab)&&this._config.default_tab.forEach((t,n)=>{t.conditions?.forEach((t,o)=>{"template"in t&&i.push(e(t.template,t=>{this._setDefaultTabTemplateResult(n,o,this._isTruthyTemplateResult(t.result))}))})}),this._config.auto_select?.forEach((t,n)=>{t.conditions?.forEach((t,o)=>{"template"in t&&i.push(e(t.template,t=>{this._autoSelectTemplateResults[n][o]=this._isTruthyTemplateResult(t.result),this._evaluateAutoSelect()}))})}),await Promise.all(i)}willUpdate(t){(t.has("_tabTemplateConditionResults")||t.has("hass")||t.has("_config"))&&this._calculateVisibleIndices(),t.has("hass")&&this.hass&&this._evaluateAutoSelect(),this._visibleIndices.length>0&&(this._visibleIndices.includes(this._selectedTabIndex)||(this._selectedTabIndex=this._visibleIndices[0]))}_calculateVisibleIndices(){if(!this._config)return;const t=this._config.tabs.map((t,e)=>e).filter(t=>{const e=this._config.tabs[t];return this._areConditionsMet(e.conditions,this._tabTemplateConditionResults[t])});t.length===this._visibleIndices.length&&t.every((t,e)=>t===this._visibleIndices[e])||(this._visibleIndices=t)}shouldUpdate(t){if(t.has("_config")||t.has("_selectedTabIndex")||t.has("_visibleIndices")||t.has("_tabTemplateConditionResults")||t.has("_renderedTitles")||t.has("_renderedIcons")||t.has("_renderedBadges")||t.has("_renderedBadgeContents"))return!0;const e=t.get("hass");return!e||!this.hass||(e.states!==this.hass.states||e.localize!==this.hass.localize||e.user!==this.hass.user)}_parseNumericComparison(t){const e=t.match(/^\s*(>=|<=|>|<|==|=)\s*(-?\d+(?:\.\d+)?)\s*$/);return e?{operator:e[1],value:Number(e[2])}:null}_checkCondition(t){if("entity"in t){const e=this.hass.states[t.entity],i=t.attribute?e?.attributes?.[t.attribute]:e?.state;if(void 0===i)return!1;const n=String(i),o=this._parseNumericComparison(t.state);if(o){const t=Number(n);if(Number.isNaN(t))return!1;switch(o.operator){case">":return t>o.value;case">=":return t>=o.value;case"<":return t<o.value;case"<=":return t<=o.value;case"=":case"==":return t===o.value}}return n===t.state}if("user"in t){if(!this.hass.user)return!1;const e=Array.isArray(t.user)?t.user:[t.user];return e.includes(this.hass.user.id)||e.includes(this.hass.user.name)}return!1}_calculateDefaultTab(){if(void 0===this._config.default_tab)return null;if("number"==typeof this._config.default_tab){const t=this._config.default_tab-1;return t>=0&&t<this._config.tabs.length?t:null}if(Array.isArray(this._config.default_tab))for(const[t,e]of this._config.default_tab.entries()){const i=e.tab-1;if(!(i<0||i>=this._config.tabs.length)){if(!e.conditions||0===e.conditions.length)return i;if(this._areConditionsMet(e.conditions,this._defaultTabTemplateResults[t]))return i}}return null}_checkDeepLink(){if(!this._config||!this._config.tabs)return!1;this._lastCheckedUrl=window.location.href;let t=null,e=!1;const i=new URL(window.location.href);if(i.searchParams.has("tab"))t=i.searchParams.get("tab"),e=!0;else{const e=window.location.hash.substring(1);e&&(t=e)}if(!t)return!1;const n=this._config.tabs.findIndex(e=>{if(e.id===t)return!0;if(!e.id&&e.title&&!this._isTemplate(e.title)){if(e.title.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"")===t)return!0}return!1});return!!(n>=0&&n!==this._selectedTabIndex&&(this._calculateVisibleIndices(),this._visibleIndices.includes(n)))&&(this._selectedTabIndex=n,e&&(i.searchParams.delete("tab"),window.history.replaceState(null,"",i.toString()),this._lastCheckedUrl=i.toString()),!0)}_normalizeTabCard(t){if("cards"in t&&Array.isArray(t.cards))return{type:"grid",columns:1,square:!1,cards:t.cards};if("card"in t&&void 0!==t.card)return t.card;throw new Error('[Simple Tabs] Invalid tab configuration: must have either "card" or "cards" property')}async _createCard(t){try{await this._loadHelpers();const e=this._normalizeTabCard(t),i=this._helpers.createCardElement(e);return i.hass=this.hass,i}catch(t){return console.error("[Simple Tabs] Create card error:",t),null}}async _ensureCard(t){if(this._cards[t]||!this._config.tabs[t])return;const e=await this._createCard(this._config.tabs[t]);this._cards=[...this._cards.slice(0,t),e,...this._cards.slice(t+1)]}_scrollToActiveTab(t=!0){const e=this._tabsEl,i=this.shadowRoot?.querySelector(".tab-button.active");if(e&&i){if(this._config?.align_active_tab)return void this._scrollToAlignedTab(e,i,t);this._clearAlignSpacing(e);const n=e.getBoundingClientRect(),o=i.getBoundingClientRect(),r=o.left-n.left+e.scrollLeft-n.width/2+o.width/2,s=t&&this._hasAnimatedTransitionsEnabled();e.scrollTo({left:r,behavior:s?"smooth":"instant"})}}_scrollToAlignedTab(t,e,i){const n=t.querySelector(".tabs"),o=t.clientWidth;if(!n||o<=0)return;const r=n.getBoundingClientRect(),s=e.getBoundingClientRect(),a=s.left-r.left,c=this._getConfigValue(this._config.tabs_alignment,this._config.alignment)||"center",l=this._getArrowInset();let d=(o-s.width)/2;"start"===c?d=l:"end"===c&&(d=o-l-s.width);const h=parseFloat(n.style.marginLeft)||0,p=Math.max(0,Math.ceil(d-a)),u=Math.max(0,Math.ceil(o-d-(r.width-a)));n.style.marginLeft=`${p}px`,n.style.marginRight=`${u}px`,p!==h&&t.scrollTo({left:t.scrollLeft+p-h,behavior:"instant"});const g=n.getBoundingClientRect().left-t.getBoundingClientRect().left+t.scrollLeft,f=i&&this._hasAnimatedTransitionsEnabled();t.scrollTo({left:g+a-d,behavior:f?"smooth":"instant"})}_clearAlignSpacing(t){const e=t.querySelector(".tabs");e&&(e.style.marginLeft||e.style.marginRight)&&(e.style.marginLeft="",e.style.marginRight="")}_getArrowInset(){if(!this._config?.show_arrows)return 0;const t=this.shadowRoot?.querySelector(".scroll-arrow");return t?.offsetWidth??0}_needsTabBarObservers(){return!!this._config?.show_arrows||!!this._config?.align_active_tab}_syncTabBarObservers(){const t=this._tabsEl;if(!this._needsTabBarObservers()||!t||"undefined"==typeof ResizeObserver)return void this._stopTabBarObservers();if(t===this._observedTabsEl)return;this._tabBarResizeObserver?.disconnect(),this._tabBarResizeObserver??=new ResizeObserver(()=>this._handleTabBarResize()),this._tabBarResizeObserver.observe(t);const e=t.querySelector(".tabs");e&&this._tabBarResizeObserver.observe(e),this._observedTabsEl=t}_stopTabBarObservers(){this._tabBarResizeObserver?.disconnect(),this._observedTabsEl=void 0,this._scrollIndicatorFrame&&(cancelAnimationFrame(this._scrollIndicatorFrame),this._scrollIndicatorFrame=0)}_handleTabBarResize(){this._config?.align_active_tab&&this._scrollToActiveTab(),this._scheduleScrollIndicatorUpdate()}_updateScrollIndicators(){const t=this._tabsEl,e=this.shadowRoot?.querySelector(".tabs-viewport");if(!t||!e)return;const i=!!this._config?.show_arrows,n=t.scrollWidth-t.clientWidth,o=i&&t.scrollLeft>1,r=i&&t.scrollLeft<n-1;e.classList.toggle("can-scroll-left",o),e.classList.toggle("can-scroll-right",r)}async _createCards(t){return await this._loadHelpers(),Promise.all(t.map(t=>this._createCard(t)))}updated(t){if(super.updated(t),t.has("_config")){const t=this._config["margin-bottom"]??"0px";this.style.setProperty("--simple-tabs-margin-bottom",t)}if(this.hass&&this._config&&!this._hassSet&&(this._hassSet=!0,this._subscribeToTemplates(this._config.tabs)),window.location.href!==this._lastCheckedUrl){const t=this._checkDeepLink();if(!this._initialized&&!t){const t=this._calculateDefaultTab(),e=this._loadTabFromMemory();this._selectedTabIndex=null!==t?t:null!==e?e:0}this._initialized=!0}else if(!this._initialized){const t=this._calculateDefaultTab(),e=this._loadTabFromMemory();this._selectedTabIndex=null!==t?t:null!==e?e:0,this._initialized=!0}if(t.has("hass")){const t=this._cards.length;for(let e=0;e<t;e++){const t=this._cards[e];t&&(t.hass=this.hass)}}t.has("_selectedTabIndex")&&!this._config["pre-load"]&&this._ensureCard(this._selectedTabIndex),t.has("_selectedTabIndex")&&this._scrollToActiveTab(),this._syncTabBarObservers(),this._scheduleScrollIndicatorUpdate()}firstUpdated(){requestAnimationFrame(()=>this._scrollToActiveTab(!1)),this._config["pre-load"]||setTimeout(()=>this._startBackgroundCardLoading(),200)}_startBackgroundCardLoading(){if(!this._config)return;const t=this._config.tabs.map((t,e)=>e).filter(t=>t!==this._selectedTabIndex&&!this._cards[t]),e=()=>{if(0===t.length)return;const i=t.shift();"requestIdleCallback"in window?window.requestIdleCallback(()=>{this._ensureCard(i).then(()=>e())}):setTimeout(()=>{this._ensureCard(i).then(()=>e())},50)};e()}_handleDragStart(t){const e=this._tabsEl;if(!e||0!==t.button)return;let i=!1;const n=t.pageX,o=e.scrollLeft,r=t=>{const r=t.pageX-n;!i&&Math.abs(r)>3&&(i=!0,e.classList.add("dragging")),i&&(e.scrollLeft=o-r)},s=()=>{e.classList.remove("dragging"),document.removeEventListener("mousemove",r),document.removeEventListener("mouseup",s)};document.addEventListener("mousemove",r),document.addEventListener("mouseup",s)}_selectTab(t,e=!1,i="programmatic"){if(t!==this._selectedTabIndex){if("programmatic"!==i&&this._shouldAnimateTransitions(i)){const e=t>this._selectedTabIndex?"right":"left";this._prevSelectedTabIndex=this._selectedTabIndex,this._selectedTabIndex=t,this._transitionDirection=e,setTimeout(()=>{this._transitionDirection="none",this._prevSelectedTabIndex=t},350)}else this._selectedTabIndex=t,this._prevSelectedTabIndex=t,this._transitionDirection="none";this._saveTabToMemory(t),e&&this._triggerHaptic()}else"click"===i&&this._runActiveTapAction(t)}_runActiveTapAction(t){const e=this._config.tabs[t]?.active_tap_action;e&&"none"!==e.action&&(this._triggerHaptic(),this.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:{tap_action:e},action:"tap"}})))}render(){if(!this._config||!this.hass)return H``;const t=this._getCssOption(this._config.tab_width),e=this._getCssOption(this._config.icon_height),i=e=>!!t&&(!this._config.hide_inactive_tab_titles||e),n={"--simple-tabs-bg-color":this._getConfigValue(this._config.button_background,this._config["background-color"]),"--simple-tabs-border-color":this._getConfigValue(this._config.button_border_color,this._config["border-color"]),"--simple-tabs-text-color":this._getConfigValue(this._config.button_text_color,this._config["text-color"]),"--simple-tabs-hover-color":this._getConfigValue(this._config.button_hover_color,this._config["hover-color"]),"--simple-tabs-hover-border-color":this._getConfigValue(this._config.button_hover_border_color,this._config["hover-border-color"],this._config.button_hover_color,this._config["hover-color"]),"--simple-tabs-active-text-color":this._getConfigValue(this._config.button_active_text_color,this._config["active-text-color"]),"--simple-tabs-active-bg":this._getConfigValue(this._config.button_active_background,this._config["active-background"]),"--simple-tabs-container-bg":this._getConfigValue(this._config.card_background,this._config.container_background),"--simple-tabs-container-padding":this._getConfigValue(this._config.card_padding,this._config.container_padding),"--simple-tabs-container-rounding":this._getConfigValue(this._config.card_border_radius,this._config.container_rounding),"--simple-tabs-buttons-bg":this._getConfigValue(this._config.bar_background,this._config.tab_buttons_background),"--simple-tabs-buttons-border":this._getConfigValue(this._config.bar_border,this._config.tab_buttons_border),"--simple-tabs-buttons-padding":this._getConfigValue(this._config.bar_padding,this._config.tab_buttons_padding),"--simple-tabs-buttons-rounding":this._getConfigValue(this._config.bar_border_radius,this._config.tab_buttons_rounding),"--simple-tabs-inactive-title-display":this._config.hide_inactive_tab_titles?"none":"inline","--simple-tabs-gap":this._config.tabs_gap,"--simple-tabs-button-padding":this._config.button_padding,"--simple-tabs-tab-width":t,"--simple-tabs-icon-size":e,"--simple-tabs-arrow-color":this._config.arrow_color,"--simple-tabs-arrow-size":this._getCssOption(this._config.arrow_size)};this._config.margin&&(n.margin=this._config.margin);const o=`align-${this._getConfigValue(this._config.tabs_alignment,this._config.alignment)||"center"}`,r="bottom"===this._config.tab_position?"position-bottom":"position-top",s=H`
      <div class="tabs-row ${o} ${e?"custom-icon-size":""}">
        <div class="tabs-viewport ${this._config.align_active_tab?"align-active":""}">
          <div class="tabs-scroll" @mousedown=${this._handleDragStart} @scroll=${this._scheduleScrollIndicatorUpdate}>
            <div class="tabs-container">
              <div class="tabs" role="tablist">
              ${this._visibleIndices.map(t=>H`
                <button
                  class="tab-button ${t===this._selectedTabIndex?"active":""} ${i(t===this._selectedTabIndex)?"fixed-width":""}"
                  @click=${()=>this._selectTab(t,!0,"click")}
                >
                  ${this._renderedIcons[t]?H`<ha-icon .icon=${this._renderedIcons[t]}></ha-icon>`:""}
                  ${this._renderedTitles[t]?H`<span>${this._renderedTitles[t]}</span>`:""}
                  ${this._renderedBadges[t]?H`
                    <span class="badge ${this._renderedBadgeContents[t]?"badge--with-content":"badge--dot"}">
                      ${this._renderedBadgeContents[t]}
                    </span>
                  `:""}
                </button>`)}
              </div>
            </div>
          </div>
          ${this._config.show_arrows?H`
            <div class="scroll-arrow scroll-arrow-left" aria-hidden="true">
              <ha-icon icon="mdi:chevron-left"></ha-icon>
            </div>
            <div class="scroll-arrow scroll-arrow-right" aria-hidden="true">
              <ha-icon icon="mdi:chevron-right"></ha-icon>
            </div>
          `:""}
        </div>
      </div>
    `,a=this._hasAnimatedTransitionsEnabled(),c=a?"animate":"",l=a&&"none"!==this._transitionDirection?"is-transitioning":"",d=H`
      <div 
        class="content-container ${c} ${l}" 
        @touchstart=${this._handleTouchStart}
        @touchmove=${this._handleTouchMove}
        @touchend=${this._handleTouchEnd}
      >
         ${this._cards.map((t,e)=>{const i=e===this._selectedTabIndex,n=e===this._prevSelectedTabIndex&&"none"!==this._transitionDirection,o=!i&&!n;let r="tab-panel";return i&&(r+=" active"),n&&(r+=" previous"),"none"!==this._transitionDirection&&(r+=` slide-${this._transitionDirection}`),H`
               <div class="${r}" ?hidden=${o}>
                  ${i||n?t:""}
               </div>
             `})}
      </div>
    `;return H`
      <div class="card-container ${r} ${a?"":"no-animations"}" style=${si(n)}>
        ${"bottom"===this._config.tab_position?H`${d}${s}`:H`${s}${d}`}
      </div>
    `}};ai.styles=s`
    :host { 
      display: block; 
      /* Use 'style' containment only - 'content' or 'layout' containment breaks
         nested cards (e.g. simple-swipe-card) that rely on ResizeObserver/auto-height */
      contain: style; 
      margin-bottom: var(--simple-tabs-margin-bottom);
    }
    .card-container {
      position: relative;
      isolation: isolate;
      background: var(--simple-tabs-container-bg, none);
      padding: var(--simple-tabs-container-padding, 0 0 12px 0);
      border-radius: var(--simple-tabs-container-rounding, 0);
      min-height: 50px; 
      overflow: visible;
    }


    .tabs-row {
      display: flex;
      width: 100%;
      box-sizing: border-box;
      overflow: visible;
    }

    .tabs-row.align-start {
      justify-content: flex-start;
    }

    .tabs-row.align-center {
      justify-content: center;
    }

    .tabs-row.align-end {
      justify-content: flex-end;
    }

    .tabs-viewport {
      box-sizing: border-box;
      width: fit-content;
      max-width: 100%;
      min-width: 0;
      overflow: hidden;
      background: var(--simple-tabs-buttons-bg, transparent);
      border: var(--simple-tabs-buttons-border, none);
      border-radius: var(--simple-tabs-buttons-rounding, 0);
      padding: var(--simple-tabs-buttons-padding, 1px 2px);
      transform: translate3d(0,0,0);
    }

    /* align_active_tab: the bar spans the card, the active tab keeps its position in it */
    .tabs-viewport.align-active {
      width: 100%;
    }

    .tabs-scroll {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-behavior: smooth;
      scrollbar-width: none;
      -ms-overflow-style: none;
      cursor: grab;
      user-select: none;
      -webkit-user-select: none;
    }

    .tabs-container {
      box-sizing: border-box;
      width: max-content;
      min-width: max-content;
      overflow: visible;
    }

    .tabs {
      box-sizing: border-box;
      display: inline-flex;
      flex-wrap: nowrap;
      gap: var(--simple-tabs-gap, 6px);
      width: max-content;
      min-width: 0;
      padding: 2px;
    }

    /* show_arrows: indicators for tabs hidden outside the visible area */
    .tabs-viewport {
      position: relative;
    }
    .scroll-arrow {
      position: absolute;
      top: 0;
      bottom: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      pointer-events: none;
      color: var(--simple-tabs-arrow-color, var(--primary-text-color));
      background: var(--simple-tabs-arrow-background, none);
      --mdc-icon-size: var(--simple-tabs-arrow-size, 24px);
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.2s ease, visibility 0.2s ease;
    }
    .scroll-arrow-left { left: 0; }
    .scroll-arrow-right { right: 0; }
    .tabs-viewport.can-scroll-left .scroll-arrow-left,
    .tabs-viewport.can-scroll-right .scroll-arrow-right {
      opacity: 1;
      visibility: visible;
    }
    .card-container.no-animations .scroll-arrow {
      transition: none;
    }

    .tabs-scroll.dragging { cursor: grabbing; }
    .tabs-scroll.dragging .tab-button { pointer-events: none; }
    .tabs-scroll::-webkit-scrollbar { display: none; }
    .tab-button { 
      box-sizing: border-box; 
      background: var(--simple-tabs-bg-color, none); 
      outline: 1px solid var(--simple-tabs-border-color, var(--divider-color)); 
      border: none; 
      cursor: pointer; 
      padding: var(--simple-tabs-button-padding, 8px 16px);
      font-size: var(--ha-font-size-m); 
      color: var(--simple-tabs-text-color, var(--secondary-text-color)); 
      position: relative; 
      z-index: 1;
      border-radius: 24px; 
      transition: all 0.3s; 
      display: inline-flex; 
      align-items: center; 
      justify-content: center; 
      gap: 8px; 
      font-family: var(--primary-font-family);
      text-wrap: nowrap;
    }

    .tab-button:not(.active) span:not(.badge) {
        display: var(--simple-tabs-inactive-title-display, inline);
    }

    /* tab_width: fixed button width, long titles are truncated */
    .tab-button.fixed-width {
      flex: 0 0 var(--simple-tabs-tab-width);
      width: var(--simple-tabs-tab-width);
      max-width: var(--simple-tabs-tab-width);
    }
    .tab-button.fixed-width span:not(.badge) {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* icon_height: icon size independent of the text */
    .tabs-row.custom-icon-size .tab-button ha-icon {
      --mdc-icon-size: var(--simple-tabs-icon-size);
      display: flex;
      flex: 0 0 auto;
    }
    
    .badge {
        position: absolute;
        top: 0px;
        right: 0px;
        min-width: 18px;
        height: 18px;
        padding: 0;
        border-radius: 999px;
        background-color: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: 700;
        line-height: 1;
        pointer-events: none;
    }

    .badge--with-content {
        min-width: 18px;
        height: 18px;
        padding: 0;
    }

    .badge--dot {
      min-width: 12px !important;
      height: 12px;
    }

    .tab-button:hover { 
      color: var(--simple-tabs-hover-color, var(--primary-text-color));
      outline-color: var(--simple-tabs-hover-border-color, var(--simple-tabs-hover-color, var(--primary-text-color)));
    }
    .tab-button.active { 
      color: var(--simple-tabs-active-text-color, var(--text-primary-color)); 
      background: var(--simple-tabs-active-bg, var(--primary-color)); 
      outline-color: transparent; 
    }

    /* All transitions disabled: switch tabs instantly, including the tab bar */
    .card-container.no-animations .tabs-scroll {
      scroll-behavior: auto;
    }
    .card-container.no-animations .tab-button {
      transition: none;
    }
    
    /* Content Container Styles */
    .content-container { 
      padding-top: 12px;
      position: relative;
      /* overflow: visible allows nested cards (e.g. simple-swipe-card) to 
         expand to their natural height without being clipped */
      overflow: visible;
      min-width: 0;
      touch-action: pan-y; /* Allow vertical scrolling, we handle horizontal */
    }
    
    .position-bottom .content-container {
      padding-top: 0;
      padding-bottom: 12px;
    }
    
    .tab-panel { 
      position: relative;
    }
    
    .tab-panel[hidden] { 
      display: none; 
    }

    /* ANIMATIONS */
    .content-container.animate {
        display: grid;
        grid-template-areas: "content";
        /* Keep overflow visible in resting state to avoid clipping wide nested cards
           (e.g. map-card/simple-swipe-card in Sections one-column layouts). */
        overflow: visible;
    }

    .content-container.animate.is-transitioning {
        /* Only clip horizontal overflow while tab panels actively slide. */
        overflow-x: hidden;
        overflow-y: visible;
    }

    .content-container.animate .tab-panel {
        grid-area: content;
        width: 100%;
        min-width: 0;
        display: block; /* Override hidden behavior for transition */
    }
    
    .content-container.animate .tab-panel[hidden] {
        display: none;
    }
    
    /* Ensure previous tabs allow display during animation even if hidden attr isn't removed yet (though logic handles it) */
    .content-container.animate .tab-panel.previous {
        display: block;
        visibility: visible;
        pointer-events: none; /* Prevent clicks on outgoing tab */
    }

    /* SLIDE ANIMATIONS */
    /* Moving to a tab on the RIGHT (Index increases): content slides LEFT */
    .tab-panel.active.slide-right {
        animation: slide-in-from-right 0.3s ease-in-out forwards;
    }
    .tab-panel.previous.slide-right {
        animation: slide-out-to-left 0.3s ease-in-out forwards;
    }

    /* Moving to a tab on the LEFT (Index decreases): content slides RIGHT */
    .tab-panel.active.slide-left {
        animation: slide-in-from-left 0.3s ease-in-out forwards;
    }
    .tab-panel.previous.slide-left {
        animation: slide-out-to-right 0.3s ease-in-out forwards;
    }
    
    @keyframes slide-in-from-right {
        0% { transform: translateX(100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slide-out-to-left {
        0% { transform: translateX(0); opacity: 1; }
        100% { transform: translateX(-100%); opacity: 0; }
    }
    
    @keyframes slide-in-from-left {
        0% { transform: translateX(-100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slide-out-to-right {
        0% { transform: translateX(0); opacity: 1; }
        100% { transform: translateX(100%); opacity: 0; }
    }
    
    @media (prefers-reduced-motion) {
        .tab-panel.active.slide-right,
        .tab-panel.previous.slide-right,
        .tab-panel.active.slide-left,
        .tab-panel.previous.slide-left {
            animation: none;
            transform: none;
            opacity: 1;
        }
    }
  `,t([pt({attribute:!1})],ai.prototype,"hass",void 0),t([ut()],ai.prototype,"_config",void 0),t([ut()],ai.prototype,"_cards",void 0),t([ut()],ai.prototype,"_selectedTabIndex",void 0),t([ut()],ai.prototype,"_prevSelectedTabIndex",void 0),t([ut()],ai.prototype,"_transitionDirection",void 0),t([ut()],ai.prototype,"_tabTemplateConditionResults",void 0),t([ut()],ai.prototype,"_visibleIndices",void 0),t([ut()],ai.prototype,"_renderedTitles",void 0),t([ut()],ai.prototype,"_renderedIcons",void 0),t([ut()],ai.prototype,"_renderedBadges",void 0),t([ut()],ai.prototype,"_renderedBadgeContents",void 0),t([ft(".tabs-scroll")],ai.prototype,"_tabsEl",void 0),t([ft(".content-container")],ai.prototype,"_contentEl",void 0),ai=t([lt("simple-tabs")],ai);console.info("%c SIMPLE-TABS %c 1.6.0-zak.3 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.push({type:"simple-tabs",name:"Simple Tabs",preview:!0,description:"A card to display multiple cards in a tabbed interface."});export{ai as SimpleTabs};
