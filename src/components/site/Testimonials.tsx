import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SectionHeading } from "./SectionHeading";

const quotes = [
  {
    text: "Ai PressKnight delivered the most polished website I've ever shipped. Conversions doubled in the first month.",
    name: "Sara Lindqvist",
    role: "CEO, Lumen Analytics",
  },
  {
    text: "The level of craft and attention to detail is unmatched. Every interaction feels intentional and premium.",
    name: "Marcus Chen",
    role: "Founder, Helio Platform",
  },
  {
    text: "From strategy to launch, they made the entire process effortless. A true creative partner — not just a vendor.",
    name: "Priya Raman",
    role: "CMO, Northwave",
  },
  {
    text: "Stunning execution, calm communication, and zero surprises. We'd hire them again tomorrow.",
    name: "Daniel Okafor",
    role: "Head of Product, Quanta",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = quotes.length;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total),
    [total],
  );

  // Auto-advance every 6s, pause on hover via CSS-controlled state
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [paused, go]);

  const q = quotes[index];

  return (
    <section className="relative py-28 sm:py-36">
      {/* Soft ambient backdrop */}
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
          {/* Slide */}
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center"
              >
                <Quote className="h-8 w-8 text-primary/70" />
                <p className="mt-8 font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                  “{q.text}”
                </p>
                <div className="mt-10 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-glow-sm">
                    {q.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold">{q.name}</div>
                    <div className="text-xs text-muted-foreground">{q.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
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
        </div>
      </div>
    </section>
  );
}
