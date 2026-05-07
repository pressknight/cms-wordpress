import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { useSetting } from "@/lib/cms";
import { supabase } from "@/integrations/supabase/client";
import { track } from "@/lib/analytics";

interface CtaData {
  eyebrow?: string;
  heading_1?: string;
  heading_2?: string;
  description?: string;
  primary_cta_label?: string;
}

const FALLBACK: Required<CtaData> = {
  eyebrow: "Let's build together",
  heading_1: "Ready to launch a website",
  heading_2: "that finally feels premium?",
  description:
    "Tell us about your project. We'll come back within 24 hours with a clear plan, timeline, and quote.",
  primary_cta_label: "Send inquiry",
};

const PROJECT_TYPES = [
  "Marketing website",
  "E-commerce",
  "Web application",
  "Branding & design",
  "Other",
];

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  business_name: z.string().trim().max(150).optional(),
  project_type: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
  // honeypot — must be empty
  website: z.string().max(0, "Bot detected").optional(),
});

export function Contact() {
  const { data } = useSetting<CtaData>("cta");
  const c = { ...FALLBACK, ...(data ?? {}) };

  const [form, setForm] = useState({
    name: "",
    email: "",
    business_name: "",
    project_type: "",
    message: "",
    website: "", // honeypot
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = leadSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        fieldErrors[String(issue.path[0])] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields");
      return;
    }
    // Silently drop honeypot hits
    if (parsed.data.website && parsed.data.website.length > 0) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      // Simple client-side rate limit: 1 submission / 30s
      const last = Number(localStorage.getItem("lead_last_ts") ?? 0);
      if (Date.now() - last < 30_000) {
        toast.error("Please wait a moment before sending another inquiry.");
        setStatus("idle");
        return;
      }

      const { data: insertedLead, error } = await supabase
        .from("leads")
        .insert({
          name: parsed.data.name,
          email: parsed.data.email,
          business_name: parsed.data.business_name || null,
          project_type: parsed.data.project_type || null,
          message: parsed.data.message,
          source: "website",
        })
        .select("id")
        .single();
      if (error) throw error;

      // Web3Forms submission (best-effort; surfaces error if it fails outright)
      try {
        const w3 = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: "f92f4f24-f881-4225-be94-27824d2db038",
            subject: `New inquiry from ${parsed.data.name}`,
            from_name: parsed.data.name,
            email: parsed.data.email,
            business_name: parsed.data.business_name || "—",
            project_type: parsed.data.project_type || "—",
            message: parsed.data.message,
          }),
        });
        const w3json = await w3.json().catch(() => ({}));
        if (!w3.ok || w3json?.success === false) {
          console.warn("Web3Forms error:", w3json);
        }
      } catch (w3err) {
        console.warn("Web3Forms request failed:", w3err);
      }

      // Fire notification email (best-effort; do not block UX on failure).
      if (insertedLead?.id) {
        void supabase.functions
          .invoke("notify-lead", { body: { lead_id: insertedLead.id } })
          .catch(() => {});
      }

      localStorage.setItem("lead_last_ts", String(Date.now()));
      track("lead_submitted", { project_type: parsed.data.project_type });
      setStatus("success");
      setForm({
        name: "",
        email: "",
        business_name: "",
        project_type: "",
        message: "",
        website: "",
      });
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Something went wrong");
      setStatus("idle");
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32" aria-labelledby="contact-heading">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-border/60 glass-strong p-8 shadow-elegant sm:p-12 lg:p-16"
        >
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-glow opacity-70 blur-3xl" />

          <div className="relative grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow-sm" />
                {c.eyebrow}
              </div>
              <h2
                id="contact-heading"
                className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl"
              >
                <span className="text-gradient">{c.heading_1}</span>
                <br />
                <span className="text-gradient-primary">{c.heading_2}</span>
              </h2>
              <p className="mt-6 max-w-md text-base text-muted-foreground sm:text-lg">
                {c.description}
              </p>

              <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
                {[
                  "Reply within 24 hours — guaranteed",
                  "Free 30-min strategy call & quote",
                  "NDA available on request",
                  "No-pressure, no obligation",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {status === "success" ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-border/60 bg-white/[0.02] p-10 text-center backdrop-blur">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-primary shadow-glow">
                  <CheckCircle2 className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">Inquiry sent</h3>
                <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                  Thanks for reaching out. We'll review your project and reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-primary hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="rounded-2xl border-2 border-primary/30 bg-surface-elevated/80 p-6 shadow-glow-sm backdrop-blur-xl sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Your name" error={errors.name}>
                    <input
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputCls}
                      placeholder="Jane Doe"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls}
                      placeholder="you@company.com"
                    />
                  </Field>
                  <Field label="Business / brand" error={errors.business_name}>
                    <input
                      type="text"
                      autoComplete="organization"
                      value={form.business_name}
                      onChange={(e) => update("business_name", e.target.value)}
                      className={inputCls}
                      placeholder="Acme Inc."
                    />
                  </Field>
                  <Field label="Project type" error={errors.project_type}>
                    <select
                      value={form.project_type}
                      onChange={(e) => update("project_type", e.target.value)}
                      className={inputCls}
                    >
                      <option value="">Select…</option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Tell us about your project" error={errors.message}>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        className={`${inputCls} resize-none`}
                        placeholder="Goals, timeline, budget range, anything we should know."
                      />
                    </Field>
                  </div>
                </div>

                {/* Honeypot — hidden from real users */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label>
                    Website
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => update("website", e.target.value)}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-[0_0_60px_oklch(0.62_0.24_258/0.6)] disabled:opacity-70 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      {c.primary_cta_label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  By submitting you agree to be contacted about your project. We never share your details.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const inputCls =
  "mt-2 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 backdrop-blur transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 hover:border-border/80";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/80">
      {label}
      {children}
      {error && (
        <span className="mt-1 block text-[11px] font-normal normal-case tracking-normal text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}
