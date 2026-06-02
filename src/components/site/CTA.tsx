import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSetting } from "@/lib/cms";
import { safeHref } from "@/lib/utils";

interface CtaData {
  eyebrow?: string;
  heading_1?: string;
  heading_2?: string;
  description?: string;
  primary_cta_label?: string;
  primary_cta_href?: string;
  secondary_cta_label?: string;
  secondary_cta_href?: string;
}

const FALLBACK: Required<CtaData> = {
  eyebrow: "Let's build together",
  heading_1: "Ready to launch a website",
  heading_2: "that finally feels premium?",
  description: "Tell us about your project. We'll come back within 24 hours with a clear plan, timeline, and quote.",
  primary_cta_label: "Start a project",
  primary_cta_href: "mailto:hello@aipressknight.com",
  secondary_cta_label: "See our work",
  secondary_cta_href: "#portfolio",
};

export function CTA() {
  const { data } = useSetting<CtaData>("cta");
  const c = { ...FALLBACK, ...(data ?? {}) };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-border/60 glass-strong p-10 shadow-elegant sm:p-16"
        >
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-glow opacity-70 blur-3xl" />

          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow-sm" />
              {c.eyebrow}
            </div>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{c.heading_1}</span>
              <br />
              <span className="text-gradient-primary">{c.heading_2}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              {c.description}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={safeHref(c.primary_cta_href)}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-[0_0_60px_oklch(0.62_0.24_258/0.6)]"
              >
                {c.primary_cta_label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={safeHref(c.secondary_cta_href)}
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-white/[0.05]"
              >
                {c.secondary_cta_label}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
