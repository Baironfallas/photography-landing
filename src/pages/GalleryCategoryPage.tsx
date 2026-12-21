import { useEffect } from "react";
import { Link, useParams } from "react-router";
import PageLayout from "../components/layout/PageLayout";
import Frame from "../components/ui/Frame";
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
        title="Esta serie no existe"
        message="Puede que se haya retirado del portafolio. Revisa las demás series desde el inicio."
      />
    );
  }

  const otherCategories = galleryItems.filter((item) => item.slug !== currentCategory.slug);

  return (
    <PageLayout>
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10">
        <a href="/#portafolio" className="text-[14px] text-paper/60 transition-colors hover:text-paper">
          Volver al portafolio
        </a>

        <h1 className="mt-8 font-wide text-[clamp(2.75rem,8vw,6rem)] font-extrabold uppercase leading-[0.9]">
          {currentCategory.label}
        </h1>
        <p className="mt-6 max-w-md text-[18px] leading-relaxed text-paper/70">
          {currentCategory.description}
        </p>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 bg-film p-5 md:grid-cols-4 md:p-8">
          {currentCategory.gallery.map((photo, index) => (
            <Frame key={photo.src} src={photo.src} alt={photo.alt} number={index + 1} />
          ))}
        </div>

        <section className="mt-24">
          <h2 className="font-wide text-[28px] font-bold">Otras series</h2>
          <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
            {otherCategories.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/galeria/${item.slug}`}
                  className="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-gold"
                >
                  <span className="text-[18px]">{item.label}</span>
                  <span className="text-right text-[14px] text-paper/50">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageLayout>
  );
};

export default GalleryCategoryPage;
