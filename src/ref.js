// src/ref.js
import { supabase } from "./supabase";

const KEY = "stb_ref_code";

export function getRefCode() {
  return localStorage.getItem(KEY) || "";
}

export function setRefCode(code) {
  if (!code) return;
  localStorage.setItem(KEY, code);
}

export function captureRefFromUrl() {
  const url = new URL(window.location.href);
  const ref = url.searchParams.get("ref");
  if (ref) {
    setRefCode(ref);
    url.searchParams.delete("ref");
    window.history.replaceState({}, "", url.toString());
  }
}

export async function trackEvent(name, props = {}) {
  // optional future event tracking
  try {
    const { data } = await supabase.auth.getUser();
    const userId = data?.user?.id || null;
    // eslint-disable-next-line no-console
    console.log("event", { name, props, userId });
  } catch (e) {
    // ignore
  }
}
