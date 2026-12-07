import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { Reveal } from "./Reveal";

export function ServiceCard({ s }: { s: (typeof SERVICES)[number] }) {
  return (
    <Link to="/leistungen/$slug" params={{ slug: s.slug }} className="group block h-full overflow-hidden rounded-3xl bg-card transition hover:-translate-y-1 hover:shadow-xl">
      <div className="overflow-hidden"><img src={s.image} alt={s.title} loading="lazy" className="h-60 w-full object-cover transition duration-700 group-hover:scale-105" /></div>
      <div className="p-7">
        <h3 className="text-xl font-semibold">{s.title}</h3>
        <p className="mt-2 text-muted-foreground">{s.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold">Mehr erfahren <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-[1380px] px-6 py-20">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-primary p-10 md:flex-row md:items-center md:p-14">
          <div><h2 className="text-3xl font-medium tracking-tight md:text-4xl">Bereit für Ihren stressfreien Umzug?</h2><p className="mt-3 text-lg">Unverbindlich anfragen – kostenlos und schnell.</p></div>
          <Link to="/kontakt" hash="angebot" className="rounded-xl bg-dark px-7 py-4 font-semibold text-dark-foreground transition hover:-translate-y-0.5">Kostenloses Angebot</Link>
        </div>
      </Reveal>
    </section>
  );
}
