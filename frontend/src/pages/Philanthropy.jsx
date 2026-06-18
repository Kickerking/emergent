import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { CTALink } from "@/components/common/Buttons";
import { PHILANTHROPY_INTRO, PILLARS, FOUNDATION, PHILANTHROPY_STATS } from "@/data/philanthropy";
import IMG from "@/data/images";
import { Check, Sparkles } from "lucide-react";

export default function Philanthropy() {
  return (
    <>
      <Seo
        title="Philanthropy"
        description="Community development, education, healthcare and the Jabir Foundation — Abdulla Jabir's commitment to the communities of the Maldives."
      />
      <PageHero
        image={IMG.community}
        eyebrow={PHILANTHROPY_INTRO.eyebrow}
        title={PHILANTHROPY_INTRO.title}
        lead={PHILANTHROPY_INTRO.lead}
        breadcrumb={[{ label: "Philanthropy" }]}
      />

      {/* Stats */}
      <section className="bg-ink py-16" data-testid="philanthropy-stats">
        <div className="lux-container grid grid-cols-1 gap-6 border-y border-sand/10 py-10 sm:grid-cols-3">
          {PHILANTHROPY_STATS.map((s) => (
            <Reveal key={s.label} className="text-center">
              <p className="font-serif text-4xl md:text-5xl font-light text-gold">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-mist">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pillars */}
      {PILLARS.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`scroll-mt-28 py-20 md:py-28 ${i % 2 === 0 ? "bg-ink-800" : "bg-ink"}`}
          data-testid={`philanthropy-${p.id}`}
        >
          <div className="lux-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className={i % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
              <span className="eyebrow">0{i + 1} — Philanthropy</span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl font-light leading-tight text-sand">{p.title}</h2>
              <p className="mt-5 text-base md:text-lg font-light leading-relaxed text-mist">{p.lead}</p>
              <ul className="mt-7 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-sand/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      {/* Foundation */}
      <section id="foundation" className="scroll-mt-28 relative overflow-hidden py-28 md:py-36" data-testid="philanthropy-foundation">
        <img src={IMG.hands} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/90" />
        <div className="relative lux-container max-w-3xl text-center mx-auto">
          <Reveal>
            <Sparkles className="mx-auto h-10 w-10 text-gold" />
            <span className="mt-6 block eyebrow">A Structured Commitment</span>
            <h2 className="mt-5 font-serif text-4xl md:text-6xl font-light leading-tight text-sand text-balance">
              {FOUNDATION.name}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg font-light text-mist">{FOUNDATION.lead}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {FOUNDATION.pillars.map((pl) => (
                <span key={pl} className="rounded-full border border-gold/40 px-5 py-2 text-xs uppercase tracking-[0.16em] text-gold">
                  {pl}
                </span>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <CTALink to="/contact" variant="gold">Partner With the Foundation</CTALink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
