import { Link } from "react-router";
import { galleryItems } from "../data/galleryData";

// Alterna anchos para un mosaico asimétrico: 7/5 en la primera fila, 5/7 en la segunda
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

const Portfolio = () => (
  <section id="portafolio" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/40">Portafolio</p>
    <h2 className="mb-12 font-serif text-[34px] font-light leading-tight md:text-[42px]">
      Cuatro series,
      <br />
      una misma mirada.
    </h2>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
      {galleryItems.map(({ slug, label, cover, gallery }, index) => (
        <Link
          key={slug}
          to={`/galeria/${slug}`}
          className={`group relative block aspect-[4/5] overflow-hidden lg:aspect-auto lg:h-[520px] ${spans[index % spans.length]}`}
        >
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
            <div>
              <h3 className="font-serif text-[34px] font-light uppercase leading-none md:text-[44px]">{label}</h3>
              <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-white/60">
                {gallery.length} fotografías
              </p>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/70 transition-transform group-hover:translate-x-1 sm:hidden lg:inline">
              Ver serie →
            </span>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default Portfolio;
