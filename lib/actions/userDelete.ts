"use server";
import { createClient } from "@supabase/supabase-js";

export async function deleteUserAccount(userId: any) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error } = await supabase.auth.admin.deleteUser(userId);
  if (error) return { error: error.message };
  await supabase.auth.signOut();
  return { message: "User Account Deleted!" };
}
