import { useEffect, useState } from "react";
import { navLinks } from "../../data/site";
import ButtonLink from "../ui/ButtonLink";
import Logo from "../ui/Logo";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={[
        "fixed top-0 z-50 w-full transition-colors duration-300",
        scrolled || mobileOpen ? "border-b border-ink/10 bg-paper/90 backdrop-blur-md" : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Logo className="text-[20px]" />

        <nav className="hidden md:block" aria-label="Principal">
          <ul className="flex items-center gap-8 text-[13px] font-medium text-ink/60">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="transition-colors hover:text-clay">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href="/#contacto" className="hidden !px-5 !py-2.5 !text-[13px] md:inline-flex">
          Reservar sesión
        </ButtonLink>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="relative h-9 w-9 md:hidden"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <span className={`absolute left-1/2 top-[14px] h-[2px] w-5 -translate-x-1/2 bg-ink transition-transform ${mobileOpen ? "translate-y-[8px] rotate-45" : ""}`} />
          <span className={`absolute left-1/2 top-[22px] h-[2px] w-5 -translate-x-1/2 bg-ink transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`absolute left-1/2 top-[30px] h-[2px] w-5 -translate-x-1/2 bg-ink transition-transform ${mobileOpen ? "-translate-y-[8px] -rotate-45" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" className="border-t border-ink/10 px-6 py-6 md:hidden" aria-label="Móvil">
          <ul className="flex flex-col gap-5 font-serif text-[24px] text-ink">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="/#contacto" onClick={closeMenu} className="mt-6 w-full">
            Reservar sesión
          </ButtonLink>
        </nav>
      )}
    </header>
  );
};

export default Header;
