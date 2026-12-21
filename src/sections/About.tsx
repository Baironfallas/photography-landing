import { unsplash } from "../data/galleryData";

const aboutImg = unsplash("photo-1611093793031-46db535bde90", 1000, 1250);

const About = () => (
  <section id="sobre-mi" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
    <div className="grid items-center gap-14 md:grid-cols-2">
      <img
        src={aboutImg}
        alt="Daylani Fallas con su cámara de formato medio"
        loading="lazy"
        className="aspect-[4/5] w-full object-cover grayscale md:max-h-[560px]"
      />

      <div>
        <h2 className="font-serif text-[34px] font-light leading-tight md:text-[42px]">
          Creo en fotografías
          <br />
          que se sienten.
        </h2>
        <p className="mt-6 max-w-md text-[14px] leading-relaxed text-white/55">
          Soy Daylani Fallas, fotógrafa apasionada por contar historias a través
          de imágenes. Me inspira la gente real, los lugares extraordinarios y
          los momentos que parecen simples, pero lo dicen todo.
        </p>
        <a
          href="#contacto"
          className="mt-8 inline-flex items-center border border-white/30 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:bg-white hover:text-black"
        >
          Conoce más
        </a>
      </div>
    </div>
  </section>
);

export default About;
