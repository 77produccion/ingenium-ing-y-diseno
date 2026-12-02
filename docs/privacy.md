# Privacidad del sitio

## Implementación

- Correos confirmados: `proyectos@ingeniumingenieria.com` para el formulario, con copia (`_cc`) a `gerencia@ingeniumingenieria.com`. Gerencia es el canal para solicitudes de protección de datos. Ambos aparecen en el pie de página y se centralizan en `src/lib/contact.ts`.
- **Activación de FormSubmit pendiente de comprobar:** al cambiar el destinatario, el propietario de Proyectos debe confirmar la activación que FormSubmit envíe a ese buzón. Si el proveedor solicita verificar la copia, Gerencia también deberá hacerlo. La configuración del código no garantiza por sí sola la recepción. No se han enviado mensajes de prueba ni verificado acceso a los buzones.

- `/politica-de-datos`: política, texto de autorización y procedimiento de derechos.
- `/politica-de-cookies`: inventario real de tecnologías del sitio.
- `src/lib/privacy.ts`: versión y texto de autorización compartidos. Actualizarlos conjuntamente con las políticas cuando cambien las finalidades.
- Formulario: casilla obligatoria y desmarcada, texto y versión de autorización en el envío a FormSubmit. La fecha ISO se adjunta con JavaScript; sin JavaScript se conserva la validación HTML y el envío de texto/versión. La hora es la del navegador, no un sello de tiempo certificado.
- Aviso informativo: `ingenium:privacy-notice` en `localStorage`, con versión y caducidad de 180 días. No es consentimiento para rastreo ni para el formulario. Sin almacenamiento disponible el aviso se puede cerrar durante esa página.
- No hay analítica, píxeles ni cookies opcionales instalados. No añadirlos sin bloqueo previo a la autorización y controles reales de aceptar, rechazar y retirar.

## Revisión jurídica y operativa pendiente

El contenido es una base de implementación para los canales web, no una certificación de cumplimiento ni una auditoría de las bases de datos de la empresa. Antes de considerar definitiva la política, el responsable y su asesor jurídico deben:

1. Confirmar razón social exacta, NIT (no consta en el repositorio), domicilio y responsable interno de atender solicitudes. No se ha inventado un NIT.
2. Aprobar finalidades, procedimientos y fechas de vigencia; verificar su correspondencia con la operación real, no solo con el sitio.
3. Validar la contratación, seguridad, ubicación de tratamiento y condiciones de transmisión/transferencia internacional de FormSubmit, correo y alojamiento. Una casilla no sustituye contratos ni garantías legales.
4. Establecer plazos documentados de conservación y eliminación, controles de acceso y custodia de las constancias recibidas por correo. El sitio estático no crea una base de evidencias ni valida autorizaciones en servidor; FormSubmit es el receptor externo.
5. Verificar cookies y registros que pueda añadir el alojamiento/CDN en producción. El inventario describe el código del repositorio, no una auditoría del proveedor.
6. Si se sustituyen FormSubmit o los canales de atención, actualizar textos, enlaces y autorización antes de publicar el cambio.

## Comprobación manual

Regresión estática: `npm run build` y después `npm run verify:privacy`. Verifica presencia global de políticas y aviso, anclas válidas, casilla requerida sin premarcar y campos de constancia. No realiza envíos ni sustituye las pruebas de navegador.

- Sin marcar la casilla, el navegador impide enviar el formulario.
- Al marcarla, `FormData` incluye aceptación, texto y versión. No enviar datos reales durante las pruebas.
- El aviso aparece en una visita sin registro; «Entendido» lo cierra y lo recuerda entre páginas.
- «Preferencias de cookies» lo reabre y devuelve el foco al enlace al cerrarlo.
- Registro corrupto, versión anterior, caducidad o almacenamiento bloqueado: no deben romper la página.
- Las políticas deben ser legibles sin JavaScript y sus anclas deben respetar el encabezado fijo.

## Verificación de esta entrega (2 de diciembre de 2026)

- `astro check`: 0 errores, 0 advertencias, 0 sugerencias; compilación estática correcta (7 páginas).
- Navegador: vistas de escritorio y móvil (390px), sin desbordamiento horizontal; autorización desmarcada bloquea la validez del formulario y marcada permite generar la constancia con versión, texto y fecha. El envío se interceptó localmente, sin transmitir datos a FormSubmit.
- Aviso: persistencia entre páginas, reapertura desde el pie y restauración de foco al cerrar; registro caducado, versión antigua y JSON corrupto vuelven a mostrarlo.
- Lighthouse móvil sobre servidor local de desarrollo, `/politica-de-datos`: rendimiento 99, accesibilidad 100, buenas prácticas 100 y SEO 100. No son métricas de producción ni certificación de accesibilidad.
- Referencia normativa consultada: [Ley 1581 de 2012, artículos 14 y 15](https://funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981).
