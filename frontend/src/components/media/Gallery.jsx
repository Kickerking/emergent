import { useState, useMemo, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES } from "@/data/media";

export default function Gallery() {
  const [cat, setCat] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = useMemo(
    () => (cat === "all" ? GALLERY : GALLERY.filter((g) => g.category === cat)),
    [cat]
  );

  const open = (i) => setLightboxIndex(i);
  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () => setLightboxIndex((i) => (i - 1 + items.length) % items.length),
    [items.length]
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i + 1) % items.length),
    [items.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, prev, next]);

  const active = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <div data-testid="photo-gallery">
      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {GALLERY_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            data-testid={`gallery-filter-${c.id}`}
            className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-all duration-300 ${
              cat === c.id
                ? "border-gold bg-gold text-ink"
                : "border-sand/15 text-mist hover:border-gold hover:text-gold"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.button
            layout
            key={item.id}
            onClick={() => open(i)}
            data-testid={`gallery-item-${item.id}`}
            className={`group relative overflow-hidden rounded-sm bg-ink-700 ${
              i % 5 === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: i * 0.03 }}
          >
            <img
              src={item.src}
              alt={item.caption}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 p-4 text-left opacity-0 transition-all duration-300 group-hover:opacity-100">
              <p className="text-sm font-medium text-sand">{item.caption}</p>
              <p className="text-xs text-mist">{item.location}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 backdrop-blur-md p-4 md:p-10"
            onClick={close}
            data-testid="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
          >
            <button
              onClick={close}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-sand/20 text-sand hover:border-gold hover:text-gold transition-colors"
              data-testid="lightbox-close"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 md:left-8 flex h-12 w-12 items-center justify-center rounded-full border border-sand/20 text-sand hover:border-gold hover:text-gold transition-colors"
              data-testid="lightbox-prev"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 md:right-8 flex h-12 w-12 items-center justify-center rounded-full border border-sand/20 text-sand hover:border-gold hover:text-gold transition-colors"
              data-testid="lightbox-next"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.figure
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.src.replace("w=1600", "w=2000")}
                alt={active.caption}
                className="max-h-[78vh] w-auto rounded-sm object-contain"
              />
              <figcaption className="mt-4 text-center">
                <p className="font-serif text-xl text-sand">{active.caption}</p>
                <p className="text-sm text-mist">{active.location}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
