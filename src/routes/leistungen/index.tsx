import { createFileRoute } from "@tanstack/react-router";
import { IMAGES, SERVICES } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand, ServiceCard } from "@/components/site/Cards";

export const Route = createFileRoute("/leistungen/")({
  head: () => ({
    meta: [
      { title: "Leistungen – [Firmenname]" },
      { name: "description", content: "Privatumzüge, Fernumzüge, Firmenumzüge, Verpackung, Reinigung, Entrümpelung und Malerarbeiten." },
      { property: "og:title", content: "Leistungen – [Firmenname]" },
      { property: "og:description", content: "Alle Umzugsleistungen aus einer Hand." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Leistungen" title="Alles für Ihren Umzug aus einer Hand" text="Wählen Sie die Leistungen, die Sie brauchen – wir kümmern uns um den Rest." image={IMAGES.truck} />
      <section className="mx-auto grid max-w-[1380px] gap-6 px-6 pb-16 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => <Reveal key={s.slug} delay={(i % 3) * 100}><ServiceCard s={s} /></Reveal>)}
      </section>
      <CtaBand />
    </>
  );
}
