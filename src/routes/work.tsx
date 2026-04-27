import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { useCaseStudies } from "@/lib/cms";
import { breadcrumbJsonLd, buildMeta } from "@/lib/seo";

const TITLE = "Selected Work — Ai PressKnight Case Studies";
const DESCRIPTION =
  "Detailed case studies from recent Ai PressKnight projects: the brief, the build, the outcome.";

export const Route = createFileRoute("/work")({
  component: WorkIndex,
  head: () => {
    // noCanonical: this route is a layout parent for /work/$slug. TanStack
    // Router merges head() from all matched routes and does NOT dedupe
    // <link> tags, so emitting a canonical here would produce two
    // <link rel="canonical"> tags on every case-study page and Google
    // would pick the first (the listing URL), de-canonicalizing every
    // detail page. Listing pages without an explicit canonical are
    // treated as self-canonical by Google, which is the desired behavior.
    const base = buildMeta({ title: TITLE, description: DESCRIPTION, path: "/work", noCanonical: true });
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
                          alt={cs.title}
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
