import { supabase } from "./supabase";

export async function getSessionUser() {
  const { data } = await supabase.auth.getUser();
  return data?.user || null;
}

export async function getMyProfile() {
  const user = await getSessionUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id,email,role,display_name")
    .eq("id", user.id)
    .single();

  if (error) {
    console.warn(error.message);
    return null;
  }
  return data;
}

export function isAdmin(profile) {
  return profile?.role === "admin";
}
