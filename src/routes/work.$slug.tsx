import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { useCaseStudies, useCaseStudy, type CaseStudy } from "@/lib/cms";
import { supabase } from "@/integrations/supabase/client";
import { breadcrumbJsonLd, buildMeta, creativeWorkJsonLd } from "@/lib/seo";
import { safeHref } from "@/lib/utils";

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => {
    const { data, error } = await supabase
      .from("case_studies")
      .select("*")
      .eq("slug", params.slug)
      .eq("published", true)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw notFound();
    return { study: data as unknown as CaseStudy };
  },
  head: ({ loaderData, params }) => {
    const cs = loaderData?.study;
    const slug = params?.slug ?? "";
    if (!cs) return { meta: [{ title: "Case Study — Ai PressKnight" }] };
    const title = cs.seo_title || `${cs.title} | Web Development Case Study — Ai PressKnight`;
    const description = cs.seo_description || cs.summary || "";
    const image = cs.og_image_url || cs.hero_image_url || undefined;
    const path = `/work/${slug}`;
    const keywords = [
      cs.industry,
      cs.client,
      cs.technologies,
      "web development case study",
      "ai pressknight portfolio",
    ]
      .filter(Boolean)
      .join(", ");
    const base = buildMeta({
      title,
      description,
      path,
      image: image ?? undefined,
      type: "article",
      keywords,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            creativeWorkJsonLd({
              title: cs.title,
              description,
              path,
              image: image ?? undefined,
              client: cs.client,
              technologies: cs.technologies,
            }),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Work", path: "/work" },
              { name: cs.title, path },
            ]),
          ),
        },
      ],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: () => (
    <PageShell>
      <div className="py-32 text-center">
        <h1 className="font-display text-4xl font-bold">Case study not found</h1>
        <Link to="/work" className="mt-6 inline-block text-sm text-primary hover:underline">
          Back to all work
        </Link>
      </div>
    </PageShell>
  ),
});

function CaseStudyPage() {
  const { slug } = Route.useParams();
  const { data: cs } = useCaseStudy(slug);
  const { data: allStudies } = useCaseStudies();

  if (!cs) {
    return (
      <PageShell>
        <div className="py-32 text-center text-muted-foreground">Loading…</div>
      </PageShell>
    );
  }

  const next = (allStudies ?? []).find((s) => s.id !== cs.id);
  const techList = (cs.technologies ?? "").split(/[·,|]/).map((t) => t.trim()).filter(Boolean);

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative pb-16 pt-4">
        <div className="container mx-auto max-w-6xl px-6">
          <Breadcrumbs
            items={[
              { name: "Work", path: "/work" },
              { name: cs.title, path: `/work/${cs.slug}` },
            ]}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8"
          >
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              {cs.industry && <span>{cs.industry}</span>}
              {cs.year && <><span className="text-muted-foreground">·</span><span className="text-muted-foreground">{cs.year}</span></>}
              {cs.client && <><span className="text-muted-foreground">·</span><span className="text-muted-foreground">{cs.client}</span></>}
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{cs.title}</span>
            </h1>
            {cs.summary && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {cs.summary}
              </p>
            )}

            {cs.project_url && (
              <a
                href={safeHref(cs.project_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-white/[0.05]"
              >
                Visit live site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </motion.div>
        </div>
      </section>

      {cs.hero_image_url && (
        <div className="container mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="overflow-hidden rounded-3xl border border-border/60 shadow-elegant"
          >
            <img src={cs.hero_image_url} alt={`${cs.title} — ${cs.industry || "web development"} case study hero by Ai PressKnight`} loading="eager" className="aspect-[16/9] w-full object-cover" />
          </motion.div>
        </div>
      )}

      {/* Metrics */}
      {cs.metrics?.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="grid gap-px overflow-hidden rounded-3xl border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
              {cs.metrics.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-surface p-8 text-center"
                >
                  <div className="font-display text-4xl font-bold tracking-tight text-gradient-primary sm:text-5xl">
                    {m.value}
                  </div>
                  <div className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Body sections */}
      <section className="py-16">
        <div className="container mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1fr_2fr]">
          <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
            {techList.length > 0 && (
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Technologies
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {techList.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border/60 bg-white/[0.02] px-3 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {cs.client && (
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Client</h3>
                <p className="mt-3 font-display text-lg font-semibold">{cs.client}</p>
              </div>
            )}
          </aside>

          <div className="space-y-14">
            {cs.problem && <Block title="The Problem" body={cs.problem} />}
            {cs.solution && <Block title="The Solution" body={cs.solution} />}
            {cs.outcome && <Block title="The Outcome" body={cs.outcome} />}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {cs.gallery?.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto max-w-6xl px-6">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Gallery</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {cs.gallery.map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="overflow-hidden rounded-2xl border border-border/60 shadow-card"
                >
                  <img src={src} alt={`${cs.title} project gallery image ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next case study */}
      {next && (
        <section className="border-t border-border/60 py-20">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mb-8 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Next case study
            </div>
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className="group flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border/60 bg-surface p-8 transition-all hover:border-primary/40 hover:shadow-elegant"
            >
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                  {next.industry || "Case Study"}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {next.title}
                </h3>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-full border border-border/60 bg-white/[0.04] transition-all group-hover:bg-gradient-primary group-hover:shadow-glow-sm">
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-12" />
              </div>
            </Link>
          </div>
        </section>
      )}

      <CtaBlockSection blockKey="case_study" />
    </PageShell>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        <span className="text-gradient-primary">{title}</span>
      </h2>
      <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
        {body}
      </p>
    </motion.div>
  );
}
