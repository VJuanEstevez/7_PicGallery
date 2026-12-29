import{b as e,d as t,i as n,m as r,n as i,r as a,s as o,t as s,u as c,x as l}from"./index-Btr8FKug.js";import{saveUpload as u}from"./db-27cUPK0c.js";var d=new Set([`dng`,`cr2`,`cr3`,`crw`,`nef`,`nrw`,`arw`,`srf`,`sr2`,`raf`,`orf`,`rw2`,`pef`,`srw`,`3fr`,`fff`,`iiq`,`mos`]);function f(e){let t=e.name.split(`.`).pop()?.toLowerCase()||``;return d.has(t)?`RAW`:t===`png`||e.type===`image/png`?`PNG`:t===`webp`||e.type===`image/webp`?`WEBP`:[`jpg`,`jpeg`].includes(t)||e.type===`image/jpeg`?`JPG`:null}async function p(e){let t=f(e);if(!t)throw Error(`${e.name}: formato no compatible.`);if(t===`RAW`)throw Error(`${e.name}: los RAW necesitan un proxy JPG para verse en el navegador.`);let n=await createImageBitmap(e);try{return{width:n.width,height:n.height,format:t,bytes:e.size,palette:s(n)}}finally{n.close?.()}}var m=26214400,h=null,g=null,_=!1,v=0;function y(){return h||=document.getElementById(`upload-dialog`),h}function b(){let e=o();return e.folders.some(t=>t.id===e.activeFolder)?e.activeFolder:`inbox`}function x(){return h?.querySelector(`#upload-folder`)?.value||b()}function S(){let e=o(),t=b(),n=e.folders.map(e=>`
        <option value="${r(e.id)}" ${e.id===t?`selected`:``}>
          ${r(e.name)}
        </option>
      `).join(``);h.innerHTML=`
    <form class="dialog__form" id="upload-form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">Añadir</p>
          <h2 class="dialog__title" id="upload-title">Añadir imágenes</h2>
          <p class="dialog__sub">Se guardan en este navegador, listas para organizar.</p>
        </div>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-dialog"
          data-dialog="upload-dialog"
          aria-label="Cerrar"
          data-tooltip="Cerrar"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </header>

      <div class="dialog__body">
        <label
          class="dropzone"
          id="upload-dropzone"
          for="upload-file-input"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-image"></use></svg>
          <strong>Arrastra imágenes aquí</strong>
          <span>o haz clic para elegirlas desde tu equipo</span>
          <input
            type="file"
            id="upload-file-input"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hidden
          />
        </label>

        <label class="field" style="margin-top: 1.25rem">
          <span>Carpeta de destino</span>
          <select id="upload-folder">${n}</select>
        </label>

        <p class="hint">
          Formatos admitidos: JPG, PNG y WEBP · máximo 25 MB por archivo.
          Los RAW se muestran en el catálogo como proxy JPG, pero no se pueden subir.
        </p>
      </div>

      <footer class="dialog__foot">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="close-dialog"
          data-dialog="upload-dialog"
          data-tooltip="Cerrar sin añadir imágenes"
        >
          Cerrar
        </button>
        <button
          class="btn btn--primary"
          type="button"
          data-action="pick-files"
          data-tooltip="Explorar imágenes en el equipo"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg>
          Elegir imágenes
        </button>
      </footer>
    </form>
  `,g=h.querySelector(`#upload-file-input`);let i=h.querySelector(`#upload-dropzone`);i.addEventListener(`dragover`,e=>{e.preventDefault(),e.stopPropagation(),i.classList.add(`is-dragover`)}),i.addEventListener(`dragleave`,()=>{i.classList.remove(`is-dragover`)}),i.addEventListener(`drop`,e=>{e.preventDefault(),e.stopPropagation(),i.classList.remove(`is-dragover`),v=0;let t=document.getElementById(`drop-overlay`);t&&(t.hidden=!0);let n=[...e.dataTransfer.files];n.length>0&&C(n,x())}),g.addEventListener(`change`,()=>{let e=[...g.files];e.length>0&&C(e,x()),g.value=``})}async function C(r,o){if(_)return;_=!0;let s=[],d=[];for(let t of r){if(t.size>m){d.push(`${t.name}: supera el límite de 25 MB.`);continue}let n=f(t);if(!n)d.push(`${t.name}: formato no compatible.`);else if(n===`RAW`)d.push(`${t.name}: los RAW necesitan un proxy JPG.`);else try{let n=await p(t),r=l(),i=URL.createObjectURL(t),a={id:r,title:e(t.name),description:``,src:i,format:n.format,width:n.width,height:n.height,bytes:t.size,folderId:o,favorite:!1,createdAt:new Date().toISOString(),origin:`upload`,palette:n.palette},{src:c,...d}=a;await u({id:r,blob:t,meta:d}).catch(()=>null),s.push(a)}catch(e){d.push(e.message||`${t.name}: no se pudo procesar.`)}}if(_=!1,s.length>0){a(s),n(),c(o),t(`recent`);let e=y();e.open&&e.close(),i(s.length===1?`Imagen añadida`:`${s.length} imágenes añadidas`)}d.length>0&&i(d[0],{type:`error`,icon:`info`})}function w(){h=document.getElementById(`upload-dialog`);let e=document.getElementById(`drop-overlay`);window.addEventListener(`dragenter`,t=>{t.dataTransfer?.types.includes(`Files`)&&(t.preventDefault(),v+=1,e&&(e.hidden=!1))}),window.addEventListener(`dragover`,e=>{e.dataTransfer?.types.includes(`Files`)&&e.preventDefault()}),window.addEventListener(`dragleave`,t=>{t.dataTransfer?.types.includes(`Files`)&&(v=Math.max(0,v-1),v===0&&e&&(e.hidden=!0))}),window.addEventListener(`drop`,t=>{if(!t.dataTransfer?.files?.length)return;t.preventDefault(),v=0,e&&(e.hidden=!0);let n=[...t.dataTransfer.files];n.length>0&&C(n,b())})}function T(){S();let e=y();e.open||e.showModal()}function E(){g?.click()}export{w as initUpload,T as openUploadDialog,E as pickFiles};