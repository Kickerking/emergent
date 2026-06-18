import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { RECOGNITION_INTRO, AWARDS, TESTIMONIALS, MENTIONS } from "@/data/recognition";
import IMG from "@/data/images";
import { Award, Quote } from "lucide-react";

export default function Recognition() {
  return (
    <>
      <Seo
        title="Recognition"
        description="Awards, honours, testimonials and notable mentions reflecting decades of contribution to Maldivian tourism and society."
      />
      <PageHero
        image={IMG.boardroom}
        eyebrow={RECOGNITION_INTRO.eyebrow}
        title={RECOGNITION_INTRO.title}
        lead={RECOGNITION_INTRO.lead}
        breadcrumb={[{ label: "Recognition" }]}
      />

      {/* Awards */}
      <section id="awards" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="recognition-awards">
        <div className="lux-container">
          <SectionHeading eyebrow="Awards & Honours" title="A career recognised" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {AWARDS.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.05}>
                <div className="flex h-full items-start gap-5 rounded-sm border border-sand/10 bg-ink-800 p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-[0.62rem] uppercase tracking-[0.2em] text-gold">{a.era}</span>
                    <h3 className="mt-1 font-serif text-2xl font-light text-sand">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{a.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="scroll-mt-28 bg-ink-800 py-24 md:py-32" data-testid="recognition-testimonials">
        <div className="lux-container">
          <SectionHeading
            eyebrow="Testimonials"
            title="In the words of others"
            lead="Representative reflections from across business, industry and community. Collected, consented testimonials will be added as they are gathered."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <figure className="flex h-full flex-col rounded-sm border border-sand/10 bg-ink p-8">
                  <Quote className="h-7 w-7 text-gold/60" />
                  <blockquote className="mt-5 flex-1 font-serif text-xl md:text-2xl font-light leading-snug text-sand">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-sand/10 pt-5">
                    <p className="text-sm uppercase tracking-widest text-gold">{t.name}</p>
                    <p className="text-sm text-mist">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mentions */}
      <section id="mentions" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="recognition-mentions">
        <div className="lux-container">
          <SectionHeading eyebrow="Notable Mentions" title="In the public record" />
          <div className="mt-12 divide-y divide-sand/10 border-y border-sand/10">
            {MENTIONS.map((m, i) => (
              <Reveal key={m.outlet} delay={i * 0.04}>
                <div className="flex flex-col gap-1 py-5 md:flex-row md:items-center md:justify-between">
                  <h3 className="font-serif text-xl md:text-2xl font-light text-sand">{m.outlet}</h3>
                  <span className="text-sm text-mist">{m.note}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
