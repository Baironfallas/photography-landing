import { site, socialLinks } from "../../data/site";

const Footer = () => (
  <footer className="border-t border-paper/10">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-[13px] text-paper/50 md:flex-row md:justify-between md:px-10">
      <span>{site.name}</span>
      <ul className="flex gap-6">
        {socialLinks.map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="transition-colors hover:text-paper">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
