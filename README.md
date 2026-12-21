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
│   └── ui/          # Piezas reutilizables: Frame, GreaseCircle, Logo
├── data/            # Contenido tipado: galería, navegación, datos del sitio
├── pages/           # Una vista por ruta
├── sections/        # Bloques de la página de inicio
├── index.css        # Estilos base de Tailwind
└── routes.tsx       # Definición de rutas
```

El contenido vive en `src/data`, separado de la presentación: agregar una categoría al portafolio solo requiere añadir un objeto a `galleryData.ts`.

## Diseño

La interfaz se inspira en la hoja de contactos de un fotógrafo: las fotos se presentan como fotogramas de película, con perforaciones y numeración en el borde, y las elegidas se marcan con un círculo de lápiz graso que se dibuja con SVG (`stroke-dashoffset`). La animación respeta `prefers-reduced-motion`.

| Token   | Color     | Uso                                   |
| ------- | --------- | ------------------------------------- |
| `ink`   | `#050505` | Fondo                                 |
| `film`  | `#161513` | Base de la película                   |
| `paper` | `#FFFFFF` | Texto                                 |
| `gold`  | `#F5D08B` | Lápiz graso y numeración de fotogramas |

Tipografías: **Archivo**, usando su eje de ancho variable (expandida en títulos), y **Caveat** para las anotaciones a mano.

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
