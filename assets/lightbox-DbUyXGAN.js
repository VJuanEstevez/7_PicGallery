import{_ as e,c as t,f as n,g as r,l as i,m as a,n as o,o as s,s as c}from"./index-Btr8FKug.js";var l=null,u=[],d=0,f=null;function p(){return l||=document.getElementById(`lightbox`),l}function m(){return c().images.find(e=>e.id===u[d])??null}function h(e){return u.map((t,n)=>{let r=e.images.find(e=>e.id===t);return r?`
        <button
          class="lightbox__thumb${n===d?` is-active`:``}"
          type="button"
          data-action="lightbox-go"
          data-index="${n}"
          aria-label="Ver ${a(r.title)}"
          data-tooltip="${a(r.title)}"
          ${n===d?`aria-current="true"`:``}
        >
          <img src="${a(r.src)}" alt="" width="${r.width}" height="${r.height}" loading="lazy" />
        </button>
      `:``}).join(``)}function g(e){let t=p();t.innerHTML=`
    <div class="lightbox__inner">
      <header class="lightbox__top">
        <div class="lightbox__heading">
          <span class="lightbox__counter mono" id="lightbox-counter" aria-live="polite"></span>
          <h2 class="lightbox__title" id="lightbox-title"></h2>
        </div>
        <div class="lightbox__tools">
          <button
            class="lightbox__tool"
            id="lightbox-fav"
            type="button"
            data-action="lightbox-favorite"
            aria-label="Añadir a favoritos"
            data-tooltip="Añadir a favoritos"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-heart"></use></svg>
          </button>
          <button
            class="lightbox__tool"
            id="lightbox-rename"
            type="button"
            data-action="rename-image"
            aria-label="Cambiar nombre"
            data-tooltip="Cambiar nombre"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-pencil"></use></svg>
          </button>
          <button
            class="lightbox__tool"
            id="lightbox-download"
            type="button"
            data-action="download"
            aria-label="Descargar imagen"
            data-tooltip="Descargar imagen"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-download"></use></svg>
          </button>
          <button
            class="lightbox__tool lightbox__tool--danger"
            id="lightbox-delete"
            type="button"
            data-action="delete-image"
            aria-label="Eliminar imagen"
            data-tooltip="Eliminar imagen"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg>
          </button>
          <button
            class="lightbox__tool"
            type="button"
            data-action="lightbox-close"
            aria-label="Cerrar visor"
            data-tooltip="Cerrar visor"
          >
            <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
          </button>
        </div>
      </header>

      <div class="lightbox__stage" id="lightbox-stage">
        <img class="lightbox__img is-loading" id="lightbox-image" alt="" width="1" height="1" />
        <button
          class="lightbox__nav lightbox__nav--prev"
          type="button"
          data-action="lightbox-prev"
          aria-label="Imagen anterior"
          data-tooltip="Imagen anterior"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-chevron-left"></use></svg>
        </button>
        <button
          class="lightbox__nav lightbox__nav--next"
          type="button"
          data-action="lightbox-next"
          aria-label="Imagen siguiente"
          data-tooltip="Imagen siguiente"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-chevron-right"></use></svg>
        </button>
      </div>

      <div class="lightbox__foot">
        <div class="lightbox__meta" id="lightbox-meta"></div>
        <div class="lightbox__palette" id="lightbox-palette"></div>
      </div>

      <div class="lightbox__filmstrip" id="lightbox-filmstrip" role="group" aria-label="Miniaturas de la colección">
        ${h(e)}
      </div>
    </div>
  `,t.onclick=e=>{e.target===t&&t.close()},t.onkeydown=e=>{e.key===`ArrowLeft`?(e.preventDefault(),v(-1)):e.key===`ArrowRight`&&(e.preventDefault(),v(1))};let n=t.querySelector(`#lightbox-stage`);n.addEventListener(`pointerdown`,e=>{e.target.closest(`button`)||(f=e.clientX)}),n.addEventListener(`pointerup`,e=>{if(f===null)return;let t=e.clientX-f;f=null,Math.abs(t)<50||v(t>0?-1:1)}),n.addEventListener(`pointercancel`,()=>{f=null})}function _(){let t=p(),n=c(),i=m();if(!i)return;let o=t.querySelector(`#lightbox-image`),l=t.querySelector(`#lightbox-counter`),f=t.querySelector(`#lightbox-title`),h=t.querySelector(`#lightbox-meta`),g=t.querySelector(`#lightbox-palette`),_=t.querySelector(`#lightbox-fav`),v=t.querySelector(`#lightbox-download`),y=t.querySelector(`#lightbox-rename`),b=t.querySelector(`#lightbox-delete`),x=t.querySelector(`#lightbox-filmstrip`);l.textContent=e(d,u.length),f.textContent=i.title,o.getAttribute(`src`)===i.src?o.classList.remove(`is-loading`):(o.classList.add(`is-loading`),o.src=i.src),o.onload=()=>o.classList.remove(`is-loading`),o.onerror=()=>o.classList.remove(`is-loading`),o.alt=i.title,o.setAttribute(`width`,i.width),o.setAttribute(`height`,i.height),h.innerHTML=`
    <span>${i.width} × ${i.height} px</span>
    <span>${r(i.bytes)}</span>
    <span>${a(i.format)}${i.format===`RAW`?` · proxy WebP`:``}</span>
    <span>${a(s(i.folderId))}</span>
  `,g.innerHTML=(i.palette??[]).map(e=>`
        <button
          class="lightbox__swatch"
          type="button"
          data-action="copy-hex"
          data-hex="${a(e)}"
          style="--hex: ${a(e)}"
          aria-label="Copiar el color ${a(e)}"
          data-tooltip="Copiar ${a(e)}"
        ></button>
      `).join(``),_.classList.toggle(`is-fav`,!!i.favorite),_.setAttribute(`aria-pressed`,String(!!i.favorite)),_.setAttribute(`aria-label`,i.favorite?`Quitar de favoritos`:`Añadir a favoritos`),_.setAttribute(`data-tooltip`,i.favorite?`Quitar de favoritos`:`Añadir a favoritos`),v.dataset.id=i.id,v.setAttribute(`aria-label`,`Descargar ${i.title}`),y&&(y.dataset.id=i.id,y.setAttribute(`aria-label`,`Cambiar el nombre de ${i.title}`)),b&&(b.dataset.id=i.id,b.setAttribute(`aria-label`,`Eliminar ${i.title}`)),x&&(x.querySelectorAll(`[data-action="lightbox-go"]`).forEach(e=>{let t=Number(e.dataset.index)===d;e.classList.toggle(`is-active`,t),t?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)}),x.querySelector(`.lightbox__thumb.is-active`)?.scrollIntoView({block:`nearest`,inline:`center`})),n.images.findIndex(e=>e.id===i.id);let S=[u[(d+1)%u.length],u[(d-1+u.length)%u.length]];for(let e of S){let t=n.images.find(t=>t.id===e);if(t){let e=new Image;e.src=t.src}}}function v(e){if(u.length===0)return;d=(d+e+u.length)%u.length;let t=u[d];_(),i(t)}function y(e){if(e<0||e>=u.length)return;d=e;let t=u[d];_(),i(t)}function b(e){let n=c(),r=t(n),a=r.length>0?r:n.images,o=a.findIndex(t=>t.id===e);if(o===-1&&(a=n.images,o=a.findIndex(t=>t.id===e)),o===-1)return;u=a.map(e=>e.id),d=o;let s=p();g(n),s.open||s.showModal(),_(),i(e),s.querySelector(`[data-action="lightbox-close"]`)?.focus()}function x(){let e=p();e?.open&&e.close()}function S(){return!!p()?.open}function C(){if(!S())return;let e=p(),t=m();if(!e||!t)return;let n=e.querySelector(`#lightbox-title`);n&&(n.textContent=t.title);let r=e.querySelector(`#lightbox-image`);r&&(r.alt=t.title,r.setAttribute(`width`,t.width),r.setAttribute(`height`,t.height));let i=e.querySelector(`#lightbox-fav`);i?.classList.toggle(`is-fav`,!!t.favorite),i?.setAttribute(`aria-pressed`,String(!!t.favorite)),e.querySelector(`#lightbox-download`)?.setAttribute(`aria-label`,`Descargar ${t.title}`),e.querySelector(`#lightbox-rename`)?.setAttribute(`aria-label`,`Cambiar el nombre de ${t.title}`),e.querySelector(`#lightbox-delete`)?.setAttribute(`aria-label`,`Eliminar ${t.title}`);let o=e.querySelector(`#lightbox-palette`);o&&(o.innerHTML=(t.palette??[]).map(e=>`
          <button
            class="lightbox__swatch"
            type="button"
            data-action="copy-hex"
            data-hex="${a(e)}"
            style="--hex: ${a(e)}"
            aria-label="Copiar el color ${a(e)}"
            data-tooltip="Copiar ${a(e)}"
          ></button>
        `).join(``))}function w(){let e=m();if(!e)return;let t=n(e.id);C(),o(t?`Añadida a favoritos`:`Quitada de favoritos`)}function T(e){v(e)}function E(e){y(e)}export{x as closeLightbox,E as goToLightbox,w as handleLightboxFavorite,S as isLightboxOpen,T as navigateLightbox,b as openLightbox,C as syncLightbox};