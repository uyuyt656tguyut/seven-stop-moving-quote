import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUp, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { COMPANY, SERVICES } from "@/lib/site";

const NAV = [
  { to: "/", label: "Startseite" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/leistungen", label: "Leistungen" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-dark text-sm font-extrabold text-primary">FN</span>
      <span className="text-base font-extrabold tracking-wide uppercase">{COMPANY.name}</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between rounded-2xl bg-secondary/85 px-5 py-3 shadow-[0_10px_40px_-20px_oklch(0.3_0.02_60/0.35)] backdrop-blur-md">
        <Logo />
        <nav className="hidden items-center gap-10 md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="relative py-1 text-[15px] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 data-[status=active]:after:scale-x-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/kontakt" hash="angebot" className="hidden rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 hover:shadow-lg md:inline-block">Jetzt anfragen</Link>
        <button aria-label={open ? "Menü schließen" : "Menü öffnen"} className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="mx-auto mt-2 max-w-[1380px] rounded-2xl bg-card p-4 shadow-xl md:hidden">
          {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-semibold hover:bg-muted">{n.label}</Link>)}
          <Link to="/kontakt" hash="angebot" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-primary px-3 py-3 text-center font-semibold">Jetzt anfragen</Link>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-dark text-dark-foreground">
      <div className="mx-auto grid max-w-[1380px] gap-12 px-6 py-16 md:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold uppercase">{COMPANY.name}</p>
          <p className="mt-4 text-sm leading-relaxed text-dark-foreground/70">Ihr Partner für stressfreie Umzüge, Reinigung, Entrümpelung und Malerarbeiten.</p>
        </div>
        <div>
          <p className="font-semibold">Navigation</p>
          <ul className="mt-4 space-y-2 text-sm text-dark-foreground/70">{NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <p className="font-semibold">Leistungen</p>
          <ul className="mt-4 space-y-2 text-sm text-dark-foreground/70">{SERVICES.map((s) => <li key={s.slug}><Link to="/leistungen/$slug" params={{ slug: s.slug }} className="hover:text-primary">{s.title}</Link></li>)}</ul>
        </div>
        <div className="space-y-3 text-sm text-dark-foreground/70">
          <p className="font-semibold text-dark-foreground">Kontakt</p>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" />{COMPANY.address}</p>
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="flex gap-2 hover:text-primary"><Phone className="h-4 w-4 text-primary" />{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`} className="flex gap-2 hover:text-primary"><Mail className="h-4 w-4 text-primary" />{COMPANY.email}</a>
        </div>
      </div>
      <div className="border-t border-dark-foreground/10 py-6 text-center text-xs text-dark-foreground/50">© {new Date().getFullYear()} {COMPANY.name}. Alle Rechte vorbehalten.</div>
    </footer>
  );
}

export function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      {show && <button aria-label="Nach oben" onClick={() => window.scrollTo({ top: 0 })} className="grid h-11 w-11 place-items-center rounded-full bg-dark text-dark-foreground shadow-lg transition hover:-translate-y-0.5"><ArrowUp className="h-5 w-5" /></button>}
      <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl bg-card py-2 pr-2 pl-4 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5">
        Jetzt anfragen <span className="grid h-8 w-8 place-items-center rounded-full bg-whatsapp text-card"><MessageCircle className="h-4 w-4" /></span>
      </a>
    </div>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="mx-auto grid max-w-[1380px] items-center gap-10 px-6 pt-36 pb-16 md:grid-cols-2 md:pt-44">
      <div>
        <p className="mb-4 text-sm font-medium">{eyebrow}</p>
        <h1 className="text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-lg text-lg font-semibold text-muted-foreground">{text}</p>
      </div>
      <img src={image} alt="" className="h-80 w-full rounded-3xl object-cover md:h-[420px]" fetchPriority="high" />
    </section>
  );
}
