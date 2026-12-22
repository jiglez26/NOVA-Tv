# NOVA TV

Plataforma web progresiva para descubrir canales en vivo y catálogos gratuitos de fuentes autorizadas.

## Archivos
- `index.html`: estructura y navegación.
- `styles.css`: interfaz adaptable a móviles.
- `app.js`: buscador, favoritos y reproductor HLS.
- `manifest.json` y `sw.js`: base de instalación PWA y caché.

## Ejecutar
Activa GitHub Pages desde **Settings → Pages → Deploy from a branch → main → /(root)**.

## Fuentes y derechos
Los enlaces de canales deben provenir de sus emisores o proveedores autorizados. No agregues listas IPTV no autorizadas. Los catálogos de películas y series se mantienen pendientes hasta integrar fuentes que permitan expresamente su reproducción.

## Nota técnica
Los enlaces externos pueden abrir el sitio oficial cuando el emisor bloquea la reproducción incrustada. La compatibilidad HLS depende del formato, CORS y disponibilidad del proveedor. La PWA necesita HTTPS para instalarse como app.
