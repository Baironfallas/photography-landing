type GreaseCircleProps = {
  /** "load": se dibuja una vez al cargar. "hover": se dibuja al pasar el cursor sobre el `.group` padre. */
  mode: "load" | "hover";
};

// Nombres completos para que Tailwind no los elimine al generar el CSS
const modeClass = { load: "grease-load", hover: "grease-hover" };

/** Círculo hecho a mano, como el lápiz graso con que se marcan las fotos elegidas en una hoja de contactos. */
const GreaseCircle = ({ mode }: GreaseCircleProps) => (
  <svg
    viewBox="0 0 200 200"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none absolute -inset-[7%] h-[114%] w-[114%] overflow-visible text-gold ${modeClass[mode]}`}
  >
    <path
      className="grease-path"
      pathLength={1}
      d="M104 9 C163 7 195 50 192 101 C189 157 148 193 97 192 C43 191 7 151 9 97 C11 45 55 8 118 13 C134 15 148 20 160 29"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
    />
  </svg>
);

export default GreaseCircle;
