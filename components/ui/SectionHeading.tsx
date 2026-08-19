type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  light = false,
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "text-center items-center mx-auto" : "text-start items-start";

  return (
    <div className={`flex flex-col ${alignClasses} max-w-2xl`}>
      {eyebrow && (
        <span
          className={`mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-gold-light" : "text-gold"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl leading-tight sm:text-4xl ${
          light ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/80" : "text-navy/70"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
