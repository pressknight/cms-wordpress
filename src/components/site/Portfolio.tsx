import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  { img: p1, title: "Lumen Analytics", category: "SaaS Dashboard", year: "2025" },
  { img: p2, title: "Northwave Store", category: "E-commerce", year: "2025" },
  { img: p3, title: "Helio Platform", category: "B2B SaaS", year: "2024" },
  { img: p4, title: "Vault Finance", category: "Fintech App", year: "2024" },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Crafted with intention"
          description="A glimpse into recent products we've designed, engineered, and launched."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative block overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-all hover:border-primary/40 hover:shadow-elegant"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                    {p.category} · {p.year}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {p.title}
                  </h3>
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-full border border-border/60 bg-white/[0.04] backdrop-blur transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-12" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
