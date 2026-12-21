import { useEffect } from "react";
import { Link, useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import Eyebrow from "../components/ui/Eyebrow";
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
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 md:px-10">
        <a
          href="/#portafolio"
          className="mb-10 inline-flex items-center text-[13px] font-medium text-ink/60 transition-colors hover:text-clay"
        >
          ← Volver al portafolio
        </a>

        <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Eyebrow>Portafolio</Eyebrow>
            <h1 className="mt-4 font-serif text-[44px] font-light leading-tight md:text-[60px]">
              Serie <em className="text-clay">{currentCategory.label}</em>
            </h1>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-ink/60">
              {currentCategory.description} Una colección curada con tomas de
              esta categoría, coherente con la mirada del estudio.
            </p>
          </div>

          <img
            src={currentCategory.src}
            alt={currentCategory.alt}
            className="h-[24rem] w-full rounded-[2rem] object-cover"
          />
        </section>

        <section className="mt-20">
          <h2 className="mb-8 font-serif text-[32px] font-light md:text-[40px]">Colección relacionada</h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentCategory.gallery.map((photo) => (
              <figure key={photo.src} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 text-[13px] text-ink/55">{photo.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-ink/10 pt-10">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.25em] text-ink/50">Otras categorías</h2>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                to={`/galeria/${item.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-ink/10 px-6 py-5 transition-colors hover:border-clay"
              >
                <span className="font-serif text-[24px]">{item.label}</span>
                <span className="text-[13px] font-medium text-clay transition-transform group-hover:translate-x-1">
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
