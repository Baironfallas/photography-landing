import { site } from "../../data/site";

type LogoProps = {
  className?: string;
};

const Logo = ({ className = "" }: LogoProps) => (
  <a href="/#inicio" className={`select-none font-wide font-bold leading-none ${className}`}>
    {site.name}
  </a>
);

export default Logo;
