import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

const Eyebrow = ({ children, className = "" }: EyebrowProps) => (
  <p className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.25em] text-clay ${className}`}>
    <span className="h-px w-8 bg-current" aria-hidden="true" />
    {children}
  </p>
);

export default Eyebrow;
