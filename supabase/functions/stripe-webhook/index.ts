/// <reference lib="deno.ns" />

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@16.19.0?target=deno";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4?target=deno";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, stripe-signature",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (req.method !== "POST") return json(405, { error: "POST only" });

  const STRIPE_SECRET_KEY = Deno.env.get("STRIPE_SECRET_KEY") ?? "";
  const STRIPE_WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
  const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? Deno.env.get("PROJECT_URL") ?? "";
  const SERVICE_ROLE_KEY =
    Deno.env.get("SERVICE_ROLE_KEY") ??
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ??
    Deno.env.get("SUPABASE_SERVICE_ROLE") ??
    "";

  if (!STRIPE_SECRET_KEY || !STRIPE_WEBHOOK_SECRET || !SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.log("❌ Missing env vars", {
      hasStripeKey: !!STRIPE_SECRET_KEY,
      hasWebhookSecret: !!STRIPE_WEBHOOK_SECRET,
      hasSupabaseUrl: !!SUPABASE_URL,
      hasServiceRole: !!SERVICE_ROLE_KEY,
    });
    return json(500, { error: "Missing env vars" });
  }

  const stripe = new Stripe(STRIPE_SECRET_KEY, {
    httpClient: Stripe.createFetchHttpClient(),
  });

  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    console.log("❌ Missing stripe-signature header");
    return json(400, { error: "Missing stripe-signature header" });
  }

  let rawBody: string;
  try {
    const buf = await req.arrayBuffer();
    rawBody = new TextDecoder().decode(buf);
  } catch (e) {
    console.log("❌ Failed reading raw body", (e as Error).message);
    return json(400, { error: "Failed reading raw body" });
  }

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(rawBody, sig, STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    console.log("❌ Signature verification failed", (e as Error).message);
    return json(400, { error: "Invalid signature" });
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      const projectId = (session.metadata?.projectId as string) || null;
      const sharesStr = (session.metadata?.shares as string) || "0";
      const shares = Number(sharesStr);
      const userId = (session.metadata?.userId as string) || null;

      if (!projectId || !Number.isFinite(shares) || shares <= 0) {
        console.log("⚠️ Missing metadata", { projectId, sharesStr });
        return json(200, { ok: true, skipped: true });
      }

      // Example: record investment and decrement shares available.
      // Adjust table/column names to match YOUR schema.
      const { error: insertErr } = await supabase.from("investments").insert({
        project_id: projectId,
        user_id: userId,
        shares,
        stripe_session_id: session.id,
        amount_total_cents: session.amount_total ?? null,
        status: "paid",
      });

      if (insertErr) {
        console.log("❌ Failed to insert investment", insertErr.message);
      }
      // Optional: decrement shares_available / increment shares_sold here
      // (leave it out for now until your DB function/tables are finalized).

      return json(200, { ok: true });
    }

    return json(200, { ok: true, ignored: event.type });
  } catch (e) {
    console.log("❌ Webhook handler error", (e as Error).message);
    return json(500, { error: "Webhook handler error" });
  }
});
