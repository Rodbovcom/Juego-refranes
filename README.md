# ¿Qué diría Rodrigo aquí?

Juego diario de refranes cruzados. Las frases y respuestas viven en el servidor y no se publican.

## Estructura

- `public/` → lo que ve el navegador (`index.html` y las listas de palabras válidas en `dict/`). No pongas aquí nada secreto.
- `src/worker.js` → el servidor (`/api/reto` y `/api/intento`).
- `server-data/puzzles.js` → **tus frases**. Es el archivo que editarás.
- `server-data/lib.js` → lógica (fecha de inicio, colores, normalización).
- `public/chousco.html` → el juego El chousco (el rosco de Rodrigo).
- `server-data/chousco.js` → **banco de palabras y definiciones** del chousco, por letras.
- `public/conexiones.html` → el juego Conexiones refraneras.
- `public/menu.js` → el menú lateral con los juegos (para añadir uno, edita la lista `JUEGOS`).
- `server-data/conexiones.js` → **los retos de Conexiones**: 5 grupos de 4 palabras por día.
- `public/escalera.html` → el juego La escalera (sustituye a Ruta minada).
- `server-data/escalera.js` → diccionario de 4 letras y **calendario de escaleras** (400 días, generado automáticamente).
- `public/cifras.html` → el juego Cifras.
- `server-data/cifras.js` → **calendario de Cifras** (400 días con solución exacta, generado automáticamente).
- `public/duelo.html` → el juego A espada y refrán.
- `server-data/duelos.js` → **el banco de insultos y réplicas** del duelo.
- `public/apuesta.html` → el juego La apuesta.
- `server-data/apuesta.js` → **las frases célebres** de La apuesta (una por día).
- `public/historia.html` → La historia por temporadas.
- `server-data/historia.js` → temporada 1 (una decisión al día).
- `server-data/temporada2.js` → temporada 2 (capítulos de tres escenas).
- `wrangler.jsonc` → configuración de Cloudflare.

## Añadir o cambiar frases

Edita `server-data/puzzles.js` en GitHub, guarda ("Commit changes") y Cloudflare publica el cambio solo en 1-2 minutos.
Los retos salen en orden, uno por día, empezando el 21/10/2026 (`FECHA_INICIO` en `lib.js`). No cambies el reto de hoy.

## Publicar en Cloudflare

1. Sube esta carpeta a un repositorio **privado** de GitHub.
2. En Cloudflare: Workers & Pages → Create → Import a repository → elige el repositorio.
3. Deja los ajustes por defecto (Cloudflare lee `wrangler.jsonc`) y despliega.


## Portada, menú e iconos

- `public/index.html` es la **portada** con los cinco juegos. El juego de Rodrigo está en `public/rodrigo.html` (dirección `/rodrigo`).
- `public/menu.js` tiene la lista de juegos (con la fecha del reto n.º 1 de cada uno), la racha global, los **temas festivos** de todos los juegos y el token de estadísticas.
- `public/img/` guarda las imágenes de vista previa (`og-*.png`) y los iconos; `public/manifest.webmanifest` permite instalar la web en el móvil.

## Si cambias de dominio

Las etiquetas de vista previa (`og:url` y `og:image`) llevan la dirección completa. Busca `refranes-cruzados.rodrigobovedac.workers.dev` en los seis archivos `.html` de `public/` y sustitúyela por el dominio nuevo.

## Estadísticas de visitas (Cloudflare Web Analytics)

1. En Cloudflare: **Web Analytics → Add a site**, escribe el dominio de la web y confirma.
2. Te enseñará un fragmento de código con `data-cf-beacon='{"token": "…"}'`. Copia **solo el token** (lo que va entre las comillas después de `token`).
3. Pégalo en `public/menu.js`, en la línea `const ANALYTICS_TOKEN = '';`, entre las comillas. Guarda y despliega.
Los datos tardan unos minutos en aparecer.


## Hora de cambio

Todos los juegos cambian de reto a las **2:00** (hora peninsular). Se configura en `HORA_CAMBIO`, en `server-data/lib.js` y en `public/menu.js`.


## La historia (temporadas)

- Cada jugador toma **una decisión al día**; su avance se guarda en una cookie de su navegador (120 días).
- **Comparar con otros jugadores** necesita un espacio KV de Cloudflare:
  1. Cloudflare → **Storage & Databases → KV → Create** (nombre, por ejemplo, `historia`).
  2. Copia su **ID** y añade esto a `wrangler.jsonc`, dentro de las llaves principales (después de `"assets": {…}` y con una coma antes):
     `"kv_namespaces": [ { "binding": "HISTORIA", "id": "EL_ID_QUE_HAS_COPIADO" } ]`
  Sin este paso el juego funciona igual, pero sin la comparación.
- **Abrir una temporada nueva**: crea su archivo en `server-data/` (con `id`, `nombre`, `inicio` y `capitulos` o `etapas`), impórtalo en `src/worker.js` y añádelo a la lista `TEMPORADAS`. Se activa sola el día de `inicio`; hasta entonces sigue la anterior. El `inicio` de `public/menu.js` no se toca.
