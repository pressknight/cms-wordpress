import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 pt-20">
      <div className="container relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1.1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary shadow-glow-sm">
                <span className="font-display text-base font-bold text-primary-foreground">♞</span>
              </div>
              <div className="font-display text-lg font-bold tracking-tight">Ai PressKnight</div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              At Ai PressKnight, we deliver cutting-edge web solutions that are fast, flexible, and designed for success.
            </p>
          </div>

          {/* Services — bulleted, reference style */}
          <div>
            <h4 className="font-display text-base font-semibold">Services</h4>
            <ul className="mt-5 space-y-3">
              {[
                "Web Development",
                "AI Development",
                "Mobile App Development",
                "SaaS Design",
                "WordPress Development",
                "Shopify Store",
                "Graphic Design",
              ].map((s) => (
                <li key={s} className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  <a href="#">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base font-semibold">Contact Us</h4>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
                +1 (415) 555-0123
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 text-primary" />
                hello@aipressknight.com
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 text-primary" />
                <span>San Francisco · Remote worldwide</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-base font-semibold">Newsletter</h4>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Stay connected with innovation. Subscribe for expert insights, latest releases, and studio-exclusive offers.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex overflow-hidden rounded-full border border-border/60 bg-white/[0.02] focus-within:border-primary/50"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="bg-gradient-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-glow-sm"
              >
                Subscribe
              </button>
            </form>

            <div className="mt-7">
              <h5 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">Follow Us</h5>
              <div className="mt-4 flex gap-3">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Watermark + copyright */}
        <div className="relative mt-20 border-t border-border/60 pt-8">
          <p className="text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ai PressKnight · All Rights Reserved
          </p>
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
