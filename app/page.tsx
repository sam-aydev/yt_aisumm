import Home from "@/components/Home/Home";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function Page() {
  const supabase = await createClient();
  const user = await supabase.auth.getUser();

  if (user.data.user?.id) redirect("/app");
  return <Home />;
}
