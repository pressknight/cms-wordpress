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
      { name: "google-site-verification", content: "ufFZmqGx8F4wW1-okvDNxJb9ztlDOPQjBqwpCN9kxqU" },
      // Site-wide brand identity only — per-page title/description/og:image are
      // emitted by each route's head() via buildMeta() and override these.
      // Keeping og:title / og:image / twitter:image at the root would override
      // any leaf-route share image because TanStack Router merges head() output
      // and root values win for duplicate keys.
      { property: "og:site_name", content: "Ai PressKnight" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@aipressknight" },
      { title: "AI PressKnight" },
      { property: "og:title", content: "AI PressKnight" },
      { name: "twitter:title", content: "AI PressKnight" },
      { name: "description", content: "Ai PressKnight is a premium web development agency crafting fast, custom websites and SEO-ready digital experiences for ambitious brands." },
      { property: "og:description", content: "Ai PressKnight is a premium web development agency crafting fast, custom websites and SEO-ready digital experiences for ambitious brands." },
      { name: "twitter:description", content: "Ai PressKnight is a premium web development agency crafting fast, custom websites and SEO-ready digital experiences for ambitious brands." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f895f2bf-8b18-4d5d-8645-70de8e9c5e1f/id-preview-c67a4e87--fe12e480-29d1-4a19-920f-767b860bb2df.lovable.app-1777870924089.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f895f2bf-8b18-4d5d-8645-70de8e9c5e1f/id-preview-c67a4e87--fe12e480-29d1-4a19-920f-767b860bb2df.lovable.app-1777870924089.png" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // SVG favicon (no /favicon.ico file ships in the build — pointing at a
      // missing .ico returns 404 HTML, which crawlers parse and waste budget on).
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://jpwmxbwdiyclaunbvwii.supabase.co", crossOrigin: "anonymous" },
      // Preconnect to the CDN that serves the variable font referenced by the bundled CSS.
      // Without this, the browser only opens the connection after parsing the CSS, adding
      // ~300ms to the critical path before FCP can complete.
      { rel: "preconnect", href: "https://cdn.gpteng.co", crossOrigin: "anonymous" },
      // Preload critical font files to break the HTML → CSS → font request chain
      {
        rel: "preload",
        href: "https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      // Load Google Fonts stylesheet non-blocking via media="print" swap.
      // Browser fetches it without blocking render; onload swaps to "all".
      // Fonts are already preloaded above, so swap-in is instant.
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
        media: "print",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onLoad: "this.media='all'" as any,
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
              alternateName: "AI PressKnight",
              url: SITE.origin,
              logo: {
                "@type": "ImageObject",
                "@id": `${SITE.origin}/#logo`,
                url: SITE.defaultImage,
                contentUrl: SITE.defaultImage,
                caption: SITE.name,
              },
              image: { "@id": `${SITE.origin}/#logo` },
              email: SITE.email,
              telephone: SITE.phone,
              address: {
                "@type": "PostalAddress",
                addressLocality: SITE.address.locality,
                addressRegion: SITE.address.region,
                addressCountry: SITE.address.country,
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  email: SITE.email,
                  telephone: SITE.phone,
                  areaServed: "Worldwide",
                  availableLanguage: ["English"],
                },
                {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  email: SITE.email,
                  telephone: SITE.phone,
                  areaServed: "Worldwide",
                  availableLanguage: ["English"],
                },
              ],
              sameAs: [SITE.linkedin],
              foundingDate: "2022",
              description:
                "Boutique web studio crafting premium, high-performance websites, custom WordPress, AI features, and SEO-optimized digital experiences for ambitious global brands.",
            },
            {
              "@type": "WebSite",
              "@id": `${SITE.origin}/#website`,
              name: SITE.name,
              url: SITE.origin,
              publisher: { "@id": `${SITE.origin}/#organization` },
              inLanguage: "en",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${SITE.origin}/blog?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "ProfessionalService",
              "@id": `${SITE.origin}/#service`,
              name: SITE.name,
              url: SITE.origin,
              image: SITE.defaultImage,
              provider: { "@id": `${SITE.origin}/#organization` },
              priceRange: "$$$",
              areaServed: { "@type": "Place", name: "Worldwide" },
              address: {
                "@type": "PostalAddress",
                addressLocality: SITE.address.locality,
                addressRegion: SITE.address.region,
                addressCountry: SITE.address.country,
              },
              telephone: SITE.phone,
              email: SITE.email,
              serviceType: [
                "Web Development",
                "AI Development",
                "Mobile App Development",
                "SaaS Design",
                "WordPress Development",
                "Shopify Store Development",
                "Brand & UI Design",
                "SEO & Analytics",
                "Performance Optimization",
              ],
            },
            {
              "@type": "LocalBusiness",
              "@id": `${SITE.origin}/#localbusiness`,
              name: SITE.name,
              url: SITE.origin,
              image: SITE.defaultImage,
              telephone: SITE.phone,
              email: SITE.email,
              priceRange: "$$$",
              address: {
                "@type": "PostalAddress",
                addressLocality: SITE.address.locality,
                addressRegion: SITE.address.region,
                addressCountry: SITE.address.country,
              },
              areaServed: { "@type": "Place", name: "Worldwide" },
              parentOrganization: { "@id": `${SITE.origin}/#organization` },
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

const GTM_ID = "GTM-5W4NFGZ8";
const GTM_HEAD_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: GTM_HEAD_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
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
      return (data?.value ?? {}) as { ga4_id?: string; meta_pixel_id?: string; gtm_id?: string };
    },
    staleTime: 5 * 60_000,
  });
  useEffect(() => {
    if (data && (data.ga4_id || data.meta_pixel_id || data.gtm_id)) {
      loadAnalytics(data);
    }
  }, [data]);
  return null;
}
