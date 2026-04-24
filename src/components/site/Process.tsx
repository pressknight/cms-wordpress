import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { useCollection } from "@/lib/cms";

interface Step { id: string; step_number: string; title: string; description: string }

export function Process() {
  const { data } = useCollection<Step>("process_steps");
  const steps = data ?? [];

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our process"
          title="A workflow built for clarity"
          description="Four deliberate phases. Zero guesswork. Predictable outcomes."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-[68px] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
          <div className="grid gap-6 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative"
              >
                <div className="relative z-10 mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full border border-primary/30 bg-background font-display text-sm font-bold text-primary shadow-glow-sm">
                  {s.step_number}
                </div>
                <div className="premium-card p-7 text-center">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
