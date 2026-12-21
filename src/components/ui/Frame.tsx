import GreaseCircle from "./GreaseCircle";

type FrameProps = {
  src: string;
  alt: string;
  /** Número de fotograma impreso en el borde de la película. */
  number: number;
  circle?: "load" | "hover";
  loading?: "lazy" | "eager";
  className?: string;
};

/** Un fotograma de película: la foto y su numeración en el borde, como en una hoja de contactos. */
const Frame = ({ src, alt, number, circle, loading = "lazy", className = "" }: FrameProps) => (
  <figure className={className}>
    <div className="relative">
      <img src={src} alt={alt} loading={loading} className="aspect-[2/3] w-full object-cover" />
      {circle && <GreaseCircle mode={circle} />}
    </div>
    <figcaption className="mt-1.5 flex justify-between text-[10px] font-semibold text-gold/70" aria-hidden="true">
      <span>{number}</span>
      <span>{number}A</span>
    </figcaption>
  </figure>
);

export default Frame;
