import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { useCollection } from "@/lib/cms";
import { getIcon } from "@/lib/icon-map";

interface WhyItem { id: string; icon: string; title: string; description: string }

export function WhyUs() {
  const { data } = useCollection<WhyItem>("why_us");
  const items = data ?? [];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Why choose us" title="The PressKnight advantage" />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {items.map((it, i) => {
            const Icon = getIcon(it.icon);
            return (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="premium-card group flex gap-5 p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary/10 ring-1 ring-primary/20 transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                  <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
