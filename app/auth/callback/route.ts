import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") ?? "/app";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(
        new URL(
          `/auth?error=${encodeURIComponent(error.message)}`,
          requestUrl.origin
        )
      );
    }
    redirect(next);
  }
  return NextResponse.redirect(
    new URL(`/auth?error=missing_code`, requestUrl.origin)
  );
}
