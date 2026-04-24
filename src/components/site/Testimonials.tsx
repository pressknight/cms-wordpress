import { motion } from "framer-motion";
import { Quote } from "lucide-react";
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
];

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Testimonials" title="Loved by founders & teams" />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <motion.div
              key={q.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="premium-card flex flex-col p-7"
            >
              <Quote className="h-7 w-7 text-primary/60" />
              <p className="mt-5 flex-1 text-base leading-relaxed text-foreground/90">
                "{q.text}"
              </p>
              <div className="mt-7 flex items-center gap-3 border-t border-border/60 pt-5">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground">
                  {q.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{q.name}</div>
                  <div className="text-xs text-muted-foreground">{q.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
