import { site } from "../../data/site";

type LogoProps = {
  className?: string;
};

const Logo = ({ className = "" }: LogoProps) => (
  <a href="/#inicio" className={`select-none font-serif uppercase leading-tight tracking-[0.22em] ${className}`}>
    {site.name}
  </a>
);

export default Logo;
