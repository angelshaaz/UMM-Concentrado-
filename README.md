# Concentrado de Brigada UMM (PWA)

Aplicación web progresiva (offline-first) lista para desplegar en GitHub Pages (`https://angelshaaz.github.io/Umm/`).

## Archivos incluidos
- `index.html`: Estructura principal con rutas relativas (`./`).
- `styles.css`: Estilos responsivos y soporte de modo oscuro.
- `app.js`: Lógica de captura, menús desplegables, respaldo/combinación JSON, exportación CSV y registro del Service Worker.
- `manifest.json`: Configuración PWA para instalación en Android/iOS.
- `sw.js`: Caché offline para trabajar sin señal en ruta.
- `icon-192.png` y `icon-512.png`: Íconos de la aplicación.

## Cómo subir a GitHub
1. Descomprime este archivo ZIP en una carpeta de tu teléfono o PC.
2. En tu repositorio `angelshaaz/Umm`, entra a `+` -> **Upload files**.
3. Selecciona todos los archivos descomprimidos (los 7 archivos juntos) y pulsa **Commit changes**.
4. Espera ~1 minuto y abre `https://angelshaaz.github.io/Umm/` para probar los menús e instalar la app.
