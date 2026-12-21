import { site } from "../data/site";

const ContactCta = () => (
  <section id="contacto" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
    <h2 className="font-wide text-[40px] font-bold leading-none md:text-[56px]">Contacto</h2>
    <p className="mt-6 max-w-md text-[18px] text-paper/70">
      Cuéntame qué quieres fotografiar y para cuándo.
    </p>
    <a
      href={`mailto:${site.email}`}
      className="mt-10 inline-block break-all font-wide text-[clamp(1.5rem,5vw,4rem)] font-bold underline decoration-paper/20 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-gold"
    >
      {site.email}
    </a>
  </section>
);

export default ContactCta;
