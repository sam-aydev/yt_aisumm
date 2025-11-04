"use client";
import { createClient } from "@/utils/supabase/client";
import useSWR from "swr";

async function getUser() {
  const supabase = await createClient();
  const { data: userInfo } = await supabase.auth.getUser();

  return userInfo;
}

export function useUser() {
  const {
    data: user,
    isLoading: userIsLoading,
    error: userError,
  } = useSWR("user", getUser);

  return { user, userIsLoading, userError };
}
