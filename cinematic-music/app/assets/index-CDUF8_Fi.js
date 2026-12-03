(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`demo`,t=`1`;function n(n=window.location.search){try{return new URLSearchParams(n).get(e)===t}catch{return!1}}var r=[{id:`aurora-drift`,title:`Aurora Drift`,artist:`Lumen Field`,year:2025,artwork:`/artwork/aurora-drift.svg`,palette:[`#7C6BFF`,`#A78BFA`,`#241B4D`],favourite:!0,addedAt:8,tracks:[{number:1,title:`First Light`,duration:214},{number:2,title:`Polar Bloom`,duration:243},{number:3,title:`Glass Sky`,duration:198},{number:4,title:`Northbound`,duration:266}]},{id:`glass-tide`,title:`Glass Tide`,artist:`Sable Coast`,year:2024,artwork:`/artwork/glass-tide.svg`,palette:[`#22D3EE`,`#3B82F6`,`#0B1F33`],favourite:!1,addedAt:6,tracks:[{number:1,title:`Undertow`,duration:232},{number:2,title:`Salt Lantern`,duration:187},{number:3,title:`Slow Current`,duration:275},{number:4,title:`Tideglass`,duration:205}]},{id:`silent-orbit`,title:`Silent Orbit`,artist:`Iris Bloom`,year:2025,artwork:`/artwork/silent-orbit.svg`,palette:[`#F472B6`,`#A78BFA`,`#22102E`],favourite:!0,addedAt:7,tracks:[{number:1,title:`Perigee`,duration:226},{number:2,title:`Weightless`,duration:251},{number:3,title:`Quiet Signal`,duration:194},{number:4,title:`Return Window`,duration:288}]},{id:`neon-veil`,title:`Neon Veil`,artist:`Night Archive`,year:2023,artwork:`/artwork/neon-veil.svg`,palette:[`#A78BFA`,`#22D3EE`,`#101026`],favourite:!1,addedAt:4,tracks:[{number:1,title:`Veil I`,duration:168},{number:2,title:`Afterimage`,duration:240},{number:3,title:`Static Bloom`,duration:213},{number:4,title:`Veil II`,duration:199}]},{id:`velvet-static`,title:`Velvet Static`,artist:`Lumen Field`,year:2026,artwork:`/artwork/velvet-static.svg`,palette:[`#FB7185`,`#F59E0B`,`#2A101B`],favourite:!1,addedAt:9,tracks:[{number:1,title:`Warm Noise`,duration:207},{number:2,title:`Velvet`,duration:236},{number:3,title:`Amber Room`,duration:258},{number:4,title:`Hush`,duration:181}]},{id:`afterglow`,title:`Afterglow`,artist:`Sable Coast`,year:2022,artwork:`/artwork/afterglow.svg`,palette:[`#F97316`,`#F43F5E`,`#2A120B`],favourite:!0,addedAt:2,tracks:[{number:1,title:`Ember Line`,duration:221},{number:2,title:`Long Exposure`,duration:264},{number:3,title:`Dust & Sun`,duration:193},{number:4,title:`Afterglow`,duration:247}]},{id:`lowlight`,title:`Lowlight`,artist:`Iris Bloom`,year:2024,artwork:`/artwork/lowlight.svg`,palette:[`#34D399`,`#0EA5E9`,`#07211C`],favourite:!0,addedAt:5,tracks:[{number:1,title:`Nightwater`,duration:238},{number:2,title:`Green Room`,duration:202},{number:3,title:`Underglow`,duration:229},{number:4,title:`Small Hours`,duration:274}]},{id:`black-sun`,title:`Black Sun`,artist:`Night Archive`,year:2021,artwork:`/artwork/black-sun.svg`,palette:[`#EAB308`,`#F97316`,`#1A1408`],favourite:!1,addedAt:1,tracks:[{number:1,title:`Eclipse I`,duration:312},{number:2,title:`Corona`,duration:254},{number:3,title:`Umbra`,duration:228},{number:4,title:`Eclipse II`,duration:341}]}],i=[`neon-veil`,`aurora-drift`,`glass-tide`,`velvet-static`,`lowlight`],a=[{id:`late-night-drive`,name:`Late Night Drive`,description:`Wide roads, low lights, no destination.`,palette:[`#A78BFA`,`#22D3EE`,`#141027`],trackIds:[`neon-veil-1`,`glass-tide-1`,`black-sun-2`,`lowlight-1`,`silent-orbit-1`,`afterglow-2`]},{id:`deep-focus`,name:`Deep Focus`,description:`Long form, low motion, no lyrics in the way.`,palette:[`#34D399`,`#3B82F6`,`#0B1B22`],trackIds:[`aurora-drift-2`,`glass-tide-3`,`lowlight-4`,`silent-orbit-2`,`black-sun-3`]},{id:`slow-mornings`,name:`Slow Mornings`,description:`For the first hour, before the day starts.`,palette:[`#F59E0B`,`#FB7185`,`#251018`],trackIds:[`aurora-drift-1`,`velvet-static-2`,`afterglow-1`,`lowlight-2`]}];function o(e){let t=Number.isFinite(e)?Math.max(0,Math.round(e)):0,n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}function s(e){let t=Number.isFinite(e)?Math.max(0,Math.round(e)):0;if(t<60)return`${t} sec`;let n=Math.round(t/60);if(n<60)return`${n} min`;let r=Math.floor(n/60),i=n%60;return i===0?`${r} hr`:`${r} hr ${i} min`}function c(e,t,n=`${t}s`){return`${e} ${e===1?t:n}`}function l(e){return(e??[]).reduce((e,t)=>e+(t?.duration??0),0)}function u(){return{albums:[],songs:[],artists:[],playlists:[],recentlyPlayed:[],recentlyAdded:[],favourites:[],featured:null,hasContent:!1}}function d(e){return String(e??``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/(^-|-$)/g,``)}function f(){return u()}function p(){let e=r.map(e=>{let t=e.tracks.map(t=>({id:`${e.id}-${t.number}`,title:t.title,duration:t.duration,trackNumber:t.number,albumId:e.id,albumTitle:e.title,artist:e.artist,artwork:e.artwork,palette:e.palette}));return{...e,tracks:t}}),t=e.flatMap(e=>e.tracks),n=new Map(t.map(e=>[e.id,e])),o=new Map(e.map(e=>[e.id,e]));return{albums:e,songs:t,artists:[...new Set(e.map(e=>e.artist))].map(t=>{let n=e.filter(e=>e.artist===t);return{id:d(t),name:t,albumCount:n.length,trackCount:n.reduce((e,t)=>e+t.tracks.length,0),artwork:n[0]?.artwork??null,palette:n[0]?.palette??[`#A78BFA`,`#7C6BFF`,`#191B25`]}}),playlists:a.map(e=>{let t=e.trackIds.map(e=>n.get(e)).filter(Boolean);return{id:e.id,name:e.name,description:e.description,palette:e.palette,tracks:t,trackCount:t.length,duration:l(t)}}),recentlyPlayed:i.map(e=>o.get(e)).filter(Boolean),recentlyAdded:[...e].sort((e,t)=>t.addedAt-e.addedAt).slice(0,5),favourites:e.filter(e=>e.favourite),featured:e[0]??null,hasContent:e.length>0}}function m(e,t){return e.albums.find(e=>e.id===t)??null}function h(e,t){return e.playlists.find(e=>e.id===t)??null}function ee(e,t){return e.songs.find(e=>e.id===t)??null}function g(e){return String(e??``).trim().toLowerCase()}function _(e,t){let n=g(t);return n?e.filter(e=>[e.title,e.artist,e.albumTitle].some(e=>String(e??``).toLowerCase().includes(n))):e}function te(e,t){let n=g(t);return n?e.filter(e=>[e.title,e.artist].some(e=>String(e??``).toLowerCase().includes(n))):e}function ne(e,t){let n=g(t);return n?e.filter(e=>String(e.name??``).toLowerCase().includes(n)):e}var re=`cinematic.imported.v1`,ie=[`#A78BFA`,`#7C6BFF`,`#191B25`],ae=300,oe=500;function se(){try{return globalThis.localStorage??null}catch{return null}}function v(e,t){if(typeof e!=`string`)return t;let n=e.replace(/\s+/g,` `).trim();return n?n.slice(0,ae):t}function ce(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function le(e){return String(e??``).replace(/\.[a-z0-9]{1,8}$/i,``)}var ue=/^content:\/\/[^\s]+$/i,de=/^web:\/\/[a-z0-9]{6,40}$/i;function fe(e){let t=typeof e==`string`?e.trim():``;return ue.test(t)||de.test(t)}function y(e){if(!e||typeof e!=`object`)return null;let t=typeof e.uri==`string`?e.uri.trim():``;if(!fe(t))return null;let n=v(e.fileName,null),r=v(e.title,v(le(n),`Untitled track`)),i=v(e.artist,`Unknown artist`),a=v(e.album,`Imported audio`),o=Number(e.durationMs),s=Number(e.duration),c=0;Number.isFinite(o)&&o>0?c=Math.round(o/1e3):Number.isFinite(s)&&s>0&&(c=Math.round(s));let l=Number(e.addedAt),u=typeof e.mimeType==`string`&&/^audio\//i.test(e.mimeType)?e.mimeType:null;return{id:t,uri:t,source:`local`,title:r,artist:i,albumTitle:a,duration:c,trackNumber:null,artwork:null,palette:ie.slice(),mimeType:u,fileName:n,addedAt:Number.isFinite(l)&&l>0?l:Date.now()}}function b(e){let t=new Set,n=[];for(let r of e)if(r&&!t.has(r.id)&&(t.add(r.id),n.push(r),n.length>=oe))break;return n}function x(){let e=se();if(!e)return[];try{let t=e.getItem(re);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?b(n.map(y).filter(Boolean)):[]}catch(e){return console.warn(`[imported] could not read saved tracks`,e),[]}}function pe(e){let t=se();if(!t)return!1;try{return t.setItem(re,JSON.stringify(b(e))),!0}catch(e){return console.warn(`[imported] could not save tracks`,e),!1}}function me(e){let t=y(e);if(!t)return{track:null,tracks:x()};let n=b([t,...x().filter(e=>e.id!==t.id)]);return pe(n),{track:t,tracks:n}}function he(e,t){return`imported-${ce(`${e}\u0000${t}`)}`}function ge(e){return`imported-artist-${ce(e)}`}function _e(e=[]){let t=b((Array.isArray(e)?e:[]).map(y).filter(Boolean)).map((e,t)=>({...e,trackNumber:t+1,albumId:he(e.artist,e.albumTitle)})),n=new Map;for(let e of t){let t=`${e.artist}\u0000${e.albumTitle}`,r=n.get(t);r?(r.tracks.push(e),r.addedAt=Math.max(r.addedAt,e.addedAt)):n.set(t,{id:he(e.artist,e.albumTitle),title:e.albumTitle,artist:e.artist,year:new Date(e.addedAt).getFullYear(),artwork:null,palette:e.palette,favourite:!1,addedAt:e.addedAt,tracks:[e]})}let r=[...n.values()].sort((e,t)=>t.addedAt-e.addedAt);return{albums:r,songs:t,artists:[...new Set(t.map(e=>e.artist))].map(e=>{let n=r.filter(t=>t.artist===e);return{id:ge(e),name:e,albumCount:n.length,trackCount:t.filter(t=>t.artist===e).length,artwork:null,palette:ie.slice()}}),playlists:[],recentlyPlayed:[],recentlyAdded:r.slice(0,5),favourites:[],featured:r[0]??null,hasContent:t.length>0}}var ve=new Set,S={demo:!1,library:f(),ui:{libraryTab:`songs`,search:``}};function C(){return S}function ye(){for(let e of[...ve])try{e(S)}catch(e){console.error(`[store] listener failed`,e)}}function be(e){return ve.add(e),()=>ve.delete(e)}function xe(e,t){S={...S,ui:{...S.ui,...e}},t?.notify!==!1&&ye()}function Se({demo:e}){S={...S,demo:e,library:e?p():_e(x())},ye()}function Ce(){S.demo||(S={...S,library:_e(x())},ye())}var we=250,Te=new Set,w=`simulation`,T=null,E=null,Ee=null,D={track:null,queue:[],index:-1,isPlaying:!1,position:0,duration:0},De=null;function O(){return w===`native`||w===`web`}function Oe(){return{track:D.track,queue:D.queue.slice(),index:D.index,isPlaying:D.isPlaying,position:D.position,duration:D.duration,engine:w}}function k(e,t={}){let n={type:e,state:Oe(),...t};for(let e of[...Te])try{e(n)}catch(e){console.error(`[player] listener failed`,e)}}function A(e){e&&k(`notice`,{message:e})}function j(){De!==null&&(window.clearInterval(De),De=null)}function ke(){j(),D.isPlaying&&D.track&&(De=window.setInterval(()=>{if(!D.isPlaying||!D.track)return;let e=D.position+we/1e3;e>=D.duration?je(1,{automatic:!0}):(D.position=e,k(`progress`))},we))}function Ae(e,{autoplay:t=!0}={}){let n=D.queue[e]??null;D.index=n?e:-1,D.track=n,D.position=0,D.duration=n?n.duration:0,D.isPlaying=!!n&&t,D.isPlaying?ke():j(),k(`track`)}function je(e,{automatic:t=!1}={}){if(D.queue.length===0)return;if(e<0&&D.position>3){D.position=0,k(`progress`);return}let n=D.index+e;n<0?(D.position=0,k(`progress`)):n>=D.queue.length?t&&(D.isPlaying=!1,D.position=D.duration,j(),k(`state`)):Ae(n,{autoplay:!0})}function M(e,t=[]){if(!T||typeof T[e]!=`function`)return Promise.resolve(!1);try{return Promise.resolve(T[e](...t)).then(()=>!0,t=>(console.error(`[player] native ${e} failed`,t),A(`The playback service could not be reached. Try again.`),!1))}catch(t){return console.error(`[player] native ${e} failed`,t),A(`The playback service could not be reached. Try again.`),Promise.resolve(!1)}}function Me(e){O()&&e&&e.type===`error`&&(D.track&&(D.isPlaying=!1),j(),k(`state`),A(e.message||`Playback stopped unexpectedly. Try the track again.`))}function Ne(e){if(!O()||!e||typeof e!=`object`||D.queue.length===0)return;let t=D.track?.id??null,n=D.isPlaying,r=D.queue.findIndex(t=>t.id===e.trackId);r===-1&&Number.isInteger(e.index)&&e.index>=0&&e.index<D.queue.length&&(r=e.index),r!==-1&&(D.index=r,D.track=D.queue[r]);let i=Number(e.positionMs);Number.isFinite(i)&&i>=0&&(D.position=i/1e3);let a=Number(e.durationMs);Number.isFinite(a)&&a>0?D.duration=a/1e3:D.track&&(D.duration=D.track.duration??D.duration),D.isPlaying=!!e.isPlaying;let o=(D.track?.id??null)!==t,s=D.isPlaying!==n;k(o||s?`track`:`progress`)}function Pe({mode:e=`simulation`,bridge:t=null}={}){j(),typeof E==`function`&&E(),E=null,typeof Ee==`function`&&Ee(),Ee=null,w=(e===`native`||e===`web`)&&!t?`unavailable`:e,T=O()?t:null,O()&&T&&(E=T.subscribe(Ne),Ee=T.subscribeEvents?.(Me)??null,Promise.resolve(T.getState?.()).then(Ne).catch(()=>{})),k(`state`)}function Fe(){O()&&T&&Promise.resolve(T.getState?.()).then(Ne).catch(e=>console.warn(`[player] could not read native state`,e))}function Ie(e){return Te.add(e),()=>Te.delete(e)}function Le(){return Oe()}function Re(e,t,{autoplay:n=!0}={}){let r=Array.isArray(e)?e.filter(Boolean):[],i=r.findIndex(e=>e.id===t);if(i===-1)return!1;if(D.queue=r,D.index=i,D.track=r[i],D.position=0,D.duration=r[i].duration??0,w===`unavailable`)return D.isPlaying=!1,j(),k(`track`),A(`Playback is not available in this browser. Open the Android app to play your library.`),!1;if(O()){let e=r[i].id;return D.isPlaying=n,j(),k(`track`),M(`setQueue`,[r,i,n]).then(t=>{!t&&D.track?.id===e&&(D.isPlaying=!1,k(`state`))}),!0}return D.isPlaying=n,n?ke():j(),k(`track`),!0}function ze(){if(D.track){if(w===`unavailable`)A(`Playback requires the Android app. This browser preview cannot play local audio.`);else if(O()){let e=!D.isPlaying;D.isPlaying=e,k(`state`),M(e?`play`:`pause`).then(t=>{t||(D.isPlaying=!e,k(`state`))})}else D.position>=D.duration&&(D.position=0),D.isPlaying=!D.isPlaying,D.isPlaying?ke():j(),k(`state`)}}function Be(){O()?M(`next`):je(1)}function Ve(){O()?M(`previous`):je(-1)}function He(e){D.track&&(D.position=Math.min(Math.max(Number(e)||0,0),1)*D.duration,O()&&M(`seek`,[D.position*1e3]),k(`progress`))}var N;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(N||(N={}));var Ue=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},We=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,Ge=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?We(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||(n.convertFileSrc=e=>e),n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Ue(`"${e}" plugin is not implemented on ${c}`,N.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Ue(`"${e}.${t}()" is not implemented on ${c}`,N.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),ee=m(`removeListener`),g=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await ee({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},_=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?g:h;case`removeListener`:return ee;default:return m(t)}}});return r[e]=_,l.set(e,{name:e,proxy:_,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),_},n.Exception=Ue,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},P=(e=>e.Capacitor=Ge(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),F=P.registerPlugin,Ke=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||(n=[]),n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new P.Exception(e,N.Unimplemented)}unavailable(e=`not available`){return new P.Exception(e,N.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},qe=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Je=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Ye=class extends Ke{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=Je(n).trim(),r=Je(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=qe(e.key),n=qe(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};F(`CapacitorCookies`,{web:()=>new Ye});var Xe=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),Ze=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},Qe=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,$e=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=Ze(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},et=class extends Ke{async request(e){let t=$e(e,e.webFetchExtra),n=Qe(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await Xe(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};F(`CapacitorHttp`,{web:()=>new et});var tt;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(tt||(tt={}));var nt;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(nt||(nt={}));var rt=class extends Ke{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};F(`SystemBars`,{web:()=>new rt});var I=F(`CinematicAudio`);function L(){try{return P.isNativePlatform()&&P.getPlatform()===`android`}catch{return!1}}function it(e){let t={id:String(e.id??e.uri??``),uri:String(e.uri??``),title:String(e.title??`Unknown track`),artist:String(e.artist??`Unknown artist`),album:String(e.albumTitle??`Imported audio`),durationMs:Math.max(0,Math.round(Number(e.duration??0)*1e3))};return e.stream&&e.mimeType&&(t.stream=!0,t.mimeType=String(e.mimeType)),t}function at(){return{async setQueue(e,t,n){await I.setQueue({tracks:e.map(it),startIndex:t,autoplay:n})},async play(){await I.play()},async pause(){await I.pause()},async stop(){await I.stop()},async seek(e){await I.seekTo({positionMs:Math.max(0,Math.round(e))})},async next(){await I.next()},async previous(){await I.previous()},async getState(){return I.getState()},subscribe(e){let t=!0,n=I.addListener(`playbackState`,n=>{t&&e(n)});return()=>{t=!1,Promise.resolve(n).then(e=>e.remove()).catch(()=>{})}},subscribeEvents(e){let t=!0,n=I.addListener(`playbackError`,n=>{t&&e({...n,type:`error`})});return()=>{t=!1,Promise.resolve(n).then(e=>e.remove()).catch(()=>{})}}}}var ot=`cinematic-music-web`,st=1,ct=`audio`,lt=209715200,ut=40,R=null;function dt(){return R||(R=new Promise((e,t)=>{let n=globalThis.indexedDB;if(!n){t(Error(`IndexedDB is unavailable in this browser`));return}let r;try{r=n.open(ot,st)}catch(e){t(e);return}r.onupgradeneeded=()=>{let e=r.result;e.objectStoreNames.contains(ct)||e.createObjectStore(ct,{keyPath:`id`})},r.onsuccess=()=>e(r.result),r.onerror=()=>t(r.error??Error(`IndexedDB could not be opened`)),r.onblocked=()=>t(Error(`IndexedDB is blocked by another tab`))}),R.catch(()=>{R=null}),R)}function ft(){let e=globalThis.crypto?.randomUUID?.();return(e?e.replace(/-/g,``):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`).toLowerCase().replace(/[^a-z0-9]/g,``).slice(0,ut)}function pt(e,t){return dt().then(n=>new Promise((r,i)=>{let a=n.transaction(ct,e),o;try{o=t(a.objectStore(ct))}catch(e){i(e);return}a.oncomplete=()=>r(o?.result??o),a.onerror=()=>i(a.error??Error(`The browser storage request failed`)),a.onabort=()=>i(a.error??Error(`The browser storage request was aborted`))}))}async function mt(e){if(!e||typeof e.size!=`number`)throw TypeError(`Not a file`);if(e.size===0)throw Error(`That file is empty`);if(e.size>lt)throw Error(`That file is larger than 200 MB`);let t=ft();return await pt(`readwrite`,n=>n.put({id:t,blob:e,name:typeof e.name==`string`?e.name.slice(0,300):``,type:typeof e.type==`string`?e.type.slice(0,120):``,addedAt:Date.now()})),t}async function ht(e){let t=String(e??``).trim();if(!t)return null;let n=await pt(`readonly`,e=>e.get(t));return n?.blob instanceof Blob?n.blob:null}var gt=new Map;async function _t(e){let t=String(e??``).trim();if(!t)return null;let n=gt.get(t);if(n)return n;let r=await ht(t);if(!r)return null;let i=URL.createObjectURL(r);return gt.set(t,i),i}function vt(e){let t=String(e??``).replace(/\.[a-z0-9]{1,8}$/i,``).replace(/_+/g,` `).replace(/\s+/g,` `).trim().replace(/^\d{1,3}\s*[.\-–—]\s*/,``).trim();if(!t)return{title:`Untitled track`,artist:null};let n=t.split(/\s+[-–—]\s+/);if(n.length>=2){let e=n[0].trim(),t=n.slice(1).join(` - `).trim();if(e&&t)return{title:t,artist:e}}return{title:t,artist:null}}function yt(e,{timeoutMs:t=8e3}={}){return new Promise(n=>{if(typeof Audio!=`function`||!e){n(0);return}let r=!1,i=``,a=new Audio,o=e=>{if(!r){r=!0,globalThis.clearTimeout(s);try{a.removeAttribute(`src`),a.load()}catch{}i&&URL.revokeObjectURL(i),n(Number.isFinite(e)&&e>0?Math.round(e):0)}},s=globalThis.setTimeout(()=>o(0),t);a.addEventListener(`loadedmetadata`,()=>o(a.duration),{once:!0}),a.addEventListener(`error`,()=>o(0),{once:!0});try{i=URL.createObjectURL(e),a.preload=`metadata`,a.src=i}catch{o(0)}})}function bt({multiple:e=!0}={}){return new Promise(t=>{if(typeof document>`u`){t([]);return}let n=document.createElement(`input`);n.type=`file`,n.accept=`audio/*,.mp3,.m4a,.aac,.wav,.ogg,.oga,.opus,.flac,.webm`,n.multiple=e,n.hidden=!0;let r=!1,i=e=>{r||(r=!0,globalThis.clearTimeout(c),n.isConnected&&n.remove(),t(e))},a=()=>i(Array.from(n.files??[])),o=()=>i([]),s=()=>globalThis.setTimeout(()=>{n.files&&n.files.length!==0||i([])},1200),c=globalThis.setTimeout(()=>i([]),3e5);n.addEventListener(`change`,a,{once:!0}),n.addEventListener(`cancel`,o,{once:!0}),globalThis.addEventListener?.(`focus`,s,{once:!0}),document.body.append(n),n.click()})}function z(){try{return typeof globalThis.Audio==`function`&&typeof globalThis.URL?.createObjectURL==`function`}catch{return!1}}function xt(){try{return globalThis.navigator?.mediaSession??null}catch{return null}}function St(){let e=null,t=[],n=-1,r=0,i=!1,a=new Set,o=new Set;function s(){let r=t[n]??null,i=e&&Number.isFinite(e.currentTime)?Math.max(0,e.currentTime*1e3):0,a=e&&Number.isFinite(e.duration)&&e.duration>0?e.duration*1e3:r&&Number.isFinite(r.duration)&&r.duration>0?r.duration*1e3:0;return{trackId:r?.id??null,index:r?n:-1,isPlaying:!(!e||e.paused||e.ended),positionMs:i,durationMs:a}}function c(){let e=s();for(let t of[...a])try{t(e)}catch(e){console.error(`[web-audio] state listener failed`,e)}}function l(e){if(e)for(let t of[...o])try{t({type:`error`,codeName:`WEB_PLAYBACK`,message:e})}catch(e){console.error(`[web-audio] error listener failed`,e)}}function u(e){let t=xt();if(t&&typeof globalThis.MediaMetadata==`function`)try{t.metadata=new globalThis.MediaMetadata({title:String(e?.title??`Unknown track`),artist:String(e?.artist??`Unknown artist`),album:String(e?.albumTitle??`Imported audio`)})}catch{}}function d(){if(e)return e;e=new Audio,e.preload=`auto`,e.addEventListener(`timeupdate`,c),e.addEventListener(`durationchange`,c),e.addEventListener(`loadedmetadata`,c),e.addEventListener(`play`,c),e.addEventListener(`pause`,c),e.addEventListener(`ended`,()=>{n<t.length-1?p(1,{autoplay:!0}):c()}),e.addEventListener(`error`,()=>{if(i)return;let t=e?.error?.code;l(t===4?`This browser cannot decode that file. Try MP3, M4A, WAV or OGG.`:`That file could not be played.`),c()});let r=xt();if(r?.setActionHandler){let t={play:()=>m(),pause:()=>h(),previoustrack:()=>p(-1,{autoplay:!0}),nexttrack:()=>p(1,{autoplay:!0}),seekto:t=>{Number.isFinite(t?.seekTime)&&(e.currentTime=Math.max(0,t.seekTime))}};for(let[e,n]of Object.entries(t))try{r.setActionHandler(e,n)}catch{}}return e}async function f({autoplay:e}){let a=d(),o=t[n]??null,s=++r;if(i=!0,!o){a.pause(),a.removeAttribute(`src`);try{a.load()}catch{}return i=!1,c(),!1}let f=String(o.uri??``);if(!f.startsWith(`web://`))return i=!1,l(`Only audio stored in this browser can play here. Import the file again.`),!1;let p=null;try{p=await _t(f.slice(6))}catch(e){console.error(`[web-audio] could not read the stored file`,e)}if(s!==r)return!1;if(!p)return i=!1,l(`That audio file is no longer stored in this browser. Import it again.`),c(),!1;if(a.src=p,a.load?.(),u(o),i=!1,!e)return c(),!0;try{return await a.play(),c(),!0}catch(e){return l(e?.name===`NotAllowedError`?`Your browser blocked autoplay. Press play to start.`:`That file could not be played.`),c(),!1}}async function p(e,{autoplay:r=!0}={}){let i=n+e;return i<0||i>=t.length?(c(),!1):(n=i,f({autoplay:r}))}function m(){let e=d();return t[n]?e.src?e.play().then(()=>(c(),!0),e=>(l(e?.name===`NotAllowedError`?`Your browser blocked autoplay. Press play to start.`:`That file could not be played.`),c(),!1)):f({autoplay:!0}):Promise.resolve(!1)}function h(){return e&&(e.pause(),c()),Promise.resolve(!0)}return{async setQueue(e,r,i){t=Array.isArray(e)?e.filter(Boolean):[],n=Number.isInteger(r)?r:0,(n<0||n>=t.length)&&(n=t.length>0?0:-1),await f({autoplay:i})},play:m,pause:h,async stop(){if(r+=1,t=[],n=-1,e){e.pause(),e.removeAttribute(`src`);try{e.load()}catch{}}c()},async seek(t){if(!e)return;let n=Math.max(0,Number(t)||0)/1e3;e.currentTime=Number.isFinite(e.duration)?Math.min(n,e.duration):n,c()},async next(){return p(1,{autoplay:!0})},async previous(){return e&&e.currentTime>3?(e.currentTime=0,c(),!0):p(-1,{autoplay:!0})},async getState(){return s()},subscribe(e){return a.add(e),()=>a.delete(e)},subscribeEvents(e){return o.add(e),()=>o.delete(e)}}}var Ct={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function B(e){return String(e??``).replace(/[&<>"']/g,e=>Ct[e])}function wt(e,t,n,r){let i=t=>{let i=t.target instanceof Element?t.target.closest(n):null;i&&e.contains(i)&&r(t,i)};return e.addEventListener(t,i),()=>e.removeEventListener(t,i)}var Tt=[`songs`,`albums`,`artists`];function Et(e){let t=String(e??``).replace(/^#/,``);return(t.length>0?t.startsWith(`/`)?t:`/${t}`:`/`).replace(/\/+$/,``)||`/`}function Dt(e){try{return decodeURIComponent(e)}catch{return null}}function V(e=window.location.hash){let t=Et(e),n=t.split(`/`).filter(Boolean),[r,i]=n;if(!r)return{name:`home`,path:`/`,segments:n};switch(r){case`library`:{let e=Tt.includes(i)?i:`songs`;return{name:`library`,tab:e,path:`/library/${e}`,segments:n}}case`playlists`:{if(!i)return{name:`playlists`,path:t,segments:n};let e=Dt(i);return e===null?{name:`notFound`,path:t,segments:n}:{name:`playlist`,id:e,path:t,segments:n}}case`albums`:{let e=i?Dt(i):null;return e===null?{name:`notFound`,path:t,segments:n}:{name:`album`,id:e,path:t,segments:n}}case`now-playing`:return{name:`player`,path:t,segments:n};case`search`:return{name:`search`,path:t,segments:n};case`settings`:return{name:`settings`,path:t,segments:n};default:return{name:`notFound`,path:t,segments:n}}}function H(e,{replace:t=!1}={}){let n=`#${e.startsWith(`/`)?e:`/${e}`}`;window.location.hash!==n&&(t?(window.history.replaceState(null,``,n),window.dispatchEvent(new HashChangeEvent(`hashchange`))):window.location.hash=n)}function Ot(e=`/`){window.history.length>1?window.history.back():H(e)}function kt(e){let t=()=>e(V());return window.addEventListener(`hashchange`,t),()=>window.removeEventListener(`hashchange`,t)}function U(e){return`#${e.startsWith(`/`)?e:`/${e}`}`}var At=`Choosing device audio is not available here. Open this page in a browser that supports audio playback, or use the Android app.`,jt=50;async function Mt(){if(!L())return z()?Ft():{ok:!1,reason:`unsupported`,message:At};try{let e=y(await I.pickAudio());return e?{ok:!0,track:e}:{ok:!1,reason:`invalid`,message:`That file does not look like readable audio. Try a different file.`}}catch(e){return console.error(`[import] picker failed`,e),/cancel/i.test(String(e?.message??``))?{ok:!1,reason:`cancelled`,message:``}:{ok:!1,reason:`error`,message:`The file could not be opened. Check that it is an audio file on this device.`}}}var Nt=/\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm)$/i;function Pt(e){return!e||typeof e.name!=`string`?!1:/^audio\//i.test(e.type??``)||Nt.test(e.name)}async function Ft(){let e;try{e=await bt()}catch(e){return console.error(`[import] browser picker failed`,e),{ok:!1,reason:`error`,message:`The file picker could not be opened. Try again.`}}if(!Array.isArray(e)||e.length===0)return{ok:!1,reason:`cancelled`,message:``};let t=[],n=[];for(let r of e.slice(0,jt))if(!Pt(r))n.push(r?.name??`unknown file`);else try{let e=await mt(r),i=vt(r.name),a=await yt(r),o=y({uri:`web://${e}`,fileName:r.name,title:i.title,artist:i.artist??`Unknown artist`,album:`This browser`,durationMs:a*1e3,mimeType:r.type,addedAt:Date.now()});o?t.push(o):n.push(r.name)}catch(e){console.error(`[import] could not store`,r.name,e),n.push(r.name)}return t.length===0?{ok:!1,reason:`invalid`,message:`Those files could not be stored in this browser. Try an MP3, M4A, WAV or OGG file.`}:{ok:!0,tracks:t,skipped:n}}var It=[`#A78BFA`,`#7C6BFF`,`#191B25`],Lt=/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;function Rt(e,t){return typeof e==`string`&&Lt.test(e.trim())?e.trim():t}function zt(e){let t=Array.isArray(e)?e:[];return It.map((e,n)=>Rt(t[n],e))}function Bt(e){let[t,n,r]=zt(e);return`--art-1:${t};--art-2:${n};--art-3:${r}`}function W(e){let[t,n]=zt(e);return`--glow-a:${t};--glow-b:${n}`}function Vt(e){if(typeof e!=`string`)return null;let t=e.trim();return!t||/[\u0000-\u001f\u007f]/.test(t)?null:/^data:image\/(?:png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(t)||/^blob:/i.test(t)?t:t.startsWith(`//`)||t.includes(`\\`)||/^[a-z][a-z0-9+.-]*:/i.test(t)?null:t}function G(e,{className:t=``,alt:n=``,eager:r=!1}={}){let i=Bt(e?.palette),a=Vt(e?.artwork);return a?`<img class="artwork ${t}" src="${B(a)}" alt="${B(n)}" style="${i}" ${r?`fetchpriority="high"`:`loading="lazy"`} decoding="async" />`:`<span class="artwork artwork--fallback ${t}" style="${i}" aria-hidden="true">${B(Array.from(String(e?.title??e?.name??`?`).trim())[0]?.toUpperCase()||`?`)}</span>`}var Ht={home:`<path d="M4.5 10.4 12 4.2l7.5 6.2V19a1.4 1.4 0 0 1-1.4 1.4h-3.8v-5.6H9.7v5.6H5.9A1.4 1.4 0 0 1 4.5 19z"/>`,library:`<rect x="4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.6"/>`,playlists:`<path d="M4 7h9M4 12h9M4 17h5.5"/><path d="M17.5 16.6a2.2 2.2 0 1 0 3.4 1.8V8.4l-3.4.9"/>`,settings:`<path d="M4 7h8M16.5 7H20M4 17h3.5M12 17h8"/><circle cx="14.2" cy="7" r="2.3"/><circle cx="9.7" cy="17" r="2.3"/>`,search:`<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6 20 20"/>`,play:`<path d="M8 5.4v13.2l10.8-6.6z" fill="currentColor" stroke-linejoin="round"/>`,pause:`<rect x="7.4" y="5.4" width="3.3" height="13.2" rx="1.1" fill="currentColor" stroke="none"/><rect x="13.3" y="5.4" width="3.3" height="13.2" rx="1.1" fill="currentColor" stroke="none"/>`,previous:`<path d="M7 5.5v13"/><path d="M18.5 6.4v11.2L10 12z" fill="currentColor" stroke-linejoin="round"/>`,next:`<path d="M17 5.5v13"/><path d="M5.5 6.4v11.2L14 12z" fill="currentColor" stroke-linejoin="round"/>`,queue:`<path d="M4 7h10M4 12h10M4 17h6"/><path d="M16.4 12.6v5.6l4.4-2.8z" fill="currentColor" stroke-linejoin="round"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,chevronRight:`<path d="m9 6 6 6-6 6"/>`,arrowLeft:`<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>`,music:`<path d="M9 18V6.5l10-2V16"/><circle cx="6.6" cy="18" r="2.4"/><circle cx="16.6" cy="16" r="2.4"/>`,disc:`<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/>`,folder:`<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h3.2l1.6 2H18.5A1.5 1.5 0 0 1 20 9.5v8A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5z"/>`,info:`<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2"/><path d="M12 7.8h.01"/>`,sparkles:`<path d="m11 4.5 1.5 4.1 4.1 1.5-4.1 1.5L11 15.7 9.5 11.6 5.4 10.1l4.1-1.5z"/><path d="m18.4 15.6.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>`};function K(e,{size:t=20,className:n=`icon`}={}){return`<svg class="${n}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${Ht[e]??Ht.disc}</svg>`}function Ut(e){let{track:t,isPlaying:n,position:r,duration:i}=e;if(!t)return``;let a=i>0?Math.min(100,Math.max(0,r/i*100)):0,o=B(t.title),s=B(t.artist);return`<div class="mini-player" data-role="mini-player" aria-label="Mini player">
    <a class="mini-player__open" href="#/now-playing" aria-label="Open Now Playing: ${o} by ${s}">
      ${G(t,{className:`mini-player__art`})}
      <span class="mini-player__text">
        <span class="mini-player__title">${o}</span>
        <span class="mini-player__artist">${s}</span>
      </span>
    </a>
    <button class="mini-player__toggle" type="button" data-action="toggle-play" aria-label="${n?`Pause`:`Play`}">
      ${K(n?`pause`:`play`,{size:18})}
    </button>
    <span class="mini-player__progress" aria-hidden="true">
      <span class="mini-player__progress-bar" data-role="mini-progress" style="width:${a.toFixed(2)}%"></span>
    </span>
  </div>`}var Wt=[{route:`home`,label:`Home`,path:`/`,icon:`home`},{route:`search`,label:`Search`,path:`/search`,icon:`search`},{route:`library`,label:`Library`,path:`/library`,icon:`library`},{route:`playlists`,label:`Playlists`,path:`/playlists`,icon:`playlists`},{route:`settings`,label:`Settings`,path:`/settings`,icon:`settings`}];function Gt(){return`<nav class="app-nav" aria-label="Primary">
    ${Wt.map(e=>`<a class="app-nav__item" href="${U(e.path)}" data-nav="${e.route}">
        <span class="app-nav__icon" aria-hidden="true">${K(e.icon,{size:22})}</span>
        <span class="app-nav__label">${e.label}</span>
      </a>`).join(``)}
  </nav>`}var Kt={home:`home`,search:`search`,library:`library`,album:`library`,playlists:`playlists`,playlist:`playlists`,settings:`settings`};function qt(e){let t=Kt[e]??null;for(let e of document.querySelectorAll(`[data-nav]`))e.dataset.nav===t?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}function Jt(e,{eager:t=!1}={}){let n=W(e?.palette),r=B(e?.title??`Untitled album`),i=B(e?.artist??`Unknown artist`);return`<a class="album-card" href="${U(`/albums/${encodeURIComponent(e?.id??``)}`)}" style="${n}">
    <span class="album-card__art">${G(e,{className:`album-card__image`,eager:t})}</span>
    <span class="album-card__title">${r}</span>
    <span class="album-card__meta">${i}</span>
  </a>`}function q({iconName:e=`music`,title:t,description:n,hint:r=``,action:i=``}){return`<div class="empty-state">
    <span class="empty-state__glyph" aria-hidden="true">${K(e,{size:24})}</span>
    <h2 class="empty-state__title">${B(t)}</h2>
    <p class="empty-state__body">${B(n)}</p>
    ${r?`<p class="empty-state__hint">${K(`sparkles`,{size:15})}<span>${B(r)}</span></p>`:``}
    ${i}
  </div>`}function Yt({title:e,hrefPath:t=null,actionLabel:n=`See all`}){return`<div class="section-header">
    <h2 class="section-header__title">${B(e)}</h2>
    ${t?`<a class="section-header__link" href="${B(U(t))}">${B(n)}</a>`:``}
  </div>`}function Xt(e=new Date){let t=e.getHours();return t<5?`Still awake`:t<12?`Good morning`:t<18?`Good afternoon`:`Good evening`}function Zt(e,t,n=null){return t.length?`<section class="rail-section" aria-labelledby="rail-${B(e.toLowerCase().replace(/\s+/g,`-`))}">
    ${Yt({title:e,hrefPath:n})}
    <ul class="rail">
      ${t.map(e=>`<li class="rail__item">${Jt(e)}</li>`).join(``)}
    </ul>
  </section>`:``}function Qt(e){return e?`<section class="hero" style="${W(e.palette)}">
    <div class="hero__art">${G(e,{className:`hero__image`,eager:!0,alt:`Artwork for ${e.title}`})}</div>
    <div class="hero__body">
      <p class="eyebrow">Featured album</p>
      <h2 class="hero__title">${B(e.title)}</h2>
      <p class="hero__meta">${B(e.artist)} · ${B(e.year)} · ${c(e.tracks.length,`track`)}</p>
      <div class="hero__actions">
        <button class="button button--primary" type="button" data-action="play-album" data-album-id="${B(e.id)}" aria-label="Play ${B(e.title)}">
          ${K(`play`,{size:16})} Play album
        </button>
        <a class="button button--ghost" href="${U(`/albums/${encodeURIComponent(e.id)}`)}">View album</a>
      </div>
    </div>
  </section>`:``}function $t(e){return e.length?`<section class="shortcuts" aria-labelledby="shortcuts-title">
    ${Yt({title:`Playlists`,hrefPath:`/playlists`})}
    <ul class="shortcut-list">
      ${e.map(e=>`<li>
            <a class="shortcut" href="${U(`/playlists/${encodeURIComponent(e.id)}`)}" style="${W(e.palette)}">
              <span class="shortcut__mark" aria-hidden="true">${K(`playlists`,{size:18})}</span>
              <span class="shortcut__text">
                <span class="shortcut__name">${B(e.name)}</span>
                <span class="shortcut__meta">${c(e.trackCount,`track`)}</span>
              </span>
              <span class="shortcut__chevron" aria-hidden="true">${K(`chevronRight`,{size:16})}</span>
            </a>
          </li>`).join(``)}
    </ul>
  </section>`:``}function en(){let e=z(),t=L()?`Import an audio file from this device to start your collection. Nothing is copied or uploaded.`:e?`Audio you import stays in this browser. Nothing is uploaded.`:`Native import and playback run in the Android app.`;return`<div class="screen screen--home">
    <header class="screen-head">
      <p class="eyebrow">${Xt()}</p>
      <h1 class="screen-head__title" tabindex="-1">Your sound, after dark.</h1>
      <p class="screen-head__sub">Cinematic Music keeps your collection on this device. No account, no streaming, no noise.</p>
    </header>

    <section class="intro-panel" aria-labelledby="intro-title">
      <span class="intro-panel__orb" aria-hidden="true"></span>
      <div id="intro-title">
        ${q({iconName:`music`,title:`Your library is quiet`,description:e?`Import audio from this device to begin. It plays right here in the browser and never leaves your device.`:`Import an audio file from this device to begin. It stays on your phone and plays through AndroidX Media3, even when the app is in the background.`,hint:t,action:`${L()?`<button class="button button--primary" type="button" data-action="import-audio">Import audio</button>`:``}<a class="button button--ghost" href="${U(`/library`)}">Open the library</a>`})}
      </div>
    </section>

    <section class="next-steps" aria-labelledby="next-steps-title">
      <h2 class="next-steps__title" id="next-steps-title">What this foundation includes</h2>
      <ul class="next-steps__list">
        <li class="next-steps__item">
          <span class="next-steps__icon" aria-hidden="true">${K(`disc`,{size:18})}</span>
          <span><strong>${e?`Browser playback`:`Native playback`}</strong><span>${e?`One audio element with your device’s media controls, so playback follows the system volume and lock screen.`:`AndroidX Media3 and a MediaSessionService own audio, including background and lock-screen controls.`}</span></span>
        </li>
        <li class="next-steps__item">
          <span class="next-steps__icon" aria-hidden="true">${K(`folder`,{size:18})}</span>
          <span><strong>Local import</strong><span>Android’s document picker grants access to only the files you choose. Nothing is uploaded.</span></span>
        </li>
        <li class="next-steps__item">
          <span class="next-steps__icon" aria-hidden="true">${K(`sparkles`,{size:18})}</span>
          <span><strong>Built to stay offline</strong><span>Artwork, type and interface assets ship with the app bundle.</span></span>
        </li>
      </ul>
    </section>
  </div>`}var tn={render(e){let{library:t,demo:n}=e;return t.hasContent?`<div class="screen screen--home">
      <header class="screen-head">
        <p class="eyebrow">${Xt()}</p>
        <h1 class="screen-head__title" tabindex="-1">Your sound, after dark.</h1>
        <p class="screen-head__sub">${n?`A development preview of the player using fictional sample albums.`:`Your local collection, presented the way it deserves.`}</p>
      </header>

      ${Qt(t.featured)}
      ${Zt(`Recently played`,t.recentlyPlayed,`/library/albums`)}
      ${Zt(`Recently added`,t.recentlyAdded,`/library/albums`)}
      ${Zt(`Favourite albums`,t.favourites,`/library/albums`)}
      ${$t(t.playlists)}
    </div>`:en()}};function nn(e,{number:t=null,showArtwork:n=!0}={}){let r=B(e.title),i=B(e.artist),a=B(e.albumTitle),s=`Play ${e.title} by ${e.artist}`;return`<li class="song-row-item">
    <button class="song-row" type="button" data-action="play-track" data-track-id="${B(e.id)}" aria-label="${B(s)}">
      ${t===null?``:`<span class="song-row__number" aria-hidden="true">${String(t).padStart(2,`0`)}</span>`}
      ${n?G(e,{className:`song-row__art`}):``}
      <span class="song-row__text">
        <span class="song-row__title">${r}</span>
        <span class="song-row__meta">${i} · ${a}</span>
      </span>
      <span class="song-row__duration">${o(e.duration)}</span>
      <span class="song-row__play" aria-hidden="true">${K(`play`,{size:15})}</span>
    </button>
  </li>`}var rn=F(`YouTubeAudio`),an=`Saving YouTube audio needs the Android app. This browser preview cannot download music.`,on=`The download failed. Check the link and your connection, then try again.`;function sn(){try{return P.isNativePlatform()&&P.getPlatform()===`android`}catch{return!1}}function cn(e){return String(e?.message??``).split(`
`)[0].trim().slice(0,200)||on}async function ln(e,{onProgress:t}={}){if(!sn())return{ok:!1,message:an};let n=null;typeof t==`function`&&(n=rn.addListener(`downloadProgress`,e=>{t({percent:Math.max(0,Math.min(100,Number(e?.percent)||0)),etaSeconds:Math.max(0,Number(e?.etaSeconds)||0),line:String(e?.line??``)})}));try{return{ok:!0,track:await rn.download({url:String(e??``)})}}catch(e){return console.error(`[youtube] download failed`,e),{ok:!1,message:cn(e)}}finally{Promise.resolve(n).then(e=>e?.remove?.()).catch(()=>{})}}var un=``,dn=[{id:`songs`,label:`Songs`},{id:`albums`,label:`Albums`},{id:`artists`,label:`Artists`}];function fn(e){return`<nav class="segmented" aria-label="Library sections">
    ${dn.map(t=>`<a class="segmented__item" href="${U(`/library/${t.id}`)}"${t.id===e?` aria-current="page"`:``}>${t.label}</a>`).join(``)}
  </nav>`}function pn(e){return`<ul class="song-list" data-queue="library-songs">
    ${e.map(e=>nn(e)).join(``)}
  </ul>`}function mn(e){return`<ul class="album-grid">
    ${e.map(e=>`<li class="album-grid__item">${Jt(e)}</li>`).join(``)}
  </ul>`}function hn(e){return`<ul class="artist-list">
    ${e.map(e=>`<li class="artist-row">
          <span class="artist-row__art" aria-hidden="true">${K(`disc`,{size:20})}</span>
          <span class="artist-row__text">
            <span class="artist-row__name">${B(e.name)}</span>
            <span class="artist-row__meta">${c(e.albumCount,`album`)} · ${c(e.trackCount,`track`)}</span>
          </span>
        </li>`).join(``)}
  </ul>`}function gn(e){return`<div class="import-bar">
    <div class="import-bar__text">
      <p class="import-bar__title">Save YouTube audio as MP3</p>
      <p class="import-bar__hint">Paste a video link and the audio track is saved into this app, then plays offline like any imported file. Only save content you have the rights to.</p>
    </div>
    <form class="download-form" data-role="youtube-form" novalidate>
      <label class="sr-only" for="youtube-url">YouTube video link</label>
      <input id="youtube-url" class="search__input" type="url" inputmode="url" data-role="youtube-url" placeholder="https://www.youtube.com/watch?v=…" autocomplete="off" spellcheck="false" />
      <button class="button button--primary button--small" type="submit" data-role="youtube-submit">Save MP3</button>
    </form>
    <p class="download-status" data-role="download-status" role="status" aria-live="polite"${e?``:` hidden`}>${B(e)}</p>
  </div>`}function _n(e,t){let n=z();if(t)return{title:`No matches`,description:`Nothing in this section matches that search. Try a different word, or clear the field.`};let r={songs:{title:`No songs yet`,description:n?`Choose audio files from this device and they will appear here, ready to play in this browser.`:`Choose an audio file from this device and it will appear here, ready to play through AndroidX Media3.`},albums:{title:`No albums yet`,description:`Albums are grouped automatically from imported tracks. Artwork and album metadata will appear here once import exists.`},artists:{title:`No artists yet`,description:`Artists are derived from your imported tracks — no manual tagging required.`}};return r[e]??r.songs}function vn(e,t,n){let r=String(n??``);if(!e.hasContent)return q({iconName:t===`albums`?`disc`:`music`,..._n(t,!1),hint:``});let i={songs:()=>_(e.songs,r),albums:()=>te(e.albums,r),artists:()=>ne(e.artists,r)}[t]();return i.length===0?q({iconName:`search`,..._n(t,!0),hint:`Search checks titles, artists and album names.`}):t===`songs`?pn(i):t===`albums`?mn(i):hn(i)}function yn(e,t,n){if(!e.hasContent)return`Library is empty.`;let r={songs:()=>_(e.songs,n).length,albums:()=>te(e.albums,n).length,artists:()=>ne(e.artists,n).length}[t]();return`${r} ${r===1?`result`:`results`} in ${t}.`}var bn={render(e,t){let n=t?.tab??`songs`,{library:r}=e,i=e.ui.search??``,a={songs:r.songs.length,albums:r.albums.length,artists:r.artists.length}[n];return`<div class="screen screen--library">
      <header class="screen-head">
        <p class="eyebrow">Your collection</p>
        <h1 class="screen-head__title" tabindex="-1">Library</h1>
        <p class="screen-head__sub">${r.hasContent?`${c(a,n===`songs`?`song`:n===`albums`?`album`:`artist`)} in ${n}.`:`Everything you import will be organised here automatically.`}</p>
      </header>

      ${e.demo?``:`<div class="import-bar">
        <div class="import-bar__text">
          <p class="import-bar__title">Add music from this device</p>
          <p class="import-bar__hint">${L()?`Uses Android’s document picker. Only the file you choose is opened — no access to your whole library.`:z()?`Choose files from this device. They are stored in this browser only, and nothing is uploaded.`:`Import is not available in this browser. Open the Android app to add music.`}</p>
        </div>
        <button class="button button--primary button--small" type="button" data-action="import-audio">
          ${K(`folder`,{size:15})} Import audio
        </button>
      </div>`}

      ${e.demo||!sn()?``:gn(un)}

      ${fn(n)}

      ${r.hasContent?`<div class="search" role="search">
              <span class="search__icon" aria-hidden="true">${K(`search`,{size:18})}</span>
              <label class="sr-only" for="library-search">Search your library</label>
              <input id="library-search" class="search__input" type="search" data-role="library-search" placeholder="Search songs, albums, artists" autocomplete="off" spellcheck="false" value="${B(i)}" />
            </div>`:``}

      <p class="sr-only" role="status" aria-live="polite" data-role="result-count">${yn(r,n,i)}</p>

      <div class="library-results" data-role="library-results">
        ${vn(r,n,i)}
      </div>
    </div>`},mount(e,{state:t,route:n}){let r=[],i=e.querySelector(`[data-role="library-search"]`),a=e.querySelector(`[data-role="library-results"]`),o=e.querySelector(`[data-role="result-count"]`);if(i&&a){let e=n?.tab??`songs`,s=()=>{xe({search:i.value},{notify:!1}),a.innerHTML=vn(t.library,e,i.value),o&&(o.textContent=yn(t.library,e,i.value))};i.addEventListener(`input`,s),r.push(()=>i.removeEventListener(`input`,s))}let s=e.querySelector(`[data-role="youtube-form"]`);if(s){let t=e.querySelector(`[data-role="youtube-url"]`),n=e.querySelector(`[data-role="youtube-submit"]`),i=e.querySelector(`[data-role="download-status"]`),a=e=>{un=e,i&&(i.textContent=e,i.hidden=!e)},o=e=>{n&&(e?n.dataset.busy=`true`:delete n.dataset.busy,n.toggleAttribute(`aria-busy`,e),n.disabled=e)},c=async e=>{if(e.preventDefault(),n?.dataset.busy===`true`)return;let r=t?.value?.trim()??``;if(!r){a(`Paste a YouTube video link first.`),t?.focus();return}o(!0),a(`Starting the download…`);let i=await ln(r,{onProgress:({percent:e,line:t})=>{e>0?a(`Downloading… ${e}%`):t&&a(t)}});if(o(!1),!i.ok){a(i.message);return}let s=me(i.track);s.track?(t&&(t.value=``),a(`Saved “${s.track.title}” to your library.`),Ce()):a(`That download could not be added to the library.`)};s.addEventListener(`submit`,c),r.push(()=>s.removeEventListener(`submit`,c))}return r.length>0?()=>r.forEach(e=>e()):void 0}};function xn(e){let t=W(e.palette);return`<li class="playlist-card-item">
    <a class="playlist-card" href="${U(`/playlists/${encodeURIComponent(e.id)}`)}" style="${t}">
      <span class="playlist-card__cover" aria-hidden="true">
        <span class="playlist-card__ring"></span>
        ${K(`playlists`,{size:24})}
      </span>
      <span class="playlist-card__body">
        <span class="playlist-card__name">${B(e.name)}</span>
        <span class="playlist-card__meta">${c(e.trackCount,`track`)} · ${s(e.duration)}</span>
        <span class="playlist-card__description">${B(e.description)}</span>
      </span>
      <span class="playlist-card__chevron" aria-hidden="true">${K(`chevronRight`,{size:18})}</span>
    </a>
  </li>`}var Sn={title:`Playlists`,render(e){let{library:t}=e;return`<div class="screen screen--playlists">
      <header class="screen-head">
        <p class="eyebrow">Curated by you</p>
        <h1 class="screen-head__title" tabindex="-1">Playlists</h1>
        <p class="screen-head__sub">Short paths through your collection, built for a mood or a moment.</p>
      </header>

      ${t.playlists.length?`<ul class="playlist-list">${t.playlists.map(xn).join(``)}</ul>`:`<div class="intro-panel">
              ${q({iconName:`playlists`,title:`No playlists yet`,description:`Playlists you create will be kept on this device. Creating and editing them arrives alongside local music import.`,hint:``,action:`<a class="button button--ghost" href="${U(`/library`)}">Browse the library</a>`})}
            </div>`}
    </div>`}},Cn={title:`Playlist`,render(e,t){let n=h(e.library,t.id);return n?`<div class="screen screen--playlist">
      <a class="back-link" href="${U(`/playlists`)}">${K(`arrowLeft`,{size:16})} All playlists</a>

      <header class="collection-hero" style="${W(n.palette)}">
        <span class="collection-hero__cover" aria-hidden="true">
          <span class="collection-hero__ring"></span>
          ${K(`playlists`,{size:30})}
        </span>
        <div class="collection-hero__body">
          <p class="eyebrow">Playlist</p>
          <h1 class="collection-hero__title" tabindex="-1">${B(n.name)}</h1>
          <p class="collection-hero__meta">${c(n.trackCount,`track`)} · ${s(n.duration)}</p>
          <p class="collection-hero__description">${B(n.description)}</p>
          ${n.tracks.length?`<button class="button button--primary" type="button" data-action="play-playlist" data-playlist-id="${B(n.id)}" aria-label="Play ${B(n.name)} (UI preview)">
                ${K(`play`,{size:16})} Play playlist
              </button>`:``}
        </div>
      </header>

      ${n.tracks.length?`<ul class="song-list" data-queue="playlist-tracks">
            ${n.tracks.map((e,t)=>nn(e,{number:t+1})).join(``)}
          </ul>`:q({iconName:`music`,title:`This playlist is empty`,description:`Add tracks once playlist editing is available. Nothing here is pretend music.`})}
    </div>`:`<div class="screen">
        <a class="back-link" href="${U(`/playlists`)}">${K(`arrowLeft`,{size:16})} All playlists</a>
        <header class="screen-head">
          <h1 class="screen-head__title" tabindex="-1">Playlist not found</h1>
        </header>
        ${q({iconName:`info`,title:`This playlist is not here`,description:`The link may be old, or the playlist has not been created yet.`,action:`<a class="button button--ghost" href="${U(`/playlists`)}">Back to playlists</a>`})}
      </div>`}},wn={title:`Album`,render(e,t){let n=m(e.library,t.id);if(!n)return`<div class="screen">
        <a class="back-link" href="${U(`/library/albums`)}">${K(`arrowLeft`,{size:16})} All albums</a>
        <header class="screen-head">
          <h1 class="screen-head__title" tabindex="-1">Album not found</h1>
        </header>
        ${q({iconName:`info`,title:`This album is not here`,description:`It may have been removed, or the link is out of date.`,action:`<a class="button button--ghost" href="${U(`/library/albums`)}">Back to albums</a>`})}
      </div>`;let r=s(l(n.tracks));return`<div class="screen screen--album">
      <a class="back-link" href="${U(`/library/albums`)}">${K(`arrowLeft`,{size:16})} All albums</a>

      <header class="album-hero" style="${W(n.palette)}">
        <div class="album-hero__art">
          ${G(n,{className:`album-hero__image`,eager:!0,alt:`Artwork for ${n.title}`})}
        </div>
        <div class="album-hero__body">
          <p class="eyebrow">Album</p>
          <h1 class="album-hero__title" tabindex="-1">${B(n.title)}</h1>
          <p class="album-hero__artist">${B(n.artist)}</p>
          <p class="album-hero__meta">${B(n.year)} · ${c(n.tracks.length,`track`)} · ${r}</p>
          <button class="button button--primary" type="button" data-action="play-album" data-album-id="${B(n.id)}" aria-label="Play ${B(n.title)} (UI preview)">
            ${K(`play`,{size:16})} Play album
          </button>
        </div>
      </header>

      <ul class="song-list" data-queue="album-tracks">
        ${n.tracks.map(e=>nn(e,{number:e.trackNumber,showArtwork:!1})).join(``)}
      </ul>
    </div>`}},J=!1;function Tn(e){return e.duration>0?Math.min(100,Math.max(0,e.position/e.duration*100)):0}function En(e){return e.queue.map((t,n)=>{let r=n===e.index;return`<li>
        <button class="queue-row${r?` queue-row--current`:``}" type="button" data-action="play-track" data-track-id="${B(t.id)}"${r?` aria-current="true"`:``}>
          <span class="queue-row__index" aria-hidden="true">${r?K(`play`,{size:13}):String(n+1).padStart(2,`0`)}</span>
          <span class="queue-row__text">
            <span class="queue-row__title">${B(t.title)}</span>
            <span class="queue-row__meta">${B(t.artist)}</span>
          </span>
          <span class="queue-row__duration">${o(t.duration)}</span>
        </button>
      </li>`}).join(``)}function Dn(e){return e.engine===`native`?`AndroidX Media3 · keeps playing in the background with notification and lock-screen controls`:e.engine===`web`?`Browser audio · plays while this tab is open, with your device’s media controls`:e.engine===`unavailable`?`Playback is not available in this browser — open the Android app to listen`:`UI preview · playback is simulated, no audio engine is connected yet`}function On(e){return`<dialog class="queue-sheet" data-role="queue" aria-labelledby="queue-title">
    <div class="queue-sheet__head">
      <div>
        <p class="eyebrow">Up next</p>
        <h2 class="queue-sheet__title" id="queue-title">Queue</h2>
      </div>
      <button class="icon-button" type="button" data-action="close-queue" aria-label="Close queue">
        ${K(`close`,{size:18})}
      </button>
    </div>
    <p class="queue-sheet__meta">${c(e.queue.length,`track`)} in this queue</p>
    <ul class="queue-list" data-queue="player-queue">${En(e)}</ul>
  </dialog>`}function kn(e){return`<section class="now-playing now-playing--empty" aria-labelledby="player-empty-title">
    <header class="now-playing__bar">
      <button class="icon-button" type="button" data-action="close-player" aria-label="Close Now Playing">
        ${K(`chevronDown`,{size:20})}
      </button>
      <span class="now-playing__eyebrow">Now playing</span>
      <span class="now-playing__spacer" aria-hidden="true"></span>
    </header>
    <div class="now-playing__empty-body">
      <h1 class="sr-only" id="player-empty-title" tabindex="-1">Now playing</h1>
      ${q({iconName:`disc`,title:`Nothing playing`,description:e.demo?`Choose a track from the library to preview the player. This is a visual simulation only.`:z()?`Import audio from this device and it will appear here, ready to play in this browser.`:`Import an audio file from your device and it will appear here, ready to play through AndroidX Media3.`,hint:``,action:`<a class="button button--ghost" href="#/library">Browse the library</a>`})}
    </div>
  </section>`}function An(e,t){let{track:n,isPlaying:r,position:i,duration:a}=t,s=m(e.library,n.albumId),c=Bt(n.palette),l=Tn(t);return`<section class="now-playing${r?` is-playing`:``}" style="${c}" aria-labelledby="player-title">
    <div class="now-playing__veil" aria-hidden="true"></div>

    <header class="now-playing__bar">
      <button class="icon-button" type="button" data-action="close-player" aria-label="Close Now Playing">
        ${K(`chevronDown`,{size:20})}
      </button>
      <span class="now-playing__eyebrow">Now playing</span>
      <button class="icon-button" type="button" data-action="open-queue" aria-label="Open queue" aria-haspopup="dialog">
        ${K(`queue`,{size:20})}
      </button>
    </header>

    <div class="now-playing__art">
      ${G(n,{className:`now-playing__image`,eager:!0,alt:`Artwork for ${n.albumTitle}`})}
    </div>

    <div class="now-playing__body">
      <div class="now-playing__info">
        <p class="now-playing__album">${B(s?`${s.title} · ${s.year}`:n.albumTitle)}</p>
        <h1 class="now-playing__title" id="player-title" tabindex="-1">${B(n.title)}</h1>
        <p class="now-playing__artist">${B(n.artist)}</p>
      </div>

      <div class="now-playing__scrub">
        <label class="sr-only" for="player-scrubber">Seek position</label>
        <input
          id="player-scrubber"
          class="scrubber"
          type="range"
          min="0"
          max="1000"
          step="1"
          value="${Math.round(l*10)}"
          style="--progress:${l.toFixed(2)}%"
          data-role="scrubber"
          aria-valuetext="${o(i)} of ${o(a)}"
        />
        <div class="now-playing__times">
          <span data-role="elapsed">${o(i)}</span>
          <span data-role="duration">${o(a)}</span>
        </div>
      </div>

      <div class="now-playing__controls">
        <button class="transport-button" type="button" data-action="previous" aria-label="Previous track">
          ${K(`previous`,{size:24})}
        </button>
        <button class="transport-button transport-button--play" type="button" data-action="toggle-play" data-role="transport-toggle" aria-label="${r?`Pause`:`Play`}">
          ${K(r?`pause`:`play`,{size:30})}
        </button>
        <button class="transport-button" type="button" data-action="next" aria-label="Next track">
          ${K(`next`,{size:24})}
        </button>
      </div>

      <p class="now-playing__note" data-role="engine-note">
        ${K(t.engine===`native`||t.engine===`web`?`disc`:`sparkles`,{size:14})}
        <span>${Dn(t)}</span>
      </p>
    </div>

    ${On(t)}
  </section>`}function jn(e,t){let n=Tn(t),r=e.querySelector(`[data-role="scrubber"]`);r&&(r.value=String(Math.round(n*10)),r.style.setProperty(`--progress`,`${n.toFixed(2)}%`),r.setAttribute(`aria-valuetext`,`${o(t.position)} of ${o(t.duration)}`));let i=e.querySelector(`[data-role="elapsed"]`);i&&(i.textContent=o(t.position));let a=e.querySelector(`[data-role="duration"]`);a&&(a.textContent=o(t.duration))}function Mn(e,t){let n=e.querySelector(`[data-role="transport-toggle"]`);if(!n)return;n.innerHTML=K(t.isPlaying?`pause`:`play`,{size:30}),n.setAttribute(`aria-label`,t.isPlaying?`Pause`:`Play`);let r=e.querySelector(`[data-role="engine-note"] span`);r&&(r.textContent=Dn(t));let i=e.querySelector(`.now-playing`);i&&i.classList.toggle(`is-playing`,t.isPlaying)}var Nn={title:`Now playing`,render(e){let t=Le();return t.track?An(e,t):kn(e)},mount(e){let t=new AbortController,{signal:n}=t,r=e.querySelector(`[data-role="queue"]`);if(e.querySelector(`[data-action="open-queue"]`)?.addEventListener(`click`,()=>{J=!0,r?.showModal?.()},{signal:n}),e.querySelector(`[data-action="close-queue"]`)?.addEventListener(`click`,()=>{J=!1,r?.close()},{signal:n}),r?.addEventListener(`close`,()=>{J=!1},{signal:n}),r?.addEventListener(`click`,e=>{e.target===r&&(J=!1,r.close())},{signal:n}),J&&r)try{r.showModal()}catch{J=!1}e.querySelector(`[data-role="scrubber"]`)?.addEventListener(`input`,e=>{He(Number(e.target.value)/1e3)},{signal:n});let i=Ie(({type:t,state:n})=>{t===`progress`?jn(e,n):t===`state`&&(Mn(e,n),jn(e,n))});return()=>{t.abort(),i()}}},Pn=/^[A-Za-z0-9_-]{11}$/,Fn=/^audio\/(?:mp4|webm|mpeg)$/,In=[`googlevideo.com`,`youtube.com`];function Ln(e){let t=String(e??``).trim();if(!/^https:\/\//i.test(t))return!1;let n;try{n=new URL(t)}catch{return!1}if(n.protocol!==`https:`||n.username||n.password||n.port&&n.port!==`443`)return!1;let r=n.hostname.toLowerCase();return In.some(e=>r===e||r.endsWith(`.${e}`))}function Y(e,t){return String(e??``).replace(/[\u0000-\u001f\u007f]/g,` `).replace(/\s+/g,` `).trim().slice(0,200)||t}function Rn(e){let t=String(e?.videoId??``).trim();if(!Pn.test(t))return null;let n=Math.max(0,Math.round(Number(e?.durationSeconds)||0));return{videoId:t,title:Y(e?.title,`Unknown title`),artist:Y(e?.artist,`Unknown artist`),duration:n}}function zn(e){if(!Array.isArray(e))return[];let t=new Set,n=[];for(let r of e){let e=Rn(r);e&&!t.has(e.videoId)&&(t.add(e.videoId),n.push(e))}return n}function Bn(e,t){let n=String(e?.videoId??``).trim();if(!Pn.test(n))return null;let r=String(t?.url??``).trim();if(!Ln(r))return null;let i=String(t?.mimeType??``).trim().toLowerCase();return Fn.test(i)?{id:`ytm-${n}`,videoId:n,title:Y(e?.title,`Unknown title`),artist:Y(e?.artist,`Unknown artist`),albumTitle:`YouTube Music`,duration:Math.max(0,Math.round(Number(e?.duration)||0)),uri:r,stream:!0,mimeType:i,palette:[`#A78BFA`,`#7C6BFF`,`#191B25`]}:null}function Vn(e){return String(e?.message??``).split(`
`)[0].trim().slice(0,200)||`The YouTube request failed. Check your connection and try again.`}var Hn=F(`YouTubeMusic`),Un=`YouTube Music search runs in the Android app. This browser preview cannot reach the bundled extractor.`,Wn=`The search failed. Check your connection and try again.`,Gn=`No songs matched that search. Try different words.`;function X(){try{return P.isNativePlatform()&&P.getPlatform()===`android`}catch{return!1}}async function Kn(e,{limit:t=12}={}){let n=String(e??``).trim();if(!n)return{ok:!1,results:[],message:`Type a song, artist or album first.`};if(!X())return{ok:!1,results:[],message:Un};try{let e=zn((await Hn.search({query:n,limit:Math.min(Math.max(Number(t)||12,1),25)}))?.results);return e.length===0?{ok:!1,results:[],message:Gn}:{ok:!0,results:e,message:``}}catch(e){return console.error(`[youtube-music] search failed`,e),{ok:!1,results:[],message:Vn(e)||Wn}}}async function qn(e){let t=String(e??``).trim();if(!/^[A-Za-z0-9_-]{11}$/.test(t))return{ok:!1,message:`That is not a YouTube video.`};if(!X())return{ok:!1,message:Un};try{let e=await Hn.resolve({videoId:t}),n=String(e?.url??``).trim();return Ln(n)?{ok:!0,stream:{url:n,mimeType:String(e?.mimeType??``).trim().toLowerCase(),codec:String(e?.codec??``).slice(0,40),bitrateKbps:Math.max(0,Number(e?.bitrateKbps)||0)}}:{ok:!1,message:`YouTube returned a stream this app will not load.`}}catch(e){return console.error(`[youtube-music] resolve failed`,e),{ok:!1,message:Vn(e)}}}var Jn=``,Z=[],Yn=``,Q=null;function Xn(){return q({iconName:`search`,title:`Find something to play`,description:`Search by song, artist or album. The audio is resolved on this device and streamed through the same Media3 player as your local files.`,hint:`No API key and no account. Some tracks are restricted by YouTube, and those say so instead of failing silently.`})}function Zn(){return q({iconName:`search`,title:`Search runs in the Android app`,description:`YouTube Music search uses the bundled yt-dlp extractor on the device. Open the Android build to search and stream.`,hint:`The library, playlists and local playback still work in this preview.`})}function Qn(e){return e.map((e,t)=>{let n=Q===e.videoId,r=[e.artist,e.duration?o(e.duration):``].filter(Boolean).join(` · `);return`<li>
        <button class="song-row" type="button" data-stream-index="${t}"${n?` disabled aria-busy="true"`:``}>
          <span class="song-row__number" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>
          <span class="song-row__text">
            <span class="song-row__title">${B(e.title)}</span>
            <span class="song-row__meta">${B(n?`Preparing the stream…`:r)}</span>
          </span>
          <span class="song-row__play" aria-hidden="true">${K(n?`disc`:`play`,{size:14})}</span>
        </button>
      </li>`}).join(``)}function $n(){return Z.length===0?Xn():`<ul class="song-list" data-role="stream-list">${Qn(Z)}</ul>`}var er={title:`YouTube Music`,render(){let e=X();return`<div class="screen screen--library">
      <header class="screen-head">
        <p class="eyebrow">Discover</p>
        <h1 class="screen-head__title" tabindex="-1">YouTube Music</h1>
        <p class="screen-head__sub">Search songs and play them directly. No Google API key, no account.</p>
      </header>

      ${e?`<div class="import-bar">
              <div class="import-bar__text">
                <p class="import-bar__title">Search the catalogue</p>
                <p class="import-bar__hint">Audio is extracted on this device and streamed through Media3. Only listen to what you have the rights to.</p>
              </div>
              <form class="download-form" data-role="stream-form" novalidate>
                <label class="sr-only" for="stream-query">Search YouTube Music</label>
                <input
                  id="stream-query"
                  class="search__input"
                  type="search"
                  data-role="stream-query"
                  placeholder="Song, artist or album"
                  autocomplete="off"
                  spellcheck="false"
                  value="${B(Jn)}"
                />
                <button class="button button--primary button--small" type="submit" data-role="stream-submit">
                  ${K(`search`,{size:15})} Search
                </button>
              </form>
            </div>`:Zn()}

      <p class="download-status" data-role="stream-status" role="status" aria-live="polite"${Yn?``:` hidden`}>${B(Yn)}</p>

      <div data-role="stream-results">${e?$n():``}</div>
    </div>`},mount(e){if(!X())return;let t=e.querySelector(`[data-role="stream-form"]`),n=e.querySelector(`[data-role="stream-query"]`),r=e.querySelector(`[data-role="stream-submit"]`),i=e.querySelector(`[data-role="stream-status"]`),a=e.querySelector(`[data-role="stream-results"]`),o=e=>{Yn=e,i&&(i.textContent=e,i.hidden=!e)},s=e=>{r&&(e?r.dataset.busy=`true`:delete r.dataset.busy,r.toggleAttribute(`aria-busy`,e),r.disabled=e)},c=()=>{a&&(a.innerHTML=$n())},l=async e=>{if(e.preventDefault(),r?.dataset.busy===`true`)return;let t=n?.value?.trim()??``;if(!t){o(`Type a song, artist or album first.`),n?.focus();return}s(!0),o(`Searching YouTube Music…`),Jn=t;let i=await Kn(t);s(!1),i.ok?(Z=i.results,c(),o(`${i.results.length} ${i.results.length===1?`result`:`results`} for “${t}”.`)):(Z=[],c(),o(i.message))},u=async e=>{let t=e.target.closest?.(`[data-stream-index]`);if(!t||!a?.contains(t)||Q)return;let n=Z[Number(t.dataset.streamIndex)];if(!n)return;Q=n.videoId,c(),o(`Preparing the stream…`);let r=await qn(n.videoId);if(Q=null,c(),!r.ok){o(r.message);return}let i=Bn(n,r.stream);i?Re([i],i.id)?(o(`Playing “${i.title}”.`),H(`/now-playing`)):o(`Playback requires the Android app.`):o(`That stream could not be played safely.`)};return t?.addEventListener(`submit`,l),a?.addEventListener(`click`,u),()=>{t?.removeEventListener(`submit`,l),a?.removeEventListener(`click`,u),Q=null}}},tr=`0.1.0`;function nr(){let e=P.getPlatform();return e===`android`?`Android · Capacitor`:e===`ios`?`iOS · Capacitor`:z()?`Web browser`:`Web preview`}function $({iconName:e,label:t,hint:n,value:r=null,tag:i=null}){return`<div class="settings-row">
    <span class="settings-row__icon" aria-hidden="true">${K(e,{size:18})}</span>
    <span class="settings-row__text">
      <span class="settings-row__label">${t}</span>
      <span class="settings-row__hint">${n}</span>
    </span>
    ${r?`<span class="settings-row__value">${r}</span>`:``}
    ${i?`<span class="tag">${i}</span>`:``}
  </div>`}function rr(){return`${window.location.pathname||`/`}#/settings`}var ir={title:`Settings`,render(e){let{demo:t,library:n}=e,r=L(),i=!r&&z();return`<div class="screen screen--settings">
      <header class="screen-head">
        <p class="eyebrow">Preferences</p>
        <h1 class="screen-head__title" tabindex="-1">Settings</h1>
        <p class="screen-head__sub">Library, playback and application details. Nothing here leaves the device.</p>
      </header>

      ${t?`<div class="demo-banner" role="status">
              <span class="demo-banner__dot" aria-hidden="true"></span>
              <span><strong>Development preview active.</strong> Fictional sample albums are loaded and the transport is a UI simulation.</span>
              <a class="demo-banner__link" href="${rr()}">Leave preview</a>
            </div>`:``}

      <section class="settings-group" aria-labelledby="settings-library">
        <h2 class="settings-group__title" id="settings-library">Music library</h2>
        <div class="settings-card">
          ${$({iconName:`folder`,label:`Music folders`,hint:`Choose which folders on this device are scanned for audio.`,tag:`Planned`})}
          ${$({iconName:`music`,label:`Imported tracks`,hint:i?`Audio files you picked here, stored in this browser.`:`Audio files you picked with Android’s document picker.`,value:`${n.songs.length} ${n.songs.length===1?`track`:`tracks`}`})}
        </div>
      </section>

      <section class="settings-group" aria-labelledby="settings-playback">
        <h2 class="settings-group__title" id="settings-playback">Playback</h2>
        <div class="settings-card">
          ${$({iconName:`disc`,label:`Audio engine`,hint:r?`AndroidX Media3 ExoPlayer inside a MediaSessionService, with background and lock-screen controls.`:t?`Simulated transport for the development preview; no audio is decoded.`:i?`This browser’s audio element, with the system media controls. Audio never leaves the device.`:`Playback is not available in this browser.`,value:r?`Media3`:t?`Simulation`:i?`Browser audio`:`Unavailable`})}
          ${$({iconName:`settings`,label:`Playback settings`,hint:`Crossfade, gapless playback and headphone behaviour.`,tag:`Planned`})}
        </div>
      </section>

      <section class="settings-group" aria-labelledby="settings-about">
        <h2 class="settings-group__title" id="settings-about">About</h2>
        <div class="settings-card">
          ${$({iconName:`info`,label:`Application`,hint:`Temporary project name.`,value:`Cinematic Music`})}
          ${$({iconName:`info`,label:`Version`,hint:`Frontend prototype build.`,value:tr})}
          ${$({iconName:`info`,label:`Platform`,hint:`Runtime currently hosting the interface.`,value:nr()})}
          ${$({iconName:`disc`,label:`Library mode`,hint:`Where the current library snapshot comes from.`,value:t?`Development preview`:n.hasContent?`Imported local files`:`Empty · no import yet`})}
        </div>
      </section>

      

      <p class="settings-footer">Offline by design. No account, no ads, no tracking.</p>
    </div>`}},ar={title:`Not found`,render(){return`<div class="screen">
      <header class="screen-head">
        <p class="eyebrow">Lost signal</p>
        <h1 class="screen-head__title" tabindex="-1">This screen is not here</h1>
      </header>
      ${q({iconName:`info`,title:`Route not found`,description:`That link does not point anywhere in the prototype. Everything in the app is reachable from Home.`,action:`<a class="button button--primary" href="${U(`/`)}">Back home</a>`})}
    </div>`}},or={home:tn,library:bn,playlists:Sn,playlist:Cn,album:wn,player:Nn,search:er,settings:ir,notFound:ar},sr=`<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" focusable="false">
  <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55"/>
  <circle cx="16" cy="16" r="3" fill="currentColor"/>
  <path d="M16 4v12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;function cr({demo:e}){return`<div class="app${e?` app--demo`:``}">
    <header class="app-header">
      <a class="brand" href="#/" aria-label="Cinematic Music — home">
        <span class="brand__mark" aria-hidden="true">${sr}</span>
        <span class="brand__text">
          <span class="brand__name">Cinematic</span>
          <span class="brand__sub">Music</span>
        </span>
      </a>
      ${e?`<span class="dev-chip" role="status" title="Development preview: sample albums, no imported music"><span class="dev-chip__dot" aria-hidden="true"></span>Dev preview</span>`:``}
    </header>

    <p class="app-notice" data-role="notice" role="status" aria-live="polite" hidden></p>

    <main id="app-main" class="app-main" tabindex="-1"></main>

    <div class="mini-player-slot" data-role="mini-player-slot"></div>

    ${Gt()}
  </div>`}function lr(e){e.innerHTML=cr(C());let t=e.querySelector(`#app-main`),n=e.querySelector(`[data-role="mini-player-slot"]`),r=e.querySelector(`[data-role="notice"]`),i=null,a=null;function o(e){r&&e&&(r.textContent=e,r.hidden=!1,a&&window.clearTimeout(a),a=window.setTimeout(()=>{r.hidden=!0},7e3))}function s(){let e=Le();n.innerHTML=Ut(e);let t=n.querySelector(`[data-role="mini-progress"]`);t&&e.duration>0&&(t.style.width=`${Math.min(100,e.position/e.duration*100).toFixed(2)}%`)}function c({focus:e=!0}={}){let n=V(),r=C(),a=or[n.name]??ar;typeof i==`function`&&i(),i=null;try{t.innerHTML=a.render(r,n),i=a.mount?.(t,{state:r,route:n})??null}catch(e){console.error(`[shell] failed to render route`,n.path,e),t.innerHTML=`<div class="screen"><h1 class="screen-head__title" tabindex="-1">Something went wrong</h1><p class="screen-head__sub">This screen could not be displayed.</p><a class="button button--ghost" href="#/">Back home</a></div>`,i=null}qt(n.name);let o=t.querySelector(`h1`)?.textContent?.trim()||a.title;document.title=o?`${o} · Cinematic Music`:`Cinematic Music`,window.scrollTo(0,0),e&&requestAnimationFrame(()=>{(t.querySelector(`h1`)??t)?.focus?.({preventScroll:!0})})}s(),c({focus:!1}),kt(()=>c({focus:!0})),be(()=>{s(),c({focus:!1})}),Ie(({type:e,state:t,message:r})=>{if(e===`track`)s(),V().name===`player`&&c({focus:!1});else if(e===`state`)s();else if(e===`notice`)o(r??`Something went wrong.`);else if(e===`progress`){let e=n.querySelector(`[data-role="mini-progress"]`);e&&t.duration>0&&(e.style.width=`${Math.min(100,t.position/t.duration*100).toFixed(2)}%`)}}),wt(e,`click`,`[data-action]`,(e,t)=>{let n=t.dataset.action;if(n){if(n===`toggle-play`)e.preventDefault(),ze();else if(n===`next`)Be();else if(n===`previous`)Ve();else if(n===`close-player`)Ot(`/`);else if(n===`import-audio`){if(e.preventDefault(),t.dataset.busy===`true`)return;t.dataset.busy=`true`,t.setAttribute(`aria-busy`,`true`),Mt().then(e=>{if(!e.ok){e.message&&o(e.message);return}let t=(e.tracks??(e.track?[e.track]:[])).map(e=>me(e).track).filter(Boolean);t.length!==0&&(Ce(),o(t.length===1?`Added “${t[0].title}” to your library.`:`Added ${t.length} tracks to your library.`),H(`/library/songs`))}).finally(()=>{delete t.dataset.busy,t.removeAttribute(`aria-busy`)})}else if(n===`play-track`){let e=t.dataset.trackId;if(!e)return;let n=t.closest(`[data-queue]`);Re((n?Array.from(n.querySelectorAll(`[data-track-id]`)).map(e=>e.dataset.trackId):[e]).map(e=>ee(C().library,e)).filter(Boolean),e),H(`/now-playing`)}else if(n===`play-album`){let e=m(C().library,t.dataset.albumId);if(!e||e.tracks.length===0)return;Re(e.tracks,e.tracks[0].id),H(`/now-playing`)}else if(n===`play-playlist`){let e=h(C().library,t.dataset.playlistId);if(!e||e.tracks.length===0)return;Re(e.tracks,e.tracks[0].id),H(`/now-playing`)}}}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(document.querySelector(`dialog[open]`)||V().name===`player`&&Ot(`/`))})}var ur=document.querySelector(`#app`);if(ur){let e=n(),t=L(),r=!t&&z();Se({demo:e}),Pe({mode:e?`simulation`:t?`native`:r?`web`:`unavailable`,bridge:t?at():r?St():null}),lr(ur),document.addEventListener(`visibilitychange`,()=>{document.hidden||Fe()})}else console.error(`[app] Missing #app root element.`);