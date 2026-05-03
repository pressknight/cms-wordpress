import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { useCollection } from "@/lib/cms";

interface Testimonial {
  id: string;
  client_name: string;
  company: string | null;
  role: string | null;
  review: string;
  image_url: string | null;
}

export function Testimonials() {
  const { data } = useCollection<Testimonial>("testimonials");
  const quotes = data ?? [];
  const total = quotes.length;
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => total ? (i + dir + total) % total : 0),
    [total],
  );

  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || total < 2) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [paused, go, total]);

  useEffect(() => {
    if (index >= total && total > 0) setIndex(0);
  }, [index, total]);

  if (!total) return null;
  const q = quotes[index] ?? quotes[0];
  const subtitle = [q.role, q.company].filter(Boolean).join(", ");

  return (
    <section className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.62_0.24_258/0.10),transparent_70%)] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by founders &"
          highlight="forward-thinking teams"
        />

        <div
          className="relative mx-auto mt-20 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center"
              >
                <Quote className="h-8 w-8 text-primary/70" />
                <p className="mt-8 font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                  “{q.review}”
                </p>
                <div className="mt-10 flex items-center gap-3">
                  {q.image_url ? (
                    <img src={q.image_url} alt={`Portrait of ${q.client_name}, client testimonial for Ai PressKnight`} loading="lazy" width={44} height={44} className="h-11 w-11 rounded-full object-cover shadow-glow-sm" />
                  ) : (
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-glow-sm">
                      {q.client_name.charAt(0)}
                    </div>
                  )}
                  <div className="text-left">
                    <div className="text-sm font-semibold">{q.client_name}</div>
                    <div className="text-xs text-muted-foreground">{subtitle}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {total > 1 && (
            <div className="mt-12 flex items-center justify-center gap-6">
              <button
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {quotes.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className="group relative h-1.5 overflow-hidden rounded-full transition-all"
                    style={{ width: i === index ? 32 : 12 }}
                  >
                    <span
                      className={`absolute inset-0 rounded-full transition-colors ${
                        i === index ? "bg-primary" : "bg-border group-hover:bg-muted-foreground/60"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-border/60 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
