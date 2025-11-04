"use client";
import Login from "@/components/authComp/Login";
import SignUp from "@/components/authComp/SignUp";
import { AnimatePresence } from "motion/react";
import { useState } from "react";

export default function AuthLayout() {
  const [tab, setTab] = useState<"login" | "signup">("signup");
  return (
    <main className="w-3/4 mx-auto lg:w-2/3 xl:w-1/2 flex items-center justify-center min-h-screen">
      <div className="flex min-h-screen py-5 flex-col w-full lg:w-2/3 xl:w-1/2">
        <div className="flex">
          {["login", "signup"].map((item) => (
            <button
              key={item}
              onClick={() => setTab(item as "login" | "signup")}
              className={`w-full cursor-pointer py-2 text-sm font-medium transition-colors duration-200 ${
                tab === item
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : " text-gray-600 hover:text-blue-600"
              }`}
            >
              {item === "login" ? " Login" : "Sign Up"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "login" ? <Login /> : <SignUp />}
        </AnimatePresence>
      </div>
    </main>
  );
}
