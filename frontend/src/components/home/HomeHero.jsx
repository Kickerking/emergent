import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CTALink } from "@/components/common/Buttons";
import { STATS } from "@/data/site";
import IMG from "@/data/images";

export default function HomeHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
  };
  const child = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink" data-testid="home-hero">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMG.jabir}
          alt="Portrait of Abdulla Jabir"
          className="h-full w-full object-cover object-[82%_22%] md:object-[center_22%]"
        />
      </motion.div>
      {/* Left scrim only — keeps the headline legible while leaving the portrait clear and unfiltered */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#050B14_0%,rgba(5,11,20,0.82)_32%,transparent_52%)]" />
      {/* Subtle top scrim purely for navbar legibility */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/55 to-transparent" />

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 flex h-full items-center"
      >
        <div className="lux-container">
          <motion.div variants={container} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.span variants={child} className="eyebrow block">
              Entrepreneur · Developer · Statesman
            </motion.span>
            <motion.h1
              variants={child}
              className="mt-6 font-serif text-6xl sm:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight text-sand"
            >
              Abdulla
              <br />
              <span className="text-gold">Jabir</span>
            </motion.h1>
            <motion.p
              variants={child}
              className="mt-8 max-w-xl text-lg md:text-xl font-light leading-relaxed text-sand/80"
            >
              Four decades of building across the islands of the Maldives — in
              hospitality, maritime tourism, agriculture and the service of his nation.
              A story of vision, contribution, and resilience vindicated.
            </motion.p>
            <motion.div variants={child} className="mt-10 flex flex-wrap gap-4">
              <CTALink to="/about" variant="gold">
                Discover the Journey
              </CTALink>
              <CTALink to="/vindication" variant="ghost">
                The Vindication
              </CTALink>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-sand/10 bg-ink/40 backdrop-blur-md">
        <div className="lux-container grid grid-cols-2 divide-x divide-sand/10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 py-5 text-center md:py-6">
              <p className="font-serif text-3xl md:text-4xl font-light text-gold">{s.value}</p>
              <p className="mt-1 text-[0.62rem] md:text-xs uppercase tracking-[0.18em] text-mist">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist md:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-scroll-hint" />
      </motion.div>
    </section>
  );
}
