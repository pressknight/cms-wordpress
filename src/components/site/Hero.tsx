import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-knight.jpg";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 grid-pattern" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gradient-glow opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-60 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left: Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="shimmer-text">Premium web development studio</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              <span className="text-gradient">We craft</span>
              <br />
              <span className="text-gradient">premium websites</span>
              <br />
              <span className="text-gradient-primary">that convert.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Ai PressKnight is a boutique web studio building award-worthy digital
              experiences for ambitious brands. Strategy, design, and engineering —
              executed with surgical precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-[0_0_60px_oklch(0.62_0.24_258/0.6)]"
              >
                Start your project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-white/[0.05]"
              >
                View our work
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
                <div className="font-semibold text-foreground">120+ brands shipped</div>
                <div>Trusted by founders worldwide</div>
              </div>
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="absolute inset-0 -z-10 animate-glow-pulse rounded-full bg-gradient-glow blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-border/60 glass-strong p-2 shadow-elegant">
              <img
                src={heroImg}
                alt="Premium digital craftsmanship visualization"
                width={1024}
                height={1024}
                className="animate-float w-full rounded-2xl"
              />
              {/* Floating stat chips */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="glass-strong absolute -left-6 top-12 hidden rounded-2xl px-4 py-3 shadow-elegant md:block"
              >
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary shadow-glow-sm" />
                  <span className="text-xs font-medium">Live Performance</span>
                </div>
                <div className="mt-1 font-display text-lg font-bold text-gradient-primary">99 / 100</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="glass-strong absolute -right-4 bottom-12 hidden rounded-2xl px-4 py-3 shadow-elegant md:block"
              >
                <div className="text-xs text-muted-foreground">Avg. Build Time</div>
                <div className="mt-1 font-display text-lg font-bold">4 weeks</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
