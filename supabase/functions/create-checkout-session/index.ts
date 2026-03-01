/// <reference lib="deno.ns" />

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe@14.25.0?target=deno";

function buildCorsHeaders(req: Request) {
  const origin = req.headers.get("origin") ?? "";

  const allowed =
    origin === "https://splitdabag.com" ||
    origin === "https://www.splitdabag.com" ||
    origin.endsWith(".vercel.app"); // ✅ allow ALL vercel preview URLs

  const allowOrigin = allowed ? origin : "https://splitdabag.com";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(data: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

Deno.serve(async (req) => {
  const corsHeaders = buildCorsHeaders(req);

  // ✅ Preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, corsHeaders);
  }

  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
    const SERVICE_ROLE_KEY =
      Deno.env.get("SERVICE_ROLE_KEY") ||
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ||
      "";

    const STRIPE_SECRET_KEY = Deno.env.get("STRIPE_SECRET_KEY") || "";
    const SITE_URL = Deno.env.get("SITE_URL") || "https://splitdabag.com";

    if (!SUPABASE_URL || !SERVICE_ROLE_KEY || !STRIPE_SECRET_KEY) {
      return json(
        {
          error:
            "Missing env vars. Need SUPABASE_URL, SERVICE_ROLE_KEY (or SUPABASE_SERVICE_ROLE_KEY), STRIPE_SECRET_KEY",
        },
        500,
        corsHeaders
      );
    }

    const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });

    // ✅ Require valid logged-in user
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice("Bearer ".length)
      : "";

    if (!token) {
      return json({ error: "Missing Authorization Bearer token" }, 401, corsHeaders);
    }

    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    if (userErr || !userData?.user) {
      return json({ error: "Invalid user token" }, 401, corsHeaders);
    }
    const user = userData.user;

    // ✅ Body
    const body = await req.json().catch(() => ({}));
    const projectId = body?.projectId || body?.project_id;
    const shares = Number(body?.shares);

    if (!projectId || !Number.isFinite(shares) || shares <= 0) {
      return json({ error: "Need { projectId, shares }" }, 400, corsHeaders);
    }

    // ✅ Read project pricing
    const { data: project, error: projErr } = await supabase
      .from("projects")
      .select("id, title, share_price_cents, total_shares, shares_sold")
      .eq("id", projectId)
      .single();

    if (projErr || !project) {
      return json({ error: "Project not found" }, 404, corsHeaders);
    }

    const unitAmount = Number(project.share_price_cents);
    if (!Number.isFinite(unitAmount) || unitAmount <= 0) {
      return json({ error: "Invalid share_price_cents on project" }, 400, corsHeaders);
    }

    const remaining =
      Number(project.total_shares || 0) - Number(project.shares_sold || 0);

    if (remaining >= 0 && shares > remaining) {
      return json(
        { error: `Not enough shares left. Remaining: ${remaining}` },
        400,
        corsHeaders
      );
    }

    const stripe = new Stripe(STRIPE_SECRET_KEY, {
      httpClient: Stripe.createFetchHttpClient(),
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/buy?canceled=1`,
      line_items: [
        {
          quantity: shares,
          price_data: {
            currency: "usd",
            unit_amount: unitAmount,
            product_data: {
              name: `Shares: ${project.title || "Project"}`,
            },
          },
        },
      ],
      metadata: {
        project_id: project.id,
        user_id: user.id,
        shares: String(shares),
      },
      client_reference_id: user.id,
    });

    return json({ url: session.url }, 200, corsHeaders);
  } catch (e) {
    return json(
      { error: "Server error", details: String(e?.message ?? e) },
      500,
      corsHeaders
    );
  }
});