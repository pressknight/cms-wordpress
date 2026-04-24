import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

export interface Crumb {
  name: string;
  /** Path is required for the last crumb too — used to build canonical schema. */
  path: string;
}

/**
 * Visual breadcrumbs for sub-pages. Designed to live just above a page hero
 * inside a PageShell. The matching JSON-LD BreadcrumbList is emitted by the
 * route's head() via `breadcrumbJsonLd()`.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 rounded-full px-2 py-1 transition-colors hover:bg-white/[0.04] hover:text-foreground"
          >
            <Home className="h-3 w-3" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((c, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 opacity-60" />
              {isLast ? (
                <span aria-current="page" className="font-medium text-foreground/90">
                  {c.name}
                </span>
              ) : (
                <Link
                  to={c.path}
                  className="rounded-full px-2 py-1 transition-colors hover:bg-white/[0.04] hover:text-foreground"
                >
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
