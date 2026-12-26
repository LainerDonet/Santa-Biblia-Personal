# Santa Biblia · Versión 4

Lector HTML, CSS y JavaScript sin dependencias ni servidor requerido.

## Inicio

Abre `index.html` en Firefox o Chrome. La Reina-Valera Actualizada 2015
(RVA2015) se carga de forma automática y funciona sin conexión a Internet.
La edición incluida procede del archivo `data/RVA2015_vid_1782.json` aportado
por el usuario (66 libros, 1,189 capítulos y 31,098 versículos numerados).

El texto bíblico conserva sus metadatos, títulos, saltos de línea y
fragmentos de versículos. Copyright © 2015 by Editorial Mundo Hispano.
El contenido incluido se mantiene como copia local para el usuario;
no se ha publicado el sitio ni concedido permisos de redistribución.

## Estructura

- `index.html`: interfaz.
- `styles.css`: estilos.
- `app.js`: navegación, búsqueda, paginación e importación.
- `data/RVA2015_vid_1782.json`: archivo JSON original.
- `data/RVA2015_vid_1782.js`: datos de arranque derivados del original;
  permite leer con `file://` sin restricciones de fetch.
- `generar_datos_iniciales.py`: regenera el JS a partir del JSON si fuese
  necesario. Ejecutar `python3 generar_datos_iniciales.py`.

## Otras traducciones

Pulsa **Cargar Biblia** para seleccionar una copia autorizada de otra edición
en JSON, CSV, TSV o TXT. La copia importada se guarda en IndexedDB cuando
está disponible. Vuelve a **Cargar Biblia** y selecciona **Volver a RVA2015**
para retirar la edición importada y restaurar la edición incluida. La versión 4
empieza con la Biblia incluida, independientemente de las importaciones
anteriores de las versiones 1 a 3. Una nueva importación explícita en la versión 4
se conserva en este navegador.

Formatos:
- CSV/TSV: libro, capitulo, versiculo, texto (una fila por versículo).
- TXT: `Génesis 1:1 Texto del versículo` (una línea por versículo).
- JSON: lista de objetos con libro, capitulo, versiculo y texto, o libros con
  chapters/verses; se admiten nombres en español e inglés y códigos bíblicos.
- RVA2015: books/chapters/items con verse_numbers y lines.

El lector permite buscar referencias, pasar páginas, cambiar capítulos y
navegar el índice de los 66 libros. Usa dos páginas en pantallas amplias y
una en móviles. Guarda tema, tamaño de letra y marcador localmente.
