import { useEffect } from "react";
import { Link, useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import { galleryItems, getGalleryBySlug } from "../data/galleryData";
import NotFoundPage from "./NotFoundPage";

const GalleryCategoryPage = () => {
  const { categorySlug } = useParams();
  const currentCategory = categorySlug ? getGalleryBySlug(categorySlug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [categorySlug]);

  if (!currentCategory) {
    return (
      <NotFoundPage
        title="Categoría no encontrada"
        message="Esta categoría no existe o fue removida del catálogo."
      />
    );
  }

  const { label, description, cover, gallery } = currentCategory;
  const photos = gallery.filter((photo) => photo.src !== cover.src);
  const otherCategories = galleryItems.filter((item) => item.slug !== currentCategory.slug);

  return (
    <PageLayout>
      <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden">
        <img src={cover.src} alt={cover.alt} className="absolute inset-0 h-full w-full object-cover object-[center_20%] brightness-[0.6]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />

        <div className="relative z-[1] mx-auto w-full max-w-7xl px-6 pb-14 md:px-10">
          <a
            href="/#portafolio"
            className="text-[12px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
          >
            ← Volver a portafolio
          </a>
          <h1 className="mt-6 font-serif text-[52px] font-light uppercase leading-none md:text-[80px]">{label}</h1>
          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-white/65">{description}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:px-10">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {photos.map((photo) => (
            <figure key={photo.src} className="group mb-4 break-inside-avoid overflow-hidden">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full grayscale-[15%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <figcaption className="sr-only">{photo.alt}</figcaption>
            </figure>
          ))}
        </div>

        <section className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">Otras series</h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherCategories.map((item) => (
              <Link key={item.slug} to={`/galeria/${item.slug}`} className="group relative block h-56 overflow-hidden">
                <img
                  src={item.cover.src}
                  alt={item.cover.alt}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-[0.55] grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute bottom-5 left-5 font-serif text-[28px] font-light uppercase">{item.label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default GalleryCategoryPage;
