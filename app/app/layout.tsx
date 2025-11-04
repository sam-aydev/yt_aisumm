"use client";
import Sidebar from "@/components/AppLayout/Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 ">
      <Sidebar />
      <main className="flex-1 pt-16  md:ml-64 p-6">{children}</main>
    </div>
  );
}
