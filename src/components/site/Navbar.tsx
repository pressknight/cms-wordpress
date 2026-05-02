import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "Services", href: "/#services", to: "/", hash: "services" },
  { label: "Work", href: "/work", to: "/work" },
  { label: "Journal", href: "/blog", to: "/blog" },
  { label: "Process", href: "/#process", to: "/", hash: "process" },
  { label: "Contact", href: "/#contact", to: "/", hash: "contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        style={{
          backdropFilter: "blur(28px) saturate(180%)",
          WebkitBackdropFilter: "blur(28px) saturate(180%)",
          backgroundColor: scrolled
            ? "oklch(0.05 0.008 260 / 0.72)"
            : "oklch(0.06 0.008 260 / 0.55)",
        }}
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-500 sm:px-6 ${
          scrolled ? "border-border/60 shadow-elegant" : "border-border/30"
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <div className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary shadow-glow-sm">
            <span className="font-display text-base font-bold text-primary-foreground">♞</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold tracking-tight">Ai PressKnight</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Web Studio</div>
          </div>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="/#contact"
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow-sm transition-all hover:shadow-glow"
          >
            Start a Project
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-full border border-border/50 bg-white/[0.03] md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong absolute left-4 right-4 top-20 rounded-2xl p-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-gradient-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Start a Project
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
