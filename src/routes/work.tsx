import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { useCaseStudies } from "@/lib/cms";
import { breadcrumbJsonLd, buildMeta } from "@/lib/seo";

const TITLE = "Case Studies & Portfolio | Ai PressKnight Agency";
const DESCRIPTION =
  "Premium web development case studies — custom websites, SaaS, ecommerce, and brand experiences delivered for global clients.";
const KEYWORDS =
  "web development portfolio, agency case studies, custom website examples, saas web design, ecommerce case study, premium web projects, react portfolio, wordpress case studies, ui ux portfolio";

export const Route = createFileRoute("/work")({
  component: WorkIndex,
  head: () => {
    const base = buildMeta({ title: TITLE, description: DESCRIPTION, path: "/work", keywords: KEYWORDS });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "Work", path: "/work" }])),
        },
      ],
    };
  },
});

function WorkIndex() {
  const { data, isLoading } = useCaseStudies();
  const studies = data ?? [];

  return (
    <PageShell>
      <section className="relative pt-4 pb-12 sm:pb-16">
        <div className="container mx-auto max-w-7xl px-6">
          <h1 className="sr-only">Ai PressKnight case studies and web development portfolio</h1>
          <SectionHeading
            eyebrow="Case Studies"
            title="The work behind"
            highlight="the homepage"
            description="Each project below is a detailed look at the brief, the build, and the measurable outcome."
          />
        </div>
      </section>

      <section className="relative pb-24 sm:pb-32">
        <div className="container mx-auto max-w-7xl px-6">
          {isLoading ? (
            <div className="py-24 text-center text-sm text-muted-foreground">Loading work…</div>
          ) : studies.length === 0 ? (
            <div className="py-24 text-center text-sm text-muted-foreground">
              Case studies coming soon.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {studies.map((cs, i) => (
                <motion.div
                  key={cs.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                >
                  <Link
                    to="/work/$slug"
                    params={{ slug: cs.slug }}
                    className="group relative block overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-all hover:border-primary/40 hover:shadow-elegant"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {cs.hero_image_url && (
                        <img
                          src={cs.hero_image_url}
                          alt={`${cs.title} case study — ${cs.industry || "web development"} project by Ai PressKnight`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                          {cs.industry || "Case Study"}
                          {cs.year ? ` · ${cs.year}` : ""}
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                          {cs.title}
                        </h3>
                        {cs.summary && (
                          <p className="mt-2 line-clamp-2 max-w-md text-sm text-muted-foreground">
                            {cs.summary}
                          </p>
                        )}
                      </div>
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border/60 bg-white/[0.04] backdrop-blur transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-12" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBlockSection blockKey="case_study" />
    </PageShell>
  );
}
