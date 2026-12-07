import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { SERVICE_OPTIONS } from "@/lib/forms";
import { Eyebrow, Reveal } from "@/components/site/Reveal";
import { QuoteForm } from "@/components/site/QuoteForm";

const MAP: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  privatumzuege: "Privatumzug", fernumzuege: "Fernumzug", firmenumzuege: "Firmenumzug",
  "verpackung-auspackservice": "Verpackung & Auspackservice", reinigung: "Reinigung", entruempelung: "Entrümpelung", malerarbeiten: "Malerarbeiten",
};

export const Route = createFileRoute("/leistungen/$slug")({
  loader: ({ params }) => {
    const s = SERVICES.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} – [Firmenname]` },
          { name: "description", content: loaderData.short },
          { property: "og:title", content: `${loaderData.title} – [Firmenname]` },
          { property: "og:description", content: loaderData.short },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Leistung – [Firmenname]" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => <div className="px-6 pt-44 pb-24 text-center"><h1 className="text-3xl font-semibold">Leistung nicht gefunden</h1><Link to="/leistungen" className="mt-6 inline-block underline">Zu allen Leistungen</Link></div>,
  errorComponent: () => <div className="px-6 pt-44 pb-24 text-center">Seite konnte nicht geladen werden.</div>,
  component: Detail,
});

function Detail() {
  const s = Route.useLoaderData();
  return (
    <>
      <section className="mx-auto grid max-w-[1380px] items-center gap-12 px-6 pt-36 pb-16 lg:grid-cols-2 md:pt-44">
        <Reveal>
          <Link to="/leistungen" className="text-sm font-medium text-muted-foreground hover:text-foreground">← Alle Leistungen</Link>
          <h1 className="mt-4 text-5xl leading-[1.08] font-medium tracking-tight md:text-6xl">{s.title}</h1>
          <p className="mt-6 text-lg text-muted-foreground">{s.text}</p>
          <ul className="mt-8 space-y-3">{s.points.map((p) => <li key={p} className="flex items-center gap-3 font-medium"><span className="grid h-7 w-7 place-items-center rounded-full bg-primary"><Check className="h-4 w-4" /></span>{p}</li>)}</ul>
          <a href="#angebot" className="mt-10 inline-block rounded-xl bg-primary px-6 py-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg">Angebot anfordern</a>
        </Reveal>
        <img src={s.image} alt={s.title} fetchPriority="high" className="h-[460px] w-full rounded-3xl object-cover" />
      </section>
      <section id="angebot" className="scroll-mt-28 bg-secondary/60 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10 text-center"><Eyebrow>Kostenloses Angebot</Eyebrow><h2 className="text-4xl font-medium tracking-tight">Angebot für {s.title}</h2></div>
          <QuoteForm key={s.slug} {...(MAP[s.slug] ? { defaultService: MAP[s.slug] } : {})} />
        </div>
      </section>
    </>
  );
}
