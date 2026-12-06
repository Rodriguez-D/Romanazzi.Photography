// Logo ACR Fotografía, dibujado en SVG a partir del logo de la marca
// (A sin travesaño, C abierta y R con la pierna separada del óvalo).
// El color se toma de `color` (currentColor).

type Props = {
  /** Altura de las letras ACR en px */
  height?: number;
  /** "stacked": FOTOGRAFÍA debajo (como el logo original). "inline": al costado. */
  layout?: "stacked" | "inline" | "mark";
  color?: string;
  textColor?: string;
  className?: string;
};

export function LogoMark({ height = 32, color = "currentColor" }: { height?: number; color?: string }) {
  return (
    <svg
      viewBox="104 104 620 244"
      height={height}
      width={(height * 620) / 244}
      fill="none"
      stroke={color}
      strokeWidth={14}
      role="img"
      aria-label="ACR"
      style={{ display: "block", overflow: "visible" }}
    >
      <path d="M124 330 L222 124 L320 330" />
      <path d="M514 158 A105 105 0 1 0 520 285" />
      <path d="M562 330 V126 H640 A62 62 0 0 1 640 250 H562" />
      <path d="M668 289 L706 331" />
    </svg>
  );
}

export function Logo({ height = 32, layout = "stacked", color = "#B030E0", textColor, className = "" }: Props) {
  const width = (height * 620) / 244;
  const texto = (size: number) => (
    <span
      style={{
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 400,
        fontSize: size,
        letterSpacing: "0.42em",
        marginRight: "-0.42em", // compensa el espaciado de la última letra
        color: textColor ?? "currentColor",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      FOTOGRAFÍA
    </span>
  );

  if (layout === "mark") return <span className={className}><LogoMark height={height} color={color} /></span>;

  if (layout === "inline")
    return (
      <span className={`inline-flex items-center ${className}`} style={{ gap: height * 0.45 }} aria-label="ACR Fotografía">
        <LogoMark height={height} color={color} />
        <span style={{ width: 1, alignSelf: "stretch", background: "currentColor", opacity: 0.25 }} />
        {texto(Math.max(9, height * 0.32))}
      </span>
    );

  return (
    <span className={`inline-flex flex-col items-center ${className}`} style={{ width, gap: height * 0.42 }} aria-label="ACR Fotografía">
      <LogoMark height={height} color={color} />
      {texto(Math.max(8, width * 0.068))}
    </span>
  );
}
