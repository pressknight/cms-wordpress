import { useState } from "react";
import {
  Mail, MapPin, Phone,
  Facebook, Instagram, Linkedin, Twitter, Youtube, Github,
  Sparkles, Loader2,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useSetting, useCollection } from "@/lib/cms";
import { safeHref } from "@/lib/utils";


const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Facebook, Instagram, Linkedin, Twitter, Youtube, Github,
};

function getSocialIcon(name: string | null | undefined): LucideIcon {
  return SOCIAL_ICONS[name ?? ""] ?? Sparkles;
}

interface FooterData {
  company_name?: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  newsletter_title?: string;
  newsletter_description?: string;
  copyright?: string;
}

interface FooterLink { id: string; label: string; url: string; category: string }
interface SocialLink { id: string; icon: string; url: string }

const FALLBACK: Required<FooterData> = {
  company_name: "Ai PressKnight",
  description: "At Ai PressKnight, we deliver cutting-edge web solutions that are fast, flexible, and designed for success.",
  phone: "+1 (415) 555-0123",
  email: "hello@aipressknight.com",
  address: "San Francisco · Remote worldwide",
  newsletter_title: "Newsletter",
  newsletter_description: "Stay connected with innovation. Subscribe for expert insights, latest releases, and studio-exclusive offers.",
  copyright: "© {year} Ai PressKnight · All Rights Reserved",
};

export function Footer() {
  const { data } = useSetting<FooterData>("footer");
  const f = { ...FALLBACK, ...(data ?? {}) };
  const { data: links } = useCollection<FooterLink>("footer_links");
  const { data: socials } = useCollection<SocialLink>("social_links");
  const services = (links ?? []).filter((l) => l.category === "services");
  const copyright = f.copyright.replace("{year}", String(new Date().getFullYear()));

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Subscription failed.");
      toast.success(data.alreadySubscribed ? "You're already subscribed!" : "Subscribed — thanks!");
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Subscription failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-border/60 pt-20">
      <div className="container relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1.1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary shadow-glow-sm">
                <span className="font-display text-base font-bold text-primary-foreground">♞</span>
              </div>
              <div className="font-display text-lg font-bold tracking-tight">{f.company_name}</div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {f.description}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Services</h4>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id} className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  <a href={safeHref(s.url)}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Contact Us</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href={`tel:${(f.phone ?? "").replace(/\s+/g, "")}`} className="flex items-center gap-2.5 transition-colors hover:text-foreground">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  {f.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${f.email}`} className="flex items-center gap-2.5 transition-colors hover:text-foreground">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  {f.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.address ?? "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-foreground"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 text-primary" />
                  <span>{f.address}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">{f.newsletter_title}</h4>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {f.newsletter_description}
            </p>
            <form
              onSubmit={onSubscribe}
              className="mt-5 flex overflow-hidden rounded-full border border-border/60 bg-white/[0.02] focus-within:border-primary/50"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 bg-gradient-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow-sm disabled:opacity-70"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {submitting ? "…" : "Subscribe"}
              </button>
            </form>

            <div className="mt-7">
              <h5 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">Follow Us</h5>
              <div className="mt-4 flex gap-3">
                {(socials ?? []).map((s) => {
                  const Icon = getSocialIcon(s.icon);
                  const label = `Follow Ai PressKnight on ${s.icon ?? "social media"}`;
                  return (
                    <a
                      key={s.id}
                      href={safeHref(s.url)}
                      aria-label={label}
                      title={label}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-20 border-t border-border/60 pt-8">
          <p className="text-center text-xs text-muted-foreground">{copyright}</p>
          <div
            aria-hidden
            className="pointer-events-none mt-6 select-none overflow-hidden text-center font-display text-[18vw] font-extrabold leading-[0.85] tracking-tighter"
            style={{
              background:
                "linear-gradient(180deg, oklch(1 0 0 / 0.04), oklch(1 0 0 / 0))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            PressKnight
          </div>
        </div>
      </div>
    </footer>
  );
}
