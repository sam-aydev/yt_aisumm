import AuthLayout from "@/components/authComp/AuthLayout";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function Page() {
  const supabase = await createClient();

  const data = await supabase.auth.getUser();
  if (data.data.user) redirect("/app");

  return <AuthLayout />;
}
