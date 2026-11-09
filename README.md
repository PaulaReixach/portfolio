# paulareixach.github.io

Portfolio personal de **Paula Reixach**, Backend Developer (Java · Spring Boot · Kafka).
Es una web estática en HTML, CSS y JavaScript, sin dependencias ni paso de compilación.
GitHub Pages la publica desde la carpeta `docs/` en https://paulareixach.github.io/

La versión anterior, hecha en Angular, está guardada en la rama `legacy-angular`.

## Cómo editar el contenido (sin terminal)

Todo el texto, en español e inglés, está en **`docs/assets/js/content.js`**.

1. En GitHub, abre `docs/assets/js/content.js`.
2. Pulsa el icono del lápiz (✏️ *Edit this file*).
3. Cambia lo que necesites. Cada texto puede ser de una de estas dos formas:
   - `"Igual en los dos idiomas"`
   - `{ es: "En español", en: "In English" }`
4. Pulsa **Commit changes**. La web se actualiza en uno o dos minutos.

Busca `TODO` en ese archivo para ver lo que falta revisar.

### Tareas habituales

| Quiero… | Dónde |
|---|---|
| Añadir un trabajo | `experience`: copia un bloque `{ … }` y ponlo el primero |
| Añadir un proyecto | `projects`: copia un proyecto, cambia su `slug` y sus textos. Sus imágenes van en `docs/assets/img/projects/` |
| Poner el enlace al código de un proyecto | `repo` de ese proyecto en `projects` |
| Cambiar tecnologías | `stack`: añade o quita nombres en `items` |
| Cambiar el CV | Sube el PDF a `docs/assets/cv/` (botón *Add file → Upload files*) y pon su ruta en `profile.cv` |
| Cambiar email o redes | `profile` |
| Cambiar colores | `docs/assets/css/styles.css`: variables `--primary`, `--primary-2` y `--grad`. Hay un bloque para el modo claro y otro para el oscuro |
| Ver un idioma o tema concreto | Añade `?lang=en` o `?theme=dark` a la URL |

> ⚠️ Si la web se queda en blanco después de editar, casi siempre es por una coma
> o unas comillas que faltan en `content.js`. Revisa el último cambio.

## Estructura

```
docs/index.html              portada con todas las secciones
docs/proyecto.html           página de detalle de cada proyecto (?p=<slug>)
docs/404.html                redirige las direcciones antiguas (/projects/...)
docs/assets/js/content.js    TODO el contenido ES/EN  ← editar aquí
docs/assets/js/main.js       idioma, tema, animaciones y pintado de secciones
docs/assets/css/styles.css   diseño
docs/assets/cv/              CV en PDF
docs/assets/img/             foto, favicon y capturas de los proyectos
```

## Detalles

- **Idioma:** se elige con `?lang=en` o `?lang=es` en la URL. Si no se indica, se usa la última elección o el idioma del navegador.
- **Tema:** sigue al del sistema hasta que se pulsa el botón; a partir de ahí recuerda la elección.
- **Accesibilidad:** navegación por teclado, enlace «saltar al contenido» y respeto a la opción de reducir movimiento. Los efectos con el ratón solo se activan en ordenadores.
