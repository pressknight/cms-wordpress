import { Github, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 pt-20 pb-10">
      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary shadow-glow-sm">
                <span className="font-display text-base font-bold text-primary-foreground">♞</span>
              </div>
              <div className="leading-tight">
                <div className="font-display text-base font-bold tracking-tight">Ai PressKnight</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Web Studio</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A boutique web development studio crafting premium digital experiences for ambitious brands worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Studio" links={["Services", "Portfolio", "Process", "Team"]} />
          <FooterCol title="Resources" links={["Blog", "Case studies", "FAQ", "Pricing"]} />
          <FooterCol title="Contact">
            <li className="text-sm text-muted-foreground">hello@aipressknight.com</li>
            <li className="text-sm text-muted-foreground">+1 (415) 555-0123</li>
            <li className="text-sm text-muted-foreground">San Francisco · Remote</li>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ai PressKnight. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, children }: { title: string; links?: string[]; children?: React.ReactNode }) {
  return (
    <div>
      <div className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-foreground">{title}</div>
      <ul className="space-y-3">
        {links?.map((l) => (
          <li key={l}>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l}
            </a>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}
