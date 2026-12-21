import Frame from "../components/ui/Frame";
import { galleryItems } from "../data/galleryData";

// Fotos de las series que no son portada, para no repetir lo que se ve en el portafolio
const covers = new Set(galleryItems.map((item) => item.src));
const stripPhotos = galleryItems
  .flatMap((item) => item.gallery)
  .filter((photo) => !covers.has(photo.src))
  .slice(0, 8);

const SELECTED = 2;

const Hero = () => (
  <section id="inicio" className="pb-24 pt-32 md:pt-40">
    <div className="mx-auto max-w-7xl px-6 md:px-10">
      <h1 className="font-wide text-[clamp(3.5rem,13vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
        Daylani
        <br />
        Fallas
      </h1>
      <p className="mt-8 max-w-md text-[18px] leading-relaxed text-paper/70">
        Fotógrafa de retratos, viajes, bodas y editorial. Trabajo con luz
        natural y con personas reales.
      </p>
    </div>

    <div className="film-strip mt-16">
      <div className="flex gap-3 overflow-x-auto px-6 pb-2 pt-10 [scrollbar-width:none] md:px-10">
        {stripPhotos.map((photo, index) => (
          <div key={photo.src} className="relative w-40 shrink-0 md:w-52">
            <Frame
              src={photo.src}
              alt={photo.alt}
              number={index + 1}
              loading={index < 5 ? "eager" : "lazy"}
              circle={index === SELECTED ? "load" : undefined}
            />
            {index === SELECTED && (
              <span className="absolute -top-9 right-1 rotate-[-8deg] font-hand text-[28px] text-gold" aria-hidden="true">
                esta
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
