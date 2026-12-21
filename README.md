# Daylani Fallas · Landing de fotografía

Landing page para una fotógrafa: portada, portafolio organizado en series, una página de detalle por serie, sección "sobre mí" y llamada a contacto.

## Sobre el proyecto

Este es un **proyecto académico** desarrollado para el curso **Programación III** en la universidad.

Después de entregarlo se le hizo **únicamente una mejora visual**: nuevas fotografías, mejor composición de las secciones y ajustes de responsive. La idea, el contenido y la estética oscura original se mantienen; el objetivo fue pulir cómo se ve, no convertirlo en otro proyecto.

## Stack

- **React 18** + **TypeScript**
- **Vite** (build y dev server con SWC)
- **Tailwind CSS** con colores y tipografías definidos como tokens
- **React Router 7** (rutas dinámicas por serie y página 404)
- **ESLint** con reglas de React Hooks

## Funcionalidades

- Diseño responsive para móvil, tablet y escritorio.
- Menú móvil accesible (`aria-expanded`, `aria-controls`).
- Portafolio en mosaico asimétrico con cuatro series: retrato, viajes, bodas y editorial.
- Rutas dinámicas `/galeria/:categorySlug` generadas desde datos tipados.
- Galería tipo masonry que respeta la proporción de cada foto.
- Página 404 para rutas y series inexistentes.
- Imágenes con carga diferida (`loading="lazy"`).

## Estructura

```
src/
├── components/
│   ├── layout/      # Header, Footer y PageLayout compartido
│   └── ui/          # Piezas reutilizables (Logo)
├── data/            # Contenido tipado: galería, navegación, datos del sitio
├── pages/           # Una vista por ruta
├── sections/        # Bloques de la página de inicio
├── index.css        # Estilos base de Tailwind
└── routes.tsx       # Definición de rutas
```

El contenido vive en `src/data`, separado de la presentación: agregar una serie al portafolio solo requiere añadir un objeto a `galleryData.ts`.

## Diseño

Estética editorial oscura para que las fotografías sean las protagonistas.

- Fondo `#050505` con texto blanco en distintas opacidades.
- **Cormorant Garamond** para títulos y **Montserrat** para el texto.
- Imágenes ligeramente desaturadas que recuperan el color al pasar el cursor.

## Cómo ejecutarlo

Requiere Node 18+ y pnpm.

```bash
pnpm install
pnpm dev      # servidor de desarrollo
pnpm build    # build de producción en dist/
pnpm lint     # análisis estático
```

## Créditos

Fotografías de [Unsplash](https://unsplash.com), usadas con fines demostrativos.
