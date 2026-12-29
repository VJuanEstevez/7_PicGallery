const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./upload-DetmtXsj.js","./db-27cUPK0c.js","./export-collection-BSabGlBW.js","./shared-CdfOwBzw.js","./pdf-export-dialog-DBwreUYP.js","./video-export-dialog-CujEe__F.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`picgallery:v1`;function t(){try{let t=window.localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}function n(t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function r(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function i(e){let t=Number(e)||0;if(t<1024)return`${t} B`;let n=[`KB`,`MB`,`GB`,`TB`],r=t,i=-1;do r/=1024,i+=1;while(r>=1024&&i<n.length-1);return`${new Intl.NumberFormat(`es-ES`,{maximumFractionDigits:+(r<10)}).format(r)} ${n[i]}`}function a(e){return new Intl.NumberFormat(`es-ES`).format(Number(e)||0)}function o(e){let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?`—`:new Intl.DateTimeFormat(`es-ES`,{day:`2-digit`,month:`short`,year:`numeric`}).format(t)}function s(e,t){return`${String(e+1).padStart(2,`0`)} / ${String(t).padStart(2,`0`)}`}function c(e){return`./${String(e).replace(/^\/+/,``)}`}function l(){return globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():`img-${Date.now()}-${Math.random().toString(16).slice(2)}`}function u(e,t=200){let n=0;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}function d(e){return String(e).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)}function f(e){let t=String(e).replace(/\.[^.]+$/,``).replace(/[-_]+/g,` `).replace(/\s+/g,` `).trim();return t?t.charAt(0).toUpperCase()+t.slice(1):`Sin título`}function ee(e){try{let t=new URL(e,window.location.href).pathname.match(/\.([a-z0-9]+)$/i);return t?t[1].toLowerCase():`jpg`}catch{return`jpg`}}async function p(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.append(t),t.select();try{return document.execCommand(`copy`)}catch{return!1}finally{t.remove()}}}function te(e,t,n){return Math.min(Math.max(e,t),n)}function ne(e){let t=String(e).replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t.padEnd(6,`0`).slice(0,6);return[Number.parseInt(n.slice(0,2),16),Number.parseInt(n.slice(2,4),16),Number.parseInt(n.slice(4,6),16)]}function re(e,t,n){return`#${[e,t,n].map(e=>te(Math.round(e),0,255).toString(16).padStart(2,`0`)).join(``).toUpperCase()}`}function ie(e,t){return Math.sqrt((e[0]-t[0])**2+(e[1]-t[1])**2+(e[2]-t[2])**2)}function ae({src:e,title:t,format:n}){let r=document.createElement(`a`),i=n===`PNG`?`png`:n===`WEBP`?`webp`:ee(e);r.href=e,r.download=`${d(t)||`imagen`}.${i}`,r.rel=`noopener`,document.body.append(r),r.click(),r.remove()}var oe=`modulepreload`,se=function(e,t){return new URL(e,t).href},ce={},le=function(e){return e.pathname.endsWith(`.css`)},ue=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},m=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=se(t,n);let r=s(t),i=le(r);return ue(ce,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:oe,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},de=8,fe=[`#c8553d`,`#1b2aff`,`#3e7c4a`,`#7a4b9e`,`#d8a400`,`#2b9c9c`],h={folders:[],images:[],sort:`recent`,activeFolder:`all`,filters:{query:``,tags:[]},view:{layout:`grid`,columns:4,gap:16,showMeta:!0},selectedIds:[],activeImageId:null,sidebarOpen:!1,sidebarCollapsed:!1,inspectorOpen:!0,inspectorDrawer:!1,deletedIds:[],deletedFolderIds:[],ready:!1},g=new Set,pe=u(()=>{n({version:2,folders:h.folders,images:h.images.map(({src:e,...t})=>t),orderIds:h.images.map(e=>e.id),sort:h.sort,activeFolder:h.activeFolder,activeImageId:h.activeImageId,inspectorOpen:h.inspectorOpen,sidebarCollapsed:h.sidebarCollapsed,filters:h.filters,view:h.view,deletedIds:h.deletedIds,deletedFolderIds:h.deletedFolderIds})},250);function _(e=`update`){pe();for(let t of g)t(h,e)}function v(){let e=C();e.some(e=>e.id===h.activeImageId)||(h.activeImageId=e[0]?.id??null)}function me(e){return g.add(e),()=>g.delete(e)}function y(){return h}function b(e){return h.folders.find(t=>t.id===e)}function x(e){return e===`all`?`Todas las imágenes`:e===`favorites`?`Favoritos`:e===`recent`?`Recientes`:b(e)?.name??`Colección`}function he(e){return e===`all`?`Biblioteca`:e===`favorites`?`Selección personal`:e===`recent`?`Últimas incorporaciones`:`Carpeta`}function S(e=h){return e.activeFolder===`favorites`?e.images.filter(e=>e.favorite):e.activeFolder===`recent`?[...e.images].sort((e,t)=>new Date(t.createdAt)-new Date(e.createdAt)).slice(0,de):e.activeFolder===`all`?[...e.images]:e.images.filter(t=>t.folderId===e.activeFolder)}function C(e=h){let t=S(e),n=e.filters.query.trim().toLowerCase();return n&&(t=t.filter(e=>{let t=x(e.folderId).toLowerCase();return`${e.title} ${e.description??``} ${t}`.toLowerCase().includes(n)})),e.filters.tags.length>0&&(t=t.filter(t=>{let n=t.tags??[];return e.filters.tags.every(e=>n.includes(e))})),e.sort===`recent`?t=[...t].sort((e,t)=>new Date(t.createdAt)-new Date(e.createdAt)):e.sort===`name`?t=[...t].sort((e,t)=>e.title.localeCompare(t.title,`es`,{sensitivity:`base`})):e.sort===`size`&&(t=[...t].sort((e,t)=>t.bytes-e.bytes)),t}function w(e=h.images){return e.reduce((e,t)=>e+(Number(t.bytes)||0),0)}function ge(e=h){let t=Object.fromEntries(e.folders.map(t=>[t.id,e.images.filter(e=>e.folderId===t.id).length]));return{total:e.images.length,favorites:e.images.filter(e=>e.favorite).length,recent:Math.min(de,e.images.length),folders:t}}function _e(e=h.images){let t=new Map;for(let n of e)for(let e of n.tags??[])t.set(e,(t.get(e)??0)+1);return[...t.entries()].sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0],`es`,{sensitivity:`base`})).map(([e,t])=>({tag:e,count:t}))}function ve(e=h){return e.images.find(t=>t.id===e.activeImageId)??null}function ye(e=h){let t=new Set(e.selectedIds);return e.images.filter(e=>t.has(e.id))}function be(e){([`all`,`favorites`,`recent`].includes(e)||b(e))&&(h.activeFolder=e,h.selectedIds=[],h.sidebarOpen=!1,h.activeImageId=C()[0]?.id??null,_(`folder`))}function xe(e){h.filters.query=e,h.selectedIds=[];let t=C();t.some(e=>e.id===h.activeImageId)||(h.activeImageId=t[0]?.id??null),_(`filters`)}function Se(e){let t=new Set(h.filters.tags);t.has(e)?t.delete(e):t.add(e),h.filters.tags=[...t],h.selectedIds=[];let n=C();n.some(e=>e.id===h.activeImageId)||(h.activeImageId=n[0]?.id??null),_(`filters`)}function Ce(){h.filters={query:``,tags:[]},h.selectedIds=[];let e=C();e.some(e=>e.id===h.activeImageId)||(h.activeImageId=e[0]?.id??null),_(`filters`)}function we(e){[`recent`,`name`,`size`,`manual`].includes(e)&&(h.sort=e,_(`sort`))}function Te(e){h.images.some(t=>t.id===e)&&(h.activeImageId=e,_(`active`))}function Ee(e,t){let n=new Set(h.selectedIds);t??!n.has(e)?n.add(e):n.delete(e),h.selectedIds=[...n],h.activeImageId=e,_(`selection`)}function De(e){h.selectedIds=[...e],_(`selection`)}function Oe(){h.selectedIds.length!==0&&(h.selectedIds=[],_(`selection`))}function ke(e){let t=h.images.find(t=>t.id===e);if(t)return t.favorite=!t.favorite,v(),_(`favorite`),t.favorite}function Ae(e,t){let n=new Set(e),r=!1;for(let e of h.images)n.has(e.id)&&(e.favorite=!!t,r=!0);r&&(v(),_(`favorite`))}function je(e,t){if(!b(t))return;let n=new Set(e);for(let e of h.images)n.has(e.id)&&(e.folderId=t);h.selectedIds=[],v(),_(`move`)}function T(e){let t=new Set(e),n=h.images.filter(e=>t.has(e.id));if(n.length===0)return 0;h.images=h.images.filter(e=>!t.has(e.id));let r=new Set(h.deletedIds);for(let e of n)r.add(e.id),e.origin===`upload`&&(m(async()=>{let{deleteUpload:e}=await import(`./db-27cUPK0c.js`);return{deleteUpload:e}},[],import.meta.url).then(({deleteUpload:t})=>t(e.id)).catch(()=>null),e.src?.startsWith(`blob:`)&&URL.revokeObjectURL(e.src));return h.deletedIds=[...r],h.selectedIds=h.selectedIds.filter(e=>!t.has(e)),t.has(h.activeImageId)&&(h.activeImageId=null),v(),_(`delete`),n.length}function Me(e){return T([e])}function Ne(e,t){let n=h.images.find(t=>t.id===e);if(!n)return null;let r=String(t??``).trim();return r?(n.title===r||(n.title=r,_(`update`)),r):null}function Pe(){return T(h.images.map(e=>e.id))}function Fe(e){return b(e)?T(h.images.filter(t=>t.folderId===e).map(e=>e.id)):0}function Ie(e,t){let n=b(e);if(!n)return null;let r=String(t??``).trim();return r?(n.name===r||(n.name=r,_(`update`)),r):null}function Le(e){if(e===`inbox`||!b(e))return!1;for(let t of h.images)t.folderId===e&&(t.folderId=`inbox`);return h.folders=h.folders.filter(t=>t.id!==e),h.deletedFolderIds.includes(e)||h.deletedFolderIds.push(e),h.activeFolder===e&&(h.activeFolder=`all`),v(),_(`folder-delete`),!0}function E(e,t=`view-style`){let n={...h.view,...e};h.view={layout:n.layout===`list`?`list`:`grid`,columns:Math.min(8,Math.max(3,Number(n.columns)||4)),gap:Math.min(48,Math.max(0,Number(n.gap)||0)),showMeta:n.showMeta!==!1},_(t)}function Re(e,t,n){let r=new Set(e);if(r.size===0||r.has(t))return;let i=h.images.filter(e=>r.has(e.id)),a=h.images.filter(e=>!r.has(e.id)),o=a.findIndex(e=>e.id===t);if(o===-1||i.length===0)return;let s=n===`after`?o+1:o;h.images=[...a.slice(0,s),...i,...a.slice(s)],h.sort=`manual`,h.selectedIds=[],_(`reorder`)}function ze(e){let t=e.trim();if(!t)return null;let n=d(t)||`carpeta`,r=n,i=2;for(;h.folders.some(e=>e.id===r);)r=`${n}-${i}`,i+=1;return h.folders.push({id:r,name:t,color:fe[h.folders.length%fe.length]}),h.deletedFolderIds=h.deletedFolderIds.filter(e=>e!==r),_(`folder-create`),r}function Be(e){let t=!1;for(let[n,r]of Object.entries(e)){let e=h.images.find(e=>e.id===n);e&&!e.palette&&Array.isArray(r)&&(e.palette=r,t=!0)}t&&(v(),_(`palettes`))}function Ve(e){e.length&&(h.images=[...e,...h.images],h.activeImageId=e[0].id,h.selectedIds=[],_(`upload`))}function D(e){h.sidebarOpen=!!e,_(`ui`)}function He(e){h.sidebarCollapsed=!!e,_(`ui`)}function Ue(e){h.inspectorOpen=!!e,_(`ui`)}function O(e){h.inspectorDrawer=!!e,_(`ui`)}function We(){(h.sidebarOpen||h.inspectorDrawer)&&(h.sidebarOpen=!1,h.inspectorDrawer=!1,_(`ui`))}async function Ge(){let e=t(),{seedFolders:n,seedImages:r}=await m(async()=>{let{seedFolders:e,seedImages:t}=await import(`./seed-luXWC83n.js`);return{seedFolders:e,seedImages:t}},[],import.meta.url);if(h.folders=n.map(e=>({...e})),h.images=r.map(e=>({...e,tags:[...e.tags??[]],src:c(e.file),origin:`seed`,palette:null})),e){h.deletedIds=Array.isArray(e.deletedIds)?[...new Set(e.deletedIds)]:[],h.deletedFolderIds=Array.isArray(e.deletedFolderIds)?[...new Set(e.deletedFolderIds)]:[];let t=new Set(h.deletedFolderIds);if(h.folders=h.folders.filter(e=>!t.has(e.id)),Array.isArray(e.folders)&&e.folders.length>0){let r=e.folders.filter(e=>!t.has(e.id)),i=new Set(r.map(e=>e.id)),a=n.filter(e=>!i.has(e.id)&&!t.has(e.id));h.folders=[...r,...a]}e.sort&&(h.sort=e.sort),e.activeFolder&&(h.activeFolder=e.activeFolder),e.activeImageId&&(h.activeImageId=e.activeImageId),typeof e.inspectorOpen==`boolean`&&(h.inspectorOpen=e.inspectorOpen),typeof e.sidebarCollapsed==`boolean`&&(h.sidebarCollapsed=e.sidebarCollapsed),e.filters&&(h.filters={query:typeof e.filters.query==`string`?e.filters.query:``,tags:Array.isArray(e.filters.tags)?e.filters.tags:[]}),e.view&&(h.view={layout:e.view.layout===`list`?`list`:`grid`,columns:Math.min(8,Math.max(3,Number(e.view.columns)||4)),gap:Math.min(48,Math.max(0,Number(e.view.gap)||0)),showMeta:e.view.showMeta!==!1});let r=new Set(h.deletedIds);h.images=h.images.filter(e=>!r.has(e.id));let i=new Map((e.images??[]).filter(e=>!r.has(e.id)).map(e=>[e.id,e]));h.images=h.images.map(e=>{let t=i.get(e.id);return t?{...e,...t,src:e.src,origin:`seed`}:e});let a=(e.images??[]).filter(e=>e.origin===`upload`&&!r.has(e.id));if(a.length>0){let{getAllUploads:e}=await m(async()=>{let{getAllUploads:e}=await import(`./db-27cUPK0c.js`);return{getAllUploads:e}},[],import.meta.url),t=await e().catch(()=>[]),n=new Map(t.map(e=>[e.id,e]));for(let e of a){let t=n.get(e.id);t?.blob&&h.images.push({...e,src:URL.createObjectURL(t.blob),origin:`upload`})}}if(Array.isArray(e.orderIds)){let t=new Map(h.images.map(e=>[e.id,e])),n=new Set(e.orderIds),r=e.orderIds.map(e=>t.get(e)).filter(Boolean),i=h.images.filter(e=>!n.has(e.id));h.images=[...r,...i]}}return[`all`,`favorites`,`recent`].includes(h.activeFolder)||b(h.activeFolder)||(h.activeFolder=`all`),h.images.some(e=>e.id===h.activeImageId)||(h.activeImageId=h.images[0]?.id??null),h.ready=!0,_(`init`),h}function Ke(e){let t=S(e).length;return`
    <details class="sidebar__section sidebar__section--export" data-section="export">
      <summary class="sidebar__summary" aria-label="Exportar" data-tooltip="Exportar">
        <svg class="icon" aria-hidden="true"><use href="#icon-download"></use></svg>
        <span class="sidebar__summary-label">Exportar</span>
        <svg class="sidebar__chevron icon" aria-hidden="true"><use href="#icon-chevron-right"></use></svg>
      </summary>
      <div class="sidebar__section-body">
        <div class="export-menu">
          <button
            class="export-option"
            type="button"
            data-action="download-collection"
            data-focus-key="sidebar-export-zip"
            data-tooltip="Descargar un ZIP con las imágenes originales"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-download"></use></svg>
            <span class="nav-item__text">ZIP</span>
            <small class="export-option__hint">Originales</small>
          </button>
          <button
            class="export-option"
            type="button"
            data-action="export-pdf"
            data-focus-key="sidebar-export-pdf"
            data-tooltip="Crear un PDF en cuadrícula"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-document"></use></svg>
            <span class="nav-item__text">PDF</span>
            <small class="export-option__hint">Cuadrícula</small>
          </button>
          <button
            class="export-option"
            type="button"
            data-action="export-video"
            data-focus-key="sidebar-export-video"
            data-tooltip="Crear una presentación en vídeo"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-film"></use></svg>
            <span class="nav-item__text">Vídeo</span>
            <small class="export-option__hint">Polaroids</small>
          </button>
        </div>
        <p class="export-menu__note">
          Se exportarán las ${a(t)} ${t===1?`imagen`:`imágenes`} de la carpeta activa.
        </p>
      </div>
    </details>
  `}var k={folders:!0,tags:!1,export:!1},qe=new Set;function Je(e){return`aria-label="${e}" data-tooltip="${e}"`}function Ye(e,t,n=``){return`
    <svg class="icon" aria-hidden="true"><use href="#icon-${e}"></use></svg>
    <span class="sidebar__summary-label">${t}</span>
    ${n}
    <svg class="sidebar__chevron icon" aria-hidden="true"><use href="#icon-chevron-right"></use></svg>
  `}function Xe(e){return k[e]?`open`:``}function Ze(e){e.querySelectorAll(`[data-section]`).forEach(e=>{k[e.dataset.section]=e.open})}function Qe(e,t,n,r,i){let o=e.activeFolder===t;return`
    <button
      class="nav-item${o?` is-active`:``}"
      type="button"
      data-action="folder"
      data-folder="${t}"
      data-focus-key="folder-${t}"
      data-tooltip="${t===`all`?`Ver toda la biblioteca`:`Ver solo las imágenes marcadas como favoritas`}"
      ${o?`aria-current="page"`:``}
    >
      <svg class="icon" aria-hidden="true"><use href="#icon-${r}"></use></svg>
      <span class="nav-item__text">${n}</span>
      <span class="nav-item__count mono">${a(i)}</span>
    </button>
  `}function $e(e,t,n){let i=e.activeFolder===t.id,o=r(t.name),s=t.id!==`inbox`;return`
    <div class="folder-row">
      <div
        class="folder-item${i?` is-active`:``}"
        data-drop-folder="${r(t.id)}"
        style="--dot: ${r(t.color)}"
      >
        <button
          class="folder-item__open"
          type="button"
          data-action="folder"
          data-folder="${r(t.id)}"
          data-focus-key="folder-${r(t.id)}"
          data-tooltip="Abrir la carpeta ${o}"
          ${i?`aria-current="page"`:``}
        >
          <span class="visually-hidden">Abrir la carpeta ${o}</span>
        </button>
        <span class="folder-item__dot" aria-hidden="true"></span>
        <button
          class="folder-item__name"
          type="button"
          data-action="rename-folder"
          data-folder="${r(t.id)}"
          data-focus-key="rename-folder-name-${r(t.id)}"
          aria-label="Renombrar la carpeta ${o}"
          data-tooltip="Renombrar carpeta"
        >${o}</button>
        <span class="folder-item__count mono" aria-hidden="true">${a(n)}</span>
      </div>
      <button
        class="folder-rename"
        type="button"
        data-action="rename-folder"
        data-folder="${r(t.id)}"
        data-focus-key="rename-folder-${r(t.id)}"
        aria-label="Renombrar la carpeta ${o}"
        data-tooltip="Renombrar carpeta"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-pencil"></use></svg>
      </button>
      ${n>0?`
            <button
              class="folder-clear"
              type="button"
              data-action="delete-folder-images"
              data-folder="${r(t.id)}"
              data-focus-key="delete-folder-images-${r(t.id)}"
              aria-label="Eliminar todas las imágenes de la carpeta ${o}"
              data-tooltip="Eliminar imágenes de la carpeta"
            >
              <svg class="icon" aria-hidden="true"><use href="#icon-folder-minus"></use></svg>
            </button>
          `:``}
      ${s?`
            <button
              class="folder-delete"
              type="button"
              data-action="delete-folder"
              data-folder="${r(t.id)}"
              data-focus-key="delete-folder-${r(t.id)}"
              aria-label="Eliminar la carpeta ${o}"
              data-tooltip="Eliminar carpeta"
            >
              <svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>
            </button>
          `:``}
    </div>
  `}function et(e){let t=_e(e.images);if(t.length===0)return``;let n=e.filters.tags;return`
    <details class="sidebar__section sidebar__section--nested" data-section="tags" ${(qe.has(`tags`)?k.tags:k.tags||n.length>0)?`open`:``}>
      <summary class="sidebar__summary sidebar__summary--nested" ${Je(`Etiquetas`)}>
        ${Ye(`tag`,`Etiquetas`,`<span class="sidebar__summary-count mono">${a(t.length)}</span>`)}
      </summary>
      <div class="sidebar__section-body">
        <div class="tag-list" role="group" aria-label="Filtrar por etiquetas">
          ${t.map(({tag:e,count:t})=>`
                <button
                  class="tag${n.includes(e)?` is-active`:``}"
                  type="button"
                  data-action="toggle-tag"
                  data-tag="${r(e)}"
                  data-focus-key="tag-${r(e)}"
                  data-tooltip="${n.includes(e)?`Quitar el filtro por esta etiqueta`:`Filtrar por esta etiqueta`}"
                  aria-pressed="${n.includes(e)}"
                >
                  ${r(e)}
                  <span class="mono">${a(t)}</span>
                </button>
              `).join(``)}
        </div>
      </div>
    </details>
  `}function tt(e){Ze(e);let t=y(),n=ge(t);w(t.images);let r=t.folders.map(e=>$e(t,e,n.folders[e.id]??0)).join(``);e.innerHTML=`
    <div class="brand">
      <span class="brand__mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="brand__text">
        <strong>PicGallery</strong>
      </span>
      <button
        class="sidebar__close"
        type="button"
        data-action="close-sidebar"
        aria-label="Cerrar menú de navegación"
        data-tooltip="Cerrar menú"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
      </button>
    </div>

    <nav class="sidebar__nav" aria-label="Biblioteca">
      ${Qe(t,`all`,`Todas las imágenes`,`grid`,n.total)}
      ${Qe(t,`favorites`,`Favoritos`,`star`,n.favorites)}
    </nav>

    <details class="sidebar__section" data-section="folders" ${Xe(`folders`)}>
      <summary class="sidebar__summary" ${Je(`Carpetas`)}>
        ${Ye(`folder`,`Carpetas`)}
      </summary>
      <div class="sidebar__section-body">
        <div class="sidebar__section-head">
          <button
            class="icon-btn icon-btn--dark icon-btn--pill"
            type="button"
            data-action="new-folder"
            data-focus-key="sidebar-new-folder"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
            <span>Crear carpeta</span>
          </button>
        </div>
        <div class="sidebar__folders">${r}</div>
        ${et(t)}
      </div>
    </details>

    ${Ke(t)}

    <div class="sidebar__foot">
      <button
        class="sidebar__settings"
        type="button"
        data-action="open-settings"
        data-focus-key="sidebar-settings"
        data-tooltip="Abrir ajustes de vista"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-sliders"></use></svg>
        <span>Ajustes</span>
      </button>
    </div>
  `,e.querySelectorAll(`[data-section]`).forEach(e=>{e.addEventListener(`toggle`,()=>{qe.add(e.dataset.section),k[e.dataset.section]=e.open})})}function nt(e=y()){let t=C(e),n=e.filters.query.trim()!==``||e.filters.tags.length>0,r=w(e.images),o=w(t);return n?`${a(t.length)} de ${a(e.images.length)} imágenes · ${i(o)}`:`${a(e.images.length)} imágenes · ${i(r)}`}function rt(e){let t=y();nt(t);let n=t.inspectorOpen||t.inspectorDrawer,i=window.matchMedia(`(max-width: 1024px)`).matches,a=i?t.sidebarOpen:!t.sidebarCollapsed;e.innerHTML=`
    <button
      class="icon-btn topbar__menu"
      type="button"
      data-action="toggle-sidebar"
      aria-label="${i?a?`Cerrar menú de navegación`:`Abrir menú de navegación`:a?`Ocultar menú de navegación`:`Mostrar menú de navegación`}"
      aria-expanded="${a}"
      aria-controls="sidebar"
      data-tooltip="${a?`Ocultar el menú`:`Mostrar el menú`}"
    >
      <svg class="icon" aria-hidden="true"><use href="#icon-menu"></use></svg>
    </button>

    <div class="topbar__heading">
      <p class="eyebrow">${he(t.activeFolder)}</p>
      <h1 class="topbar__title">${r(x(t.activeFolder))}</h1>
    </div>

    <div class="topbar__actions">
      <label class="search">
        <svg class="icon" aria-hidden="true"><use href="#icon-search"></use></svg>
        <span class="visually-hidden">Buscar imágenes por título</span>
        <input
          type="search"
          data-search
          data-focus-key="search"
          placeholder="Buscar por título…"
          autocomplete="off"
          value="${r(t.filters.query)}"
        />
      </label>

      <button
        class="btn btn--primary"
        type="button"
        data-action="open-upload"
        data-focus-key="upload"
        data-tooltip="Añadir imágenes a la biblioteca"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
        Añadir imágenes
      </button>

      <button
        class="icon-btn"
        type="button"
        data-action="toggle-inspector"
        aria-label="${n?`Ocultar ficha técnica`:`Mostrar ficha técnica`}"
        aria-expanded="${n}"
        aria-controls="inspector"
        data-focus-key="inspector-toggle"
        data-tooltip="${n?`Ocultar ficha técnica`:`Mostrar ficha técnica`}"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-info"></use></svg>
      </button>
    </div>
  `}function A(e){let t=y(),n=C(t);t.filters.tags.length>0||t.filters.query.trim(),n.length>0&&n.every(e=>t.selectedIds.includes(e.id));let{layout:r,columns:i,gap:o}=t.view,s=r===`list`;t.images.length,e.innerHTML=`
    <div class="toolbar__zone toolbar__zone--view">
      <div class="toolbar__controls">
        <div class="segmented segmented--icons" role="group" aria-label="Modo de vista">
          <button
            class="segmented__item${s?``:` is-active`}"
            type="button"
            data-action="view-layout"
            data-layout="grid"
            data-focus-key="layout-grid"
            aria-pressed="${!s}"
            data-tooltip="Ver en cuadrícula"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-grid"></use></svg>
            <span class="visually-hidden">Cuadrícula</span>
          </button>
          <button
            class="segmented__item${s?` is-active`:``}"
            type="button"
            data-action="view-layout"
            data-layout="list"
            data-focus-key="layout-list"
            aria-pressed="${s}"
            data-tooltip="Ver en lista"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-list"></use></svg>
            <span class="visually-hidden">Lista</span>
          </button>
        </div>
      </div>
    </div>

    <div class="toolbar__zone toolbar__zone--end">
      <div class="toolbar__controls toolbar__controls--end">
        <span class="toolbar__count">
          <span class="visually-hidden">Imágenes visibles: </span>${a(n.length)} de ${a(t.images.length)}
        </span>

        <label class="sort toolbar__sort">
          <svg class="icon" aria-hidden="true"><use href="#icon-sort"></use></svg>
          <span class="visually-hidden">Ordenar imágenes</span>
          <select data-sort-select data-focus-key="sort">
            <option value="recent" ${t.sort===`recent`?`selected`:``}>Más recientes</option>
            <option value="name" ${t.sort===`name`?`selected`:``}>Nombre A–Z</option>
            <option value="size" ${t.sort===`size`?`selected`:``}>Peso mayor</option>
            <option value="manual" ${t.sort===`manual`?`selected`:``}>Orden manual</option>
          </select>
        </label>
      </div>
    </div>
  `}function j(){let e=y(),{layout:t,columns:n,gap:r}=e.view;document.querySelectorAll(`[data-action="view-layout"]`).forEach(e=>{let n=e.dataset.layout===t;e.classList.toggle(`is-active`,n),e.setAttribute(`aria-pressed`,String(n))}),document.querySelectorAll(`[data-view-columns]`).forEach(e=>{e.value!==String(n)&&(e.value=String(n))}),document.querySelectorAll(`[data-view-gap]`).forEach(e=>{e.value!==String(r)&&(e.value=String(r))}),document.querySelectorAll(`[data-view-meta]`).forEach(t=>{t.checked!==e.view.showMeta&&(t.checked=e.view.showMeta)}),document.querySelectorAll(`[data-output="columns"]`).forEach(e=>{e.textContent=`${n} × ${n}`}),document.querySelectorAll(`[data-output="gap"]`).forEach(e=>{e.textContent=`${r} px`})}function it(e){return(Array.isArray(e.palette)&&e.palette.length>0?e.palette:[`#d7d3ca`,`#d7d3ca`,`#d7d3ca`,`#d7d3ca`,`#d7d3ca`,`#d7d3ca`]).map(e=>`<span style="--swatch: ${r(e)}"></span>`).join(``)}function at(e,t,n){let a=n.selectedIds.includes(e.id),o=n.activeImageId===e.id,s=!!e.favorite,c=r(e.title),l=r(e.format),u=n.view.layout===`list`,d=r(x(e.folderId)),f=(e.tags??[]).map(e=>`<li>${r(e)}</li>`).join(``),ee=e.description?`<p class="card__desc">${r(e.description)}</p>`:``,p=u?`
      <dl class="card__facts">
        <div>
          <dt>Formato</dt>
          <dd>${l}${e.format===`RAW`?` · proxy WebP`:``}</dd>
        </div>
        <div class="card__fact--dimensions">
          <dt>Dimensiones</dt>
          <dd>${e.width} × ${e.height} px</dd>
        </div>
        <div class="card__fact--size">
          <dt>Peso</dt>
          <dd>${i(e.bytes)}</dd>
        </div>
        <div>
          <dt>Carpeta</dt>
          <dd>${d}</dd>
        </div>
        ${f?`
              <div class="card__fact--tags">
                <dt>Etiquetas</dt>
                <dd><ul class="card__tags">${f}</ul></dd>
              </div>
            `:``}
      </dl>
    `:``;return`
    <article
      class="card${u?` card--list`:``}${a?` is-selected`:``}${o?` is-active`:``}"
      data-card-id="${r(e.id)}"
      draggable="true"
      style="--i: ${t}"
    >
      <div class="card__media">
        <button
          class="card__open"
          type="button"
          data-action="open-image"
          data-id="${r(e.id)}"
          data-focus-key="open-${r(e.id)}"
          aria-label="Abrir ${c} en el visor"
          draggable="true"
        >
          <img
            class="card__img"
            src="${r(e.src)}"
            alt="${c}"
            width="${e.width}"
            height="${e.height}"
            loading="${t===0?`eager`:`lazy`}"
            decoding="async"
            fetchpriority="${t===0?`high`:`auto`}"
          />
          <span class="card__zoom" aria-hidden="true">
            <svg class="icon"><use href="#icon-arrow-up-right"></use></svg>
          </span>
        </button>

        <div class="card__palette" aria-hidden="true">${it(e)}</div>

        <label class="card__select">
          <input
            type="checkbox"
            data-select="${r(e.id)}"
            data-focus-key="select-${r(e.id)}"
            ${a?`checked`:``}
            aria-label="Seleccionar ${c}"
          />
          <span class="card__check">
            <svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>
          </span>
        </label>

        <button
          class="card__fav${s?` is-fav`:``}"
          type="button"
          data-action="favorite"
          data-id="${r(e.id)}"
          data-focus-key="fav-${r(e.id)}"
          aria-pressed="${s}"
          aria-label="${s?`Quitar ${c} de favoritos`:`Añadir ${c} a favoritos`}"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
        </button>

        <button
          class="card__rename"
          type="button"
          data-action="rename-image"
          data-id="${r(e.id)}"
          data-focus-key="rename-${r(e.id)}"
          aria-label="Cambiar el nombre de ${c}"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-pencil"></use></svg>
        </button>

        <button
          class="card__delete"
          type="button"
          data-action="delete-image"
          data-id="${r(e.id)}"
          data-focus-key="delete-${r(e.id)}"
          aria-label="Eliminar ${c}"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>
        </button>

        <button
          class="card__download"
          type="button"
          data-action="download"
          data-id="${r(e.id)}"
          data-focus-key="download-${r(e.id)}"
          aria-label="Descargar ${c}"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-download"></use></svg>
        </button>

      </div>

      <div class="card__meta">
        <div class="card__heading">
          <h3 class="card__title" title="${c}">
            <button
              class="card__title-btn"
              type="button"
              data-action="rename-image"
              data-id="${r(e.id)}"
              data-focus-key="rename-title-${r(e.id)}"
              aria-label="Cambiar el nombre de ${c}"
            >${c}</button>
          </h3>
          <span class="card__spec">
            <span class="card__spec-dims">${e.width}×${e.height}</span>
            <span class="card__spec-sep" aria-hidden="true"> · </span>
            <span class="card__spec-size">${i(e.bytes)}</span>
          </span>
        </div>
        ${ee}
        ${p}
      </div>
    </article>
  `}function ot(e,t){return e.images.length===0?`
      <div class="gallery-empty">
        <span class="gallery-empty__icon" aria-hidden="true">
          <svg class="icon"><use href="#icon-image"></use></svg>
        </span>
        <h2>Tu biblioteca está vacía</h2>
        <p>Añade tu primera imagen para empezar a organizar la colección.</p>
        <button
          class="btn btn--primary"
          type="button"
          data-action="open-upload"
          data-tooltip="Elegir imágenes del equipo"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
          Añadir imágenes
        </button>
      </div>
    `:t?`
      <div class="gallery-empty">
        <span class="gallery-empty__icon" aria-hidden="true">
          <svg class="icon"><use href="#icon-search"></use></svg>
        </span>
        <h2>Nada por aquí</h2>
        <p>No hay imágenes que coincidan con los filtros activos. Prueba con otra etiqueta o con otra búsqueda.</p>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="clear-filters"
          data-tooltip="Quitar todos los filtros activos"
        >
          Limpiar filtros
        </button>
      </div>
    `:`
    <div class="gallery-empty">
      <span class="gallery-empty__icon" aria-hidden="true">
        <svg class="icon"><use href="#icon-folder"></use></svg>
      </span>
      <h2>Esta carpeta está vacía</h2>
      <p>Mueve imágenes desde otra carpeta o añade nuevas piezas a la colección.</p>
      <button
        class="btn btn--primary"
        type="button"
        data-action="open-upload"
        data-tooltip="Elegir imágenes del equipo"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
        Añadir imágenes
      </button>
    </div>
  `}function M(e,t={}){let n=y(),r=C(n),i=n.filters.query.trim()!==``||n.filters.tags.length>0;if(r.length===0){e.innerHTML=`
      <section class="gallery-wrap" aria-label="Imágenes de la colección">
        ${ot(n,i)}
      </section>
    `;return}let a=r.map((e,t)=>at(e,t,n)).join(``),{layout:o,columns:s,gap:c,showMeta:l}=n.view;e.innerHTML=`
    <section class="gallery-wrap" aria-label="Imágenes de la colección">
      <h2 class="visually-hidden">Imágenes de la colección</h2>
      <div
        class="gallery${o===`list`?` is-list`:``}${l?``:` is-meta-hidden`}${t.animate?` is-entering`:``}"
        id="gallery"
        style="--cols: ${s}; --gap: ${c}px"
      >
        ${a}
      </div>
    </section>
  `,t.animate&&window.setTimeout(()=>{document.getElementById(`gallery`)?.classList.remove(`is-entering`)},1100)}function st(){let e=y(),t=document.getElementById(`gallery`);if(!t)return;let{layout:n,columns:r,gap:i,showMeta:a}=e.view;t.style.setProperty(`--cols`,String(r)),t.style.setProperty(`--gap`,`${i}px`),t.classList.toggle(`is-list`,n===`list`),t.classList.toggle(`is-meta-hidden`,!a)}function ct(){let e=y();document.querySelectorAll(`[data-card-id]`).forEach(t=>{let n=e.selectedIds.includes(t.dataset.cardId),r=t.querySelector(`input[data-select]`);t.classList.toggle(`is-selected`,n),r&&(r.checked=n)})}function lt(){let e=y();document.querySelectorAll(`[data-card-id]`).forEach(t=>{t.classList.toggle(`is-active`,t.dataset.cardId===e.activeImageId)})}function ut(){let e=y();document.querySelectorAll(`[data-card-id]`).forEach(t=>{let n=e.images.find(e=>e.id===t.dataset.cardId),i=t.querySelector(`.card__palette`);n?.palette&&i&&(i.innerHTML=n.palette.map(e=>`<span style="--swatch: ${r(e)}"></span>`).join(``))})}var dt=!0;function ft(e){return!Array.isArray(e.palette)||e.palette.length===0?`<p class="palette__empty">Extrayendo la paleta de la imagen…</p>`:`
    <div class="palette__grid">
      ${e.palette.map((t,n)=>`
            <button
              class="swatch"
              type="button"
              data-action="copy-hex"
              data-hex="${r(t)}"
              data-focus-key="swatch-${r(e.id)}-${n}"
              aria-label="Copiar el color ${r(t)}"
              data-tooltip="Copiar ${r(t)}"
            >
              <span class="swatch__color" style="--hex: ${r(t)}"></span>
              <span class="swatch__hex">${r(t)}</span>
            </button>
          `).join(``)}
    </div>
  `}function N(e){let t=e.querySelector(`.inspector__data`);t&&(dt=t.open);let n=ve(y());if(!n){e.innerHTML=`
      <div class="inspector__head">
        <span class="inspector__label">Ficha técnica</span>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-inspector"
          aria-label="Cerrar ficha técnica"
          data-tooltip="Cerrar ficha técnica"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </div>
      <div class="inspector__empty">
        <svg class="icon" aria-hidden="true"><use href="#icon-image"></use></svg>
        <strong>Selecciona una imagen</strong>
        <p>Haz clic en una tarjeta para ver sus datos técnicos y su paleta de color.</p>
      </div>
    `;return}let a=b(n.folderId),s=x(n.folderId),c=a?.color??`#8c8a85`,l=n.format===`RAW`?`Vista previa WebP`:``,u=!!n.favorite,d=r(n.title);e.innerHTML=`
    <div class="inspector__head">
      <span class="inspector__label">Ficha técnica</span>
      <button
        class="icon-btn icon-btn--bare"
        type="button"
        data-action="close-inspector"
        aria-label="Cerrar ficha técnica"
        data-tooltip="Cerrar ficha técnica"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
      </button>
    </div>

    <div class="inspector__preview">
      <div class="inspector__spine" aria-hidden="true">${(n.palette??[`#d7d3ca`]).map(e=>`<span style="--swatch: ${r(e)}"></span>`).join(``)}</div>
      <button
        class="inspector__open"
        type="button"
        data-action="open-image"
        data-id="${r(n.id)}"
        aria-label="Abrir ${d} en el visor"
        data-tooltip="Abrir en el visor"
      >
        <img src="${r(n.src)}" alt="${d}" width="${n.width}" height="${n.height}" />
      </button>
      <button
        class="inspector__fav${u?` is-fav`:``}"
        type="button"
        data-action="favorite"
        data-id="${r(n.id)}"
        data-focus-key="inspector-fav"
        aria-pressed="${u}"
        aria-label="${u?`Quitar ${d} de favoritos`:`Añadir ${d} a favoritos`}"
        data-tooltip="${u?`Quitar de favoritos`:`Añadir a favoritos`}"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
      </button>
    </div>

    <h2 class="inspector__title">${d}</h2>
    <p class="inspector__folder">
      <i style="--dot: ${r(c)}" aria-hidden="true"></i>
      ${r(s)}
    </p>
    ${n.tags?.length?`<ul class="tag-chips">
            ${n.tags.map(e=>`<li>${r(e)}</li>`).join(``)}
          </ul>`:``}

    <div class="inspector__actions">
      <button
        class="btn btn--dark btn--sm"
        type="button"
        data-action="open-image"
        data-id="${r(n.id)}"
        data-tooltip="Ver la imagen a pantalla completa"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-arrow-up-right"></use></svg>
        Ver en grande
      </button>
      <button
        class="btn btn--ghost btn--sm"
        type="button"
        data-action="open-move"
        data-id="${r(n.id)}"
        data-tooltip="Mover la imagen a otra carpeta"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-move"></use></svg>
        Mover
      </button>
      <button
        class="icon-btn icon-btn--bare"
        type="button"
        data-action="rename-image"
        data-id="${r(n.id)}"
        aria-label="Cambiar el nombre de ${d}"
        data-tooltip="Cambiar nombre"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-pencil"></use></svg>
      </button>
      <button
        class="icon-btn icon-btn--bare"
        type="button"
        data-action="download"
        data-id="${r(n.id)}"
        aria-label="Descargar ${d}"
        data-tooltip="Descargar"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-download"></use></svg>
      </button>
      <button
        class="icon-btn icon-btn--bare icon-btn--danger"
        type="button"
        data-action="delete-image"
        data-id="${r(n.id)}"
        aria-label="Eliminar ${d}"
        data-tooltip="Eliminar imagen"
      >
        <svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>
      </button>
    </div>

    <details class="inspector__data" ${dt?`open`:``}>
      <summary class="inspector__summary">
        <span>Datos técnicos</span>
        <svg class="icon inspector__chevron" aria-hidden="true">
          <use href="#icon-chevron-right"></use>
        </svg>
      </summary>
      <dl class="meta-list">
        <div class="meta-row">
          <dt>Dimensiones</dt>
          <dd>${n.width} × ${n.height} px</dd>
        </div>
        <div class="meta-row">
          <dt>Peso</dt>
          <dd>${i(n.bytes)}</dd>
        </div>
        <div class="meta-row">
          <dt>Formato</dt>
          <dd>${r(n.format)}${l?`<small>${l}</small>`:``}</dd>
        </div>
        <div class="meta-row">
          <dt>Carpeta</dt>
          <dd>${r(s)}</dd>
        </div>
        <div class="meta-row">
          <dt>Añadida</dt>
          <dd>${o(n.createdAt)}</dd>
        </div>
      </dl>
    </details>

    <section class="palette" aria-labelledby="palette-title">
      <div class="palette__head">
        <h3 class="palette__title" id="palette-title">Paleta extraída · HEX</h3>
        ${n.palette?`<button class="text-btn" type="button" data-action="copy-palette" data-id="${r(n.id)}" data-tooltip="Copiar todos los colores de la paleta">Copiar paleta</button>`:``}
      </div>
      ${ft(n)}
      <p class="palette__hint">Haz clic en un color para copiar su código HEX.</p>
    </section>
  `}function P(e){let t=ye(y());if(t.length===0){e.innerHTML=``;return}let n=t.every(e=>e.favorite);e.innerHTML=`
    <section class="bulk" aria-label="Acciones de selección">
      <span class="bulk__count">${`${a(t.length)} ${t.length===1?`seleccionada`:`seleccionadas`}`} · ${i(w(t))}</span>
      <span class="bulk__divider" aria-hidden="true"></span>
      <button class="bulk__btn bulk__btn--primary" type="button" data-action="bulk-move" data-focus-key="bulk-move" data-tooltip="Mover la selección a otra carpeta">
        <svg class="icon" aria-hidden="true"><use href="#icon-move"></use></svg>
        Mover a…
      </button>
      <button class="bulk__btn" type="button" data-action="bulk-favorite" data-focus-key="bulk-favorite" data-tooltip="${n?`Quitar la selección de favoritos`:`Añadir la selección a favoritos`}">
        <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
        ${n?`Quitar favorito`:`Favorito`}
      </button>
      <button class="bulk__btn bulk__btn--danger" type="button" data-action="bulk-delete" data-focus-key="bulk-delete" data-tooltip="Eliminar las imágenes seleccionadas">
        <svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>
        Eliminar
      </button>
      <button class="bulk__btn" type="button" data-action="bulk-clear" data-focus-key="bulk-clear" data-tooltip="Vaciar la selección">
        <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        Quitar selección
      </button>
    </section>
  `}var pt=null;function mt(){return pt||=document.getElementById(`toast-region`),pt}function F(e,t={}){let{type:n=`info`,icon:i=`check`}=t,a=mt();if(!a)return;let o=document.createElement(`div`);o.className=`toast toast--${n}`,o.innerHTML=`
    <svg class="icon" aria-hidden="true"><use href="#icon-${i}"></use></svg>
    <span>${r(e)}</span>
  `,a.append(o),window.setTimeout(()=>{o.classList.add(`is-leaving`),window.setTimeout(()=>o.remove(),220)},2800)}var I=[];function L(){document.querySelectorAll(`.is-drop-target`).forEach(e=>{e.classList.remove(`is-drop-target`)}),document.querySelectorAll(`.drop-before, .drop-after`).forEach(e=>{e.classList.remove(`drop-before`,`drop-after`),delete e.dataset.dropPosition})}function R(){L(),document.querySelectorAll(`.is-dragging`).forEach(e=>{e.classList.remove(`is-dragging`)}),document.body.classList.remove(`is-dragging-cards`),I=[]}function ht(){document.addEventListener(`dragstart`,e=>{let t=e.target.closest(`[data-card-id]`);if(!t)return;let n=y(),r=t.dataset.cardId;I=n.selectedIds.includes(r)&&n.selectedIds.length>1?[...n.selectedIds]:[r],e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`application/x-picgallery`,JSON.stringify(I)),e.dataTransfer.setData(`text/plain`,I.join(`,`)),t.classList.add(`is-dragging`),document.body.classList.add(`is-dragging-cards`)}),document.addEventListener(`dragend`,R),document.addEventListener(`dragover`,e=>{if(I.length===0)return;let t=e.target.closest(`[data-drop-folder]`);if(t){e.preventDefault(),e.dataTransfer.dropEffect=`move`,L(),t.classList.add(`is-drop-target`);return}let n=e.target.closest(`[data-card-id]`);if(!n||I.includes(n.dataset.cardId))return;e.preventDefault(),e.dataTransfer.dropEffect=`move`,L();let r=n.getBoundingClientRect(),i=n.classList.contains(`card--list`)?e.clientY<r.top+r.height/2?`before`:`after`:e.clientX<r.left+r.width/2?`before`:`after`;n.classList.add(i===`before`?`drop-before`:`drop-after`),n.dataset.dropPosition=i}),document.addEventListener(`dragleave`,e=>{let t=e.target.closest(`[data-drop-folder]`);t&&t.classList.remove(`is-drop-target`)}),document.addEventListener(`drop`,e=>{if(I.length===0)return;let t=e.target.closest(`[data-drop-folder]`);if(t){e.preventDefault();let n=t.dataset.dropFolder,r=b(n)?.name??`la carpeta`,i=I.length;je(I,n),F(i===1?`Imagen movida a ${r}`:`${i} imágenes movidas a ${r}`),R();return}let n=e.target.closest(`[data-card-id]`);n?.dataset.dropPosition&&(e.preventDefault(),Re(I,n.dataset.cardId,n.dataset.dropPosition),R())})}var z=[],gt=null;function _t(){return gt||=document.getElementById(`move-dialog`),gt}function vt(){let e=y(),t=_t(),n=e.images.find(e=>e.id===z[0])?.folderId??e.folders[0]?.id,i=z.length,o=e.folders.map(t=>{let n=e.images.filter(e=>e.folderId===t.id).length;return`
        <label class="folder-choice__item" style="--dot: ${r(t.color)}">
          <input
            type="radio"
            name="target-folder"
            value="${r(t.id)}"
          />
          <span>${r(t.name)}</span>
          <span class="mono">${a(n)}</span>
          <i aria-hidden="true"></i>
        </label>
      `}).join(``);t.innerHTML=`
    <form class="dialog__form" id="move-form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">Organizar</p>
          <h2 class="dialog__title" id="move-title">
            Mover ${i===1?`1 imagen`:`${i} imágenes`}
          </h2>
          <p class="dialog__sub">Elige la carpeta de destino para la selección.</p>
        </div>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-dialog"
          data-dialog="move-dialog"
          aria-label="Cerrar"
          data-tooltip="Cerrar"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </header>

      <div class="dialog__body">
        <fieldset class="field" style="border: 0; padding: 0; margin: 0">
          <legend class="visually-hidden">Carpeta de destino</legend>
          <div class="folder-choice">${o}</div>
        </fieldset>
      </div>

      <footer class="dialog__foot">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="close-dialog"
          data-dialog="move-dialog"
          data-tooltip="Cancelar el movimiento"
        >
          Cancelar
        </button>
        <button
          class="btn btn--primary"
          type="submit"
          data-tooltip="Mover las imágenes seleccionadas"
        >
          Mover aquí
        </button>
      </footer>
    </form>
  `;let s=t.querySelector(`input[name="target-folder"][value="${CSS.escape(n)}"]`);s&&(s.checked=!0),t.querySelector(`#move-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=t.querySelector(`input[name="target-folder"]:checked`);if(!r)return;let i=e.folders.find(e=>e.id===r.value),a=z.length;je(z,r.value),t.close(),F(a===1?`Imagen movida a ${i?.name??`la carpeta`}`:`${a} imágenes movidas a ${i?.name??`la carpeta`}`)})}function yt(e){if(z=[...new Set(e)],z.length===0)return;vt();let t=_t();t.open||t.showModal()}var bt=null,B=null;function V(){return bt||=document.getElementById(`rename-dialog`),bt}function xt(){return B?.type===`folder`?{eyebrow:`Organizar`,title:`Renombrar carpeta`,sub:`Actualiza el nombre con el que se muestra la carpeta en la biblioteca.`,field:`Nombre de la carpeta`,hint:`El nuevo nombre se usará también en la ficha técnica de sus imágenes.`}:{eyebrow:`Editar`,title:`Cambiar nombre`,sub:`Actualiza el nombre con el que se muestra la imagen en la biblioteca.`,field:`Nombre de la imagen`,hint:`El nuevo nombre se usará también en la ficha técnica y en las presentaciones exportadas.`}}function St(){let e=y();return B?.type===`folder`?e.folders.find(e=>e.id===B.id)?.name??``:e.images.find(e=>e.id===B.id)?.title??``}function Ct(){let e=y();return B?B.type===`folder`?e.folders.some(e=>e.id===B.id):e.images.some(e=>e.id===B.id):!1}function wt(){if(!Ct())return;let e=xt(),t=V();t.innerHTML=`
    <form class="dialog__form" id="rename-form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">${e.eyebrow}</p>
          <h2 class="dialog__title" id="rename-title">${e.title}</h2>
          <p class="dialog__sub">${e.sub}</p>
        </div>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-dialog"
          data-dialog="rename-dialog"
          aria-label="Cerrar"
          data-tooltip="Cerrar"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </header>

      <div class="dialog__body">
        <label class="field">
          <span>${e.field}</span>
          <input
            type="text"
            data-rename-input
            value="${r(St())}"
            maxlength="120"
            autocomplete="off"
            required
          />
        </label>
        <p class="hint">${e.hint}</p>
      </div>

      <footer class="dialog__foot">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="close-dialog"
          data-dialog="rename-dialog"
          data-tooltip="Descartar el cambio"
        >
          Cancelar
        </button>
        <button
          class="btn btn--primary"
          type="submit"
          data-tooltip="Guardar el nuevo nombre"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>
          Guardar nombre
        </button>
      </footer>
    </form>
  `;let n=t.querySelector(`#rename-form`),i=t.querySelector(`[data-rename-input]`);i&&(i.focus(),i.select()),n?.addEventListener(`submit`,e=>{e.preventDefault();let n=i?.value.trim()??``;n?(B.type===`folder`?F(Ie(B.id,n)?`Carpeta “${n}” renombrada`:`No se pudo renombrar la carpeta`):(Ne(B.id,n),F(`Nombre actualizado`)),t.close()):i?.focus()})}function Tt(e){if(!y().images.some(t=>t.id===e))return;B={type:`image`,id:e},wt();let t=V();t.open||t.showModal()}function Et(e){if(!y().folders.some(t=>t.id===e))return;B={type:`folder`,id:e},wt();let t=V();t.open||t.showModal()}var H=64,Dt=48,Ot=44,kt=6;async function At(e){let t=await fetch(e);if(!t.ok)throw Error(`No se pudo leer ${e}`);return jt(await t.blob())}async function jt(e){let t=await createImageBitmap(e);try{return Mt(t)}finally{t.close?.()}}function Mt(e){let t=document.createElement(`canvas`);t.width=H,t.height=H;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,H,H);let{data:r}=n.getImageData(0,0,H,H);return Nt(r)}function Nt(e){let t=new Map;for(let n=0;n<e.length;n+=4){if(e[n+3]<128)continue;let r=e[n],i=e[n+1],a=e[n+2],o=r>>4<<8|i>>4<<4|a>>4,s=t.get(o);s||(s={count:0,red:0,green:0,blue:0},t.set(o,s)),s.count+=1,s.red+=r,s.green+=i,s.blue+=a}let n=[...t.values()].map(e=>({count:e.count,rgb:[e.red/e.count,e.green/e.count,e.blue/e.count]})).sort((e,t)=>t.count-e.count).slice(0,Dt),r=[];for(let e of n){let t=r.find(t=>ie(t.rgb,e.rgb)<Ot);if(!t){r.push({count:e.count,rgb:[...e.rgb]});continue}let n=t.count+e.count;t.rgb=[(t.rgb[0]*t.count+e.rgb[0]*e.count)/n,(t.rgb[1]*t.count+e.rgb[1]*e.count)/n,(t.rgb[2]*t.count+e.rgb[2]*e.count)/n],t.count=n}r.sort((e,t)=>t.count-e.count);let i=r.slice(0,kt).map(e=>re(e.rgb[0],e.rgb[1],e.rgb[2]));for(;i.length<kt;){let e=ne(i.at(-1)||`#8c8a85`),t=.72+i.length*.07;i.push(re(e[0]*t,e[1]*t,e[2]*t))}return i}var Pt=null,U=null;function Ft(){return Pt||=document.getElementById(`confirm-dialog`),Pt}function W({title:e,message:t,confirmLabel:n=`Confirmar`,cancelLabel:i=`Cancelar`,danger:a=!1}={}){let o=Ft();return o?(U&&=(U(!1),null),o.open&&o.close(),o.innerHTML=`
    <form method="dialog" class="dialog__form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">Confirmar acción</p>
          <h2 class="dialog__title" id="confirm-title">${r(e)}</h2>
        </div>
      </header>
      <div class="dialog__body">
        <p class="confirm__message">${r(t)}</p>
      </div>
      <footer class="dialog__foot">
        <button
          class="btn btn--ghost"
          type="submit"
          value="cancel"
          data-tooltip="Volver sin ejecutar la acción"
        >
          ${r(i)}
        </button>
        <button
          class="btn ${a?`btn--danger`:`btn--primary`}"
          type="submit"
          value="confirm"
          data-tooltip="Confirmar la acción"
        >
          ${r(n)}
        </button>
      </footer>
    </form>
  `,o.returnValue=``,o.showModal(),new Promise(e=>{U=e,o.addEventListener(`close`,()=>{let t=o.returnValue===`confirm`;U=null,e(t)},{once:!0})})):Promise.resolve(!1)}var It=null;function Lt(){return It||=document.getElementById(`settings-dialog`),It}function Rt(){let e=Lt();if(!e||e.dataset.ready)return;let{columns:t,gap:n,showMeta:r}=y().view;e.innerHTML=`
    <div class="dialog__form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">Preferencias</p>
          <h2 class="dialog__title" id="settings-title">Ajustes de vista</h2>
          <p class="dialog__sub">Controla cómo se muestran las imágenes en la biblioteca.</p>
        </div>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-dialog"
          data-dialog="settings-dialog"
          aria-label="Cerrar"
          data-tooltip="Cerrar"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </header>

      <div class="dialog__body">
        <div class="settings__range">
          <label for="settings-columns">
            <span>Columnas</span>
            <output for="settings-columns" data-output="columns">${t} × ${t}</output>
          </label>
          <input
            id="settings-columns"
            type="range"
            min="3"
            max="8"
            step="1"
            value="${t}"
            data-view-columns
            data-focus-key="settings-columns"
          />
        </div>

        <div class="settings__range">
          <label for="settings-gap">
            <span>Separación</span>
            <output for="settings-gap" data-output="gap">${n} px</output>
          </label>
          <input
            id="settings-gap"
            type="range"
            min="0"
            max="48"
            step="2"
            value="${n}"
            data-view-gap
            data-focus-key="settings-gap"
          />
        </div>

        <label class="settings__toggle">
          <input
            type="checkbox"
            data-view-meta
            data-focus-key="settings-meta"
            ${r?`checked`:``}
          />
          <span>
            <strong>Mostrar nombre, datos y formato de imagen</strong>
            <small>En cada tarjeta aparecerá el título, las dimensiones, el peso y el formato.</small>
          </span>
        </label>
      </div>

      <footer class="dialog__foot">
        <button
          class="btn btn--primary"
          type="button"
          data-action="close-dialog"
          data-dialog="settings-dialog"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>
          Listo
        </button>
      </footer>
    </div>
  `,e.dataset.ready=`true`}function zt(){Rt();let e=Lt();e&&!e.open&&e.showModal()}var G=null;function Bt(){`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})})}function Vt(){return window.matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0}function Ht(){Bt();let e=document.getElementById(`install-app`);e&&!Vt()&&(window.addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),G=t,e.hidden=!1}),e.addEventListener(`click`,async()=>{if(!G)return;let t=G;G=null,t.prompt();try{let{outcome:e}=await t.userChoice;e===`accepted`&&F(`Aplicación instalada`)}catch{}e.hidden=!0}),window.addEventListener(`appinstalled`,()=>{G=null,e.hidden=!0}))}var K=null,Ut=null,Wt=null,Gt=null,Kt=null,q=!1,qt=async()=>K??=await m(()=>import(`./lightbox-DbUyXGAN.js`),[],import.meta.url);function Jt(){return Ut??=m(()=>import(`./upload-DetmtXsj.js`).then(e=>(e.initUpload(),e)),__vite__mapDeps([0,1]),import.meta.url),Ut}var Yt=async()=>Wt??=await m(()=>import(`./export-collection-BSabGlBW.js`),__vite__mapDeps([2,3]),import.meta.url),Xt=async()=>Gt??=await m(()=>import(`./pdf-export-dialog-DBwreUYP.js`),__vite__mapDeps([4,3]),import.meta.url),Zt=async()=>Kt??=await m(()=>import(`./video-export-dialog-CujEe__F.js`),__vite__mapDeps([5,3]),import.meta.url),J=document.getElementById(`app`),Y=document.getElementById(`sidebar`),X=document.getElementById(`topbar`),Z=document.getElementById(`toolbar`),Q=document.getElementById(`gallery-region`),$=document.getElementById(`inspector`),Qt=document.getElementById(`bulk-bar`),$t=document.getElementById(`scrim`),en=0,tn=0;function nn(){let e=document.activeElement;return!e||!e.dataset?.focusKey?null:{key:e.dataset.focusKey,start:e.selectionStart,end:e.selectionEnd}}function rn(e){if(!e)return;let t=document.querySelector(`[data-focus-key="${CSS.escape(e.key)}"]`);if(t&&(t.focus({preventScroll:!0}),typeof e.start==`number`&&typeof t.setSelectionRange==`function`))try{t.setSelectionRange(e.start,e.end)}catch{}}function an(e){let t=window.matchMedia(`(max-width: 1200px)`).matches,n=window.matchMedia(`(max-width: 1024px)`).matches;J.classList.toggle(`is-sidebar-open`,e.sidebarOpen),J.classList.toggle(`is-sidebar-collapsed`,!n&&e.sidebarCollapsed),J.classList.toggle(`is-inspector-open`,t?e.inspectorDrawer:e.inspectorOpen);let r=n&&e.sidebarOpen||t&&e.inspectorDrawer;$t.hidden=!r,$t.classList.toggle(`is-visible`,r);let i=X.querySelector(`[data-action="toggle-sidebar"]`);if(i){let t=n?e.sidebarOpen:!e.sidebarCollapsed;i.setAttribute(`aria-expanded`,String(t)),i.setAttribute(`data-tooltip`,t?`Ocultar el menú`:`Mostrar el menú`),i.setAttribute(`aria-label`,n?t?`Cerrar menú de navegación`:`Abrir menú de navegación`:t?`Ocultar menú de navegación`:`Mostrar menú de navegación`)}let a=X.querySelector(`[data-action="toggle-inspector"]`);if(a){let n=t?e.inspectorDrawer:e.inspectorOpen;a.setAttribute(`aria-expanded`,String(n)),a.setAttribute(`data-tooltip`,n?`Ocultar ficha técnica`:`Mostrar ficha técnica`),a.setAttribute(`aria-label`,n?`Ocultar ficha técnica`:`Mostrar ficha técnica`)}}function on(e){let t=X.querySelector(`.topbar__sub`);t&&(t.textContent=nt(e))}function sn(e){let t=X.querySelector(`[data-search]`);t&&t.value!==e.filters.query&&(t.value=e.filters.query)}function cn(e){let t=document.querySelector(`[data-sort-select]`);t&&t.value!==e.sort&&(t.value=e.sort)}function ln(e=`update`){let t=nn(),n=y();e===`init`||e===`folder`||e===`folder-delete`||e===`move`||e===`upload`||e===`delete`||e===`favorite`||e===`update`?(tt(Y),rt(X),A(Z),M(Q,{animate:e===`init`}),N($),P(Qt),j(),K?.syncLightbox(),(e===`folder`||e===`upload`)&&window.scrollTo({top:0,behavior:`smooth`})):e===`filters`?(on(n),sn(n),tt(Y),A(Z),M(Q),N($),P(Qt)):e===`selection`?(ct(),lt(),A(Z),N($),P(Qt)):e===`active`?(lt(),N($)):e===`palettes`?(ut(),N($),K?.syncLightbox()):e===`sort`||e===`reorder`?(M(Q),cn(n)):e===`view`?(A(Z),M(Q),j()):e===`view-style`?(st(),j()):e===`folder-create`&&tt(Y),an(n),rn(t)}function un(){let e=y(),t=C(e);t.length>0&&t.every(t=>e.selectedIds.includes(t.id))?Oe():De(t.map(e=>e.id))}function dn(){let e=ye();if(e.length===0)return;let t=e.every(e=>e.favorite);Ae(e.map(e=>e.id),!t),F(t?`Selección quitada de favoritos`:`Selección añadida a favoritos`)}function fn(e){F(ke(e)?`Añadida a favoritos`:`Quitada de favoritos`)}function pn(e){let t=y().images.find(t=>t.id===e);t&&(ae(t),F(t.format===`RAW`?`Descargando proxy WebP`:`Descarga iniciada`))}async function mn(e){if(!e)return;let t=await p(e);F(t?`${e} copiado`:`No se pudo copiar el color`,{type:t?`info`:`error`,icon:t?`copy`:`info`})}async function hn(e){let t=y().images.find(t=>t.id===e);if(!t?.palette?.length)return;let n=await p(t.palette.join(`, `));F(n?`Paleta copiada`:`No se pudo copiar la paleta`,{type:n?`info`:`error`,icon:n?`copy`:`info`})}function gn(e){let t=document.getElementById(e);t?.open&&t.close()}async function _n(e){We(),(await qt()).openLightbox(e)}function vn(){let e=Y.querySelector(`.sidebar__folders`);if(!e||e.querySelector(`.folder-create`))return;let t=document.createElement(`form`);t.className=`folder-create`,t.innerHTML=`
    <input
      type="text"
      name="folder-name"
      placeholder="Nueva carpeta"
      aria-label="Nombre de la nueva carpeta"
      autocomplete="off"
    />
    <button type="submit" aria-label="Crear carpeta" data-tooltip="Crear carpeta">
      <svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>
    </button>
  `,e.append(t);let n=t.querySelector(`input`);n.focus(),t.addEventListener(`submit`,e=>{e.preventDefault();let t=n.value.trim();if(!t){n.focus();return}let r=ze(t);F(`Carpeta “${t}” creada`),r&&window.requestAnimationFrame(()=>{document.querySelector(`[data-focus-key="folder-${CSS.escape(r)}"]`)?.focus()})}),t.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),t.remove())})}function yn(){document.addEventListener(`click`,async e=>{e.target.closest(`.sidebar__summary`)&&J.classList.contains(`is-sidebar-collapsed`)&&!window.matchMedia(`(max-width: 1024px)`).matches&&He(!1);let t=e.target.closest(`[data-action]`);if(t)switch(t.dataset.action){case`folder`:be(t.dataset.folder);break;case`toggle-sidebar`:{let e=y();window.matchMedia(`(max-width: 1024px)`).matches?(e.sidebarOpen||O(!1),D(!e.sidebarOpen)):He(!e.sidebarCollapsed);break}case`close-sidebar`:D(!1);break;case`toggle-inspector`:{let e=y();window.matchMedia(`(max-width: 1200px)`).matches?(e.inspectorDrawer||D(!1),O(!e.inspectorDrawer)):Ue(!e.inspectorOpen);break}case`close-inspector`:window.matchMedia(`(max-width: 1200px)`).matches?O(!1):Ue(!1);break;case`new-folder`:vn();break;case`open-upload`:(await Jt()).openUploadDialog();break;case`pick-files`:(await Jt()).pickFiles();break;case`download-collection`:await(await Yt()).downloadCollection();break;case`export-pdf`:(await Xt()).openPdfExportDialog();break;case`export-video`:(await Zt()).openVideoExportDialog();break;case`open-settings`:zt();break;case`open-move`:yt([t.dataset.id]);break;case`rename-image`:Tt(t.dataset.id);break;case`rename-folder`:Et(t.dataset.folder);break;case`view-layout`:E({layout:t.dataset.layout===`list`?`list`:`grid`},`view`);break;case`bulk-move`:yt(y().selectedIds);break;case`bulk-favorite`:dn();break;case`bulk-delete`:{let e=y().selectedIds;if(e.length===0||!await W({title:`Eliminar selección`,message:`Se eliminarán ${e.length} ${e.length===1?`imagen`:`imágenes`} de la biblioteca. Esta acción no se puede deshacer.`,confirmLabel:`Eliminar`,danger:!0}))break;K?.isLightboxOpen()&&K.closeLightbox();let t=T(e);F(t===1?`Imagen eliminada`:`${t} imágenes eliminadas`);break}case`bulk-clear`:Oe();break;case`select-all`:un();break;case`clear-filters`:Ce();break;case`delete-image`:{let e=y().images.find(e=>e.id===t.dataset.id);if(!e||!await W({title:`Eliminar imagen`,message:`Se eliminará “${e.title}” de la biblioteca. Esta acción no se puede deshacer.`,confirmLabel:`Eliminar`,danger:!0}))break;K?.isLightboxOpen()&&K.closeLightbox(),Me(e.id),F(`Imagen eliminada`);break}case`delete-all-images`:{let e=y();if(e.images.length===0||!await W({title:`Eliminar todas las imágenes`,message:`Se eliminarán las ${e.images.length} imágenes de la biblioteca. Esta acción no se puede deshacer.`,confirmLabel:`Eliminar todas`,danger:!0}))break;K?.isLightboxOpen()&&K.closeLightbox();let t=Pe();F(t===1?`Imagen eliminada`:`${t} imágenes eliminadas`);break}case`delete-folder-images`:{let e=b(t.dataset.folder);if(!e)break;let n=y().images.filter(t=>t.folderId===e.id).length;if(n===0||!await W({title:`Eliminar imágenes de la carpeta`,message:`Se eliminarán ${n} ${n===1?`imagen`:`imágenes`} de la carpeta “${e.name}”. Esta acción no se puede deshacer.`,confirmLabel:n===1?`Eliminar imagen`:`Eliminar todas`,danger:!0}))break;K?.isLightboxOpen()&&K.closeLightbox();let r=Fe(e.id);F(r===1?`Imagen eliminada`:`${r} imágenes eliminadas`);break}case`delete-folder`:{let e=b(t.dataset.folder);if(!e||!await W({title:`Eliminar carpeta`,message:`Se eliminará la carpeta “${e.name}”. Las imágenes que contenga se moverán a “Sin clasificar”.`,confirmLabel:`Eliminar carpeta`,danger:!0}))break;Le(e.id)&&F(`Carpeta “${e.name}” eliminada`);break}case`toggle-tag`:Se(t.dataset.tag);break;case`open-image`:await _n(t.dataset.id);break;case`favorite`:fn(t.dataset.id);break;case`download`:pn(t.dataset.id);break;case`copy-hex`:await mn(t.dataset.hex);break;case`copy-palette`:await hn(t.dataset.id);break;case`close-dialog`:gn(t.dataset.dialog);break;case`lightbox-close`:K?.closeLightbox();break;case`lightbox-prev`:K?.navigateLightbox(-1);break;case`lightbox-next`:K?.navigateLightbox(1);break;case`lightbox-favorite`:K?.handleLightboxFavorite();break;case`lightbox-go`:K?.goToLightbox(Number(t.dataset.index))}}),document.addEventListener(`change`,e=>{let t=e.target.closest(`input[data-select]`);if(t){Ee(t.dataset.select,t.checked);return}let n=e.target.closest(`[data-view-meta]`);if(n){E({showMeta:n.checked},`view-style`);return}let r=e.target.closest(`[data-sort-select]`);r&&we(r.value)}),document.addEventListener(`input`,e=>{let t=e.target.closest(`[data-view-columns]`);if(t){E({columns:Number(t.value)},`view-style`);return}let n=e.target.closest(`[data-view-gap]`);if(n){E({gap:Number(n.value)},`view-style`);return}let r=e.target.closest(`[data-search]`);if(!r)return;window.clearTimeout(en);let i=r.value;en=window.setTimeout(()=>xe(i),130)}),document.addEventListener(`search`,e=>{e.target.matches(`[data-search]`)&&xe(e.target.value)}),document.addEventListener(`keydown`,e=>{let t=e.target.closest(`input, textarea, select, [contenteditable="true"]`),n=!!document.querySelector(`dialog[open]`);!t&&!n&&(e.key===`/`||(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`)?(e.preventDefault(),X.querySelector(`[data-search]`)?.focus()):e.key===`Escape`&&!n&&We()}),$t.addEventListener(`click`,We),window.addEventListener(`dragenter`,e=>{e.dataTransfer?.types.includes(`Files`)&&(q=!0,Jt().then(()=>{if(!q)return;let e=document.getElementById(`drop-overlay`);e&&(e.hidden=!1)}))}),window.addEventListener(`dragleave`,e=>{e.dataTransfer?.types.includes(`Files`)&&(q=!1)}),window.addEventListener(`drop`,()=>{q=!1});for(let e of[`move-dialog`,`rename-dialog`,`upload-dialog`,`confirm-dialog`,`settings-dialog`,`pdf-export-dialog`,`video-export-dialog`]){let t=document.getElementById(e);t?.addEventListener(`click`,e=>{e.target===t&&t.close()})}window.addEventListener(`resize`,()=>{window.clearTimeout(tn),tn=window.setTimeout(()=>{window.innerWidth>1200&&O(!1),window.innerWidth>1024&&D(!1),an(y())},120)})}async function bn(){let e=y().images.filter(e=>!e.palette);if(e.length===0)return;let t={},n=[...e],r=async()=>{for(;n.length>0;){let e=n.shift();if(e)try{t[e.id]=await At(e.src)}catch{}}};await Promise.all(Array.from({length:Math.min(4,n.length)},()=>r())),Object.keys(t).length>0&&Be(t)}async function xn(){ht(),Rt(),Ht(),yn();try{await Ge()}catch(e){console.error(e),ln(`init`),F(`No se pudo cargar la biblioteca guardada.`,{type:`error`,icon:`info`})}document.body.classList.add(`is-ready`),bn()}me((e,t)=>ln(t)),xn();export{s as _,S as a,f as b,C as c,we as d,ke as f,i as g,ee as h,Ce as i,Te as l,r as m,F as n,x as o,m as p,Ve as r,y as s,Mt as t,be as u,a as v,l as x,d as y};