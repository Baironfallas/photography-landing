type LogoProps = {
  className?: string;
};

const Logo = ({ className = "" }: LogoProps) => (
  <a href="/#inicio" className={`select-none font-serif font-semibold leading-none text-ink ${className}`}>
    Daylani <span className="italic text-clay">Fallas</span>
  </a>
);

export default Logo;
