import { useState } from "react";
import { Link } from "react-router";
import Eyebrow from "../components/ui/Eyebrow";
import { galleryItems } from "../data/galleryData";

const ALL = "Todos";
const filters = [ALL, ...new Set(galleryItems.map((item) => item.label))];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const visibleItems =
    activeFilter === ALL ? galleryItems : galleryItems.filter((item) => item.label === activeFilter);

  return (
    <section id="portafolio" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>Portafolio</Eyebrow>
          <h2 className="mt-4 font-serif text-[40px] font-light leading-tight md:text-[52px]">
            Trabajo <em className="text-clay">seleccionado</em>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={[
                "rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
                activeFilter === filter
                  ? "bg-ink text-paper"
                  : "border border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink",
              ].join(" ")}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visibleItems.map(({ slug, label, src, alt }) => (
          <Link
            key={slug}
            to={`/galeria/${slug}`}
            className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-[12px] font-medium text-ink">
              {label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
