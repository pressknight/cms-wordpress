import { Outlet, Link, createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { loadAnalytics } from "@/lib/analytics";
import { SITE } from "@/lib/seo";

import appCss from "../styles.css?url";

interface RouterContext {
  queryClient: QueryClient;
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0b0b14" },
      { title: "Ai PressKnight — Premium Web Development Studio" },
      { name: "description", content: "Boutique web studio crafting premium, high-performance websites for ambitious brands." },
      { property: "og:site_name", content: "Ai PressKnight" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@aipressknight" },
      { property: "og:title", content: "Ai PressKnight — Premium Web Development Studio" },
      { name: "twitter:title", content: "Ai PressKnight — Premium Web Development Studio" },
      { property: "og:description", content: "Boutique web studio crafting premium, high-performance websites for ambitious brands." },
      { name: "twitter:description", content: "Boutique web studio crafting premium, high-performance websites for ambitious brands." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9aec00e9-36af-49c6-9ceb-29a3610f7b7d" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9aec00e9-36af-49c6-9ceb-29a3610f7b7d" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE.origin}/#organization`,
              name: SITE.name,
              url: SITE.origin,
              logo: { "@type": "ImageObject", url: SITE.defaultImage },
              description:
                "Boutique web studio crafting premium, high-performance websites for ambitious brands.",
              sameAs: [],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE.origin}/#website`,
              name: SITE.name,
              url: SITE.origin,
              publisher: { "@id": `${SITE.origin}/#organization` },
              inLanguage: "en",
            },
            {
              "@type": "ProfessionalService",
              "@id": `${SITE.origin}/#service`,
              name: SITE.name,
              url: SITE.origin,
              image: SITE.defaultImage,
              priceRange: "$$$",
              areaServed: "Worldwide",
              serviceType: [
                "Web Development",
                "Brand & UI Design",
                "SEO & Analytics",
                "Performance Optimization",
              ],
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AnalyticsLoader />
        <Outlet />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

function AnalyticsLoader() {
  const { data } = useQuery({
    queryKey: ["site_settings", "analytics"],
    queryFn: async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "analytics")
        .maybeSingle();
      return (data?.value ?? {}) as { ga4_id?: string; meta_pixel_id?: string };
    },
    staleTime: 5 * 60_000,
  });
  useEffect(() => {
    if (data && (data.ga4_id || data.meta_pixel_id)) {
      loadAnalytics(data);
    }
  }, [data]);
  return null;
}
