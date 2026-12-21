import { unsplash } from "../data/galleryData";

const heroImg = unsplash("photo-1680624528924-7ee5542e4f4d", 2000);

const Hero = () => (
  <section id="inicio" className="relative flex h-screen min-h-[640px] items-end overflow-hidden">
    <img
      src={heroImg}
      alt="Novia con vestido blanco sobre fondo negro"
      className="absolute inset-0 h-full w-full object-cover object-[42%_center] brightness-[0.8]"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />

    <div className="relative z-[1] mx-auto w-full max-w-7xl px-6 pb-20 md:px-10">
      <h1 className="max-w-2xl font-serif text-[52px] font-light uppercase leading-[1.05] md:text-[76px]">
        Momentos
        <br />
        que inspiran
      </h1>
      <p className="mt-5 max-w-md text-[13px] uppercase tracking-[0.28em] text-white/60">
        Fotografía para personas, marcas y lugares auténticos
      </p>
      <a
        href="#portafolio"
        className="mt-8 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.24em] transition-colors hover:text-white/60"
      >
        <span className="h-px w-8 bg-white" />
        Explorar →
      </a>
    </div>
  </section>
);

export default Hero;
