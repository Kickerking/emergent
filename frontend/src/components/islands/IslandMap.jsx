import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { ISLANDS, CATEGORIES } from "@/data/islands";

const catColor = (id) => CATEGORIES.find((c) => c.id === id)?.color || "#D4AF37";
const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label || id;

export default function IslandMap() {
  const [activeCat, setActiveCat] = useState("all");
  const [selectedId, setSelectedId] = useState(ISLANDS[0].id);

  const visible = useMemo(
    () => (activeCat === "all" ? ISLANDS : ISLANDS.filter((i) => i.category === activeCat)),
    [activeCat]
  );
  const selected = ISLANDS.find((i) => i.id === selectedId) || visible[0];

  const handleFilter = (cat) => {
    setActiveCat(cat);
    const list = cat === "all" ? ISLANDS : ISLANDS.filter((i) => i.category === cat);
    if (list.length && !list.find((i) => i.id === selectedId)) setSelectedId(list[0].id);
  };

  return (
    <div data-testid="island-map">
      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center gap-3" role="group" aria-label="Filter islands by category">
        <button
          onClick={() => handleFilter("all")}
          data-testid="map-filter-all"
          className={`px-5 py-2 text-xs uppercase tracking-[0.16em] border transition-all duration-300 ${
            activeCat === "all"
              ? "border-gold bg-gold text-ink"
              : "border-sand/15 text-mist hover:border-gold hover:text-gold"
          }`}
        >
          All Holdings
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => handleFilter(c.id)}
            data-testid={`map-filter-${c.id}`}
            className={`flex items-center gap-2 px-5 py-2 text-xs uppercase tracking-[0.16em] border transition-all duration-300 ${
              activeCat === c.id
                ? "border-gold text-sand"
                : "border-sand/15 text-mist hover:border-gold hover:text-gold"
            }`}
            style={activeCat === c.id ? { backgroundColor: `${c.color}22`, borderColor: c.color } : {}}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        {/* Map canvas */}
        <div
          className="relative aspect-[4/5] sm:aspect-[16/11] w-full overflow-hidden rounded-sm border border-sand/10 bg-gradient-to-b from-ink-700 via-ink-800 to-ink"
          style={{ backgroundImage: "radial-gradient(circle at 30% 20%, rgba(27,58,90,0.4), transparent 55%)" }}
        >
          {/* grid lines */}
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(245,241,231,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,231,0.08) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-gold/20" />
          <span className="absolute right-4 top-3 text-[0.6rem] uppercase tracking-[0.3em] text-mist/60">
            Maldives · Indian Ocean
          </span>

          {/* markers */}
          {ISLANDS.map((island) => {
            const isVisible = activeCat === "all" || island.category === activeCat;
            const isActive = island.id === selectedId;
            const color = catColor(island.category);
            return (
              <button
                key={island.id}
                onClick={() => setSelectedId(island.id)}
                aria-label={island.name}
                data-testid={`map-marker-${island.id}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                style={{
                  left: `${island.coords.x}%`,
                  top: `${island.coords.y}%`,
                  opacity: isVisible ? 1 : 0.18,
                  pointerEvents: isVisible ? "auto" : "none",
                  zIndex: isActive ? 20 : 10,
                }}
              >
                {isActive && (
                  <span
                    className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full animate-pulse-ring"
                    style={{ backgroundColor: color }}
                  />
                )}
                <span
                  className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-125"
                  style={{
                    backgroundColor: isActive ? color : "transparent",
                    borderColor: color,
                  }}
                />
                <span
                  className={`pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap rounded-sm px-2 py-1 text-[0.6rem] uppercase tracking-widest transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                  style={{ backgroundColor: "rgba(5,11,20,0.85)", color: "#F5F1E7" }}
                >
                  {island.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected?.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-sm border border-sand/10 bg-ink-800"
            data-testid="island-detail"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <img src={selected?.image} alt={selected?.name} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
              <span
                className="absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-widest text-ink"
                style={{ backgroundColor: catColor(selected?.category) }}
              >
                {catLabel(selected?.category)}
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-mist">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {selected?.atoll}
              </div>
              <h3 className="mt-2 font-serif text-3xl font-light text-sand">{selected?.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{selected?.summary}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-sand/10 pt-5">
                {selected?.facts.map((f) => (
                  <div key={f.label}>
                    <p className="text-[0.6rem] uppercase tracking-widest text-mist/70">{f.label}</p>
                    <p className="mt-1 text-sm text-sand">{f.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
