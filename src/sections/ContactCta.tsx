import { unsplash } from "../data/galleryData";
import { site } from "../data/site";

const ctaBg = unsplash("photo-1578305590924-5b3b0bd8e45d", 2000);

const ContactCta = () => (
  <section
    id="contacto"
    className="relative flex h-[50vh] min-h-[360px] items-center justify-center overflow-hidden text-center"
  >
    <img
      src={ctaBg}
      alt="Camino de tierra entre árboles con niebla"
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover brightness-[0.5] grayscale"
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
