"use client";
import { Button } from "@/components/ui/Button";
import { summarizeTextForGuest } from "@/lib/actions/server";
import { useGuestSummaryLimit } from "@/lib/hooks/useGuestSummaryLimit";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Home() {
  const [text, setText] = useState("");
  const [summaryInfo, setSummaryInfo] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { limitReached, canSummarize, count, recordSummary } =
    useGuestSummaryLimit();

  async function handleSummarize(e: any) {
    e.preventDefault();
    if (!canSummarize) {
      toast.error(
        "⚠️ You've reached your daily limit of 2 summary of today. Try again Tommorrow!"
      );
      return;
    }
    const formData = new FormData();
    formData.append("text", text);
    console.log(text, formData);

    try {
      setIsLoading(true);
      const { summary, error }: any = await summarizeTextForGuest(formData);

      if (error) {
        toast.error(error);
        return;
      }
      toast.success("Summarized successfully");
      setSummaryInfo(summary);
      recordSummary();
      console.log(error, summary);
    } catch (error: any | string) {
      console.log(error);
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  const featureInfo = [
    {
      id: 1,
      title: "AI-Powered Precision",
      desc: "Our Summarizer uses advance AI models to extractkey ideas without losing meaning",
    },
    {
      id: 2,
      title: "AI-Powered Precision",
      desc: "Our Summarizer uses advance AI models to extractkey ideas without losing meaning",
    },
    {
      id: 3,
      title: "AI-Powered Precision",
      desc: "Our Summarizer uses advance AI models to extractkey ideas without losing meaning",
    },
  ];
  return (
    <main className="flex flex-col min-h-screen bg-white text-gray-900 mx-auto lg:w-2/3">
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 md:py-32 ">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-blue-700">
          Summarize Anything Instantly with <span>AI</span>{" "}
        </h1>
        <p className="max-w-2xl text-gray-600 mb-10">
          Paste any text and let AI generate a quick, concise summary for you.
          Save time, boost productivity, and understand more faster!
        </p>
        <form
          onSubmit={handleSummarize}
          className=" w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6 border border-gray-200"
        >
          <textarea
            className="w-full h-32 border border-gray-300 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus: ring-blue-400"
            name=""
            value={text}
            onChange={(e: any) => setText(e.target.value)}
            placeholder="Add your text to summarize!"
            rows={20}
            disabled={limitReached || isLoading}
            id=""
          />
          <div className="flex justify-center mt-4">
            <Button disabled={isLoading || limitReached}>
              {isLoading ? "Summarizing..." : "Summarize Now!"}
            </Button>
          </div>
          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg text-sm text-gray-800">
            {summaryInfo || "You have not yet summarized!"}.
          </div>
          <p className="text-sm text-center text-gray-500">{`You've used ${count}/2 summaries today!`}</p>
        </form>
      </section>

      <section className="py-20 bg-white text-center  px-6">
        <h2 className="text-3xl font-bold text-blue-700 mb-10">
          Why Choose Our AI Summarizer?
        </h2>
        <div className=" grid grid-cols-1  md:grid-cols-3 md:gap-x-2 md:grid place-items-center">
          {featureInfo?.map((item: any) => (
            <div
              key={item.id}
              className="bg-gray-50 mb-2 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all "
            >
              <h3 className="text-xl font-semibold mb-3 ">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-blue-600 rounded-t-3xl text-white text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 w-4/5 mx-auto md:w-3/4">
          Ready To Summarize Smarter ?
        </h2>
        <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
          Join thousands of users simplifying reading with our AI-powered
          summarizer.
        </p>
        <Link href={"/auth"}>
          <Button className="bg-white text-blue-600 hover:text-white">
            Get Started For Free
          </Button>
        </Link>
      </section>
    </main>
  );
}
