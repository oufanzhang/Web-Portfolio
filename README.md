# Portfolio de Oufan Zhang

Web estática (HTML, CSS y JavaScript, sin dependencias ni proceso de compilación).

## Estructura
- `index.html`, `style.css`, `script.js`: la web.
- `assets/img`: imágenes de las barras de proyectos. Cada barra lleva dos: `bar-X.webp` (nítida) y `bar-X-blur.jpg` (versión desenfocada que se ve con la barra cerrada).
- `assets/gallery`: imágenes de los carruseles de DE y de Akiba (se cargan solo al abrirlos).
- `assets/video`: vídeos de los proyectos (MP4, H.264).
- `assets/logos`, `assets/icons`, `assets/patterns`, `assets/fonts`: logos, iconos, patrón de fondo (`BG_Pattern_1_D01D1D.svg` es el patrón recoloreado a #D01D1D) y fuente Orbitron.
- `favicon.ico`, `apple-touch-icon.png`, `social-preview.jpg` (imagen para compartir el enlace, 1200×630), `404.html`, `robots.txt`.
- `reference/`: maqueta original.
- `.nojekyll`: evita que GitHub Pages procese los archivos con Jekyll.

## Verla en local
Abre `index.html` en el navegador o, mejor, lanza un servidor en esta carpeta: `python3 -m http.server` y entra en http://localhost:8000.

## Publicarla con GitHub Pages
1. Crea un repositorio público (si se llama `tu-usuario.github.io`, la web queda en `https://tu-usuario.github.io`).
2. Copia el contenido de esta carpeta dentro del repositorio y súbelo (commit y push).
3. En el repositorio: Settings > Pages > "Deploy from a branch" > rama `main`, carpeta `/ (root)`.
4. En un par de minutos estará publicada.

## Cuando se conozca la dirección final
- En `index.html`, descomenta las dos líneas `og:url` y `og:image` de la cabecera y sustituye `TU-DOMINIO` por la dirección real. Así se verá la imagen y el título al compartir el enlace.
- En `404.html` el enlace de vuelta apunta a `/`. Si la web queda en una subcarpeta (`usuario.github.io/nombre/`), cámbialo por `/nombre/`.

## Vídeos
Los vídeos de este repositorio son versiones preparadas para la web, a máxima calidad que cabe sin pasar de 50 MB por archivo (GitHub avisa a partir de 50 MB y rechaza los de más de 100 MB). Los originales no están aquí: guárdalos aparte.

| Archivo | Resolución |
|---|---|
| `zenos-gamescom.mp4` | 1920×1080 |
| `zenos-league-player.mp4` | 1280×720 |
| `g2-arctic-roster-announcement.mp4` | 1920×1080 |
| `g2-arctic-jersey-dressed-to-win.mp4` | 1920×1080 (original) |
| `luis-olmedo-what-is-magic.mp4` | 1280×720 |
| `case-x-kia-spot.mp4` | 1920×1080 |
| `pokemon-regionals-2023-grand-finals.mp4` | 1920×1080 (original) |
| `akiba-logo-animation.mp4` | 2000×2000 |

## Cambios habituales
- **Tramos destacados de un vídeo:** atributo `data-clips="inicio-fin,inicio-fin"` en segundos en la barra correspondiente de `index.html` (por ejemplo `data-clips="109-131"`).
- **Enlace del botón del reproductor:** atributo `data-link` de la barra.
- **Título que se ve al abrir una barra:** el texto dentro de `<div class="desc">`.
- **Colores, opacidades y tamaños:** reglas al principio de `style.css`.
- **Fuente del párrafo de About me:** Exo 2, cargada desde Google Fonts (necesita conexión). Para alojarla en el repositorio, descarga los archivos de fonts.google.com y añade un `@font-face`.
