# PicGallery

Archivo visual para organizar, presentar y compartir colecciones de imágenes, desarrollado con JavaScript vanilla y Vite.

## Demo

- Demo en vivo: <https://vjuanestevez.github.io/7_PicGallery/>
- Desarrollo local: <http://localhost:5173/> al ejecutar `pnpm dev`.

## Features

- Biblioteca con carpetas, colecciones virtuales de favoritos y recientes, etiquetas y búsqueda.
- Colección de ejemplo incluida para explorar la interfaz desde el primer arranque.
- Subida de imágenes mediante selector de archivos o arrastrar y soltar.
- Formatos admitidos: JPG, PNG y WEBP, con un máximo de 25 MB por archivo.
- Almacenamiento binario de las subidas en IndexedDB y estado de la interfaz en `localStorage`.
- Vista de cuadrícula o lista, con columnas ajustables, separación y metadatos opcionales.
- Ordenación por fecha, nombre, peso u orden manual.
- Visor a pantalla completa con navegación anterior/siguiente, teclado, tira de miniaturas, favorito, renombrado, descarga y borrado.
- Ficha técnica con dimensiones, peso, formato, fecha, carpeta, etiquetas y paleta de seis colores.
- Extracción automática de la paleta dominante y copia de colores o de la paleta completa.
- Selección múltiple con acciones en lote: mover, marcar como favoritas y eliminar.
- Creación, renombrado y borrado de carpetas, con movimiento de imágenes entre ellas.
- Reordenación manual de imágenes y arrastre de tarjetas a carpetas.
- Exportación de la colección activa como ZIP.
- Exportación a PDF con diseños de 2 × 2, 3 × 3, 4 × 4, 5 × 5 o mosaico aleatorio.
- Exportación a vídeo con animación de fotos tipo polaroid, fondo configurable y duración ajustable.
- Aplicación web instalable (PWA) con manifest, iconos y service worker.
- Atajos de teclado: `/` o `Ctrl/Cmd + K` para buscar, `Escape` para cerrar capas y flechas en el visor.
- Toasts, diálogos de confirmación y paneles laterales adaptables a móvil.

## Tech Stack

- HTML5 semántico.
- CSS nativo con nesting, variables CSS y medidas `rem`.
- JavaScript vanilla mediante módulos ESM.
- Vite.
- IndexedDB para las imágenes subidas.
- `localStorage` para carpetas, metadatos, filtros y preferencias de vista.
- Canvas para metadatos, paletas y generación de fotogramas de vídeo.
- `MediaRecorder` para exportar vídeo.
- `pdf-lib` para generar PDF, cargado de forma dinámica.
- Escritor ZIP propio basado en `Uint8Array` y CRC-32.
- PWA: manifest, service worker y botón de instalación.
- pnpm, oxlint, stylelint y oxfmt para el flujo de trabajo.

## Architecture

```
src/
├─ index.html              Shell, sprite SVG y diálogos
├─ main.js                 Orquestación de estado, eventos y renderizado
├─ css/
│  ├─ tokens.css           Variables de diseño
│  ├─ base.css             Reset, tipografía y utilidades
│  ├─ layout.css           Estructura de tres paneles
│  ├─ components.css       Tarjetas, botones y controles
│  ├─ lightbox.css         Visor de imágenes
│  ├─ export.css           Diálogos de exportación
│  ├─ responsive.css       Puntos de ruptura
│  └─ pwa.css              Instalación
├─ modules/
│  ├─ store.js             Estado central, filtros, selección y persistencia
│  ├─ db.js                Almacenamiento de blobs en IndexedDB
│  ├─ storage.js           Persistencia del estado en localStorage
│  ├─ metadata.js          Validación de formatos y metadatos
│  ├─ palette.js           Extracción de la paleta dominante
│  ├─ upload.js            Selector y flujo de subida
│  ├─ dragdrop.js          Arrastre de tarjetas y carpetas
│  ├─ lightbox.js          Visor y navegación
│  ├─ settings.js          Ajustes de vista
│  ├─ export/              PDF, vídeo y utilidades compartidas
│  ├─ zip.js               Generador de archivos ZIP
│  └─ ui/                  Sidebar, topbar, toolbar, galería, inspector y diálogos
└─ public/                 Manifest, iconos, service worker y colección de ejemplo
```

`main.js` actúa como coordinador: escucha eventos delegados, llama a las acciones del store y vuelve a pintar solo las zonas afectadas según el motivo del cambio (`filters`, `selection`, `sort`, `view`, etc.). La biblioteca se hidrata desde `localStorage` y las imágenes subidas se recuperan de IndexedDB. La paleta se calcula muestreando la imagen en un canvas de 64 × 64 píxeles.

## Accessibility

- Enlace para saltar al contenido y landmarks semánticos.
- Diálogos nativos (`<dialog>`) y cierre con `Escape`.
- Conservación y restauración del foco tras cada renderizado.
- Etiquetas accesibles en tarjetas, visor, miniaturas y controles de selección.
- Región `aria-live` para toasts y mensajes de estado.
- Navegación completa por teclado, con foco visible y tooltips accesibles.
- Soporte de `prefers-reduced-motion` en animaciones y transiciones.
- Contraste WCAG AA y texto alternativo descriptivo en las imágenes.

## Testing

No hay una suite de pruebas automatizadas. Las comprobaciones disponibles son:

```bash
pnpm check   # oxlint + stylelint + comprobación de formato
pnpm fix     # corrige lint y formato
```

La verificación manual cubre la subida por selector y por arrastre, los límites de tamaño y formato, la persistencia tras recargar, la selección múltiple, el movimiento entre carpetas, el visor con teclado, las tres exportaciones y la instalación como PWA.

## Performance

- Imágenes de tarjetas y miniaturas con `loading="lazy"` y `decoding="async"`.
- Persistencia del estado con debounce de 250 ms.
- Búsqueda con retardo de 130 ms para no filtrar en cada pulsación.
- Extracción de paletas en cola con un máximo de cuatro tareas concurrentes.
- Exportaciones con concurrencia limitada y carga dinámica de `pdf-lib`.
- Service worker con caché de recursos estáticos y fallback offline.
- Renderizado selectivo por zona para evitar repintar toda la aplicación.

## Installation

Requiere Node.js y pnpm.

```bash
pnpm install
pnpm dev
```

La aplicación se sirve en <http://localhost:5173/>.

```bash
pnpm build     # genera dist/
pnpm deploy    # compila y publica dist/ en GitHub Pages
```

No necesita claves de API ni backend: todo el procesamiento ocurre en el navegador.

## Future improvements

- Sincronización opcional con almacenamiento en la nube.
- Lectura de metadatos EXIF y organización por fecha de captura.
- Soporte de RAW mediante proxies JPG generados al importar.
- Deshacer y rehacer para borrados y movimientos.
- Plantillas adicionales de PDF y vídeo.
- Gestión avanzada de etiquetas y búsqueda por color.
- Pruebas unitarias del store, la paleta y las exportaciones.
