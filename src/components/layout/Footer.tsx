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
  <footer className="border-t border-white/10 bg-ink">
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between md:px-10">
      <Logo className="text-[15px] text-white/80" />

      <nav aria-label="Pie de página">
        <ul className="flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-[0.2em] text-white/50">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-4 text-white/50">
        {socialLinks.map(({ label, href }) => {
          const Icon = socialIcons[label];
          return (
            <a key={label} href={href} aria-label={label} className="hover:text-white">
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>
    </div>
  </footer>
);

export default Footer;
