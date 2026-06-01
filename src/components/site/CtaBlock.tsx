import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCtaBlock } from "@/lib/cms";
import { safeHref } from "@/lib/utils";

interface Props {
  blockKey?: string;
  /** Optional fallback values when the CMS block isn't loaded yet */
  fallback?: {
    eyebrow?: string;
    heading_1?: string;
    heading_2?: string;
    description?: string;
    primary_label?: string;
    primary_href?: string;
    secondary_label?: string;
    secondary_href?: string;
  };
}

function isInternal(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}

function CtaButton({
  href,
  children,
  variant,
}: {
  href: string;
  children: React.ReactNode;
  variant: "primary" | "secondary";
}) {
  const className =
    variant === "primary"
      ? "group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-[0_0_60px_oklch(0.62_0.24_258/0.6)]"
      : "inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:border-primary/40 hover:bg-white/[0.05]";

  const inner =
    variant === "primary" ? (
      <>
        {children}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </>
    ) : (
      <>{children}</>
    );

  if (isInternal(href)) {
    return (
      <Link to={href} className={className}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={safeHref(href)} className={className}>
      {inner}
    </a>
  );
}

export function CtaBlockSection({ blockKey = "default", fallback }: Props) {
  const { data } = useCtaBlock(blockKey);
  const c = {
    eyebrow: data?.eyebrow ?? fallback?.eyebrow ?? "Let's build together",
    heading_1: data?.heading_1 ?? fallback?.heading_1 ?? "Ready to launch a website",
    heading_2: data?.heading_2 ?? fallback?.heading_2 ?? "that finally feels premium?",
    description:
      data?.description ??
      fallback?.description ??
      "Tell us about your project. We'll come back within 24 hours with a clear plan, timeline, and quote.",
    primary_label: data?.primary_label ?? fallback?.primary_label ?? "Start a project",
    primary_href: data?.primary_href ?? fallback?.primary_href ?? "/#contact",
    secondary_label: data?.secondary_label ?? fallback?.secondary_label ?? "See our work",
    secondary_href: data?.secondary_href ?? fallback?.secondary_href ?? "/work",
  };

  return (
    <section className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-border/60 glass-strong p-10 shadow-elegant sm:p-16"
        >
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-glow opacity-70 blur-3xl" />

          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow-sm" />
              {c.eyebrow}
            </div>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{c.heading_1}</span>
              {c.heading_2 && (
                <>
                  <br />
                  <span className="text-gradient-primary">{c.heading_2}</span>
                </>
              )}
            </h2>
            {c.description && (
              <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
                {c.description}
              </p>
            )}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {c.primary_label && c.primary_href && (
                <CtaButton href={c.primary_href} variant="primary">
                  {c.primary_label}
                </CtaButton>
              )}
              {c.secondary_label && c.secondary_href && (
                <CtaButton href={c.secondary_href} variant="secondary">
                  {c.secondary_label}
                </CtaButton>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
