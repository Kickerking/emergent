import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { VIDEOS } from "@/data/media";

export default function VideoGrid() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <div data-testid="video-library">
      <div className="grid gap-5 md:grid-cols-3">
        {VIDEOS.map((v, i) => (
          <motion.button
            key={v.id}
            onClick={() => setActive(v)}
            data-testid={`video-item-${v.id}`}
            className="group relative aspect-video overflow-hidden rounded-sm bg-ink-700 text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <img
              src={v.poster}
              alt={v.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-ink/40 backdrop-blur-sm transition-all duration-300 group-hover:bg-gold group-hover:scale-110">
              <Play className="h-6 w-6 translate-x-0.5 fill-current text-gold group-hover:text-ink" />
            </span>
            <div className="absolute bottom-0 left-0 p-4">
              <span className="text-[0.6rem] uppercase tracking-widest text-gold">{v.category}</span>
              <p className="mt-1 font-serif text-lg text-sand">{v.title}</p>
              <p className="text-xs text-mist">{v.duration}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 backdrop-blur-md p-4 md:p-10"
            onClick={() => setActive(null)}
            data-testid="video-modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-sand/20 text-sand hover:border-gold hover:text-gold transition-colors"
              data-testid="video-modal-close"
              aria-label="Close video"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                className="w-full rounded-sm border border-sand/10"
                data-testid="video-player"
              />
              <p className="mt-4 font-serif text-xl text-sand">{active.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
