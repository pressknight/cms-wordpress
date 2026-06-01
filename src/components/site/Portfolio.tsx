import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./SectionHeading";
import { safeHref } from "@/lib/utils";
import { useCollection } from "@/lib/cms";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const FALLBACK_IMAGES = [p1, p2, p3, p4];

interface Project {
  id: string;
  title: string;
  category: string;
  year: string | null;
  image_url: string | null;
  project_url: string | null;
  slug: string | null;
}

export function Portfolio() {
  const { data } = useCollection<Project>("projects");
  const projects = data ?? [];

  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Crafted with intention"
          description="A glimpse into recent products we've designed, engineered, and launched."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const caseSlug = p.slug ? `${p.slug}-case-study` : null;
            const inner = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image_url || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                    alt={`${p.title} — ${p.category} web development project by Ai PressKnight`}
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
                      {p.category}{p.year ? ` · ${p.year}` : ""}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                      {p.title}
                    </h3>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-full border border-border/60 bg-white/[0.04] backdrop-blur transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-12" />
                  </div>
                </div>
              </>
            );

            const cardCls =
              "group relative block overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-all hover:border-primary/40 hover:shadow-elegant";

            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
              >
                {caseSlug ? (
                  <Link to="/work/$slug" params={{ slug: caseSlug }} className={cardCls}>
                    {inner}
                  </Link>
                ) : (
                  <a href={safeHref(p.project_url)} className={cardCls}>
                    {inner}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-white/[0.05]"
          >
            View all case studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
