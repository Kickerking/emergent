import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import Timeline from "@/components/timeline/Timeline";
import { JOURNEY } from "@/data/timeline";
import IMG from "@/data/images";
import { Compass, Anchor, HeartHandshake } from "lucide-react";

const PHILOSOPHY = [
  {
    icon: Compass,
    title: "Vision before consensus",
    body: "Seeing the potential of remote islands long before others did — and committing to a long-term view over short-term gain.",
  },
  {
    icon: Anchor,
    title: "Build to last",
    body: "Developments founded on quality so enduring that many now operate under the world's leading hospitality brands.",
  },
  {
    icon: HeartHandshake,
    title: "Contribution over self",
    body: "Measuring success not only in enterprise, but in livelihoods created and communities strengthened.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="The biography, leadership philosophy and family legacy of Abdulla Jabir — and the timeline of a four-decade journey."
      />
      <PageHero
        image={IMG.jabir}
        objectPosition="center 22%"
        eyebrow="About"
        title="A life of building and belief"
        lead="The journey of a Maldivian entrepreneur and public servant — told through biography, philosophy, legacy and the milestones that shaped a nation's tourism."
        breadcrumb={[{ label: "About" }]}
      />

      {/* Biography */}
      <section id="biography" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="about-biography">
        <div className="lux-container grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">Biography</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-light leading-tight text-sand text-balance">
              An entrepreneur shaped by the sea
            </h2>
            <div className="mt-7 space-y-5 text-base md:text-lg font-light leading-relaxed text-mist">
              <p>
                Abdulla Jabir's story begins, as so many Maldivian stories do, with the
                ocean. From early ventures rooted in a deep familiarity with the islands
                and the tides, he developed the instincts that would define a remarkable
                career in tourism, hospitality and maritime enterprise.
              </p>
              <p>
                Through the 1990s and beyond, he pioneered the development of island
                resorts — landmark properties that today operate under globally recognised
                names including Cinnamon, Robinson Club, NH and Sun Siyam. He was also an
                early force in the country's safari and liveaboard fleet, opening the most
                pristine waters of the Maldives to the world.
              </p>
              <p>
                Today, with J Resort Alidhoo operating in the far north, agriculture
                advancing on Hondaidhoo, and a development pipeline ahead, his focus
                remains where it has always been: on building responsibly, and on
                contributing to the prosperity of his nation.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <img src={IMG.villaWater} alt="J Resort Alidhoo water villas" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="scroll-mt-28 bg-ink-800 py-24 md:py-32" data-testid="about-philosophy">
        <div className="lux-container">
          <SectionHeading
            eyebrow="Leadership Philosophy"
            title="Principles that outlast any single venture"
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PHILOSOPHY.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <div className="h-full rounded-sm border border-sand/10 bg-ink p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-light text-sand">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Family legacy */}
      <section id="legacy" className="scroll-mt-28 relative overflow-hidden py-28 md:py-36" data-testid="about-legacy">
        <img src={IMG.beachPalms} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/88" />
        <div className="relative lux-container max-w-3xl">
          <Reveal>
            <span className="eyebrow">Family Legacy</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-light leading-tight text-sand text-balance">
              A heritage carried forward
            </h2>
            <div className="mt-7 space-y-5 text-base md:text-lg font-light leading-relaxed text-mist">
              <p>
                Family and community lie at the heart of Maldivian life — and at the heart
                of this story. The values of hard work, integrity and service were
                instilled early and have guided every endeavour since.
              </p>
              <p>
                The legacy being built is not measured in assets alone, but in the
                opportunities created for the next generation: the careers begun, the
                students supported, and the communities strengthened across the atolls.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="about-timeline">
        <div className="lux-container">
          <SectionHeading
            eyebrow="The Journey"
            title="Four decades, milestone by milestone"
            align="center"
            className="mx-auto"
          />
          <div className="mt-16">
            <Timeline items={JOURNEY} />
          </div>
        </div>
      </section>
    </>
  );
}
