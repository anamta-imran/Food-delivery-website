import { Link } from "react-router-dom";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className = "",
  noMargin = false,
}) {
  const alignClass =
    align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div
      className={`flex flex-col gap-3 ${
        noMargin ? "" : "mb-10 md:mb-14"
      } ${alignClass} ${className}`}
    >
      {eyebrow ? (
        <p
          className={`text-xs tracking-[0.22em] uppercase font-medium ${
            light ? "text-gold-soft" : "text-chili"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-display text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.1] text-balance ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`max-w-xl text-base md:text-lg leading-relaxed ${
            light ? "text-cream/70" : "text-muted"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PrimaryButton({
  children,
  to,
  onClick,
  type = "button",
  className = "",
  variant = "primary",
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chili disabled:opacity-60";

  const variants = {
    primary:
      "bg-chili text-white hover:bg-chili-dark hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(194,59,34,0.55)]",
    secondary:
      "bg-transparent text-cream border border-cream/40 hover:bg-cream hover:text-ink",
    outline:
      "bg-transparent text-ink border border-ink/15 hover:border-chili hover:text-chili",
    dark: "bg-ink text-cream hover:bg-ink-soft hover:-translate-y-0.5",
    ghost: "bg-cream-dark text-ink hover:bg-gold-soft/60",
  };

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
