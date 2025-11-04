"use client";
import { Check, Clock, Copy, Trash2 } from "lucide-react";
import { Card } from "../ui/Card";
import useSWR from "swr";
import { deleteSummary, getSummaries } from "@/lib/actions/server";
import { Loader } from "../ui/Loader";
import toast from "react-hot-toast";
import { useState } from "react";

async function fetcher() {
  const res = await getSummaries();
  return res;
}

export default function HistoryItem() {
  const [copied, setCopied] = useState<number | null>(null);
  const { data, error, isLoading, mutate }: any = useSWR(
    "get_summaries",
    fetcher
  );
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader classNames="size-12" />
      </div>
    );
  }

  async function handleDelete(id: number) {
    try {
      mutate((prev: any) => prev?.filter((s: any) => s.id !== id), false);
      const { message, error } = await deleteSummary(id);
      if (error) {
        toast.error(error);
        return;
      }
      toast.success("Summary has been deleted!");
    } catch (error) {
      toast.error("unable to delete");
      mutate();
    }
  }

  async function handleCopy(id: number, text: string) {
    try {
      setCopied(id);
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(null), 2000);
    } catch (error: any) {
      toast.error(error);
    }
  }
  return (
    <main className="flex-1 overflow-y-auto p-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <Clock className="size-5 text-blue-600" /> History
      </h1>

      {!data ||
        (data.length === 0 && (
          <p className="text-black dark:text-gray-200">
            There is no summarized text yet!
          </p>
        ))}
      {error && <p className="text-black dark:text-gray-200">{error}</p>}
      <div className="space-y-4 text-black dark:text-white">
        {data?.map((item: any) => (
          <div key={item.id}>
            <Card className="mt-4 mx-auto md:w-3/4 lg:w-2/3 flex justify-between items-start">
              <div>
                <h2>
                  {item.source_type === "file"
                    ? item.source_name || "uploaded file"
                    : "Text Input"}
                </h2>
                <p>{item.source_preview}...</p>
                <p>{new Date(item.created_at).toLocaleString()}</p>
                <details className="mt-2 text-sm text-indigo-600 cursor-pointer">
                  <summary>View Full Summary</summary>
                  <p className="text-gray-700">{item.summary}</p>
                  {copied === item.id ? (
                    <Check className="size-5 mt-3" />
                  ) : (
                    <Copy
                      onClick={() => handleCopy(item.id, item.summary)}
                      className="size-5 mt-3"
                    />
                  )}
                </details>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-red-800 hover:text-red-600"
              >
                <Trash2 className="size-4 cursor-pointer" />
              </button>
            </Card>
          </div>
        ))}
      </div>
    </main>
  );
}
