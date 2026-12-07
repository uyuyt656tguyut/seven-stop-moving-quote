import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { COMPANY } from "@/lib/site";
import { contactSchema } from "@/lib/forms";
import { submitContact } from "@/lib/forms.functions";
import { Eyebrow, Reveal } from "@/components/site/Reveal";
import { Field, QuoteForm, inputCls } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt – [Firmenname]" },
      { name: "description", content: "Kontaktieren Sie uns oder fordern Sie ein kostenloses Umzugsangebot an." },
      { property: "og:title", content: "Kontakt – [Firmenname]" },
      { property: "og:description", content: "Kostenloses Umzugsangebot anfordern." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({
    mutationFn: send,
    onSuccess: (r) => (r.ok ? toast.success("Nachricht gesendet – wir melden uns bald!") : toast.error("Senden fehlgeschlagen. Bitte erneut versuchen.")),
    onError: () => toast.error("Senden fehlgeschlagen. Bitte erneut versuchen."),
  });
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (m.isPending) return;
    const form = e.currentTarget;
    const raw = Object.fromEntries([...new FormData(form).entries()].filter(([, v]) => v !== ""));
    const p = contactSchema.safeParse(raw);
    if (!p.success) { const er: Record<string, string> = {}; for (const i of p.error.issues) er[String(i.path[0])] ??= i.message; setErrors(er); return; }
    setErrors({});
    m.mutate({ data: p.data }, { onSuccess: (r) => { if (r.ok) form.reset(); } });
  }
  const info = [
    { icon: Phone, l: "Telefon", v: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
    { icon: Mail, l: "E-Mail", v: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: MapPin, l: "Adresse", v: COMPANY.address },
  ];
  return (
    <>
      <section className="mx-auto max-w-[1380px] px-6 pt-36 pb-12 md:pt-44">
        <p className="mb-4 text-sm font-medium">Kontakt</p>
        <h1 className="max-w-3xl text-5xl leading-[1.08] font-medium tracking-tight md:text-6xl">Wir sind für Sie da</h1>
      </section>
      <section className="mx-auto grid max-w-[1380px] gap-8 px-6 pb-16 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-4">
          {info.map((i) => (
            <div key={i.l} className="flex items-center gap-4 rounded-2xl bg-card p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary"><i.icon className="h-5 w-5" /></span>
              <div className="min-w-0"><p className="text-sm text-muted-foreground">{i.l}</p>{i.href ? <a href={i.href} className="font-semibold hover:underline">{i.v}</a> : <p className="font-semibold">{i.v}</p>}</div>
            </div>
          ))}
          <div className="rounded-2xl bg-card p-5">
            <p className="flex items-center gap-2 font-semibold"><Clock className="h-5 w-5" />Öffnungszeiten</p>
            <dl className="mt-3 space-y-1.5 text-sm">{COMPANY.hours.map(([d, h]) => <div key={d} className="flex justify-between"><dt className="text-muted-foreground">{d}</dt><dd className="font-medium">{h}</dd></div>)}</dl>
          </div>
          <iframe title="Standort" className="h-64 w-full rounded-2xl border-0" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(COMPANY.address)}&output=embed`} />
        </Reveal>
        <Reveal delay={150}>
          <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl bg-card p-6 md:grid-cols-2 md:p-10">
            <h2 className="text-2xl font-semibold md:col-span-2">Nachricht senden</h2>
            <Field label="Name *" error={errors["name"]}><input name="name" className={inputCls} /></Field>
            <Field label="E-Mail *" error={errors["email"]}><input name="email" type="email" className={inputCls} /></Field>
            <Field label="Telefon"><input name="phone" type="tel" className={inputCls} /></Field>
            <Field label="Betreff"><input name="subject" className={inputCls} /></Field>
            <Field label="Nachricht *" error={errors["message"]} className="md:col-span-2"><textarea name="message" rows={6} className={inputCls} /></Field>
            <button disabled={m.isPending} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 font-semibold transition hover:-translate-y-0.5 disabled:opacity-60 md:justify-self-start">{m.isPending && <Loader2 className="h-4 w-4 animate-spin" />}{m.isPending ? "Wird gesendet …" : "Nachricht senden"}</button>
          </form>
        </Reveal>
      </section>
      <section id="angebot" className="scroll-mt-28 bg-secondary/60 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10 text-center"><Eyebrow>Kostenloses Angebot</Eyebrow><h2 className="text-4xl font-medium tracking-tight md:text-5xl">Umzug anfragen</h2></div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
