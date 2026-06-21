import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/**
 * Cinematic hero for interior pages: full-bleed image, gentle parallax,
 * dark gradient for legible text, eyebrow + title + lead + breadcrumb.
 */
export default function PageHero({ image, eyebrow, title, lead, breadcrumb = [], objectPosition = "center" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);

  return (
    <header
      ref={ref}
      className="relative h-[68vh] min-h-[480px] w-full overflow-hidden bg-ink"
      data-testid="page-hero"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={image}
          alt={title}
          style={{ objectPosition }}
          className="h-full w-full object-cover"
          loading="eager"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div className="absolute inset-0 bg-radial-gold" />

      <div className="relative z-10 flex h-full items-end">
        <div className="lux-container pb-16 md:pb-20">
          {breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-mist">
              <Link to="/" className="hover:text-gold transition-colors">
                Home
              </Link>
              {breadcrumb.map((b) => (
                <span key={b.label} className="flex items-center gap-2">
                  <ChevronRight className="h-3 w-3 text-mist/50" />
                  {b.to ? (
                    <Link to={b.to} className="hover:text-gold transition-colors">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-sand/80">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="mt-4 max-w-4xl font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.02] tracking-tight text-sand text-balance">
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-2xl text-base md:text-lg font-light leading-relaxed text-mist">
              {lead}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
