import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { viewportOnce } from "@/lib/motion";

function TimelineItem({ item, index }) {
  const reduce = useReducedMotion();
  const label = item.year || item.phase;
  const side = index % 2 === 0 ? "left" : "right";
  return (
    <div
      className="relative flex md:grid md:grid-cols-2 md:gap-12"
      data-testid={`timeline-item-${index}`}
    >
      {/* Node */}
      <span
        className={`absolute left-[14px] md:left-1/2 top-1.5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 ${
          item.highlight ? "border-gold bg-gold" : "border-gold/70 bg-ink"
        }`}
      >
        {item.highlight && <span className="absolute h-4 w-4 rounded-full bg-gold animate-pulse-ring" />}
      </span>

      {/* Spacer for desktop alternating layout */}
      {side === "right" && <div className="hidden md:block" />}

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`ml-12 md:ml-0 pb-14 ${
          side === "right" ? "md:pl-12" : "md:pr-12 md:text-right"
        }`}
      >
        <span
          className={`inline-block text-xs uppercase tracking-[0.22em] ${
            item.highlight ? "text-gold" : "text-gold/80"
          }`}
        >
          {label}
        </span>
        <h3
          className={`mt-3 font-serif text-2xl md:text-3xl font-light leading-snug ${
            item.highlight ? "text-gold" : "text-sand"
          }`}
        >
          {item.title}
        </h3>
        <p className="mt-3 text-sm md:text-base leading-relaxed text-mist max-w-md md:inline-block">
          {item.body}
        </p>
      </motion.div>
    </div>
  );
}

export default function Timeline({ items }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative" data-testid="timeline">
      {/* Track */}
      <div className="absolute left-[14px] md:left-1/2 top-0 h-full w-px -translate-x-1/2 bg-sand/10" />
      {/* Progress fill */}
      <motion.div
        className="absolute left-[14px] md:left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-gold via-gold to-gold/30 origin-top"
        style={{ height: reduce ? "100%" : lineHeight }}
      />
      <div className="relative">
        {items.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
