import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const AUDIENCE_ID = "79e3e2102f96704ee7392fb5dab68200-us19";

const Schema = z.object({
  email: z.string().trim().email().max(255),
});

/**
 * Subscribe an email to the configured Mailchimp audience.
 * Reads the API key from the server-only `mailchimp_api_key` secret.
 * The datacenter suffix is parsed from the API key (format: `xxx-usNN`).
 */
export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => Schema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.mailchimp_api_key ?? process.env.MAILCHIMP_API_KEY;
    if (!apiKey) {
      throw new Error("Newsletter is not configured.");
    }
    const dc = apiKey.split("-")[1];
    if (!dc) throw new Error("Invalid Mailchimp API key format.");

    const url = `https://${dc}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`anystring:${apiKey}`)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: data.email,
        status: "subscribed",
      }),
    });

    if (res.ok) return { ok: true } as const;
    const body = await res.json().catch(() => ({}) as Record<string, unknown>);
    // Treat already-subscribed as success.
    if (
      res.status === 400 &&
      typeof body?.title === "string" &&
      body.title.toLowerCase().includes("member exists")
    ) {
      return { ok: true, alreadySubscribed: true } as const;
    }
    const detail = typeof body?.detail === "string" ? body.detail : "Subscription failed.";
    throw new Error(detail);
  });
