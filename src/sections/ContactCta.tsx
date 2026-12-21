import { site } from "../data/site";

const ctaBg =
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80";

const ContactCta = () => (
  <section
    id="contacto"
    className="relative flex h-[50vh] min-h-[360px] items-center justify-center overflow-hidden text-center"
  >
    <img
      src={ctaBg}
      alt="Furgoneta en camino desértico"
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover brightness-[0.35] grayscale"
    />
    <div className="relative z-[1] px-6">
      <h2 className="font-serif text-[32px] font-light uppercase tracking-[0.05em] md:text-[46px]">
        Hagamos algo extraordinario
      </h2>
      <a
        href={`mailto:${site.email}`}
        className="mt-8 inline-flex items-center border border-white/40 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:bg-white hover:text-black"
      >
        Escríbeme
      </a>
    </div>
  </section>
);

export default ContactCta;
