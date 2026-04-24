import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { n: "01", title: "Discovery", desc: "We immerse ourselves in your business, audience, and goals to define a clear strategy." },
  { n: "02", title: "Design", desc: "From wireframes to high-fidelity mockups, we craft an interface that feels distinctly yours." },
  { n: "03", title: "Development", desc: "Modern stack, clean code, motion-rich interactions — built for speed and scale." },
  { n: "04", title: "Launch", desc: "We deploy, monitor, optimize, and iterate to make sure your launch keeps performing." },
];

export function Process() {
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
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative"
              >
                <div className="relative z-10 mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full border border-primary/30 bg-background font-display text-sm font-bold text-primary shadow-glow-sm">
                  {s.n}
                </div>
                <div className="premium-card p-7 text-center">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
