export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryItem = {
  slug: string;
  label: string;
  description: string;
  cover: GalleryImage;
  gallery: GalleryImage[];
};

/** URL de una foto de Unsplash con el ancho indicado; sin `height` conserva la proporción original. */
export const unsplash = (id: string, width = 1200, height?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}${height ? `&h=${height}` : ""}&q=80`;

const photo = (id: string, alt: string): GalleryImage => ({ src: unsplash(id), alt });

export const galleryItems: GalleryItem[] = [
  {
    slug: "retrato",
    label: "Retrato",
    description: "Rostros y miradas que cuentan una historia propia, con luz suave y fondos oscuros.",
    cover: photo("photo-1762291629616-3e2c044c79a0", "Mujer de cabello oscuro mirando a la cámara"),
    gallery: [
      photo("photo-1762291629616-3e2c044c79a0", "Mujer de cabello oscuro mirando a la cámara"),
      photo("photo-1517462964-21fdcec3f25b", "Mujer con abrigo de cuello de borrego sobre fondo oscuro"),
      photo("photo-1681404141874-633aa2de7c76", "Hombre de cabello rizado mirando hacia abajo con luz cálida"),
      photo("photo-1759354192456-71975b190c51", "Mujer de cabello rizado en penumbra"),
      photo("photo-1587397845856-e6cf49176c70", "Retrato en blanco y negro de hombre con la cabeza rapada"),
      photo("photo-1504275490777-45f30792f13f", "Primer plano en blanco y negro de una mujer"),
    ],
  },
  {
    slug: "viajes",
    label: "Viajes",
    description: "Caminos, pueblos y paisajes vistos con calma, como páginas de un diario de viaje.",
    cover: photo("photo-1580790223133-68b6c9a24946", "Meseta del desierto vista desde la ventana de un auto"),
    gallery: [
      photo("photo-1580790223133-68b6c9a24946", "Meseta del desierto vista desde la ventana de un auto"),
      photo("photo-1662541649295-f000c40927a8", "Callejuela con ropa tendida en un pueblo"),
      photo("photo-1783828704146-303e99169d50", "Atardecer al final de un túnel bajo un puente"),
      photo("photo-1776253904131-4ce5fb8bb8e6", "Autorretrato con cámara en el espejo de un auto"),
      photo("photo-1765151615468-e30ca38b1517", "Árbol a contraluz en un fotograma de película"),
      photo("photo-1622841230207-ad38aebbaa0e", "Tienda de campaña en una colina con niebla"),
    ],
  },
  {
    slug: "bodas",
    label: "Bodas",
    description: "Instantes íntimos de uno de los días más importantes, contados sin poses forzadas.",
    cover: photo("photo-1539357521934-197bc014f047", "Novia entre arcos de piedra en penumbra"),
    gallery: [
      photo("photo-1539357521934-197bc014f047", "Novia entre arcos de piedra en penumbra"),
      photo("photo-1460978812857-470ed1c77af0", "Novios con el velo al viento, en blanco y negro"),
      photo("photo-1719953146138-e3d54f36a25c", "Novia con velo mirando por encima del hombro"),
      photo("photo-1639330693395-0944b5bef0c7", "Primer baile de los novios en el salón"),
      photo("photo-1637014387463-a446e89abb68", "Pareja abrazada a contraluz al atardecer"),
    ],
  },
  {
    slug: "editorial",
    label: "Editorial",
    description: "Moda y producciones de autor con una dirección de arte marcada.",
    cover: photo("photo-1580478491436-fd6a937acc9e", "Modelo con chaqueta roja y guantes de cuero"),
    gallery: [
      photo("photo-1580478491436-fd6a937acc9e", "Modelo con chaqueta roja y guantes de cuero"),
      photo("photo-1574015974293-817f0ebebb74", "Modelo con el cabello al viento en blanco y negro"),
      photo("photo-1779912217721-a3cc453ae9d6", "Modelo de cabello rubio corto con vestido negro"),
      photo("photo-1731589803020-998441ed4e3a", "Modelo con abrigo verde y gafas de sol"),
      photo("photo-1661264265497-e606f942ca23", "Modelo con vestido negro montando a caballo"),
      photo("photo-1772757844633-0f1e20b8a199", "Modelo con traje negro frente a una pared roja"),
    ],
  },
];

export const getGalleryBySlug = (slug: string) => galleryItems.find((item) => item.slug === slug);
