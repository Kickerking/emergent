import Reveal from "./Reveal";

export const SectionHeading = ({
  eyebrow,
  title,
  lead,
  align = "left",
  light = false,
  className = "",
}) => {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignment} max-w-3xl ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow" data-testid="section-eyebrow">
            {eyebrow}
          </span>
        </Reveal>
      )}
      {title && (
        <Reveal delay={0.05}>
          <h2
            className={`mt-5 font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-balance ${
              light ? "text-ink" : "text-sand"
            }`}
          >
            {title}
          </h2>
        </Reveal>
      )}
      {lead && (
        <Reveal delay={0.1}>
          <p
            className={`mt-6 text-base md:text-lg leading-relaxed font-light ${
              light ? "text-ink/70" : "text-mist"
            } ${align === "center" ? "mx-auto" : ""}`}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeading;
