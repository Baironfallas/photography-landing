const bandImg =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80";

const Showcase = () => (
  <section className="relative flex h-[70vh] min-h-[440px] items-center overflow-hidden">
    <img
      src={bandImg}
      alt="Camino de montaña al atardecer"
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover brightness-[0.4] grayscale"
    />
    <div className="relative z-[1] mx-auto w-full max-w-7xl px-6 text-right md:px-10">
      <h2 className="font-serif text-[40px] font-light uppercase leading-[1.1] md:text-[56px]">
        Lugares
        <br />
        Personas
        <br />
        Historias
      </h2>
      <p className="mt-4 text-[12px] uppercase tracking-[0.28em] text-white/50">
        Un mundo, muchas perspectivas
      </p>
      <a
        href="#portafolio"
        className="mt-6 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.24em] transition-colors hover:text-white/60"
      >
        Ver portafolio →
      </a>
    </div>
  </section>
);

export default Showcase;
