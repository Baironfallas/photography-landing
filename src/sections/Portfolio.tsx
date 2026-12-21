import { useState } from "react";
import { Link } from "react-router";
import Frame from "../components/ui/Frame";
import { galleryItems } from "../data/galleryData";

const ALL = "Todo";
const filters = [ALL, ...new Set(galleryItems.map((item) => item.label))];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const visibleItems =
    activeFilter === ALL ? galleryItems : galleryItems.filter((item) => item.label === activeFilter);

  return (
    <section id="portafolio" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="font-wide text-[40px] font-bold leading-none md:text-[56px]">Portafolio</h2>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]" role="group" aria-label="Filtrar por categoría">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={
                activeFilter === filter
                  ? "text-paper underline decoration-gold decoration-2 underline-offset-8"
                  : "text-paper/45 transition-colors hover:text-paper"
              }
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 font-hand text-[22px] text-gold">Elige una foto para ver la serie completa</p>

      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 bg-film p-5 md:grid-cols-4 md:p-8">
        {visibleItems.map(({ slug, label, src, alt }, index) => (
          <Link key={slug} to={`/galeria/${slug}`} className="group block">
            <Frame src={src} alt={alt} number={index + 1} circle="hover" />
            <span className="mt-2 block text-[14px] text-paper/80">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
