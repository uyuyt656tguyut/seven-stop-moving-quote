import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeEuro, Clock, ShieldCheck, Users } from "lucide-react";
import { IMAGES, SERVICES } from "@/lib/site";
import { Eyebrow, Reveal } from "@/components/site/Reveal";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Counter, Testimonials } from "@/components/site/Widgets";
import { CtaBand, ServiceCard } from "@/components/site/Cards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "[Firmenname] – Stressfrei umziehen beginnt hier" },
      { name: "description", content: "Professionelle Umzüge, Reinigung, Entrümpelung und Malerarbeiten. Jetzt kostenloses Angebot anfordern." },
      { property: "og:title", content: "[Firmenname] – Stressfrei umziehen beginnt hier" },
      { property: "og:description", content: "Professionelle Umzüge, Reinigung und Malerarbeiten – schnell, zuverlässig, individuell." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  { icon: BadgeEuro, title: "Faire Festpreise", text: "Transparente Angebote ohne versteckte Kosten." },
  { icon: ShieldCheck, title: "Versichert & sicher", text: "Ihr Eigentum ist während des gesamten Umzugs geschützt." },
  { icon: Clock, title: "Pünktlich", text: "Wir halten Termine – vom Ladebeginn bis zur Übergabe." },
  { icon: Users, title: "Erfahrenes Team", text: "Geschulte Mitarbeiter mit Sorgfalt und Freundlichkeit." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[460px] w-[460px] rounded-full border border-dashed border-foreground/30" />
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-6 pt-36 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pt-28">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="mb-6 text-sm font-medium">Ihre Umzugsfirma in Ihrer Region & Umgebung</p>
            <h1 className="text-5xl leading-[1.08] font-medium tracking-tight md:text-7xl">Stressfrei umziehen beginnt hier</h1>
            <p className="mt-8 max-w-md text-lg leading-snug font-bold text-muted-foreground md:text-xl">Professionelle Umzüge, Reinigung und Malerarbeiten – schnell, zuverlässig und individuell auf Ihre Bedürfnisse abgestimmt.</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link to="/kontakt" hash="angebot" className="rounded-xl bg-primary px-6 py-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg">Kostenloses Angebot</Link>
              <Link to="/leistungen" className="group inline-flex items-center gap-2 font-semibold"><span className="border-b-2 border-foreground">Unsere Leistungen</span><ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></Link>
            </div>
          </div>
          <div className="grid h-[560px] grid-cols-2 gap-5 overflow-hidden lg:h-[760px]">
            <div className="flex flex-col gap-5 pt-16">
              <img src={IMAGES.boxes} alt="Umzugskartons im Wohnzimmer" fetchPriority="high" className="h-[60%] w-full rounded-3xl object-cover" />
              <img src={IMAGES.couple} alt="Paar beim Auspacken" fetchPriority="high" className="h-[40%] w-full rounded-3xl object-cover" />
            </div>
            <div className="flex flex-col gap-5">
              <img src={IMAGES.hero} alt="Umzugshelfer tragen Kartons" fetchPriority="high" className="h-[50%] w-full rounded-3xl object-cover" />
              <img src={IMAGES.truck} alt="Umzugswagen" fetchPriority="high" className="h-[50%] w-full rounded-3xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-6 py-20">
        <Reveal><Eyebrow>Ihre Vorteile</Eyebrow><h2 className="max-w-2xl text-4xl font-medium tracking-tight md:text-5xl">Zuverlässige Umzüge mit Herz und Verstand</h2></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="h-full rounded-3xl bg-card p-8 transition hover:-translate-y-1 hover:shadow-xl">
                <f.icon className="h-10 w-10 stroke-[1.4]" />
                <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-muted-foreground">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-[1380px] px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div><Eyebrow>Leistungen</Eyebrow><h2 className="max-w-xl text-4xl font-medium tracking-tight md:text-5xl">Alles rund um Ihren Umzug</h2></div>
            <Link to="/leistungen" className="group inline-flex items-center gap-2 font-semibold"><span className="border-b-2 border-foreground">Alle Leistungen</span><ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></Link>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((s, i) => <Reveal key={s.slug} delay={(i % 3) * 100}><ServiceCard s={s} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <Reveal><img src={IMAGES.team} alt="Unser Team" loading="lazy" className="h-[480px] w-full rounded-3xl object-cover" /></Reveal>
        <Reveal delay={150}>
          <Eyebrow>Über uns</Eyebrow>
          <h2 className="text-4xl font-medium tracking-tight md:text-5xl">Ihr Umzug ist bei uns in guten Händen</h2>
          <p className="mt-6 text-lg text-muted-foreground">Wir sind ein familiengeführtes Umzugsunternehmen mit einem klaren Anspruch: Umziehen soll sich leicht anfühlen. Mit Erfahrung, Sorgfalt und persönlicher Betreuung begleiten wir Sie vom ersten Gespräch bis zum letzten Karton.</p>
          <Link to="/ueber-uns" className="mt-8 inline-block rounded-xl bg-primary px-6 py-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg">Mehr über uns</Link>
        </Reveal>
      </section>

      <section className="bg-dark py-20 text-dark-foreground">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[[1200, "+", "Erfolgreiche Umzüge"], [10, "+", "Jahre Erfahrung"], [98, "%", "Zufriedene Kunden"], [25, "", "Mitarbeiter"]].map(([n, suf, l]) => (
            <div key={String(l)}><p className="text-5xl font-semibold text-primary md:text-6xl"><Counter to={Number(n)} suffix={String(suf)} /></p><p className="mt-2 text-dark-foreground/70">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] gap-12 px-6 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Reveal><Eyebrow>Kundenstimmen</Eyebrow><h2 className="text-4xl font-medium tracking-tight md:text-5xl">Das sagen unsere Kunden</h2><p className="mt-6 text-lg text-muted-foreground">Echte Erfahrungen von Menschen, die mit uns umgezogen sind.</p></Reveal>
        <Reveal delay={150}><Testimonials /></Reveal>
      </section>

      <section id="angebot" className="scroll-mt-28 bg-secondary/60 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="mb-10 text-center"><Eyebrow>Kostenloses Angebot</Eyebrow><h2 className="text-4xl font-medium tracking-tight md:text-5xl">Jetzt Umzug anfragen</h2><p className="mt-4 text-lg text-muted-foreground">Füllen Sie das Formular aus – wir melden uns innerhalb von 24 Stunden.</p></Reveal>
          <QuoteForm />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

