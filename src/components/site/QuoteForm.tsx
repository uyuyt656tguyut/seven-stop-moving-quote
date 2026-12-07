import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { APARTMENT_TYPES, SERVICE_OPTIONS, quoteSchema } from "@/lib/forms";
import { submitQuote } from "@/lib/forms.functions";
import { cn } from "@/lib/utils";

export const inputCls = "w-full rounded-xl border border-input bg-card px-4 py-3 text-[15px] outline-hidden transition focus:border-ring focus:ring-3 focus:ring-ring/30";

export function Field({ label, error, children, className }: { label: string; error?: string | undefined; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>}
    </label>
  );
}

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const send = useServerFn(submitQuote);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [services, setServices] = useState<string[]>(defaultService ? [defaultService] : []);
  const m = useMutation({ mutationFn: send });
  const today = new Date().toISOString().slice(0, 10);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (m.isPending) return;
    const fd = new FormData(e.currentTarget);
    const raw = { ...Object.fromEntries(fd.entries()), services };
    const parsed = quoteSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = String(i.path[0]); errs[k] ??= i.message; }
      setErrors(errs);
      return;
    }
    if (parsed.data.moving_date < today) { setErrors({ moving_date: "Datum darf nicht in der Vergangenheit liegen" }); return; }
    setErrors({});
    m.mutate({ data: parsed.data });
  }

  if (m.data?.ok) {
    return (
      <div className="rounded-3xl bg-card p-10 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
        <h3 className="mt-4 text-2xl font-semibold">Vielen Dank für Ihre Anfrage!</h3>
        <p className="mt-2 text-muted-foreground">Wir haben Ihre Angaben erhalten und melden uns in Kürze mit einem kostenlosen Angebot.</p>
        <button onClick={() => { m.reset(); setServices([]); }} className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold">Neue Anfrage</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-3xl bg-card p-6 shadow-sm md:grid-cols-2 md:p-10">
      <Field label="Vollständiger Name *" error={errors["full_name"]}><input name="full_name" className={inputCls} autoComplete="name" /></Field>
      <Field label="Telefonnummer *" error={errors["phone"]}><input name="phone" type="tel" className={inputCls} autoComplete="tel" /></Field>
      <Field label="E-Mail-Adresse *" error={errors["email"]} className="md:col-span-2"><input name="email" type="email" className={inputCls} autoComplete="email" /></Field>
      <Field label="Auszugsadresse *" error={errors["from_address"]}><input name="from_address" className={inputCls} placeholder="Straße, PLZ, Ort" /></Field>
      <Field label="Einzugsadresse *" error={errors["to_address"]}><input name="to_address" className={inputCls} placeholder="Straße, PLZ, Ort" /></Field>
      <Field label="Wohnungstyp *" error={errors["apartment_type"]}>
        <select name="apartment_type" defaultValue="" className={inputCls}><option value="" disabled>Bitte wählen</option>{APARTMENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
      </Field>
      <Field label="Wohnfläche (m²) *" error={errors["living_area"]}><input name="living_area" type="number" min={5} className={inputCls} /></Field>
      <Field label="Etage *" error={errors["floor"]}><input name="floor" type="number" min={-2} defaultValue={0} className={inputCls} /></Field>
      <Field label="Aufzug vorhanden? *" error={errors["has_elevator"]}>
        <select name="has_elevator" defaultValue="" className={inputCls}><option value="" disabled>Bitte wählen</option><option value="ja">Ja</option><option value="nein">Nein</option></select>
      </Field>
      <Field label="Umzugsdatum *" error={errors["moving_date"]} className="md:col-span-2"><input name="moving_date" type="date" min={today} className={inputCls} /></Field>
      <fieldset className="md:col-span-2">
        <legend className="mb-2 text-sm font-semibold">Gewünschte Leistungen *</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((s) => {
            const on = services.includes(s);
            return <button type="button" key={s} aria-pressed={on} onClick={() => setServices(on ? services.filter((x) => x !== s) : [...services, s])}
              className={cn("rounded-full border px-4 py-2 text-sm font-medium transition", on ? "border-primary bg-primary" : "border-input bg-background hover:border-primary")}>{s}</button>;
          })}
        </div>
        {errors["services"] && <span className="mt-1 block text-xs font-medium text-destructive">{errors["services"]}</span>}
      </fieldset>
      <Field label="Weitere Details" className="md:col-span-2"><textarea name="details" rows={4} maxLength={2000} className={inputCls} placeholder="z. B. sperrige Möbel, Klavier, Halteverbotszone …" /></Field>
      {(m.isError || m.data?.ok === false) && <p className="rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive md:col-span-2">Leider ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns an.</p>}
      <button disabled={m.isPending} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 md:col-span-2 md:justify-self-start">
        {m.isPending && <Loader2 className="h-4 w-4 animate-spin" />}{m.isPending ? "Wird gesendet …" : "Kostenloses Angebot anfordern"}
      </button>
    </form>
  );
}
