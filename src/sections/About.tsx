import Frame from "../components/ui/Frame";

const aboutImg =
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=1200&q=80";

const About = () => (
  <section
    id="sobre-mi"
    className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-[2fr_3fr] md:px-10"
  >
    <div className="relative max-w-sm">
      <Frame src={aboutImg} alt="Daylani Fallas con su cámara" number={36} />
      <span className="absolute -bottom-8 left-2 rotate-[-4deg] font-hand text-[22px] text-gold" aria-hidden="true">
        autorretrato
      </span>
    </div>

    <div className="max-w-xl">
      <h2 className="font-wide text-[40px] font-bold leading-none md:text-[56px]">Sobre mí</h2>
      <p className="mt-8 text-[18px] leading-relaxed text-paper/70">
        Soy Daylani Fallas, fotógrafa apasionada por contar historias a través
        de imágenes. Me inspira la gente real, los lugares extraordinarios y
        los momentos que parecen simples, pero lo dicen todo.
      </p>
    </div>
  </section>
);

export default About;
