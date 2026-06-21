import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Seo, personSchema } from "@/lib/seo";
import HomeHero from "@/components/home/HomeHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { CTALink } from "@/components/common/Buttons";
import { DIVISIONS } from "@/data/portfolio";
import { PILLARS } from "@/data/philanthropy";
import { TESTIMONIALS } from "@/data/recognition";
import IMG from "@/data/images";

export default function Home() {
  return (
    <>
      <Seo schema={personSchema} />
      <HomeHero />

      {/* Intro */}
      <section className="relative bg-ink py-24 md:py-32" data-testid="home-intro">
        <div className="lux-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <span className="eyebrow">A Maldivian Story</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-light leading-tight text-sand text-balance">
              From the open ocean to the highest courts — a life of building and belief.
            </h2>
            <div className="mt-7 space-y-5 text-base md:text-lg font-light leading-relaxed text-mist">
              <p>
                Abdulla Jabir is among the figures who helped shape modern Maldivian
                tourism. Across four decades, he has transformed remote islands into
                world-class destinations, pioneered the country's safari fleet, and
                advanced agriculture in service of national food security.
              </p>
              <p>
                Alongside enterprise, he has given nearly twenty years to public
                service — in Parliament, in drafting the nation's constitution, and as
                advisor and envoy to its presidents.
              </p>
            </div>
            <div className="mt-9">
              <CTALink to="/about" variant="outline">
                Read the Biography
              </CTALink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src={IMG.jabir}
                  alt="Portrait of Abdulla Jabir"
                  className="h-full w-full object-cover object-[78%_center]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 border border-gold/40 md:block" />
              <div className="glass absolute -bottom-8 right-6 max-w-[220px] rounded-sm p-5">
                <p className="font-serif text-lg italic text-gold">
                  "Enterprise should create lasting value for the nation."
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="relative bg-ink-800 py-24 md:py-32" data-testid="home-portfolio">
        <div className="lux-container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Business Portfolio"
              title="An archipelago of enterprise"
            />
            <CTALink to="/portfolio" variant="outline">
              Explore the Portfolio
            </CTALink>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {DIVISIONS.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.05}>
                <Link
                  to={`/portfolio#${d.id}`}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-sm bg-ink-700"
                  data-testid={`home-division-${d.id}`}
                >
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />
                  <div className="absolute inset-0 flex flex-col justify-end p-7">
                    <span className="text-[0.62rem] uppercase tracking-[0.2em] text-gold">
                      {d.category}
                    </span>
                    <div className="mt-2 flex items-center justify-between">
                      <h3 className="font-serif text-2xl md:text-3xl font-light text-sand">
                        {d.name}
                      </h3>
                      <ArrowUpRight className="h-6 w-6 text-gold opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </div>
                    <p className="mt-3 max-h-0 overflow-hidden text-sm text-mist opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                      {d.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Islands teaser */}
      <section className="relative overflow-hidden py-28 md:py-40" data-testid="home-islands">
        <img src={IMG.aerialSandbank} alt="Aerial view of a Maldivian sandbank" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative lux-container text-center">
          <Reveal>
            <span className="eyebrow">Island Holdings</span>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl md:text-6xl font-light leading-tight text-sand text-balance">
              A portfolio mapped across the atolls
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg font-light text-mist">
              Explore the islands — tourism, agriculture and development — through an
              interactive map of the holdings spanning the Maldivian archipelago.
            </p>
            <div className="mt-9 flex justify-center">
              <CTALink to="/islands" variant="gold">
                Open the Island Map
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vindication teaser */}
      <section className="relative overflow-hidden bg-ink py-24 md:py-32" data-testid="home-vindication">
        <div className="lux-container grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">The Vindication</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl font-light leading-tight text-sand text-balance">
              Resilience, vindicated by the highest court of the land.
            </h2>
            <p className="mt-7 text-base md:text-lg font-light leading-relaxed text-mist">
              A decade-long legal chapter, met not with bitterness but with patience and
              principle — and resolved, conclusively, by the Supreme Court of the
              Maldives. The focus, throughout, remained on contribution over controversy.
            </p>
            <div className="mt-9">
              <CTALink to="/vindication" variant="outline">
                Read the Full Story
              </CTALink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
              <img src={IMG.columns} alt="Classical courthouse columns" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/30 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philanthropy teaser */}
      <section className="bg-ink-800 py-24 md:py-32" data-testid="home-philanthropy">
        <div className="lux-container">
          <SectionHeading
            eyebrow="Philanthropy"
            title="Contribution beyond commerce"
            lead="Business success, rightly understood, is a responsibility — translated into sustained support for the communities that form the foundation of Maldivian life."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <Link
                  to={`/philanthropy#${p.id}`}
                  className="group block h-full rounded-sm border border-sand/10 bg-ink p-8 transition-colors duration-500 hover:border-gold/40"
                >
                  <span className="font-serif text-5xl font-light text-gold/30 transition-colors group-hover:text-gold/60">
                    0{i + 1}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-light text-sand">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{p.lead}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="relative overflow-hidden bg-ink py-24 md:py-32" data-testid="home-testimonial">
        <div className="lux-container max-w-4xl text-center">
          <Reveal>
            <span className="font-serif text-7xl leading-none text-gold/40">"</span>
            <blockquote className="-mt-6 font-serif text-3xl md:text-4xl font-light leading-snug text-sand text-balance">
              {TESTIMONIALS[1].quote}
            </blockquote>
            <div className="mt-8">
              <p className="text-sm uppercase tracking-[0.18em] text-gold">{TESTIMONIALS[1].name}</p>
              <p className="text-sm text-mist">{TESTIMONIALS[1].role}</p>
            </div>
            <div className="mt-8 flex justify-center">
              <CTALink to="/recognition" variant="ghost">
                See Recognition & Testimonials
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative overflow-hidden py-28 md:py-36" data-testid="home-contact-cta">
        <img src={IMG.darkWater} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="relative lux-container text-center">
          <Reveal>
            <span className="eyebrow">Get in Touch</span>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl md:text-6xl font-light leading-tight text-sand text-balance">
              For inquiries, media and partnerships
            </h2>
            <div className="mt-9 flex justify-center">
              <CTALink to="/contact" variant="gold">
                Contact the Office
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
