import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { HeroVisual } from "./HeroVisual";
import { useSetting } from "@/lib/cms";
import { track } from "@/lib/analytics";

interface HeroData {
  eyebrow?: string;
  heading_1?: string;
  heading_2?: string;
  heading_3?: string;
  subheading?: string;
  primary_cta_label?: string;
  primary_cta_href?: string;
  secondary_cta_label?: string;
  secondary_cta_href?: string;
  badge_count?: string;
  badge_subtitle?: string;
}

const FALLBACK: Required<HeroData> = {
  eyebrow: "Premium web development studio",
  heading_1: "We craft",
  heading_2: "premium websites",
  heading_3: "that convert.",
  subheading:
    "Ai PressKnight is a boutique web studio building award-worthy digital experiences for ambitious brands. Strategy, design, and engineering — executed with surgical precision.",
  primary_cta_label: "Start your project",
  primary_cta_href: "#contact",
  secondary_cta_label: "View our work",
  secondary_cta_href: "#portfolio",
  badge_count: "120+ brands shipped",
  badge_subtitle: "Trusted by founders worldwide",
};

export function Hero() {
  const { data } = useSetting<HeroData>("hero");
  const h = { ...FALLBACK, ...(data ?? {}) };

  return (
    <section className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="pointer-events-none absolute inset-0 grid-pattern" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-glow opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-60 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="shimmer-text">{h.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              <span className="text-gradient">{h.heading_1}</span>
              <br />
              <span className="text-gradient">{h.heading_2}</span>
              <br />
              <span className="text-gradient-primary">{h.heading_3}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {h.subheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href={h.primary_cta_href}
                onClick={() => track("cta_click", { location: "hero", label: h.primary_cta_label })}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-[0_0_60px_oklch(0.62_0.24_258/0.6)]"
              >
                {h.primary_cta_label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={h.secondary_cta_href}
                onClick={() => track("cta_click", { location: "hero", label: h.secondary_cta_label })}
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-white/[0.05]"
              >
                {h.secondary_cta_label}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-12 flex items-center gap-6 text-xs text-muted-foreground"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-7 w-7 rounded-full border-2 border-background bg-gradient-primary" />
                ))}
              </div>
              <div>
                <div className="font-semibold text-foreground">{h.badge_count}</div>
                <div>{h.badge_subtitle}</div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
