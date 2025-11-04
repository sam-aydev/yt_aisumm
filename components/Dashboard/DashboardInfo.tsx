"use client";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getLatestSummary, summarizeTextAction } from "@/lib/actions/server";
import { useLatestSummary } from "@/lib/hooks/useLatestSummary";
import {
  FileText,
  Send,
  SwitchCamera,
  ToggleRight,
  Upload,
} from "lucide-react";
import { div } from "motion/react-client";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import toast from "react-hot-toast";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";

type summaryResponse = {
  summary?: string;
  error?: string;
};
async function fetcher() {
  const res = await getLatestSummary();
  return res;
}
export default function DashboardInfo() {
  const [summaryText, setSummarytext] = useState<string>("");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"text" | "file" | null>(null);

  const { trigger, isMutating } = useSWRMutation<
    summaryResponse,
    Error,
    string,
    FormData
  >(
    "/summarize",
    async (_, { arg }): Promise<any> => await summarizeTextAction(arg)
  );
  const { data, isLoading, error } = useSWR("summary", fetcher, {
    refreshInterval: 1000,
  });
  console.log(data?.latestSummary);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log(text, file);
    if (!file && !text) {
      toast.error("Please add the one you need to summarize!");
      return;
    }
    const formData = new FormData();
    if (text && mode === "text") formData.append("text", text);
    if (file && mode === "file") formData.append("file", file);

    const { error } = await trigger(formData);
    if (error) toast.error(error);

    toast.success("Summarized success!");
    setText("");
    setMode(null);
    setFile(null);
  }

  return (
    <main className="flex-1 overflow-y-auto p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
          Summarize Your Texts
        </h1>
      </div>

      <Card className="mx-auto mt-4 md:w-3/4 lg:w-2/3">
        <form onSubmit={handleSubmit}>
          {" "}
          <textarea
            value={text}
            onChange={(e: any) => setText(e.target.value)}
            name=""
            id=""
            disabled={mode === "file" || isLoading || isMutating}
            onFocus={() => setMode("text")}
            placeholder="Paste your article or text, blog or report here..."
            className={`w-full relative rounded p-2 bg-gray-100 text-gray-200 dark:bg-gray-800 min-h-[200px] outline-none resize-none ${
              mode === "file"
                ? "bg-gray-100 cursor-not-allowed text-gray-400"
                : "border-gray-300 focus:border-indigo-500"
            }`}
          />
          {mode === "file" && (
            <button
              className="bg-blue-500 cursor-pointer  absolute bottom-7 left-6 mt-2 p-2 rounded-lg  flex items-center justify-center"
              onClick={() => {
                setMode("text");
                setFile(null);
              }}
            >
              <SwitchCamera className="size-5" />
            </button>
          )}
          <div
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg  p-3 cursor-pointer transition-all relative ${
              mode === "text"
                ? "bg-gray-100 cursor-not-allowed text-gray-400 border-gray-200 "
                : "border-gray-300 hover:border-indigo-400"
            }`}
          >
            <input
              type="file"
              onFocus={() => setMode("file")}
              accept=".pdf,"
              disabled={mode === "text" || isLoading || isMutating}
              onChange={(e: any) => setFile(e.target.files?.[0])}
              name=""
              className="absolute inset-0 opacity-0 cursor-pointer"
              id=""
            />
            <Upload className="size-8 text-indigo-500 mb-2" />
            <p className="text-center">
              {mode === "text"
                ? "You can't upload file, unless you change mode"
                : file?.type}
            </p>
          </div>
          {mode === "text" && (
            <button
              className="bg-blue-500 hover:bg-blue-300 cursor-pointer mt-2 p-2 rounded-lg  flex items-center justify-center"
              onClick={() => {
                setMode("file");
                setText("");
              }}
            >
              <SwitchCamera className="size-5" />
            </button>
          )}
          <div className="mt-4 flex justify-end">
            <Button
              disabled={isLoading || isMutating}
              type="submit"
              variant="secondary"
            >
              <Send className="size-5" />{" "}
              <span className="px-2">Summarize</span>
            </Button>
          </div>
        </form>
      </Card>

      <Card className="mt-4 mx-auto md:w-3/4 lg:w-2/3">
        <div className="flex items-center gap-3">
          <FileText className="size-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Summary Result
          </h2>
        </div>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          {data?.latestSummary?.map((item: any) => item.summary) ||
            "Your summary result will appear here..."}
        </p>
      </Card>
    </main>
  );
}
