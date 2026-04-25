import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { LogOut, Plus, Trash2, Save, ArrowUp, ArrowDown, Inbox, Mail, Activity, CheckCircle2, XCircle, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({ meta: [{ title: "Admin — Ai PressKnight" }, { name: "robots", content: "noindex" }] }),
});

const COLLECTIONS = [
  { key: "stats", label: "Stats", fields: [
    { name: "value", label: "Value", type: "text" },
    { name: "label", label: "Label", type: "text" },
  ]},
  { key: "services", label: "Services", fields: [
    { name: "icon", label: "Icon name", type: "text", hint: "e.g. Palette, Code2, Rocket" },
    { name: "title", label: "Title", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ]},
  { key: "projects", label: "Projects", fields: [
    { name: "title", label: "Title", type: "text" },
    { name: "category", label: "Category", type: "text" },
    { name: "year", label: "Year", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "image_url", label: "Image URL", type: "text" },
    { name: "project_url", label: "Project URL", type: "text" },
  ]},
  { key: "why_us", label: "Why Us", fields: [
    { name: "icon", label: "Icon name", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ]},
  { key: "process_steps", label: "Process", fields: [
    { name: "step_number", label: "Step #", type: "text" },
    { name: "title", label: "Title", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ]},
  { key: "testimonials", label: "Testimonials", fields: [
    { name: "client_name", label: "Client name", type: "text" },
    { name: "company", label: "Company", type: "text" },
    { name: "role", label: "Role", type: "text" },
    { name: "review", label: "Review", type: "textarea" },
    { name: "image_url", label: "Image URL", type: "text" },
    { name: "rating", label: "Rating (1-5)", type: "number" },
  ]},
  { key: "team_members", label: "Team", fields: [
    { name: "name", label: "Name", type: "text" },
    { name: "role", label: "Role", type: "text" },
    { name: "expertise", label: "Expertise", type: "text" },
    { name: "bio", label: "Bio", type: "textarea" },
    { name: "image_url", label: "Image URL", type: "text" },
  ]},
  { key: "footer_links", label: "Footer Links", fields: [
    { name: "label", label: "Label", type: "text" },
    { name: "url", label: "URL", type: "text" },
    { name: "category", label: "Category", type: "text", hint: "e.g. services" },
  ]},
  { key: "social_links", label: "Social Links", fields: [
    { name: "icon", label: "Icon", type: "text", hint: "Facebook, Instagram, Linkedin, Twitter, Youtube, Github" },
    { name: "url", label: "URL", type: "text" },
  ]},
  { key: "blog_categories", label: "Blog Categories", fields: [
    { name: "slug", label: "Slug", type: "text", hint: "url-friendly, e.g. insights" },
    { name: "name", label: "Name", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
  ]},
  { key: "posts", label: "Blog Posts", fields: [
    { name: "slug", label: "Slug", type: "text", hint: "url-friendly, unique" },
    { name: "title", label: "Title", type: "text" },
    { name: "excerpt", label: "Excerpt", type: "textarea" },
    { name: "cover_image_url", label: "Cover image URL", type: "text" },
    { name: "category_slug", label: "Category slug", type: "text", hint: "matches blog category slug" },
    { name: "author_name", label: "Author name", type: "text" },
    { name: "author_role", label: "Author role", type: "text" },
    { name: "author_image_url", label: "Author image URL", type: "text" },
    { name: "reading_minutes", label: "Read time (min)", type: "number" },
    { name: "published", label: "Published (true/false)", type: "text", hint: "type true or false" },
    { name: "published_at", label: "Publish date (ISO)", type: "text", hint: "e.g. 2026-04-24" },
    { name: "content", label: "Body (markdown)", type: "textarea" },
    { name: "seo_title", label: "SEO title", type: "text" },
    { name: "seo_description", label: "SEO description", type: "textarea" },
    { name: "og_image_url", label: "OG image URL", type: "text" },
  ]},
  { key: "case_studies", label: "Case Studies", fields: [
    { name: "slug", label: "Slug", type: "text", hint: "unique, url-friendly" },
    { name: "title", label: "Title", type: "text" },
    { name: "client", label: "Client", type: "text" },
    { name: "industry", label: "Industry", type: "text" },
    { name: "year", label: "Year", type: "text" },
    { name: "summary", label: "Summary", type: "textarea" },
    { name: "hero_image_url", label: "Hero image URL", type: "text" },
    { name: "problem", label: "Problem", type: "textarea" },
    { name: "solution", label: "Solution", type: "textarea" },
    { name: "technologies", label: "Technologies (· or , separated)", type: "text" },
    { name: "outcome", label: "Outcome", type: "textarea" },
    { name: "metrics", label: "Metrics JSON", type: "textarea", hint: '[{"label":"Leads","value":"+220%"}]' },
    { name: "gallery", label: "Gallery JSON", type: "textarea", hint: '["https://..."]' },
    { name: "project_url", label: "Live project URL", type: "text" },
    { name: "published", label: "Published (true/false)", type: "text" },
    { name: "seo_title", label: "SEO title", type: "text" },
    { name: "seo_description", label: "SEO description", type: "textarea" },
    { name: "og_image_url", label: "OG image URL", type: "text" },
  ]},
  { key: "cta_blocks", label: "CTA Blocks", fields: [
    { name: "key", label: "Key", type: "text", hint: "default, blog, case_study" },
    { name: "eyebrow", label: "Eyebrow", type: "text" },
    { name: "heading_1", label: "Heading line 1", type: "text" },
    { name: "heading_2", label: "Heading line 2", type: "text" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "primary_label", label: "Primary button label", type: "text" },
    { name: "primary_href", label: "Primary button link", type: "text" },
    { name: "secondary_label", label: "Secondary button label", type: "text" },
    { name: "secondary_href", label: "Secondary button link", type: "text" },
  ]},
] as const;

const SETTINGS = [
  { key: "hero", label: "Hero", fields: ["eyebrow","heading_1","heading_2","heading_3","subheading","primary_cta_label","primary_cta_href","secondary_cta_label","secondary_cta_href","badge_count","badge_subtitle"] },
  { key: "cta", label: "Final CTA", fields: ["eyebrow","heading_1","heading_2","description","primary_cta_label","primary_cta_href","secondary_cta_label","secondary_cta_href"] },
  { key: "footer", label: "Footer", fields: ["company_name","description","phone","email","address","newsletter_title","newsletter_description","copyright"] },
  { key: "analytics", label: "Analytics", fields: ["ga4_id","meta_pixel_id","gtm_id"] },
] as const;

function AdminPage() {
  const { session, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [grantingAdmin, setGrantingAdmin] = useState(false);

  useEffect(() => {
    if (!loading && !session) navigate({ to: "/auth" });
  }, [session, loading, navigate]);

  async function makeMeAdmin() {
    if (!session) return;
    setGrantingAdmin(true);
    try {
      // Check if any admin exists
      const { count } = await supabase.from("user_roles").select("*", { count: "exact", head: true }).eq("role", "admin");
      if ((count ?? 0) > 0) {
        toast.error("An admin already exists. Ask them to grant you access.");
        return;
      }
      const { error } = await supabase.from("user_roles").insert({ user_id: session.user.id, role: "admin" });
      if (error) throw error;
      toast.success("You are now admin. Reloading…");
      setTimeout(() => window.location.reload(), 800);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setGrantingAdmin(false);
    }
  }

  if (loading) return <div className="min-h-screen grid place-items-center bg-background text-muted-foreground">Loading…</div>;
  if (!session) return null;

  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center bg-background px-6">
        <div className="glass-strong max-w-md rounded-3xl border border-border/60 p-8 text-center shadow-elegant">
          <h1 className="font-display text-2xl font-bold">Admin access required</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Your account ({session.user.email}) is not an admin. If you're the first user, claim admin below.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button onClick={makeMeAdmin} disabled={grantingAdmin}>
              {grantingAdmin ? "Granting…" : "Claim first-admin role"}
            </Button>
            <Button variant="outline" onClick={signOut}>Sign out</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-display font-bold tracking-tight">Ai PressKnight</Link>
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Admin</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">{session.user.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}><LogOut className="h-3.5 w-3.5 mr-1.5" />Sign out</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-6 py-10">
        <h1 className="font-display text-3xl font-bold tracking-tight">Content Manager</h1>
        <p className="mt-2 text-sm text-muted-foreground">All changes are saved to your database and reflected on the site instantly.</p>

        <Tabs defaultValue="leads" className="mt-8">
          <TabsList className="flex h-auto flex-wrap justify-start gap-1 bg-transparent p-0">
            <TabsTrigger value="leads"><Inbox className="h-3.5 w-3.5 mr-1.5" />Leads</TabsTrigger>
            <TabsTrigger value="diagnostics"><Activity className="h-3.5 w-3.5 mr-1.5" />Diagnostics</TabsTrigger>
            {SETTINGS.map((s) => <TabsTrigger key={s.key} value={s.key}>{s.label}</TabsTrigger>)}
            {COLLECTIONS.map((c) => <TabsTrigger key={c.key} value={c.key}>{c.label}</TabsTrigger>)}
          </TabsList>

          <TabsContent value="leads" className="mt-6">
            <LeadsManager />
          </TabsContent>
          <TabsContent value="diagnostics" className="mt-6">
            <DiagnosticsPanel />
          </TabsContent>
          {SETTINGS.map((s) => (
            <TabsContent key={s.key} value={s.key} className="mt-6">
              <SettingsEditor settingKey={s.key} fields={[...s.fields]} />
            </TabsContent>
          ))}
          {COLLECTIONS.map((c) => (
            <TabsContent key={c.key} value={c.key} className="mt-6">
              <CollectionEditor table={c.key} fields={c.fields as unknown as FieldDef[]} />
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}

interface FieldDef { name: string; label: string; type: string; hint?: string }

function SettingsEditor({ settingKey, fields }: { settingKey: string; fields: string[] }) {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["admin_settings", settingKey],
    queryFn: async () => {
      const { data } = await supabase.from("site_settings").select("value").eq("key", settingKey).maybeSingle();
      return (data?.value ?? {}) as Record<string, string>;
    },
  });
  const [form, setForm] = useState<Record<string, string>>({});
  useEffect(() => { if (data) setForm(data); }, [data]);

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("site_settings").upsert({ key: settingKey, value: form });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["site_settings", settingKey] });
      qc.invalidateQueries({ queryKey: ["admin_settings", settingKey] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="rounded-2xl border border-border/60 bg-surface p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const isLong = f === "description" || f === "subheading" || f === "newsletter_description";
          return (
            <div key={f} className={isLong ? "sm:col-span-2" : ""}>
              <Label htmlFor={f} className="capitalize">{f.replace(/_/g, " ")}</Label>
              {isLong ? (
                <Textarea id={f} value={form[f] ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="mt-1.5" rows={3} />
              ) : (
                <Input id={f} value={form[f] ?? ""} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="mt-1.5" />
              )}
            </div>
          );
        })}
      </div>
      <Button onClick={() => save.mutate()} disabled={save.isPending} className="mt-6"><Save className="h-3.5 w-3.5 mr-1.5" />{save.isPending ? "Saving…" : "Save changes"}</Button>
    </div>
  );
}

function CollectionEditor({ table, fields }: { table: string; fields: FieldDef[] }) {
  const qc = useQueryClient();
  const { data: items } = useQuery({
    queryKey: ["admin_collection", table],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase.from(table as any) as any).select("*").order("display_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Array<Record<string, unknown> & { id: string; display_order: number }>;
    },
  });

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["admin_collection", table] });
    qc.invalidateQueries({ queryKey: ["collection", table] });
  };

  const addItem = useMutation({
    mutationFn: async () => {
      const blank: Record<string, unknown> = { display_order: (items?.length ?? 0) + 1 };
      for (const f of fields) blank[f.name] = f.type === "number" ? 0 : "";
      // Set defaults for required NOT NULL columns
      if (table === "services" || table === "why_us") { blank.icon = blank.icon || "Sparkles"; blank.title = blank.title || "New item"; blank.description = blank.description || "Description"; }
      if (table === "projects") { blank.title = blank.title || "New project"; blank.category = blank.category || "Category"; }
      if (table === "testimonials") { blank.client_name = blank.client_name || "Client"; blank.review = blank.review || "Review"; blank.rating = blank.rating || 5; }
      if (table === "team_members") { blank.name = blank.name || "Name"; blank.role = blank.role || "Role"; }
      if (table === "stats") { blank.value = blank.value || "100+"; blank.label = blank.label || "Label"; }
      if (table === "process_steps") { blank.step_number = blank.step_number || "01"; blank.title = blank.title || "Step"; blank.description = blank.description || "Description"; }
      if (table === "footer_links") { blank.label = blank.label || "Link"; blank.url = blank.url || "#"; blank.category = blank.category || "services"; }
      if (table === "social_links") { blank.icon = blank.icon || "Linkedin"; blank.url = blank.url || "#"; }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await supabase.from(table as any).insert(blank);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Added"); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const updateItem = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Record<string, unknown> }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await supabase.from(table as any).update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Saved"); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await supabase.from(table as any).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Deleted"); refresh(); },
    onError: (e: Error) => toast.error(e.message),
  });

  async function reorder(idx: number, dir: -1 | 1) {
    if (!items) return;
    const a = items[idx]; const b = items[idx + dir];
    if (!a || !b) return;
    await Promise.all([
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      supabase.from(table as any).update({ display_order: b.display_order }).eq("id", a.id),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      supabase.from(table as any).update({ display_order: a.display_order }).eq("id", b.id),
    ]);
    refresh();
  }

  return (
    <div className="space-y-4">
      <Button onClick={() => addItem.mutate()} disabled={addItem.isPending}><Plus className="h-3.5 w-3.5 mr-1.5" />Add new</Button>
      <div className="space-y-3">
        {(items ?? []).map((item, idx) => (
          <ItemCard key={item.id} item={item} fields={fields} idx={idx} total={items?.length ?? 0}
            onSave={(patch) => updateItem.mutate({ id: item.id, patch })}
            onDelete={() => { if (confirm("Delete this item?")) deleteItem.mutate(item.id); }}
            onMove={(dir) => reorder(idx, dir)}
          />
        ))}
      </div>
    </div>
  );
}

function ItemCard({ item, fields, idx, total, onSave, onDelete, onMove }: {
  item: Record<string, unknown> & { id: string };
  fields: FieldDef[];
  idx: number; total: number;
  onSave: (patch: Record<string, unknown>) => void;
  onDelete: () => void;
  onMove: (dir: -1 | 1) => void;
}) {
  const [form, setForm] = useState<Record<string, unknown>>(item);
  useEffect(() => setForm(item), [item]);

  return (
    <div className="rounded-2xl border border-border/60 bg-surface p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <Label className="text-xs">{f.label}{f.hint && <span className="ml-1 text-muted-foreground">({f.hint})</span>}</Label>
            {f.type === "textarea" ? (
              <Textarea value={String(form[f.name] ?? "")} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} className="mt-1" rows={2} />
            ) : (
              <Input type={f.type} value={String(form[f.name] ?? "")} onChange={(e) => setForm({ ...form, [f.name]: f.type === "number" ? Number(e.target.value) : e.target.value })} className="mt-1" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Button size="sm" onClick={() => onSave(form)}><Save className="h-3.5 w-3.5 mr-1.5" />Save</Button>
        <Button size="sm" variant="outline" disabled={idx === 0} onClick={() => onMove(-1)}><ArrowUp className="h-3.5 w-3.5" /></Button>
        <Button size="sm" variant="outline" disabled={idx === total - 1} onClick={() => onMove(1)}><ArrowDown className="h-3.5 w-3.5" /></Button>
        <Button size="sm" variant="destructive" onClick={onDelete} className="ml-auto"><Trash2 className="h-3.5 w-3.5" /></Button>
      </div>
    </div>
  );
}

type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost";
interface Lead {
  id: string;
  name: string;
  email: string;
  business_name: string | null;
  project_type: string | null;
  message: string;
  status: LeadStatus;
  notes: string | null;
  source: string | null;
  created_at: string;
}
const STATUSES: LeadStatus[] = ["new", "contacted", "qualified", "won", "lost"];

function LeadsManager() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<LeadStatus | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const { data: leads, isLoading } = useQuery({
    queryKey: ["admin_leads", filter],
    queryFn: async () => {
      let q = supabase.from("leads").select("*").order("created_at", { ascending: false });
      if (filter !== "all") q = q.eq("status", filter);
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as Lead[];
    },
  });

  const updateLead = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<Lead> }) => {
      const { error } = await supabase.from("leads").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Lead updated");
      qc.invalidateQueries({ queryKey: ["admin_leads"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteLead = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("leads").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Lead deleted");
      qc.invalidateQueries({ queryKey: ["admin_leads"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const counts = (leads ?? []).reduce<Record<string, number>>((acc, l) => {
    acc[l.status] = (acc[l.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {(["all", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
              filter === s
                ? "border-primary/60 bg-primary/15 text-foreground"
                : "border-border/60 bg-white/[0.02] text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
            {s !== "all" && counts[s] ? <span className="ml-1.5 text-muted-foreground">({counts[s]})</span> : null}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border/60 bg-surface">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading leads…</div>
        ) : !leads || leads.length === 0 ? (
          <div className="p-12 text-center">
            <Inbox className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm text-muted-foreground">No leads yet. Submissions from the website will appear here.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border/60">
            {leads.map((lead) => {
              const open = openId === lead.id;
              return (
                <li key={lead.id} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-base font-semibold">{lead.name}</span>
                        <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                          <Mail className="h-3 w-3" />{lead.email}
                        </a>
                        <StatusBadge status={lead.status} />
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {lead.business_name ? `${lead.business_name} · ` : ""}
                        {lead.project_type ? `${lead.project_type} · ` : ""}
                        {new Date(lead.created_at).toLocaleString()}
                      </div>
                      <p className={`mt-2 text-sm text-muted-foreground ${open ? "" : "line-clamp-2"}`}>{lead.message}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={lead.status}
                        onChange={(e) => updateLead.mutate({ id: lead.id, patch: { status: e.target.value as LeadStatus } })}
                        className="rounded-md border border-border/60 bg-background px-2 py-1 text-xs"
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <Button size="sm" variant="outline" onClick={() => setOpenId(open ? null : lead.id)}>
                        {open ? "Hide" : "View"}
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => { if (confirm("Delete lead?")) deleteLead.mutate(lead.id); }}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                  {open && (
                    <div className="mt-4 grid gap-3 rounded-xl border border-border/60 bg-background/40 p-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <Label className="text-xs">Internal notes</Label>
                        <Textarea
                          rows={3}
                          defaultValue={lead.notes ?? ""}
                          onBlur={(e) => {
                            if ((e.target.value || "") !== (lead.notes || "")) {
                              updateLead.mutate({ id: lead.id, patch: { notes: e.target.value } });
                            }
                          }}
                          className="mt-1"
                          placeholder="Add notes about this lead…"
                        />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: LeadStatus }) {
  const styles: Record<LeadStatus, string> = {
    new: "border-primary/40 bg-primary/15 text-foreground",
    contacted: "border-border/60 bg-white/[0.04] text-muted-foreground",
    qualified: "border-amber-500/40 bg-amber-500/10 text-amber-200",
    won: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
    lost: "border-destructive/40 bg-destructive/10 text-destructive",
  };
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${styles[status]}`}>
      {status}
    </span>
  );
}

interface DiagnosticsState {
  configuredGtm?: string;
  configuredGa4?: string;
  configuredPixel?: string;
  gtmScriptInDom: boolean;
  gtmNoscriptInDom: boolean;
  dataLayerExists: boolean;
  dataLayerEvents: string[];
  containersDetected: string[];
  gtagDefined: boolean;
  ga4ScriptInDom: boolean;
  fbqDefined: boolean;
  pixelScriptInDom: boolean;
  checkedAt: string;
}

function DiagnosticsPanel() {
  const { data: settings, isLoading: settingsLoading } = useQuery({
    queryKey: ["admin_settings", "analytics"],
    queryFn: async () => {
      const { data } = await supabase.from("site_settings").select("value").eq("key", "analytics").maybeSingle();
      return (data?.value ?? {}) as { ga4_id?: string; meta_pixel_id?: string; gtm_id?: string };
    },
  });

  const [state, setState] = useState<DiagnosticsState | null>(null);

  function runChecks() {
    if (typeof window === "undefined") return;
    const dl = (window.dataLayer ?? []) as unknown[];

    // Detect GTM script tags + noscript fallback
    const allScripts = Array.from(document.querySelectorAll("script"));
    const gtmScripts = allScripts.filter((s) => (s.src || "").includes("googletagmanager.com/gtm.js"));
    const ga4Scripts = allScripts.filter((s) => (s.src || "").includes("googletagmanager.com/gtag/js"));
    const pixelScripts = allScripts.filter((s) => (s.src || "").includes("connect.facebook.net"));
    const gtmNoscripts = Array.from(document.querySelectorAll("noscript")).some((n) =>
      (n.innerHTML || "").includes("googletagmanager.com/ns.html"),
    );

    // Pull GTM container IDs from loaded scripts
    const containersDetected = Array.from(
      new Set(
        gtmScripts
          .map((s) => {
            try {
              const u = new URL(s.src);
              return u.searchParams.get("id") ?? "";
            } catch {
              return "";
            }
          })
          .filter(Boolean),
      ),
    );

    // Sample dataLayer event names (best-effort)
    const dataLayerEvents = dl
      .map((entry) => {
        if (entry && typeof entry === "object" && "event" in (entry as Record<string, unknown>)) {
          const ev = (entry as Record<string, unknown>).event;
          return typeof ev === "string" ? ev : null;
        }
        return null;
      })
      .filter((v): v is string => Boolean(v))
      .slice(-10);

    setState({
      configuredGtm: settings?.gtm_id?.trim() || undefined,
      configuredGa4: settings?.ga4_id?.trim() || undefined,
      configuredPixel: settings?.meta_pixel_id?.trim() || undefined,
      gtmScriptInDom: gtmScripts.length > 0,
      gtmNoscriptInDom: gtmNoscripts,
      dataLayerExists: Array.isArray(window.dataLayer),
      dataLayerEvents,
      containersDetected,
      gtagDefined: typeof window.gtag === "function",
      ga4ScriptInDom: ga4Scripts.length > 0,
      fbqDefined: typeof window.fbq === "function",
      pixelScriptInDom: pixelScripts.length > 0,
      checkedAt: new Date().toLocaleTimeString(),
    });
  }

  useEffect(() => {
    if (!settingsLoading) {
      // small delay so analytics scripts have a chance to inject
      const t = setTimeout(runChecks, 600);
      return () => clearTimeout(t);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settingsLoading, settings?.gtm_id, settings?.ga4_id, settings?.meta_pixel_id]);

  function fireTestEvent() {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "admin_diagnostics_test", source: "admin", ts: Date.now() });
    toast.success("Pushed test event to dataLayer");
    setTimeout(runChecks, 200);
  }

  const gtmConfigured = Boolean(settings?.gtm_id?.trim());
  const ga4Configured = Boolean(settings?.ga4_id?.trim());
  const pixelConfigured = Boolean(settings?.meta_pixel_id?.trim());

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border/60 bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">Tag & analytics diagnostics</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Live snapshot of GTM, GA4, and Meta Pixel runtime status on this admin page.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={runChecks}>
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />Re-check
            </Button>
            <Button size="sm" onClick={fireTestEvent}>Fire test event</Button>
          </div>
        </div>
        {state?.checkedAt && (
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Last check: {state.checkedAt}
          </p>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <DiagCard
          title="Google Tag Manager"
          configured={gtmConfigured}
          configuredId={state?.configuredGtm}
          checks={[
            { label: "Container ID configured", ok: gtmConfigured },
            { label: "GTM script injected (gtm.js)", ok: !!state?.gtmScriptInDom },
            { label: "<noscript> fallback present", ok: !!state?.gtmNoscriptInDom },
            { label: "window.dataLayer is an array", ok: !!state?.dataLayerExists },
            {
              label: `Container detected${state?.containersDetected.length ? `: ${state.containersDetected.join(", ")}` : ""}`,
              ok: !!state?.containersDetected.length && (!gtmConfigured || state.containersDetected.includes(state.configuredGtm ?? "")),
            },
          ]}
        />
        <DiagCard
          title="Google Analytics 4"
          configured={ga4Configured}
          configuredId={state?.configuredGa4}
          checks={[
            { label: "Measurement ID configured", ok: ga4Configured },
            { label: "gtag.js script injected", ok: !!state?.ga4ScriptInDom },
            { label: "window.gtag() available", ok: !!state?.gtagDefined },
          ]}
        />
        <DiagCard
          title="Meta Pixel"
          configured={pixelConfigured}
          configuredId={state?.configuredPixel}
          checks={[
            { label: "Pixel ID configured", ok: pixelConfigured },
            { label: "fbevents.js script injected", ok: !!state?.pixelScriptInDom },
            { label: "window.fbq() available", ok: !!state?.fbqDefined },
          ]}
        />
      </div>

      <div className="rounded-2xl border border-border/60 bg-surface p-6">
        <h3 className="font-display text-base font-semibold">Recent dataLayer events</h3>
        <p className="mt-1 text-xs text-muted-foreground">Last 10 events pushed to <code className="rounded bg-white/5 px-1 py-0.5">window.dataLayer</code>.</p>
        {state?.dataLayerEvents.length ? (
          <ul className="mt-4 space-y-1 font-mono text-xs">
            {state.dataLayerEvents.map((ev, i) => (
              <li key={`${ev}-${i}`} className="rounded border border-border/40 bg-white/[0.02] px-3 py-1.5 text-muted-foreground">
                {ev}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-xs text-muted-foreground">No named events captured yet. Try “Fire test event”.</p>
        )}
      </div>

      <div className="rounded-2xl border border-border/60 bg-surface/60 p-6 text-xs text-muted-foreground">
        <p className="font-medium text-foreground">Notes</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Tags are loaded once per session. If you just saved a new ID, hard-refresh the page to re-trigger the loader.</li>
          <li>Ad-blockers and privacy extensions can prevent GTM/GA/Pixel scripts from injecting — diagnostics will show them as missing.</li>
          <li>Verify trigger/tag firing inside GTM Preview mode for a full audit; this panel only confirms the container loaded.</li>
        </ul>
      </div>
    </div>
  );
}

function DiagCard({
  title,
  configured,
  configuredId,
  checks,
}: {
  title: string;
  configured: boolean;
  configuredId?: string;
  checks: { label: string; ok: boolean }[];
}) {
  const allOk = configured && checks.every((c) => c.ok);
  return (
    <div className="rounded-2xl border border-border/60 bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold">{title}</h3>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {configuredId ? configuredId : "Not configured"}
          </p>
        </div>
        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
            !configured
              ? "border-border/60 bg-white/[0.04] text-muted-foreground"
              : allOk
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-amber-500/40 bg-amber-500/10 text-amber-200"
          }`}
        >
          {!configured ? "Off" : allOk ? "Healthy" : "Issue"}
        </span>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {checks.map((c) => (
          <li key={c.label} className="flex items-start gap-2">
            {c.ok ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            )}
            <span className={c.ok ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
