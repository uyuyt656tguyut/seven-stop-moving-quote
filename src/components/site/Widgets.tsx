import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site";

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return; io.disconnect();
      const start = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - start) / 1600); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString("de-DE")}{suffix}</span>;
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [playing]);
  const t = TESTIMONIALS[i] ?? TESTIMONIALS[0]!;
  const go = (d: number) => setI((x) => (x + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <div className="rounded-3xl bg-card p-8 md:p-12">
      <Quote className="h-10 w-10 text-primary" />
      <div key={i} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="mt-6 flex gap-1 text-primary">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-5 w-5 fill-current" />)}</div>
        <p className="mt-4 text-xl leading-relaxed font-medium md:text-2xl">„{t.text}“</p>
        <p className="mt-6 font-semibold">{t.name} <span className="font-normal text-muted-foreground">· {t.place}</span></p>
      </div>
      <div className="mt-8 flex items-center gap-2">
        <button aria-label="Vorherige Bewertung" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-input hover:bg-primary"><ChevronLeft className="h-5 w-5" /></button>
        <button aria-label="Nächste Bewertung" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-input hover:bg-primary"><ChevronRight className="h-5 w-5" /></button>
        <button aria-label={playing ? "Automatischen Wechsel stoppen" : "Automatischen Wechsel starten"} onClick={() => setPlaying(!playing)} className="grid h-11 w-11 place-items-center rounded-full border border-input hover:bg-primary">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
        <div className="ml-auto flex gap-1.5">{TESTIMONIALS.map((_, k) => <span key={k} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-primary" : "w-2 bg-border"}`} />)}</div>
      </div>
    </div>
  );
}
