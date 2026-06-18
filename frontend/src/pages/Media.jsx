import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import Gallery from "@/components/media/Gallery";
import VideoGrid from "@/components/media/VideoGrid";
import { MEDIA_INTRO, NEWS } from "@/data/media";
import IMG from "@/data/images";
import { Download, ArrowUpRight, FileText, Image as ImageIcon, Film } from "lucide-react";

const PRESS_KIT = "/press-kit/abdulla-jabir-press-kit.txt";

export default function Media() {
  return (
    <>
      <Seo
        title="Media Center"
        description="Press releases, news, photo gallery, video library and downloadable press kit for Abdulla Jabir."
      />
      <PageHero
        image={IMG.oceanWaves}
        eyebrow={MEDIA_INTRO.eyebrow}
        title={MEDIA_INTRO.title}
        lead={MEDIA_INTRO.lead}
        breadcrumb={[{ label: "Media Center" }]}
      />

      {/* News */}
      <section id="news" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="media-news">
        <div className="lux-container">
          <SectionHeading eyebrow="Press & News" title="Latest statements" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {NEWS.map((n, i) => (
              <Reveal key={n.id} delay={i * 0.06}>
                <article className="group flex h-full flex-col rounded-sm border border-sand/10 bg-ink-800 p-7 transition-colors hover:border-gold/40" data-testid={`news-${n.id}`}>
                  <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-widest text-gold">
                    <span>{n.source}</span>
                    <span className="text-mist">{n.date}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-light leading-snug text-sand">{n.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{n.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-sand/70 transition-colors group-hover:text-gold">
                    Read more <ArrowUpRight className="h-4 w-4" />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="scroll-mt-28 bg-ink-800 py-24 md:py-32" data-testid="media-gallery">
        <div className="lux-container">
          <SectionHeading eyebrow="Photo Gallery" title="A visual journey" lead="Browse by category and select any image to view it full-size." />
          <div className="mt-12">
            <Gallery />
          </div>
        </div>
      </section>

      {/* Video */}
      <section id="video" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="media-video">
        <div className="lux-container">
          <SectionHeading eyebrow="Video Library" title="In motion" lead="Showreels, property films and conversations. Production footage replaces these placeholders." />
          <div className="mt-12">
            <VideoGrid />
          </div>
        </div>
      </section>

      {/* Press Kit */}
      <section id="presskit" className="scroll-mt-28 relative overflow-hidden py-28 md:py-36" data-testid="media-presskit">
        <img src={IMG.darkWater} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/88" />
        <div className="relative lux-container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow">Press Kit</span>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl font-light leading-tight text-sand text-balance">
                Everything the media needs, in one place
              </h2>
              <p className="mt-6 text-base md:text-lg font-light leading-relaxed text-mist">
                Biography, fact sheet, key milestones and approved messaging — prepared for
                journalists and partners. High-resolution photography is available on request.
              </p>
              <div className="mt-9">
                <a
                  href={PRESS_KIT}
                  download
                  data-testid="download-press-kit"
                  className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-xs md:text-sm uppercase tracking-[0.18em] font-medium text-ink transition-all duration-300 hover:bg-gold-soft"
                >
                  <Download className="h-4 w-4" />
                  Download Press Kit
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { icon: FileText, label: "Biography & Fact Sheet" },
                  { icon: ImageIcon, label: "Photography (on request)" },
                  { icon: Film, label: "B-Roll (on request)" },
                ].map((c) => (
                  <div key={c.label} className="rounded-sm border border-sand/10 bg-ink-800/80 p-6 text-center backdrop-blur-sm">
                    <c.icon className="mx-auto h-8 w-8 text-gold" />
                    <p className="mt-4 text-sm text-sand">{c.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
