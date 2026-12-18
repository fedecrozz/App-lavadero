# A Puro Detail

Sitio web de detailing en Villa de Mayo, publicado con GitHub Pages. Presenta los servicios, trabajos de Instagram y una cotización que se envía por WhatsApp.

La portada usa una estética editorial oscura, adaptada a móviles, con animaciones discretas al desplazarse. Los contenidos siguen visibles si JavaScript no está disponible.

## Uso

Abrí `index.html` en un navegador moderno. El botón **Cotizar mi turno** abre el formulario: elegí uno o más servicios o combos y continuá por WhatsApp. El turno se coordina en la conversación; la web no reserva horarios.

## Actualización de contenido

- Los servicios y precios están en `index.html`. Para modificar un precio, actualizá tanto el valor visible como el atributo `data-price` de su opción, en pesos sin separadores.
- El número de WhatsApp se encuentra en `script.js` y en el enlace de contacto del pie de página, con formato internacional.
- El carrusel usa publicaciones incrustadas de Instagram y ofrece enlaces directos por si no se cargan. Las publicaciones deben permanecer públicas y permitir su inserción.
- La imagen de portada optimizada está en `img/portada.webp`.
- Al publicar cambios de estilos o interacciones, actualizá el valor `v=YYYYMMDD` en `index.html` para evitar versiones antiguas en caché.

No requiere instalación ni compilación: utiliza HTML, CSS y JavaScript. Las fuentes y las publicaciones incrustadas requieren conexión a internet.
