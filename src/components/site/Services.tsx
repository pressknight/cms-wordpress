import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { useCollection } from "@/lib/cms";
import { getIcon } from "@/lib/icon-map";

interface Service { id: string; icon: string; title: string; description: string }

const FALLBACK: Service[] = [
  { id: "1", icon: "Palette", title: "Brand & UI Design", description: "Distinctive visual systems and pixel-perfect interfaces tailored to your brand voice." },
  { id: "2", icon: "Code2", title: "Web Development", description: "Production-grade React, Next.js & TanStack builds engineered for scale." },
  { id: "3", icon: "Smartphone", title: "Responsive Engineering", description: "Flawless layouts across every device with motion-rich interactions." },
  { id: "4", icon: "Rocket", title: "Launch & Optimization", description: "Seamless deploys, edge performance, and continuous iteration post-launch." },
  { id: "5", icon: "Search", title: "SEO & Analytics", description: "Technical SEO foundations and analytics that make growth measurable." },
  { id: "6", icon: "Zap", title: "Performance Tuning", description: "Sub-second loads, perfect Core Web Vitals, and Lighthouse 99+ scores." },
];

export function Services() {
  const { data } = useCollection<Service>("services");
  const services = data?.length ? data : FALLBACK;

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="What we do"
          title="Services built for ambitious brands"
          description="From the first sketch to the final deploy — a full-stack creative team obsessed with quality."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = getIcon(s.icon);
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="premium-card group p-7"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary/10 ring-1 ring-primary/20 transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                  <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-primary opacity-0 transition-all group-hover:opacity-100">
                  Explore {s.title} <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
