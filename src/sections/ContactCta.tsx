import ButtonLink from "../components/ui/ButtonLink";
import { site } from "../data/site";

const ContactCta = () => (
  <section id="contacto" className="bg-ink px-6 py-24 text-center text-paper md:px-10">
    <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-clay">Contacto</p>
    <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[40px] font-light leading-tight md:text-[60px]">
      Hagamos algo <em>extraordinario</em>
    </h2>
    <p className="mx-auto mt-4 max-w-md text-[15px] text-paper/60">
      Cuéntame tu idea y preparamos juntos la sesión ideal.
    </p>
    <ButtonLink href={`mailto:${site.email}`} variant="accent" className="mt-10">
      Escríbeme →
    </ButtonLink>
  </section>
);

export default ContactCta;
