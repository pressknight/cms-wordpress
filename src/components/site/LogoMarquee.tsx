import { motion } from "framer-motion";

const logos = [
  "LUMEN", "NORTHWAVE", "HELIO", "VAULT", "ORBIT", "AXIOM", "PRISM", "NOVA", "ECHO", "QUANTUM",
];

export function LogoMarquee() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative py-10"
    >
      <div className="container mx-auto max-w-7xl px-6">
        <div className="mb-6 text-center text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
          Trusted by ambitious teams worldwide
        </div>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <div className="flex animate-marquee gap-16 whitespace-nowrap will-change-transform">
            {[...logos, ...logos].map((l, i) => (
              <span
                key={i}
                className="font-display text-2xl font-bold tracking-[0.3em] text-muted-foreground/60 transition-colors hover:text-foreground"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
