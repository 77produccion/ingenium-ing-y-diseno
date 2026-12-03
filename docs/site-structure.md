# Estructura, proyectos y posicionamiento

## Rutas

Dominio confirmado por el responsable: `https://ingeniumingenieria.com`.

- `/servicios`: acceso a Consultoría y Construcción.
- `/consultoria`: servicios técnicos y referencias exclusivas de diseño.
- `/construccion`: servicios de ejecución y supervisión, sin atribuirle los proyectos de diseño.
- `/proyectos`: portafolio de obras, supervisión y diseño, con categorías separadas.
- `/proyectos/[slug]`: 18 fichas estáticas con imágenes, alcance, metadatos y URL propia.
- `/nosotros`, `/equipo`, `/contacto`: navegación directa por subpáginas.
- `/mapa-del-sitio`: directorio HTML de páginas y proyectos.
- `/sitemap-index.xml`, `/sitemap-0.xml`, `/robots.txt`: descubrimiento de URLs indexables.

La portada conserva sus secciones como presentación. Los enlaces principales ya no dependen de fragmentos `/#seccion`. Los marcadores antiguos de entrada se reemplazan por la ruta correspondiente en el navegador, porque los fragmentos no llegan al servidor. Las anclas dentro de documentos legales se conservan por utilidad de lectura.

## Reutilización y clasificación

- `src/lib/projects.ts`: datos existentes de 11 proyectos de construcción/supervisión y lectura de sus galerías; fuente compartida por portada, portafolio, fichas y mapa del sitio.
- `src/lib/design-projects.ts`: 7 referencias suministradas de diseño, antes colocadas en Construcción. Se conservan archivos y nombres originales de imágenes; su carpeta física no determina el alcance profesional.
- `ProjectExperience.astro`: muestra esas referencias en Consultoría.
- `ProjectGallery.astro`: galería reutilizable en fichas y referencias. Precarga y decodifica la imagen entrante, mantiene la anterior debajo y hace un fundido de 650 ms. Bloquea cambios simultáneos, notifica errores y no oculta la imagen actual al cargar.
- Las tarjetas enlazan a fichas reales; «Vista rápida» conserva el modal existente sin reemplazar el enlace rastreable.
- Contacto comparte el formulario existente sin la columna de logo. El footer recupera la versión blanca con figura geométrica, derivada del archivo original `021026 INGENIUM - LOGO_2026-02.webp`. Solo se recorta el margen transparente y se reduce a `ingenium-footer-geometric.webp` (320 × 281 px). Conserva posición absoluta dentro de una caja de 124 px de alto para no volver a introducir el lienzo cuadrado de 1920 px en el flujo.

### Presentación de diseños

Consultoría utiliza una cuadrícula regular de tres columnas en escritorio, dos en tablet y una en móvil. Las imágenes y miniaturas de las referencias usan `cover`, al igual que las tarjetas de diseño del portafolio; las fichas técnicas conservan su vista completa para consultar el modelo sin recortarlo. Se mantienen los fundidos entre imágenes. Los títulos no repiten la leyenda «Diseño de ingeniería» y muestran una flecha horizontal SVG al hacer hover o recibir foco por teclado. Las sombras suaves separan las imágenes y tarjetas sin marcos gruesos. El hero de Consultoría está centrado verticalmente y alineado a la izquierda.

## SEO y GEO

`Layout.astro` genera canónicas sin parámetros ni fragmentos, Open Graph, Twitter Card y JSON-LD de negocio profesional, sitio, página y breadcrumbs. Las fichas añaden datos de proyecto y el portafolio una lista enlazada. La dirección, teléfonos y correos provienen de la información confirmada del sitio. No se inventan coordenadas, reseñas, fechas, áreas construidas ni ubicaciones de proyectos.

El sitemap lo genera la integración oficial `@astrojs/sitemap`; las páginas 404 no se indexan. Estos cambios facilitan el rastreo y la comprensión por buscadores y asistentes, pero no garantizan posiciones ni citaciones. No se incorpora analítica ni seguimiento de usuarios; las URLs propias permiten medir páginas si después se habilita una herramienta con el consentimiento adecuado.

La versión instalada del generador de sitemap requiere Node.js 22.22.1 o superior. El requisito queda reflejado en `package.json`; la compilación se validó con Node.js 24.19.0.

En producción, confirmar HTTPS, redirección del host alternativo (por ejemplo, `www`), publicación en el dominio confirmado y envío del sitemap en Search Console. Las rutas nuevas requieren desplegar la salida completa de Astro, no solo cambiar enlaces.

## Verificación

Ejecutar `npx astro check`, `npm run build`, `npm run verify:privacy` y `npm run verify:site`. La última prueba comprueba fichas, clasificación, enlaces internos, canónicas, títulos, JSON-LD y sitemap sin enviar formularios.

Al instalar la integración de sitemap, `npm audit` informó vulnerabilidades ya presentes en Astro/Vite/Undici. No se ha ejecutado `npm audit fix` ni actualizado el framework como parte de este cambio; una actualización de seguridad requiere su propia validación.

### Resultado de esta entrega

- Astro: 0 errores, 0 advertencias y 0 sugerencias; compilación de 30 páginas correcta.
- Regresión: 11 páginas en la prueba de privacidad; 30 páginas y 18 fichas en la prueba de estructura, enlaces y sitemap.
- Navegador: contacto, portafolio y ficha de diseño sin desbordamientos a 320, 768, 1024 y 1440 px; navegación móvil a Contacto sin interceptarla con un modal; marcadores antiguos redirigen a la subpágina; vista rápida y enlaces a fichas comprobados.
- Galería: intercambio de las dos vistas de Casa Zolea verificado en Consultoría y en su ficha, conservando la miniatura anterior y actualizando el estado accesible.
- Lighthouse móvil sobre la compilación estática local de `/proyectos`: rendimiento, accesibilidad, buenas prácticas y SEO 100; LCP 1,9 s y CLS 0. Es una medición de laboratorio local, no una garantía para el alojamiento de producción.
