import{a as e,n as t,o as n,p as r,s as i,v as a,y as o}from"./index-Btr8FKug.js";import{i as s,o as c,r as l,s as u,t as d}from"./shared-CdfOwBzw.js";var f=841.89,p=595.28,m=32,h=10;function g(e){if(e===`random`)return{cols:4,rows:4,random:!0};let[t,n]=String(e).split(`x`).map(Number);return{cols:t||3,rows:n||3,random:!1}}function _(e,t,n,r,i){for(let a=n;a<n+i;a+=1)for(let n=t;n<t+r;n+=1)if(e.has(`${a}:${n}`))return!1;return!0}function v(e,t,n,r,i){for(let a=n;a<n+i;a+=1)for(let n=t;n<t+r;n+=1)e.add(`${a}:${n}`)}function y(e,t){let n=new Set,r=[];for(let i=0;i<t;i+=1)for(let a=0;a<e;a+=1){if(n.has(`${i}:${a}`))continue;let o=1,s=1;a+1<e&&_(n,a,i,2,1)&&Math.random()<.24&&(o=2),i+1<t&&_(n,a,i,o,2)&&Math.random()<.18&&(s=2),v(n,a,i,o,s),r.push({col:a,row:i,spanX:o,spanY:s})}return u(r)}function b(e,t){let n=[];for(let r=0;r<t;r+=1)for(let t=0;t<e;t+=1)n.push({col:t,row:r,spanX:1,spanY:1});return n}function x(e,t,n,r){let i=777.89/t,a=531.28/n;return{x:m+e.col*i+r/2,y:563.28-(e.row+e.spanY)*a+r/2,width:e.spanX*i-r,height:e.spanY*a-r}}function S(e,t,n){e.drawImage(t,{x:n.x,y:n.y,width:n.width,height:n.height})}async function C(a,m){let{layout:_,gap:v}=a??{},C=Number(v),w=Number.isFinite(C)?Math.max(0,C):h,T=i(),E=e(T);if(E.length===0){t(`Esta vista no contiene imágenes para exportar`,{type:`error`,icon:`info`});return}let{cols:D,rows:O,random:k}=g(_),A=k?y(D,O):b(D,O),j=k?u(E):E;try{let{PDFDocument:e}=await r(async()=>{let{PDFDocument:e}=await import(`./es-B0UtKRco.js`);return{PDFDocument:e}},[],import.meta.url),i=await e.create(),a=0,u=0,h=0;for(;a<j.length;){let e=i.addPage([f,p]),t=[];for(let e of A){if(a>=j.length)break;t.push({cell:e,image:j[a]}),a+=1}for(let{cell:n,image:r}of t){try{let t=x(n,D,O,w),a=await l(r),o=await s(a,.88,t.width/t.height);S(e,await i.embedJpg(o),t)}catch{h+=1}u+=1,m?.(u,j.length)}}let g=await i.save(),_=c(n(T.activeFolder),`coleccion`);d(new Blob([g],{type:`application/pdf`}),`${o(_)||`coleccion`}.pdf`),t(h>0?`${u-h} de ${u} imágenes exportadas en PDF`:`PDF descargado con ${u} ${u===1?`imagen`:`imágenes`}`)}catch{t(`No se pudo generar el PDF`,{type:`error`,icon:`info`})}}var w=null,T=!1;function E(){return w||=document.getElementById(`pdf-export-dialog`),w}function D(){return`
    <div class="dialog__form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">Exportar</p>
          <h2 class="dialog__title" id="pdf-export-title">PDF en cuadrícula</h2>
          <p class="dialog__sub">Las imágenes de la carpeta activa, distribuidas en páginas A4 apaisadas.</p>
        </div>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-dialog"
          data-dialog="pdf-export-dialog"
          aria-label="Cerrar"
          data-tooltip="Cerrar"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </header>

      <div class="dialog__body">
        <p class="export-summary" data-export-summary></p>

        <fieldset class="export-field">
          <legend>Cuadrícula</legend>
          <div class="export-options">
            <label class="export-choice">
              <input type="radio" name="pdf-layout" value="2x2" />
              <span>2 × 2</span>
            </label>
            <label class="export-choice">
              <input type="radio" name="pdf-layout" value="3x3" checked />
              <span>3 × 3</span>
            </label>
            <label class="export-choice">
              <input type="radio" name="pdf-layout" value="4x4" />
              <span>4 × 4</span>
            </label>
            <label class="export-choice">
              <input type="radio" name="pdf-layout" value="5x5" />
              <span>5 × 5</span>
            </label>
            <label class="export-choice">
              <input type="radio" name="pdf-layout" value="random" />
              <span>Aleatoria</span>
            </label>
          </div>
        </fieldset>

        <div class="export-field">
          <label class="export-range" for="pdf-gap">
            <span>Separación entre imágenes</span>
            <output for="pdf-gap" data-output="pdf-gap">10 px</output>
          </label>
          <input
            id="pdf-gap"
            type="range"
            min="0"
            max="24"
            step="1"
            value="10"
            data-export-gap
          />
        </div>

        <p class="export-note">Las imágenes recortan para ocupar cada celda. La opción aleatoria mezcla las imágenes y hace que algunas celdas ocupen dos columnas o dos filas.</p>
        <progress class="export-progress" data-export-progress value="0" max="1" hidden></progress>
      </div>

      <footer class="dialog__foot">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="close-dialog"
          data-dialog="pdf-export-dialog"
        >Cancelar</button>
        <button
          class="btn btn--primary"
          type="button"
          data-action="pdf-export-run"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-download"></use></svg>
          Exportar PDF
        </button>
      </footer>
    </div>
  `}function O(){let t=E();if(!t||t.open||T)return;let r=i(),o=e(r).length,s=t.querySelector(`[data-export-summary]`);s.textContent=`${a(o)} ${o===1?`imagen`:`imágenes`} en “${n(r.activeFolder)}”.`;let c=t.querySelector(`[data-export-progress]`);c.hidden=!0,c.value=0,t.showModal()}async function k(){if(T)return;let e=E();if(!e)return;let t=e.querySelector(`input[name="pdf-layout"]:checked`)?.value??`3x3`,n=Number(e.querySelector(`[data-export-gap]`).value),r=e.querySelector(`[data-action="pdf-export-run"]`),i=e.querySelector(`[data-export-progress]`);T=!0,r.disabled=!0,r.setAttribute(`aria-busy`,`true`),i.hidden=!1,i.max=1,i.value=0,await C({layout:t,gap:n},(e,t)=>{i.max=t,i.value=e}),T=!1,r.disabled=!1,r.removeAttribute(`aria-busy`)}function A(){j(),O()}function j(){let e=E();e&&!e.dataset.ready&&(e.innerHTML=D(),e.dataset.ready=`true`,e.addEventListener(`input`,t=>{let n=t.target.closest(`[data-export-gap]`);n&&(e.querySelector(`[data-output="pdf-gap"]`).textContent=`${n.value} px`)}),document.addEventListener(`click`,e=>{e.target.closest(`[data-action="export-pdf"]`)?O():e.target.closest(`[data-action="pdf-export-run"]`)&&k()}))}export{j as initPdfExportDialog,A as openPdfExportDialog};