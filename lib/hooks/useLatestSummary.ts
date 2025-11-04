"use client";

import { createClient } from "@/utils/supabase/client";
import useSWR from "swr";
import { getLatestSummary } from "../actions/server";

async function fetcher() {
  const res = await getLatestSummary();
  return res;
}
export async function useLatestSummary() {
  const result = useSWR("latestSummary", fetcher, {
    refreshInterval: 1000,
  });
  console.log(result);

  return result;
}
