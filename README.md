# chuckrisko.com

Sitio personal estático en español con el concepto **Lado A / Lado B**: el sitio es un casete (un mixtape de los 90s).
Lado A es lo profesional (trayectoria, skills, cómo construyo con IA, proyectos); Lado B es lo personal, y cada pista tiene su propio estilo visual:
rap (zine en blanco y negro), graffiti y dibujo (muro y libreta), videojuegos (CRT y nota a máquina), airsoft (expediente táctico), naturaleza (bitácora con curvas de nivel) y Pusky (polaroids).

Para verlo en local: `python3 -m http.server 4321` en esta carpeta y abre http://localhost:4321.

## Editar el contenido

Todo el texto vive en `contenido.js`:

- `intro`, `bio`, `fotoBio`: portada y "Sobre mí" (la foto sale como polaroid).
- `nombre`, `notaNombre`: la cadena Carlos → Charlie → Chuck → Risko.
- `fotoPortada` o `collagePortada`: la portada del estuche del casete en el inicio (una foto, o hasta 6 fotos en collage).
- `cancion`: opcional. Un audio en `assets/audio/` (hoy, «Amor por lo que hago» de Risko y Tercko) que suena al darle ▶ al casete; ◀◀ y ▶▶ se mueven por la canción. Ojo: `python3 -m http.server` no permite saltar dentro del audio, así que en local ◀◀/▶▶ la regresan al inicio; en GitHub Pages sí funcionan. Sin canción, la cinta rueda sola y los botones ◀◀ ▶ ■ ▶▶ mueven el contador.
- `ahora`: bloque "Ahora mismo" (escuchando, trabajando en…). Se oculta si está vacío.
- `cinta`: palabras de la cinta naranja que corre bajo la portada.
- `experiencia`, `formacion`, `idiomas`, `skills`: el Lado A. Un grupo de skills con "IA" en el título se destaca en oscuro.
- `ia`: la sección "Cómo construyo con IA": `intro`, `cifras` (`valor`, `de` opcional, `texto`) y `practicas`. Solo pon lo que se pueda comprobar en tus repositorios.
- `ahora` y `proyectos` aceptan `repo` ("usuario/repo" de GitHub): la versión escrita como `vX.Y.Z` en `valor` o `estado` se cambia sola por la del último release público. La consulta se guarda una hora en el navegador; si GitHub no responde, se queda la que escribiste.
- `proyectos`: el primero ocupa todo el ancho. Sin `imagen`, `arte` usa una portada ilustrada (`bunker`, con el logo y los colores de BunkerSoft, o `gitpusky`); `enConstruccion: true` marca el estado como en obra.
- `ladoB`: las pistas del Lado B. `tema` elige el estilo (`rap`, `graffiti`, `videojuegos`, `airsoft`, `naturaleza`, `pusky`). Cada una admite `texto`, `fotos` (con `nota` opcional como pie), `enlaces` y `embed` (Spotify, YouTube, SoundCloud o Bandcamp). Extras: `dibujos` (graffiti), `juegos` (videojuegos; `fav` marca favoritos, `propio` + `url` lo vuelve enlace e `icono` pone un dibujo pixel art: el nombre de uno de `iconosJuego` en `sitio.js` —`mochila`, `linterna`, `llave`, `antorcha`, `kart`, `auto`, `castillo`— o la ruta de una imagen, como el soldado de Pixel Breach en `assets/iconos/`. Son dibujos originales: no uses arte oficial de los juegos) y `ficha` (airsoft).
- `contacto`: correo y enlaces (LinkedIn, Instagram, Spotify…).

Las fotos viven en `assets/fotos/`, optimizadas y sin datos de ubicación. Si en una foto sale alguien más, pixela su rostro en vez de recortar la foto. Antes de subir una foto nueva, quítale los metadatos (modelo del teléfono, fecha y, a veces, la ubicación GPS); en Mac, por ejemplo, exportándola desde Fotos sin "Incluir información de ubicación".

## Paleta

| Token | Color | Uso |
|---|---|---|
| `--ink` | `#12100e` | fondo, tinta cálida |
| `--paper` | `#f4ede1` | crema de funda de disco |
| `--accent` | `#ff4d1c` | bermellón "Risko" |
| `--accent-ink` | `#b3320c` | bermellón legible sobre crema |
| `--olive` / `--fawn` | `#3b4128` / `#d9b98c` | airsoft / Pusky |
| `--plum` / `--forest` / `--sketch` | `#2d2440` / `#22362c` / `#ece1cb` | videojuegos / naturaleza / dibujo |

Tipografías (Google Fonts): Bricolage Grotesque (display), JetBrains Mono (etiquetas) y Caveat (letra a mano). Cada pista del Lado B suma la suya: Anton (rap), Sedgwick Ave Display (graffiti), VT323 y Special Elite (videojuegos), Black Ops One (airsoft), Barlow Condensed (el logo de BunkerSoft) y Fraunces itálica (naturaleza).

Si cambias `styles.css`, `contenido.js` o `sitio.js`, sube el `?v=` en `index.html` para que el navegador no use la versión vieja.

## Publicar

Sube `index.html`, `styles.css`, `contenido.js`, `sitio.js` y `assets/` a la raíz de tu hosting estático y vincula el dominio.

## Vista previa al compartir

- WhatsApp, LinkedIn, X y otras apps muestran `assets/og-chuckrisko.jpg` (1200×630) con el título y la descripción de las etiquetas `og:` de `index.html`.
- La imagen se arma con `herramientas/tarjeta-og.html`, que usa `styles.css` y las fotos del collage. Para regenerarla:
  ```bash
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 --screenshot=og.png "file://$PWD/herramientas/tarjeta-og.html"
  sips -s format jpeg -s formatOptions 82 og.png --out assets/og-chuckrisko.jpg && rm og.png
  ```
  Luego quítale los metadatos y mantenla por debajo de 300 KB (WhatsApp puede no mostrar imágenes más pesadas).
- WhatsApp y Facebook guardan la vista previa la primera vez que alguien comparte el enlace. Para que la actualicen, usa el depurador de enlaces de Facebook (developers.facebook.com/tools/debug).

## Estadísticas (GoatCounter)

- El script está en `index.html` y manda las visitas a `https://chuckrisko.goatcounter.com`. Si tu código de GoatCounter es otro, cambia esa dirección (aparece una sola vez).
- No usa cookies ni guarda datos personales; el pie de página lo dice. En `localhost` no cuenta nada.
- Además de las visitas, cuenta como eventos los clics en elementos con `data-contar="Nombre"`: los enlaces de contacto, de los proyectos y del Lado B, Pixel Breach en el inventario y el primer play del casete en cada visita. `sitio.js` pone ese atributo al dibujar el sitio.
- Para que no cuente tus propias visitas, abre una vez `https://chuckrisko.com/#toggle-goatcounter` en cada navegador que uses.
