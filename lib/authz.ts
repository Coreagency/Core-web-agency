import { createClient } from "@/lib/supabase/server";

export async function getCurrentUserRole() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  const user = data?.user ?? null;
  if (!user || error) {
    return { user: null, role: null as null };
  }

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  return {
    user,
    role: (profile?.role as "admin" | "member" | undefined) ?? "member"
  };
}

export async function isAdminUser() {
  const current = await getCurrentUserRole();
  return current.role === "admin";
}
