import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Linkedin } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Contact } from "@/components/site/Contact";
import { useSetting, useCollection } from "@/lib/cms";
import { breadcrumbJsonLd, buildMeta, SITE } from "@/lib/seo";
import { safeHref } from "@/lib/utils";

const TITLE = "Contact Ai PressKnight | Start a Web Project";
const DESCRIPTION =
  "Tell us about your project. We reply within 24 hours with a clear plan, timeline and quote. Based in Dhaka, Bangladesh — serving clients worldwide.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => {
    const base = buildMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/contact",
      keywords:
        "contact ai pressknight, hire web development agency, project inquiry, web design quote, dhaka bangladesh web agency",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${SITE.origin}/contact`,
            name: TITLE,
            description: DESCRIPTION,
            mainEntity: { "@id": `${SITE.origin}/#organization` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])),
        },
      ],
    };
  },
});

interface FooterData {
  phone?: string;
  email?: string;
  address?: string;
}
interface SocialLink { id: string; icon: string; url: string }

function ContactInfoStrip() {
  const { data } = useSetting<FooterData>("footer");
  const phone = data?.phone ?? "+8801401075517";
  const email = data?.email ?? "aipress.knight.jvai@gmail.com";
  const address = data?.address ?? "Dhaka, Bangladesh";
  const { data: socials } = useCollection<SocialLink>("social_links");
  const linkedin = socials?.find((s) => s.icon === "Linkedin")?.url;

  const cards: Array<{ icon: typeof Mail; label: string; value: string; href: string; external?: boolean }> = [
    { icon: Phone, label: "Call us", value: phone, href: `tel:${phone.replace(/\s+/g, "")}` },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    {
      icon: MapPin,
      label: "Visit",
      value: address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      external: true,
    },
  ];
  if (linkedin) {
    cards.push({ icon: Linkedin, label: "LinkedIn", value: "Connect with us", href: safeHref(linkedin), external: true });
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="premium-card group flex items-start gap-4 p-5 transition-all hover:border-primary/50 hover:shadow-glow-sm"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary/10 ring-1 ring-primary/20 transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="mt-1 truncate text-sm font-medium text-foreground">{c.value}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Get in touch"
        title="Let's start your project"
        description="We reply within 24 hours with a clear plan, timeline and quote. Based in Dhaka — serving clients worldwide."
      />
      <ContactInfoStrip />
      <Contact />
    </PageShell>
  );
}
