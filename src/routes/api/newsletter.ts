import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const AUDIENCE_ID = "79e3e2102f96704ee7392fb5dab68200-us19";
const Schema = z.object({ email: z.string().trim().email().max(255) });

export const Route = createFileRoute("/api/newsletter")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request body" }, { status: 400 });
        }
        const parsed = Schema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ error: "Invalid email" }, { status: 400 });
        }

        const apiKey =
          process.env.mailchimp_api_key ?? process.env.MAILCHIMP_API_KEY;
        if (!apiKey) {
          return Response.json(
            { error: "Newsletter is not configured." },
            { status: 500 },
          );
        }
        const dc = apiKey.split("-")[1];
        if (!dc) {
          return Response.json(
            { error: "Invalid Mailchimp API key format." },
            { status: 500 },
          );
        }

        const url = `https://${dc}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`;
        const res = await fetch(url, {
          method: "POST",
          headers: {
            Authorization: `Basic ${btoa(`anystring:${apiKey}`)}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email_address: parsed.data.email,
            status: "subscribed",
          }),
        });

        if (res.ok) return Response.json({ ok: true });
        const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
        if (
          res.status === 400 &&
          typeof data?.title === "string" &&
          (data.title as string).toLowerCase().includes("member exists")
        ) {
          return Response.json({ ok: true, alreadySubscribed: true });
        }
        const detail = typeof data?.detail === "string" ? data.detail : "Subscription failed.";
        return Response.json({ error: detail }, { status: 400 });
      },
    },
  },
});
