# SplitDaBag — Env setup (Vite + Supabase Edge Functions)

## 1) Frontend (.env.local)
Place this file at the **project root** (same folder as package.json):

```
VITE_SUPABASE_URL=https://YOURPROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
VITE_SITE_URL=http://localhost:5173
# If your UI calls a separate backend server, set it; otherwise leave blank.
VITE_BACKEND_BASE_URL=
```

Notes:
- In Vite, ONLY variables that start with `VITE_` are exposed to the browser.
- Never put the service role key in `.env.local`.

## 2) Supabase Edge Functions (Dashboard → Edge Functions → Secrets)
Set these **as Secrets** in Supabase (not in Vite):

Required for `create-checkout-session`:
- `STRIPE_SECRET_KEY`
- `SUPABASE_URL` (your project URL)
- `SERVICE_ROLE_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`)
- Optional: `SUPABASE_ANON_KEY` (only used to resolve user id)
- Optional: `SITE_URL` (your deployed site URL)

Required for `stripe-webhook`:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `SUPABASE_URL`
- `SERVICE_ROLE_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`)

## 3) Where does `index.ts` go?
Edge Functions live here:

- `supabase/functions/create-checkout-session/index.ts`
- `supabase/functions/stripe-webhook/index.ts`

That’s why you didn’t see a `supabase` folder in your Vite project before — it’s not required for the frontend, but it’s the **correct place** to keep your Edge Function code in the repo.
