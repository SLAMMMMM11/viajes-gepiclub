# Viajes Gepiclub

Primera versión local en HTML, CSS y JavaScript. Abre [la portada](index.html) directamente en el navegador. Los estilos, las fuentes y las imágenes están en esta carpeta.

La web usa la identidad de Viajes Gepiclub, con las fuentes Outfit, Plus Jakarta Sans y Playfair Display y una paleta azul, magenta y azul marino.

## Módulos

- **Inicio.** Portada con tres imágenes, búsqueda por destino y accesos a servicios, paquetes y destinos.
- **Registro e indicadores.** El inicio muestra la constancia verificada de Gepiclub y los logos institucionales en una sola cinta. Los contadores toman los totales de circuitos y destinos del catálogo.
- **Catálogo.** 61 circuitos con búsqueda por nombre o ruta, filtros por país y región, y paginación. Las fechas, el origen y el número de viajeros pasan de la búsqueda a la consulta.
- **Fichas.** Cada circuito tiene un archivo HTML propio en la carpeta `paquetes/`, con la ruta y la duración, el itinerario por día, los servicios del circuito, los gastos aparte y los hoteles previstos. Las imágenes se guardaron en local y las fichas conservan sus créditos.
- **Destinos.** 21 páginas por país en `destinos/<país>/index.html`, con lugares para visitar, fotos, circuitos del catálogo cuando están disponibles y una consulta de viaje. Abre el [directorio de destinos](destinos.html) o una ficha como [Perú](destinos/peru/index.html).
- **Servicios y promociones.** Páginas navegables y acceso al buscador externo de hoteles de GEPI Digital Club.
- **Información de viaje y contacto.** Guía de visas, documentos, seguros, permisos, vacunas y equipaje. El formulario de cotización prepara un texto que se puede copiar o abrir en WhatsApp.
- **Libro de Reclamaciones.** Página accesible desde el pie de todas las páginas. Muestra una vista previa de la hoja mientras se activa el canal oficial.

## Contenido para el lanzamiento

- Validar con Viajes Gepiclub qué circuitos podrán vender, las fechas vigentes y sus precios. Las fichas muestran el recorrido del operador y llevan a cotización para confirmar esos datos.
- Validar el número de WhatsApp. La versión local usa como referencia el teléfono publicado por la agencia en Wix. El formulario abre WhatsApp solo cuando la persona pulsa el botón correspondiente.
- Confirmar el total de viajeros felices, el horario de atención y las condiciones de protección de compra antes de actualizar los indicadores en `trust` de [assets/data.js](assets/data.js).
- Confirmar el enlace al Libro de Reclamaciones oficial de Gepiclub y configurar `complaintsUrl` en [assets/data.js](assets/data.js). Si la agencia todavía no cuenta con un libro digital, confirmar con ella la razón social, el RUC, el domicilio y el canal responsable de recibir reclamos y entregar constancias.
- Definir con el proveedor el acceso comercial al buscador, la atención de reservas y la atribución de comisiones.

Los canales de atención están en [assets/data.js](assets/data.js). El [índice de paquetes](assets/catalogo.js) alimenta los filtros y la carpeta [paquetes](paquetes/) contiene las fichas completas. La consulta se compone en el navegador y la persona controla el envío en WhatsApp.

El botón flotante abre el panel de asesoría. Desde el panel se pasa al chat de WhatsApp de Gepiclub con un saludo de cotización preparado.

## Integraciones posteriores

Un panel de edición del catálogo, el registro de consultas y las reservas o cobros en la web requieren definir responsables y proveedores. Se pueden incorporar como módulos independientes del sitio público.

