import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { PORTFOLIO_INTRO, DIVISIONS, PROPERTIES, VENTURES } from "@/data/portfolio";
import IMG from "@/data/images";
import { Check } from "lucide-react";

export default function Portfolio() {
  return (
    <>
      <Seo
        title="Business Portfolio"
        description="Tourism & hospitality, yacht tours, the safari fleet, agriculture and other ventures — the enterprises of Abdulla Jabir."
      />
      <PageHero
        image={IMG.resortPool}
        eyebrow="Business Portfolio"
        title="An archipelago of enterprise"
        lead="Four decades of building across hospitality, maritime tourism and agriculture — each venture rooted in a deep understanding of the Maldivian environment."
        breadcrumb={[{ label: "Portfolio" }]}
      />

      {/* Overview */}
      <section id="overview" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="portfolio-overview">
        <div className="lux-container">
          <SectionHeading eyebrow={PORTFOLIO_INTRO.eyebrow} title={PORTFOLIO_INTRO.title} lead={PORTFOLIO_INTRO.lead} />
        </div>
      </section>

      {/* Divisions — alternating */}
      {DIVISIONS.map((d, i) => (
        <section
          key={d.id}
          id={d.id}
          className={`scroll-mt-28 py-20 md:py-28 ${i % 2 === 0 ? "bg-ink-800" : "bg-ink"}`}
          data-testid={`portfolio-${d.id}`}
        >
          <div className={`lux-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <Reveal className={i % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <img src={d.image} alt={d.name} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
              <span className="eyebrow">{d.category}</span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl font-light leading-tight text-sand">{d.name}</h2>
              <p className="mt-5 text-base md:text-lg font-light leading-relaxed text-mist">{d.summary}</p>
              <ul className="mt-7 space-y-3">
                {d.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-sand/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Current properties */}
      <section className="bg-ink py-24 md:py-32" data-testid="portfolio-properties">
        <div className="lux-container">
          <SectionHeading eyebrow="Current Holdings" title="Properties in operation" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROPERTIES.current.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05}>
                <div className="group h-full overflow-hidden rounded-sm border border-sand/10 bg-ink-800">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <span className="text-[0.6rem] uppercase tracking-widest text-gold">{p.type}</span>
                    <h3 className="mt-1.5 font-serif text-xl text-sand">{p.name}</h3>
                    <p className="text-xs text-mist">{p.atoll}</p>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{p.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy developments */}
      <section className="bg-ink-800 py-24 md:py-32" data-testid="portfolio-legacy">
        <div className="lux-container">
          <SectionHeading
            eyebrow="Heritage of Development"
            title="Landmarks now under global brands"
            lead="Islands developed and operated over the decades — many now flourishing under some of the world's most recognised hospitality names."
          />
          <div className="mt-12 divide-y divide-sand/10 border-y border-sand/10">
            {PROPERTIES.legacy.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.03}>
                <div className="flex flex-col gap-1 py-5 md:flex-row md:items-center md:justify-between">
                  <h3 className="font-serif text-xl md:text-2xl font-light text-sand">{l.name}</h3>
                  <span className="text-sm uppercase tracking-wider text-gold/80">{l.now}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other ventures */}
      <section id="ventures" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="portfolio-ventures">
        <div className="lux-container">
          <SectionHeading eyebrow="Other Ventures" title="Capabilities across the value chain" />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {VENTURES.map((v, i) => (
              <Reveal key={v.name} delay={i * 0.05}>
                <div className="h-full rounded-sm border border-sand/10 bg-ink-800 p-7">
                  <span className="font-serif text-4xl font-light text-gold/30">0{i + 1}</span>
                  <h3 className="mt-4 font-serif text-xl text-sand">{v.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
