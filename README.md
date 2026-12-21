# Daylani Fallas · Landing de fotografía

Landing page para una fotógrafa editorial: portada, portafolio filtrable por categoría, páginas de detalle por serie, sección "sobre mí" y llamada a contacto.

Proyecto desarrollado originalmente para el curso **Programación III** y rediseñado después como pieza de portafolio frontend.

## Stack

- **React 18** + **TypeScript**
- **Vite** (build y dev server con SWC)
- **Tailwind CSS** con tema propio (colores y tipografías como tokens)
- **React Router 7** (rutas dinámicas por categoría y página 404)
- **ESLint** con reglas de React Hooks

## Funcionalidades

- Diseño responsive, mobile first, con menú móvil accesible (`aria-expanded`, `aria-controls`).
- Portafolio con filtros por categoría (`aria-pressed` en cada filtro).
- Rutas dinámicas `/galeria/:categorySlug` generadas desde datos tipados.
- Página 404 reutilizable para rutas y categorías inexistentes.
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

El contenido vive en `src/data`, separado de la presentación: agregar una categoría al portafolio solo requiere añadir un objeto a `galleryData.ts`.

## Diseño

Estética editorial oscura y monocromática para que las fotografías sean las protagonistas.

- Fondo `#050505` con texto blanco en distintas opacidades.
- **Cormorant Garamond** para títulos y **Montserrat** para el texto.
- Imágenes en escala de grises que recuperan el color al pasar el cursor.

## Cómo ejecutarlo

Requiere Node 18+ y pnpm.

```bash
pnpm install
pnpm dev      # servidor de desarrollo
pnpm build    # build de producción en dist/
pnpm lint     # análisis estático
```

## Créditos

Fotografías de [Unsplash](https://unsplash.com).
