# Instrucciones para Codex en basicaschatgpt

Este repositorio reúne aplicaciones web progresivas independientes. GitHub Pages publica automáticamente la raíz de la rama `main`.

## Estructura y diseño

- Crea cada aplicación en su propia subcarpeta de la raíz, con un nombre corto en minúsculas y guiones. Conserva las rutas de las aplicaciones existentes.
- Usa HTML, CSS y JavaScript sin dependencias externas ni pasos de compilación. Guarda los recursos en la carpeta de la aplicación.
- Diseña en español para iPhone y Windows. Comprueba la legibilidad, el contraste, los controles táctiles y la navegación con teclado.
- Limita cada cambio a la aplicación solicitada. No modifiques otras aplicaciones ni la configuración de GitHub Pages salvo petición expresa.

## Instalación y funcionamiento sin conexión

- Incluye un `index.html`, un manifiesto, un service worker y un icono original por aplicación. Prepara PNG de 192 y 512 píxeles para el manifiesto y de 180 píxeles para `apple-touch-icon`.
- Usa rutas relativas. Si el manifiesto y el service worker están junto al índice, usa `./` para `id`, `start_url` y `scope` y registra el service worker con ese mismo alcance.
- Guarda en caché todos los recursos necesarios para abrir y usar la aplicación sin conexión tras la primera carga. Atiende solo las solicitudes de esa aplicación.
- Asigna un prefijo exclusivo por aplicación a las cachés y las claves de almacenamiento local. Al actualizar recursos, cambia la versión de la caché y elimina solo las versiones antiguas de esa aplicación. Conserva los datos del usuario.

## Pruebas y publicación

1. Prueba la aplicación bajo `/basicaschatgpt/<carpeta>/` en tamaños de móvil y escritorio. Comprueba sus funciones principales, el manifiesto, los iconos y la recarga sin red tras activar el service worker.
2. Revisa los archivos modificados. Cuando el usuario autorice publicar, envía los cambios a GitHub directamente si los permisos lo permiten. Evita pedirle que descargue y vuelva a subir archivos.
3. Tras incorporar los cambios a `main`, comprueba la URL pública `https://jijmtid.github.io/basicaschatgpt/<carpeta>/`. Entrega el enlace y explica en español qué verificaste y qué queda pendiente.
