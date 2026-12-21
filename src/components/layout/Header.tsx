import { useEffect, useState } from "react";
import { navLinks } from "../../data/site";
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
        scrolled || mobileOpen ? "border-b border-paper/10 bg-ink/90 backdrop-blur-md" : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Logo className="text-[15px]" />

        <nav className="hidden md:block" aria-label="Principal">
          <ul className="flex items-center gap-8 text-[14px] text-paper/60">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="transition-colors hover:text-paper">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="text-[14px] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? "Cerrar" : "Menú"}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" className="border-t border-paper/10 px-6 py-8 md:hidden" aria-label="Móvil">
          <ul className="flex flex-col gap-5 font-wide text-[28px] font-bold">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
