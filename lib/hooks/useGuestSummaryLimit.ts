"use client";

import { useEffect, useState } from "react";

export function useGuestSummaryLimit() {
  const [count, setCount] = useState(0);
  const [date, setDate] = useState("");
  const [limitReached, setLimitReached] = useState(false);

  useEffect(() => {
    const today = new Date().toDateString();
    const stored = JSON.parse(localStorage.getItem("summary_limit") || "{}");
    if (stored.date !== today) {
      localStorage.setItem(
        "summary_limit",
        JSON.stringify({ date: today, count: 0 })
      );
      setCount(0);
      setDate(today);
      setLimitReached(false);
    } else {
      setCount(stored.count || 0);
      setDate(stored.date);
      setLimitReached(stored.count >= 2);
    }
  }, []);

  function canSummarize() {
    return !limitReached;
  }

  function recordSummary() {
    const today = new Date().toDateString();
    const stored = JSON.parse(localStorage.getItem("summary_limit") || "{}");
    const updated = {
      date: today,
      count: (stored.count || 0) + 1,
    };

    localStorage.setItem("summary_limit", JSON.stringify(updated));
    setCount(updated.count);
    setLimitReached(updated.count >= 2);
  }

  return { count, limitReached, canSummarize, recordSummary };
}
