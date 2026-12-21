import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { navLinks, socialLinks } from "../../data/site";
import Logo from "../ui/Logo";

const socialIcons: Record<(typeof socialLinks)[number]["label"], IconType> = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  YouTube: FaYoutube,
};

const Footer = () => (
  <footer className="border-t border-ink/10 bg-paper">
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between md:px-10">
      <Logo className="text-[18px]" />

      <nav aria-label="Pie de página">
        <ul className="flex flex-wrap justify-center gap-6 text-[13px] text-ink/60">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="transition-colors hover:text-clay">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-3">
        {socialLinks.map(({ label, href }) => {
          const Icon = socialIcons[label];
          return (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition-colors hover:border-clay hover:bg-clay hover:text-paper"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          );
        })}
      </div>
    </div>
  </footer>
);

export default Footer;
