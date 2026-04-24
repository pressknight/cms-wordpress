import { motion } from "framer-motion";
import { useCollection } from "@/lib/cms";

interface Stat { id: string; value: string; label: string }

const FALLBACK: Stat[] = [
  { id: "1", value: "120+", label: "Projects Delivered" },
  { id: "2", value: "98%", label: "Client Satisfaction" },
  { id: "3", value: "12+", label: "Industry Awards" },
  { id: "4", value: "8 yrs", label: "Of Craftsmanship" },
];

export function Stats() {
  const { data } = useCollection<Stat>("stats");
  const stats = data?.length ? data : FALLBACK;

  return (
    <section className="relative py-20">
      <div className="container mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="glass-strong relative overflow-hidden rounded-3xl border border-border/60 p-10 shadow-elegant"
        >
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" />
          <div className="relative grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-5xl font-bold text-gradient-primary sm:text-6xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
