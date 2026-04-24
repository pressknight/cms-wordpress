import { motion } from "framer-motion";
import { Brain, Gauge, Layers, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { icon: Brain, title: "Strategic design thinking", desc: "Every pixel is grounded in user research, brand strategy, and conversion psychology." },
  { icon: Gauge, title: "Lightning fast delivery", desc: "Most premium builds shipped in 4–6 weeks without sacrificing quality or polish." },
  { icon: Layers, title: "Pixel-perfect responsiveness", desc: "Crafted to feel native on any screen — mobile, tablet, desktop, ultrawide." },
  { icon: ShieldCheck, title: "SEO & accessibility ready", desc: "Semantic markup, WCAG-friendly contrast, structured data — built in from day one." },
];

export function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Why choose us" title="The PressKnight advantage" />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="premium-card group flex gap-5 p-7"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary/10 ring-1 ring-primary/20 transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                <it.icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
