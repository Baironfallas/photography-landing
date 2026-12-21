const bandImg =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80";

const Showcase = () => (
  <section className="px-6 md:px-10">
    <div className="relative mx-auto flex h-[60vh] min-h-[420px] max-w-7xl items-end overflow-hidden rounded-[2rem]">
      <img
        src={bandImg}
        alt="Camino de montaña al atardecer"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      <div className="relative p-8 text-paper md:p-14">
        <h2 className="font-serif text-[40px] font-light leading-[1.05] md:text-[60px]">
          Lugares, personas
          <br />
          <em>e historias</em>
        </h2>
        <p className="mt-4 text-[14px] text-paper/70">Un mundo, muchas perspectivas.</p>
      </div>
    </div>
  </section>
);

export default Showcase;
