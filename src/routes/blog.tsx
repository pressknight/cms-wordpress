import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { usePosts, useBlogCategories } from "@/lib/cms";
import { useState } from "react";
import { breadcrumbJsonLd, buildMeta } from "@/lib/seo";

const TITLE = "Insights & Articles — Ai PressKnight";
const DESCRIPTION =
  "Strategy, engineering, and design notes from the Ai PressKnight studio. Real lessons from shipping premium websites.";

export const Route = createFileRoute("/blog")({
  component: BlogIndex,
  head: () => {
    // noCanonical: this route acts as a layout parent for /blog/$slug.
    // TanStack Router merges head() output from all matched routes and does
    // NOT dedupe <link> tags — emitting a canonical here would render two
    // <link rel="canonical"> tags on every detail page (Google picks the
    // first one, which de-canonicalizes detail posts back to the listing).
    // The leaf detail route is the only one that should set canonical.
    const base = buildMeta({ title: TITLE, description: DESCRIPTION, path: "/blog", noCanonical: true });
    return {
      ...base,
      links: [
        // Re-emit canonical for the listing page itself when no detail child
        // is matched. Children override this via their own buildMeta() call.
        { rel: "canonical", href: "https://cms-wordpress.lovable.app/blog" },
        ...(base.links ?? []),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "Journal", path: "/blog" }])),
        },
      ],
    };
  },
});

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function BlogIndex() {
  const { data: posts, isLoading } = usePosts();
  const { data: categories } = useBlogCategories();
  const [activeCat, setActiveCat] = useState<string>("all");

  const filtered = (posts ?? []).filter(
    (p) => activeCat === "all" || p.category_slug === activeCat,
  );
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <PageShell>
      <section className="relative pb-8 pt-4 sm:pb-12">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="The Studio Journal"
            title="Insights from the"
            highlight="craft of premium web"
            description="Strategy, engineering, and design notes from real client work — distilled into things you can use this week."
          />

          {(categories?.length ?? 0) > 0 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {[{ slug: "all", name: "All" }, ...(categories ?? [])].map((c) => (
                <button
                  key={c.slug}
                  onClick={() => setActiveCat(c.slug)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                    activeCat === c.slug
                      ? "border-primary/60 bg-primary/15 text-foreground"
                      : "border-border/60 bg-white/[0.02] text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative pb-24 pt-8 sm:pb-32">
        <div className="container mx-auto max-w-7xl px-6">
          {isLoading ? (
            <div className="py-24 text-center text-sm text-muted-foreground">Loading posts…</div>
          ) : filtered.length === 0 ? (
            <div className="py-24 text-center text-sm text-muted-foreground">
              No posts in this category yet.
            </div>
          ) : (
            <>
              {featured && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7 }}
                  className="mb-16"
                >
                  <Link
                    to="/blog/$slug"
                    params={{ slug: featured.slug }}
                    className="group grid gap-8 overflow-hidden rounded-3xl border border-border/60 bg-surface p-2 shadow-card transition-all hover:border-primary/40 hover:shadow-elegant lg:grid-cols-[1.1fr_1fr]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      {featured.cover_image_url && (
                        <img
                          src={featured.cover_image_url}
                          alt={featured.title}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:p-10">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                        <span>Featured</span>
                        {featured.category_slug && (
                          <>
                            <span className="text-muted-foreground">·</span>
                            <span className="text-muted-foreground">{featured.category_slug}</span>
                          </>
                        )}
                      </div>
                      <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                        {featured.title}
                      </h2>
                      {featured.excerpt && (
                        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                          {featured.excerpt}
                        </p>
                      )}
                      <div className="mt-7 flex items-center gap-5 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {formatDate(featured.published_at)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {featured.reading_minutes} min read
                        </span>
                      </div>
                      <span className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary">
                        Read article
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )}

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p, i) => (
                  <motion.article
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="group"
                  >
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="block overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-all hover:border-primary/40 hover:shadow-elegant"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        {p.cover_image_url && (
                          <img
                            src={p.cover_image_url}
                            alt={p.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-80" />
                        {p.category_slug && (
                          <span className="absolute left-4 top-4 rounded-full border border-border/60 bg-background/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground backdrop-blur">
                            {p.category_slug}
                          </span>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary sm:text-2xl">
                          {p.title}
                        </h3>
                        {p.excerpt && (
                          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {p.excerpt}
                          </p>
                        )}
                        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3 w-3" />
                            {formatDate(p.published_at)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3 w-3" />
                            {p.reading_minutes} min
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CtaBlockSection blockKey="blog" />
    </PageShell>
  );
}
