import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CtaBlockSection } from "@/components/site/CtaBlock";
import { usePost, usePosts, type Post } from "@/lib/cms";
import { renderMarkdown } from "@/lib/markdown";
import { supabase } from "@/integrations/supabase/client";
import { articleJsonLd, breadcrumbJsonLd, buildMeta } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", params.slug)
      .eq("published", true)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw notFound();
    return { post: data as Post };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.post;
    const slug = params?.slug ?? "";
    if (!p) return { meta: [{ title: "Post — Ai PressKnight" }] };
    const title = p.seo_title || `${p.title} | Ai PressKnight Blog`;
    const description = p.seo_description || p.excerpt || "";
    const image = p.og_image_url || p.cover_image_url || undefined;
    const path = `/blog/${slug}`;
    const keywords = [p.category_slug, "web development", "ui ux design", "seo", "ai pressknight"]
      .filter(Boolean)
      .join(", ");
    const base = buildMeta({
      title,
      description,
      path,
      image: image ?? undefined,
      type: "article",
      publishedTime: p.published_at ?? undefined,
      authorName: p.author_name ?? undefined,
      keywords,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            articleJsonLd({
              title: p.title,
              description,
              path,
              image: image ?? undefined,
              publishedTime: p.published_at ?? undefined,
              authorName: p.author_name,
            }),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Journal", path: "/blog" },
              { name: p.title, path },
            ]),
          ),
        },
      ],
    };
  },
  component: BlogPostPage,
  notFoundComponent: () => (
    <PageShell>
      <div className="py-32 text-center">
        <h1 className="font-display text-4xl font-bold">Post not found</h1>
        <Link to="/blog" className="mt-6 inline-block text-sm text-primary hover:underline">
          Back to all articles
        </Link>
      </div>
    </PageShell>
  ),
});

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BlogPostPage() {
  const { slug } = Route.useParams();
  const { data: post } = usePost(slug);
  const { data: allPosts } = usePosts();

  if (!post) {
    return (
      <PageShell>
        <div className="py-32 text-center text-muted-foreground">Loading…</div>
      </PageShell>
    );
  }

  const related = (allPosts ?? [])
    .filter((p) => p.id !== post.id && p.category_slug === post.category_slug)
    .slice(0, 3);

  const html = renderMarkdown(post.content || "");

  return (
    <PageShell>
      <article>
        <header className="relative pb-12 pt-4">
          <div className="container mx-auto max-w-4xl px-6">
            <Breadcrumbs
              items={[
                { name: "Journal", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8"
            >
              {post.category_slug && (
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/[0.06] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow-sm" />
                  {post.category_slug}
                </div>
              )}
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-gradient">{post.title}</span>
              </h1>
              {post.excerpt && (
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
                {post.author_name && (
                  <div className="flex items-center gap-2.5">
                    {post.author_image_url ? (
                      <img
                        src={post.author_image_url}
                        alt={`${post.author_name}, author at Ai PressKnight`}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-xs font-semibold text-primary-foreground">
                        {post.author_name.charAt(0)}
                      </div>
                    )}
                    <div className="text-left">
                      <div className="text-sm font-semibold text-foreground">{post.author_name}</div>
                      {post.author_role && <div>{post.author_role}</div>}
                    </div>
                  </div>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDate(post.published_at)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.reading_minutes} min read
                </span>
              </div>
            </motion.div>
          </div>
        </header>

        {post.cover_image_url && (
          <div className="container mx-auto max-w-5xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="overflow-hidden rounded-3xl border border-border/60 shadow-elegant"
            >
              <img
                src={post.cover_image_url}
                alt={`${post.title} — article cover image on the Ai PressKnight blog`}
                loading="eager"
                className="aspect-[16/9] w-full object-cover"
              />
            </motion.div>
          </div>
        )}

        <div className="container mx-auto max-w-3xl px-6 py-16">
          <div
            className="prose-content"
            // Markdown is escaped + transformed by our local renderer
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border/60 py-20">
          <div className="container mx-auto max-w-7xl px-6">
            <div className="mb-10 flex items-end justify-between">
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Continue reading
              </h2>
              <Link to="/blog" className="text-sm text-primary hover:underline">
                All articles →
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group block overflow-hidden rounded-3xl border border-border/60 bg-surface shadow-card transition-all hover:border-primary/40 hover:shadow-elegant"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {p.cover_image_url && (
                      <img
                        src={p.cover_image_url}
                        alt={`${p.title} — related Ai PressKnight article`}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                      {p.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-primary">
                      Read the full article <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBlockSection blockKey="blog" />
    </PageShell>
  );
}
