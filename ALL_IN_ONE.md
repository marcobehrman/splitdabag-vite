# SplitDaBag – All-in-one Fix + Deploy Checklist

This file is meant to save time: **copy/paste the SQL**, then follow the **deploy steps**.

---

## 1) Database quick-stabilize SQL (run in Supabase SQL Editor)

> This fixes the NOT NULL errors by backfilling `raise_cap_cents` and makes tier caps consistent.

```sql
-- 1) Backfill invalid NULLs (prevents ERROR 23502)
update public.projects
set raise_cap_cents = coalesce(raise_cap_cents, 0)
where raise_cap_cents is null;

-- 2) Ensure tiers exist (optional safety)
insert into public.tiers (id, name, max_raise_cents)
values
  ('bronze','Bronze',1000000),
  ('silver','Silver',2500000),
  ('gold','Gold',5000000),
  ('platinum','Platinum',10000000)
on conflict (id) do update
set name = excluded.name,
    max_raise_cents = excluded.max_raise_cents;

-- 3) OPTIONAL: if you want higher caps later, raise the tier limits first
-- update public.tiers set max_raise_cents = 1000000000 where id in ('gold','platinum');

-- 4) OPTIONAL: example project update (replace id)
-- update public.projects
-- set tier = 'gold', raise_cap_cents = 1000000000
-- where id = 'YOUR_PROJECT_ID';
```

---

## 2) Why your Buy page showed “Failed to fetch”

That message usually means the browser blocked the request (CORS/origin mismatch) or the Edge Function wasn’t deployed.

We fixed this in code by:
- Allowing `https://www.splitdabag.com` and `*.splitdabag.com` origins in the Edge Function CORS
- Accepting both `projectId` and `project_id` in the request body
- Reading `share_price_cents` (your DB column) instead of `share_price`
- Requiring login before checkout so the function can securely attach a buyer

---

## 3) Deploy steps (Vercel + Supabase)

### A) Vercel Environment Variables (Project Settings → Environment Variables)
Set these:
- `VITE_SUPABASE_URL` = your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` = your Supabase anon key

Then redeploy.

### B) Supabase Edge Function deploy
From your project root on a computer (or GitHub Actions), run:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy create-checkout-session
```

### C) Supabase Edge Function secrets
Supabase Dashboard → Project Settings → Edge Functions → Secrets:
- `STRIPE_SECRET_KEY` = your Stripe secret key
- `SUPABASE_URL` = your Supabase URL
- `SERVICE_ROLE_KEY` = your Supabase service role key
- `SITE_URL` = https://splitdabag.com

---

## 4) Milestone checklist (what’s left)

1. **DB stable** (no NOT NULL errors, tier caps behave) ✅
2. **Edge function deployed + secrets set** (checkout returns a Stripe URL) ⏳
3. **Buy flow end-to-end** (Buy → Stripe → Success page → DB purchase recorded) ⏳
4. **RLS hardening** (public reads only where needed, writes via service role only) ⏳
5. **Production polish** (UI, error messages, analytics, monitoring) ⏳

If you want, tell me what your desired raise caps are for Gold/Platinum and I’ll give you the exact SQL.
