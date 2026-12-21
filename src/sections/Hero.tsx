import ButtonLink from "../components/ui/ButtonLink";
import Eyebrow from "../components/ui/Eyebrow";

const heroImg =
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=80";

const Hero = () => (
  <section
    id="inicio"
    className="mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-16 pt-28 md:grid-cols-[1.1fr_1fr] md:px-10"
  >
    <div>
      <Eyebrow>Fotografía editorial</Eyebrow>
      <h1 className="mt-6 font-serif text-[56px] font-light leading-[0.95] md:text-[88px]">
        Momentos <em className="text-clay">que inspiran</em>
      </h1>
      <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink/60">
        Fotografía para personas, marcas y lugares auténticos. Imágenes con
        luz natural, honestas y hechas para durar.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ButtonLink href="#portafolio">Ver portafolio</ButtonLink>
        <ButtonLink href="#contacto" variant="outline">
          Hablemos
        </ButtonLink>
      </div>
    </div>

    <div className="relative">
      <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-sand" aria-hidden="true" />
      <img
        src={heroImg}
        alt="Retrato con el cabello al viento"
        className="relative aspect-[4/5] w-full rounded-[2rem] object-cover"
      />
    </div>
  </section>
);

export default Hero;
