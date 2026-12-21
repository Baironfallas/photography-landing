import ButtonLink from "../components/ui/ButtonLink";
import Eyebrow from "../components/ui/Eyebrow";

const aboutImg =
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=1200&q=80";

const About = () => (
  <section id="sobre-mi" className="bg-sand">
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-10">
      <img
        src={aboutImg}
        alt="Daylani Fallas con su cámara"
        loading="lazy"
        className="h-[460px] w-full rounded-[2rem] object-cover"
      />

      <div>
        <Eyebrow>Sobre mí</Eyebrow>
        <h2 className="mt-4 font-serif text-[40px] font-light leading-tight md:text-[52px]">
          Creo en fotografías <em className="text-clay">que se sienten.</em>
        </h2>
        <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink/65">
          Soy Daylani Fallas, fotógrafa apasionada por contar historias a través
          de imágenes. Me inspira la gente real, los lugares extraordinarios y
          los momentos que parecen simples, pero lo dicen todo.
        </p>
        <ButtonLink href="#contacto" variant="outline" className="mt-8">
          Conoce más
        </ButtonLink>
      </div>
    </div>
  </section>
);

export default About;
