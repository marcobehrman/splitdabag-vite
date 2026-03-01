# Split Da Bag — Option 2 (Vite + Supabase + Stripe)

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Deploy on Vercel
Framework: Vite  
Build: `npm run build`  
Output: `dist`  

Add env vars in Vercel:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SITE_URL`

## Images
Put hero images in `public/images/` with these names:
- home-hero.jpg
- projects-hero.jpg
- artists-hero.jpg
- buy-hero.jpg
- signup-hero.jpg
- success-hero.jpg
Optional:
- login-hero.jpg
- dashboard-hero.jpg

Test: https://yourdomain.com/images/home-hero.jpg

## Stripe
Frontend calls Supabase Edge Function:
`create-checkout-session` via `supabase.functions.invoke(...)`.

Webhook should write to `investments` and update `projects.shares_sold`.
