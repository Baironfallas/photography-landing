import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "primary" | "outline" | "accent";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-clay",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  accent: "bg-clay text-paper hover:bg-paper hover:text-ink",
};

type ButtonLinkProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
} & ({ to: string; href?: never } | { href: string; to?: never });

/** Link con estilo de botón. Usa `to` para rutas internas y `href` para anclas o enlaces externos. */
const ButtonLink = ({ children, variant = "primary", className = "", onClick, ...target }: ButtonLinkProps) => {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-medium transition-colors ${variants[variant]} ${className}`;

  return target.to !== undefined ? (
    <Link to={target.to} className={classes} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <a href={target.href} className={classes} onClick={onClick}>
      {children}
    </a>
  );
};

export default ButtonLink;
