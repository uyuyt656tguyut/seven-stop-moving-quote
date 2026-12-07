import { createFileRoute } from "@tanstack/react-router";
import { Award, Eye, HeartHandshake, Target } from "lucide-react";
import { IMAGES } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { Eyebrow, Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/Cards";

export const Route = createFileRoute("/ueber-uns")({
  head: () => ({
    meta: [
      { title: "Über uns – [Firmenname]" },
      { name: "description", content: "Lernen Sie unser Umzugsteam kennen: Erfahrung, Vision und Werte." },
      { property: "og:title", content: "Über uns – [Firmenname]" },
      { property: "og:description", content: "Erfahrung, Vision und Werte unseres Umzugsteams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const TEAM = [
  { name: "Ahmad N.", role: "Geschäftsführer", img: IMAGES.team },
  { name: "Lena M.", role: "Kundenberatung", img: IMAGES.couple },
  { name: "Jonas B.", role: "Teamleiter Umzug", img: IMAGES.hero },
  { name: "Kemal S.", role: "Logistik & Fuhrpark", img: IMAGES.truck },
];

function About() {
  return (
    <>
      <PageHero eyebrow="Über uns" title="Menschen, die Umzüge leicht machen" text="Seit über zehn Jahren begleiten wir Familien, Singles und Unternehmen in ein neues Kapitel." image={IMAGES.team} />
      <section className="mx-auto grid max-w-[1380px] gap-6 px-6 py-16 md:grid-cols-2">
        {[{ icon: Eye, t: "Unsere Vision", x: "Jeder Umzug soll sich wie ein Neuanfang anfühlen – nicht wie eine Belastung." }, { icon: Target, t: "Unsere Mission", x: "Wir verbinden Sorgfalt, Pünktlichkeit und faire Preise zu einem Service, dem Sie vertrauen können." }].map((c, i) => (
          <Reveal key={c.t} delay={i * 120}><div className="h-full rounded-3xl bg-card p-10"><c.icon className="h-10 w-10 stroke-[1.4]" /><h2 className="mt-6 text-2xl font-semibold">{c.t}</h2><p className="mt-3 text-lg text-muted-foreground">{c.x}</p></div></Reveal>
        ))}
      </section>
      <section className="mx-auto grid max-w-[1380px] items-center gap-12 px-6 py-16 lg:grid-cols-2">
        <Reveal><Eyebrow>Unsere Erfahrung</Eyebrow><h2 className="text-4xl font-medium tracking-tight md:text-5xl">Über 1.200 Umzüge – und jeder einzelne zählt</h2><p className="mt-6 text-lg text-muted-foreground">Ob Ein-Zimmer-Wohnung oder kompletter Firmensitz: Unser Team kennt die Herausforderungen jedes Umzugs und findet für jede Situation die passende Lösung.</p></Reveal>
        <Reveal delay={150}><img src={IMAGES.boxes} alt="" loading="lazy" className="h-[420px] w-full rounded-3xl object-cover" /></Reveal>
      </section>
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-[1380px] px-6">
          <Reveal><Eyebrow>Warum wir</Eyebrow><h2 className="text-4xl font-medium tracking-tight md:text-5xl">Warum Kunden uns wählen</h2></Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[{ icon: Award, t: "Qualität", x: "Geschultes Personal und hochwertiges Material." }, { icon: HeartHandshake, t: "Persönlich", x: "Eine feste Ansprechperson für Ihr gesamtes Projekt." }, { icon: Target, t: "Alles aus einer Hand", x: "Umzug, Reinigung, Entrümpelung und Malerarbeiten." }].map((c, i) => (
              <Reveal key={c.t} delay={i * 100}><div className="h-full rounded-3xl bg-card p-8 transition hover:-translate-y-1 hover:shadow-xl"><c.icon className="h-9 w-9 stroke-[1.4]" /><h3 className="mt-5 text-xl font-semibold">{c.t}</h3><p className="mt-2 text-muted-foreground">{c.x}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1380px] px-6 py-20">
        <Reveal><Eyebrow>Team</Eyebrow><h2 className="text-4xl font-medium tracking-tight md:text-5xl">Unser Team</h2></Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => <Reveal key={m.name} delay={i * 100}><div className="overflow-hidden rounded-3xl bg-card"><img src={m.img} alt={m.name} loading="lazy" className="h-72 w-full object-cover" /><div className="p-6"><p className="text-lg font-semibold">{m.name}</p><p className="text-muted-foreground">{m.role}</p></div></div></Reveal>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
