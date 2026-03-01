import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabaseClient = null;

if (supabaseUrl && supabaseAnonKey) {
  supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
} else {
  console.warn("Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in env.");
}

function missingEnvError() {
  return new Error(
    "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local (local) and in Vercel Environment Variables (production), then restart/redeploy."
  );
}

export function getSupabase() {
  if (!supabaseClient) throw missingEnvError();
  return supabaseClient;
}

// Backward compatible named export.
// If env is missing, use a Proxy that throws a clear error on first use.
export const supabase = supabaseClient
  ? supabaseClient
  : new Proxy(
      {},
      {
        get() {
          throw missingEnvError();
        },
        apply() {
          throw missingEnvError();
        },
      }
    );

export default supabaseClient;
