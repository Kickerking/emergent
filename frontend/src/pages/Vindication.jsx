import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import Timeline from "@/components/timeline/Timeline";
import { CTALink } from "@/components/common/Buttons";
import { VINDICATION_INTRO, VINDICATION_TIMELINE, COMMENTARY } from "@/data/timeline";
import IMG from "@/data/images";
import { Scale, FileText, ShieldCheck, Lock } from "lucide-react";

const DOCUMENTS = [
  { title: "Supreme Court Judgment", note: "Official ruling — available on request" },
  { title: "Case Summary", note: "Overview of proceedings" },
  { title: "Legal Statements", note: "Statements issued during the process" },
  { title: "Press Statement", note: "Following the conclusion" },
];

export default function Vindication() {
  return (
    <>
      <Seo
        title="The Vindication"
        description="The story of a decade-long legal journey resolved by the Supreme Court of the Maldives — told with dignity and a focus on contribution."
      />
      <PageHero
        image={IMG.columns}
        eyebrow={VINDICATION_INTRO.eyebrow}
        title={VINDICATION_INTRO.title}
        lead={VINDICATION_INTRO.lead}
        breadcrumb={[{ label: "The Vindication" }]}
      />

      {/* Story */}
      <section id="story" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="vindication-story">
        <div className="lux-container grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">The Story</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-light leading-tight text-sand text-balance">
              Adversity met with principle
            </h2>
            <div className="mt-7 space-y-5 text-base md:text-lg font-light leading-relaxed text-mist">
              <p>
                Every consequential life encounters adversity. What defines it is the
                response. For Abdulla Jabir, a long and difficult legal chapter tested
                resolve — but never the principles on which a lifetime of work had been
                built.
              </p>
              <p>
                Throughout, the commitment was to due process, to the rule of law, and to
                allowing the facts to be heard in full. There was no bitterness, only a
                steady confidence in the truth and in the integrity of the justice system.
              </p>
              <p>
                That confidence was answered. The Supreme Court of the Maldives — the final
                and highest authority on questions of law — delivered its decision, bringing
                the chapter to a close and affirming what had always been maintained.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-sm border border-gold/30 bg-ink-800 p-8">
              <ShieldCheck className="h-10 w-10 text-gold" />
              <p className="mt-6 font-serif text-2xl font-light leading-snug text-sand">
                Cleared, conclusively, by the Supreme Court of the Maldives.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-mist">
                The ruling allowed the focus to return, fully, to building and
                contributing — to the islands, the enterprises and the communities that
                have always come first.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Victory */}
      <section id="victory" className="scroll-mt-28 relative overflow-hidden py-28 md:py-36" data-testid="vindication-victory">
        <img src={IMG.gavel} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/90" />
        <div className="relative lux-container text-center">
          <Reveal>
            <Scale className="mx-auto h-12 w-12 text-gold" />
            <span className="mt-6 block eyebrow">Supreme Court Victory</span>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl md:text-6xl font-light leading-tight text-sand text-balance">
              Justice, affirmed at the highest level
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg font-light text-mist">
              The decision of the Supreme Court represents the final word — a vindication
              earned through patience, and received with grace.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="vindication-timeline">
        <div className="lux-container">
          <SectionHeading eyebrow="Timeline of Events" title="A decade, chapter by chapter" align="center" className="mx-auto" />
          <div className="mt-16">
            <Timeline items={VINDICATION_TIMELINE} />
          </div>
        </div>
      </section>

      {/* Documents */}
      <section id="documents" className="scroll-mt-28 bg-ink-800 py-24 md:py-32" data-testid="vindication-documents">
        <div className="lux-container">
          <SectionHeading
            eyebrow="Legal Documents"
            title="The record, available for review"
            lead="Key documents relating to the proceedings are available to verified media and legal professionals on request."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DOCUMENTS.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05}>
                <div className="flex h-full flex-col rounded-sm border border-sand/10 bg-ink p-6">
                  <FileText className="h-7 w-7 text-gold" />
                  <h3 className="mt-5 font-serif text-lg text-sand">{d.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-mist">{d.note}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-mist/70">
                    <Lock className="h-3.5 w-3.5" /> On request
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <CTALink to="/contact" variant="outline">Request Document Access</CTALink>
          </div>
        </div>
      </section>

      {/* Commentary */}
      <section id="commentary" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="vindication-commentary">
        <div className="lux-container">
          <SectionHeading eyebrow="Expert Commentary" title="On the significance of the ruling" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {COMMENTARY.map((c, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <figure className="h-full rounded-sm border border-sand/10 bg-ink-800 p-8">
                  <span className="font-serif text-5xl leading-none text-gold/40">"</span>
                  <blockquote className="-mt-4 font-serif text-2xl font-light leading-snug text-sand">
                    {c.quote}
                  </blockquote>
                  <figcaption className="mt-6">
                    <p className="text-sm uppercase tracking-widest text-gold">{c.author}</p>
                    <p className="text-sm text-mist">{c.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
