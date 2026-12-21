import { useState } from "react";
import { Link } from "react-router";
import { galleryItems } from "../data/galleryData";

const ALL = "Todos";
const filters = [ALL, ...new Set(galleryItems.map((item) => item.label))];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const visibleItems =
    activeFilter === ALL ? galleryItems : galleryItems.filter((item) => item.label === activeFilter);

  return (
    <section id="portafolio" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">Portafolio</p>

      <div
        className="mb-10 flex flex-wrap gap-6 border-b border-white/10 pb-4 text-[12px] uppercase tracking-[0.2em]"
        role="group"
        aria-label="Filtrar por categoría"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            className={[
              "pb-1 transition-colors",
              activeFilter === filter ? "border-b border-white text-white" : "text-white/40 hover:text-white/70",
            ].join(" ")}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visibleItems.map(({ slug, label, src, alt }) => (
          <Link key={slug} to={`/galeria/${slug}`} className="group relative block aspect-[3/4] overflow-hidden">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[20%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-[12px] uppercase tracking-[0.15em]">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
