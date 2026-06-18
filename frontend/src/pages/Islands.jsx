import { Seo } from "@/lib/seo";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import IslandMap from "@/components/islands/IslandMap";
import { ISLANDS, ISLANDS_INTRO } from "@/data/islands";
import IMG from "@/data/images";
import { MapPin } from "lucide-react";

const Group = ({ id, eyebrow, title, list }) =>
  list.length > 0 && (
    <section id={id} className="scroll-mt-28 py-16 md:py-20" data-testid={`islands-${id}`}>
      <div className="lux-container">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((island, i) => (
            <Reveal key={island.id} delay={i * 0.05}>
              <article className="group h-full overflow-hidden rounded-sm border border-sand/10 bg-ink-800">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={island.image} alt={island.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-[0.6rem] uppercase tracking-widest text-gold">
                    {island.status}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-mist">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {island.atoll}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-light text-sand">{island.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{island.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );

export default function Islands() {
  const tourism = ISLANDS.filter((i) => i.category === "tourism");
  const agriculture = ISLANDS.filter((i) => i.category === "agriculture");
  const development = ISLANDS.filter((i) => i.category === "development");

  return (
    <>
      <Seo
        title="Island Holdings"
        description="An interactive map of island holdings across the Maldives — tourism, agriculture and a development pipeline."
      />
      <PageHero
        image={IMG.turquoise}
        eyebrow={ISLANDS_INTRO.eyebrow}
        title={ISLANDS_INTRO.title}
        lead={ISLANDS_INTRO.lead}
        breadcrumb={[{ label: "Island Holdings" }]}
      />

      {/* Interactive map */}
      <section id="map" className="scroll-mt-28 bg-ink py-24 md:py-32" data-testid="islands-map-section">
        <div className="lux-container">
          <SectionHeading
            eyebrow="Interactive Map"
            title="Explore the holdings"
            lead="Filter by category and select any marker to discover the islands across the archipelago."
          />
          <div className="mt-12">
            <IslandMap />
          </div>
        </div>
      </section>

      <div className="bg-ink-800">
        <Group id="tourism" eyebrow="Tourism Islands" title="Resorts & destinations" list={tourism} />
      </div>
      <div className="bg-ink">
        <Group id="agriculture" eyebrow="Agricultural Islands" title="Cultivating food security" list={agriculture} />
      </div>
      <div className="bg-ink-800">
        <Group id="pipeline" eyebrow="Development Pipeline" title="The next chapter" list={development} />
      </div>
    </>
  );
}
