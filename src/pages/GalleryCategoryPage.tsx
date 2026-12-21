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

  const otherCategories = galleryItems.filter((item) => item.slug !== currentCategory.slug);

  return (
    <PageLayout>
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 md:px-10">
        <a
          href="/#portafolio"
          className="mb-10 inline-flex items-center text-[12px] uppercase tracking-[0.2em] text-white/50 hover:text-white"
        >
          ← Volver a portafolio
        </a>

        <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">Portafolio</p>
            <h1 className="font-serif text-[38px] font-light uppercase leading-tight md:text-[48px]">
              Serie {currentCategory.label}
            </h1>
            <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-white/55">
              {currentCategory.description} Una colección curada con tomas de
              esta categoría, coherente con la mirada del estudio.
            </p>
          </div>

          <img
            src={currentCategory.src}
            alt={currentCategory.alt}
            className="h-[24rem] w-full object-cover grayscale-[15%]"
          />
        </section>

        <section className="mt-20">
          <h2 className="mb-8 font-serif text-[28px] font-light md:text-[34px]">Colección relacionada</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {currentCategory.gallery.map((photo) => (
              <figure key={photo.src} className="group relative overflow-hidden">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale-[15%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-2 text-[12px] text-white/45">{photo.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">Otras categorías</h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                to={`/galeria/${item.slug}`}
                className="group flex items-center justify-between border border-white/10 px-5 py-4 transition-colors hover:border-white/30"
              >
                <span className="font-serif text-[22px] font-light">{item.label}</span>
                <span className="text-[12px] uppercase tracking-[0.2em] text-white/50 transition-transform group-hover:translate-x-1">
                  Ver serie →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default GalleryCategoryPage;
