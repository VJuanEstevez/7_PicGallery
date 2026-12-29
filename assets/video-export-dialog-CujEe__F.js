import{a as e,n as t,o as n,s as r,v as i,y as a}from"./index-Btr8FKug.js";import{a as o,o as s,r as c,s as l,t as u}from"./shared-CdfOwBzw.js";var d=1280,f=720,p=30,m=380,h=340,g=400,_=312;function v(){return typeof MediaRecorder.isTypeSupported==`function`?[`video/webm;codecs=vp9`,`video/webm;codecs=vp8`,`video/webm`].find(e=>MediaRecorder.isTypeSupported(e))??``:``}function y(e,t){let n=e.createLinearGradient(0,0,d,f);if(t===`wood`){n.addColorStop(0,`#8b6747`),n.addColorStop(1,`#5f422c`),e.fillStyle=n,e.fillRect(0,0,d,f),e.strokeStyle=`rgb(35 22 12 / 0.22)`,e.lineWidth=2;for(let t=1;t<9;t+=1){let n=f/9*t;e.beginPath(),e.moveTo(0,n),e.lineTo(d,n),e.stroke()}e.strokeStyle=`rgb(255 235 200 / 0.08)`,e.lineWidth=1;for(let t=0;t<70;t+=1){let n=t*83%f;e.beginPath(),e.moveTo(0,n),e.bezierCurveTo(d/3,n+6,d*2/3,n-6,d,n),e.stroke()}}else if(t===`linen`){n.addColorStop(0,`#ded8c9`),n.addColorStop(1,`#c9c1b0`),e.fillStyle=n,e.fillRect(0,0,d,f),e.strokeStyle=`rgb(255 255 255 / 0.16)`,e.lineWidth=1;for(let t=0;t<d;t+=6)e.beginPath(),e.moveTo(t,0),e.lineTo(t,f),e.stroke();e.strokeStyle=`rgb(90 78 60 / 0.08)`;for(let t=0;t<f;t+=6)e.beginPath(),e.moveTo(0,t),e.lineTo(d,t),e.stroke()}else n.addColorStop(0,`#ebe7dd`),n.addColorStop(1,`#d6d1c6`),e.fillStyle=n,e.fillRect(0,0,d,f)}function b(e,t,n,r){let i=1-(1-r)**3,a=Math.sin(r*Math.PI)*12;e.save(),e.globalAlpha=Math.min(1,r*4),e.translate(t.x,-468+(t.y+f*.65)*i),e.rotate(t.rotation-(1-i)*.42),e.shadowColor=`rgb(0 0 0 / ${.16+i*.16})`,e.shadowBlur=30,e.shadowOffsetY=16+a,e.fillStyle=`#fbfaf6`,e.fillRect(-170,-200,h,g),e.shadowColor=`transparent`,e.shadowBlur=0,e.shadowOffsetY=0;let o=Math.max(308/n.width,_/n.height),s=308/o,c=_/o;e.drawImage(n,(n.width-s)/2,(n.height-c)/2,s,c,-154,-184,308,_),e.restore()}function x(e,t){let n=[],r=0,i=194+Math.random()*892,a=224+Math.random()*272;return e.forEach(e=>{let o=r+t,s=Math.min(1086,Math.max(194,i+(Math.random()-.5)*520)),c=Math.min(496,Math.max(224,a+(Math.random()-.5)*380));n.push({image:e,start:r,end:o,x:s,y:c,rotation:(Math.random()-.5)*.3}),i=s,a=c,r=o+m}),{entries:n,total:r+900}}async function S(i,m){let h=r(),g=e(h);if(g.length===0){t(`Esta vista no contiene imágenes para exportar`,{type:`error`,icon:`info`});return}if(typeof MediaRecorder>`u`){t(`Este navegador no puede grabar vídeo`,{type:`error`,icon:`info`});return}let _=document.createElement(`canvas`);_.width=d,_.height=f;let S=_.getContext(`2d`);if(!_.captureStream){t(`Este navegador no puede capturar el lienzo`,{type:`error`,icon:`info`});return}let C=Math.max(300,Number(i.fallDuration)||1200),{entries:w,total:T}=x(i.random?l(g):g,C),E=[];try{for(let e of w){let t=await c(e.image),n=await o(t);e.image=n.element,E.push(n.url)}let e=_.captureStream(p),r=v(),l=new MediaRecorder(e,r?{mimeType:r,videoBitsPerSecond:4e6}:{videoBitsPerSecond:4e6}),d=[],f=new Promise(e=>{l.ondataavailable=e=>{e.data.size>0&&d.push(e.data)},l.onstop=()=>e(new Blob(d,{type:r||`video/webm`}))});m?.(0,w.length),l.start(200);let g=performance.now();await new Promise(e=>{let t=()=>{let n=performance.now()-g;y(S,i.background);let r=0;for(let e of w){if(n<e.start)continue;let t=Math.min(1,(n-e.start)/(e.end-e.start));t===1&&(r+=1),b(S,e,e.image,t)}m?.(r,w.length),n>=T?(l.stop(),e()):window.requestAnimationFrame(t)};window.requestAnimationFrame(t)});let x=await f;e.getTracks().forEach(e=>e.stop());let C=s(n(h.activeFolder),`presentacion`);u(x,`${a(C)||`presentacion`}.webm`),t(`Vídeo descargado con ${w.length} imágenes`)}catch{t(`No se pudo generar el vídeo`,{type:`error`,icon:`info`})}finally{E.forEach(e=>URL.revokeObjectURL(e))}}var C=null,w=!1;function T(){return C||=document.getElementById(`video-export-dialog`),C}function E(e){return`${new Intl.NumberFormat(`es-ES`,{minimumFractionDigits:1,maximumFractionDigits:1}).format(e/1e3)} s`}function D(){let e=1200;return`
    <div class="dialog__form">
      <header class="dialog__head">
        <div>
          <p class="eyebrow">Exportar</p>
          <h2 class="dialog__title" id="video-export-title">Vídeo de polaroids</h2>
          <p class="dialog__sub">Cada foto cae y se apila sobre la anterior en un vídeo WebM.</p>
        </div>
        <button
          class="icon-btn icon-btn--bare"
          type="button"
          data-action="close-dialog"
          data-dialog="video-export-dialog"
          aria-label="Cerrar"
          data-tooltip="Cerrar"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
        </button>
      </header>

      <div class="dialog__body">
        <p class="export-summary" data-export-summary></p>

        <div class="export-field">
          <label class="export-range" for="video-fall">
            <span>Duración de cada caída</span>
            <output for="video-fall" data-output="video-fall">${E(e)}</output>
          </label>
          <input
            id="video-fall"
            type="range"
            min="400"
            max="2400"
            step="100"
            value="${e}"
            data-export-fall
          />
        </div>

        <div class="export-field">
          <label class="export-select" for="video-background">
            <span>Fondo</span>
            <select id="video-background" data-export-background>
              <option value="wood">Madera</option>
              <option value="linen">Lino</option>
              <option value="plain">Liso</option>
            </select>
          </label>
        </div>

        <label class="export-toggle">
          <input type="checkbox" data-export-random />
          <span>
            <strong>Orden aleatorio</strong>
            <small>Mezcla las imágenes antes de crear la presentación.</small>
          </span>
        </label>

        <progress class="export-progress" data-export-progress value="0" max="1" hidden></progress>
      </div>

      <footer class="dialog__foot">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="close-dialog"
          data-dialog="video-export-dialog"
        >Cancelar</button>
        <button
          class="btn btn--primary"
          type="button"
          data-action="video-export-run"
        >
          <svg class="icon" aria-hidden="true"><use href="#icon-film"></use></svg>
          Crear vídeo
        </button>
      </footer>
    </div>
  `}function O(){let t=T();if(!t||t.open||w)return;let a=r(),o=e(a).length,s=t.querySelector(`[data-export-summary]`);s.textContent=`${i(o)} ${o===1?`imagen`:`imágenes`} en “${n(a.activeFolder)}”.`;let c=t.querySelector(`[data-export-progress]`);c.hidden=!0,c.value=0,t.showModal()}async function k(){if(w)return;let e=T();if(!e)return;let t=e.querySelector(`[data-action="video-export-run"]`),n=e.querySelector(`[data-export-progress]`),r={fallDuration:Number(e.querySelector(`[data-export-fall]`).value),random:e.querySelector(`[data-export-random]`).checked,background:e.querySelector(`[data-export-background]`).value};w=!0,t.disabled=!0,t.setAttribute(`aria-busy`,`true`),n.hidden=!1,n.max=1,n.value=0,await S(r,(e,t)=>{n.value!==e&&(n.max=t,n.value=e)}),w=!1,t.disabled=!1,t.removeAttribute(`aria-busy`)}function A(){j(),O()}function j(){let e=T();e&&!e.dataset.ready&&(e.innerHTML=D(),e.dataset.ready=`true`,e.addEventListener(`input`,t=>{let n=t.target.closest(`[data-export-fall]`);n&&(e.querySelector(`[data-output="video-fall"]`).textContent=E(Number(n.value)))}),document.addEventListener(`click`,e=>{e.target.closest(`[data-action="export-video"]`)?O():e.target.closest(`[data-action="video-export-run"]`)&&k()}))}export{j as initVideoExportDialog,A as openVideoExportDialog};