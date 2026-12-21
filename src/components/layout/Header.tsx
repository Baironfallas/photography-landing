import { useEffect, useState } from "react";
import { navLinks } from "../../data/site";
import Logo from "../ui/Logo";

// "Contacto" ya tiene su propio botón a la derecha
const primaryLinks = navLinks.filter(({ href }) => href !== "/#contacto");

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
        scrolled ? "border-b border-white/10 bg-ink/85 backdrop-blur-md" : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Logo className="text-[16px] font-medium" />

        <nav className="hidden md:block" aria-label="Principal">
          <ul className="flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
            {primaryLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="transition-colors hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="/#contacto"
          className="hidden items-center border border-white/30 px-5 py-[10px] text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black md:inline-flex"
        >
          Contacto
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="relative h-9 w-9 md:hidden"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <span className={`absolute left-1/2 top-[14px] h-[2px] w-5 -translate-x-1/2 bg-white transition-transform ${mobileOpen ? "translate-y-[8px] rotate-45" : ""}`} />
          <span className={`absolute left-1/2 top-[22px] h-[2px] w-5 -translate-x-1/2 bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`absolute left-1/2 top-[30px] h-[2px] w-5 -translate-x-1/2 bg-white transition-transform ${mobileOpen ? "-translate-y-[8px] -rotate-45" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" className="border-t border-white/10 bg-ink px-6 py-6 md:hidden" aria-label="Móvil">
          <ul className="flex flex-col gap-5 text-[15px] text-white/80">
            {primaryLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contacto"
            onClick={closeMenu}
            className="mt-6 inline-flex w-full items-center justify-center border border-white/30 px-5 py-3 text-[12px] uppercase tracking-[0.2em]"
          >
            Contacto
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
