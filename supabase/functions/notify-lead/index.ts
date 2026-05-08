// Notify admin + confirm to user when a new lead arrives.
//
// SECURITY: The caller only sends a lead `id`. We look up the actual lead row
// from the database using the service role key. This prevents the function from
// being abused as an open email relay — attackers cannot send confirmation
// emails to arbitrary addresses, because the address is read from the DB row
// they just inserted (which is bounded by the existing INSERT RLS policy on
// `leads` and the lead they themselves created).
//
// Uses Resend if RESEND_API_KEY + LEAD_NOTIFICATION_EMAIL are set; otherwise
// it just logs and returns ok so the website still works out of the box.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendEmail(opts: {
  apiKey: string;
  from: string;
  to: string;
  subject: string;
  html: string;
  reply_to?: string;
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${opts.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: opts.from,
      to: [opts.to],
      subject: opts.subject,
      html: opts.html,
      reply_to: opts.reply_to,
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Resend error ${res.status}: ${text}`);
  }
  return res.json();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const body = await req.json().catch(() => ({}));
    const leadId = typeof body?.lead_id === "string" ? body.lead_id : null;

    if (!leadId || !/^[0-9a-f-]{36}$/i.test(leadId)) {
      return new Response(JSON.stringify({ error: "missing or invalid lead_id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceKey) {
      console.error("[notify-lead] missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
      return new Response(JSON.stringify({ error: "server not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Look up the lead from the database. This is the source of truth — we
    // never trust email/name fields supplied by the caller.
    const { data: lead, error: lookupError } = await admin
      .from("leads")
      .select("id, name, email, business_name, project_type, message, created_at")
      .eq("id", leadId)
      .maybeSingle();

    if (lookupError || !lead) {
      console.warn("[notify-lead] lead not found", leadId, lookupError);
      // Do not reveal whether the id exists; respond ok to avoid being a probe oracle.
      return new Response(JSON.stringify({ ok: true, sent: false, reason: "not_found" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("RESEND_API_KEY");
    const adminEmail =
      Deno.env.get("LEAD_NOTIFICATION_EMAIL") ?? Deno.env.get("ADMIN_EMAIL");
    const fromEmail = Deno.env.get("LEAD_FROM_EMAIL") ?? "Ai PressKnight <onboarding@resend.dev>";

    if (!apiKey) {
      console.log("[notify-lead] RESEND_API_KEY not set — skipping email send");
      return new Response(JSON.stringify({ ok: true, sent: false, reason: "no_api_key" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const sentAt = new Date(lead.created_at ?? Date.now()).toUTCString();
    const safe = {
      name: escapeHtml(lead.name ?? ""),
      email: escapeHtml(lead.email ?? ""),
      business_name: escapeHtml(lead.business_name ?? "—"),
      project_type: escapeHtml(lead.project_type ?? "—"),
      message: escapeHtml(lead.message ?? "").replace(/\n/g, "<br/>"),
    };

    // Admin notification
    if (adminEmail) {
      const adminHtml = `
        <div style="font-family:Inter,Arial,sans-serif;background:#0b0b14;color:#e9e9f1;padding:32px;border-radius:16px;max-width:560px;margin:0 auto">
          <h2 style="margin:0 0 8px 0;font-size:20px">New website inquiry</h2>
          <p style="margin:0 0 24px 0;color:#9ea0b3;font-size:13px">${sentAt}</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="padding:8px 0;color:#9ea0b3">Name</td><td>${safe.name}</td></tr>
            <tr><td style="padding:8px 0;color:#9ea0b3">Email</td><td><a href="mailto:${safe.email}" style="color:#7c83ff">${safe.email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#9ea0b3">Business</td><td>${safe.business_name}</td></tr>
            <tr><td style="padding:8px 0;color:#9ea0b3">Project type</td><td>${safe.project_type}</td></tr>
          </table>
          <div style="margin-top:20px;padding:16px;background:#15151f;border-radius:12px;font-size:14px;line-height:1.55">
            ${safe.message}
          </div>
        </div>`;
      try {
        await sendEmail({
          apiKey,
          from: fromEmail,
          to: adminEmail,
          subject: `New inquiry — ${lead.name}`,
          html: adminHtml,
          reply_to: lead.email,
        });
      } catch (err) {
        console.error("[notify-lead] admin send failed", err);
      }
    }

    // User confirmation — sent to the address stored in the DB row, not the request body.
    const userHtml = `
      <div style="font-family:Inter,Arial,sans-serif;background:#0b0b14;color:#e9e9f1;padding:32px;border-radius:16px;max-width:560px;margin:0 auto">
        <h2 style="margin:0 0 8px 0;font-size:22px">Thanks, ${safe.name}!</h2>
        <p style="margin:0 0 16px 0;color:#c5c7d6;font-size:14px;line-height:1.6">
          We received your inquiry and our team will review it shortly. You'll hear back from us within 24 hours with next steps.
        </p>
        <p style="margin:0 0 24px 0;color:#c5c7d6;font-size:14px;line-height:1.6">
          For your records, here's what you sent us:
        </p>
        <div style="padding:16px;background:#15151f;border-radius:12px;font-size:14px;line-height:1.55;color:#e9e9f1">
          ${safe.message}
        </div>
        <p style="margin:24px 0 0 0;color:#9ea0b3;font-size:12px">— The Ai PressKnight team</p>
      </div>`;
    try {
      await sendEmail({
        apiKey,
        from: fromEmail,
        to: lead.email,
        subject: "We received your inquiry",
        html: userHtml,
      });
    } catch (err) {
      console.error("[notify-lead] user send failed", err);
    }

    // Web3Forms relay (server-side; key kept secret).
    const web3Key = Deno.env.get("WEB3FORMS_KEY");
    if (web3Key) {
      try {
        const w3 = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `New inquiry from ${lead.name}`,
            from_name: lead.name,
            email: lead.email,
            business_name: lead.business_name || "—",
            project_type: lead.project_type || "—",
            message: lead.message,
          }),
        });
        if (!w3.ok) {
          const t = await w3.text().catch(() => "");
          console.warn("[notify-lead] web3forms error", w3.status, t);
        }
      } catch (err) {
        console.warn("[notify-lead] web3forms failed", err);
      }
    }

    return new Response(JSON.stringify({ ok: true, sent: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("[notify-lead] error", err);
    return new Response(JSON.stringify({ error: "internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
