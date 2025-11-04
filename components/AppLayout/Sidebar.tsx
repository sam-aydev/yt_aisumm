"use client";
import { createClient } from "@/utils/supabase/client";
import { History, Home, LogOut, Menu, Settings, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Loader } from "../ui/Loader";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    try {
      setIsLoading(true);
      const supabase = await createClient();
      await supabase.auth.signOut();
      router.replace("/auth");
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  }

  const links = [
    { href: "/app", label: "Dashboard", icon: <Home className="size-5" /> },
    {
      href: "/app/history",
      label: "History",
      icon: <History className="size-5" />,
    },
    {
      href: "/app/settings",
      label: "Settings",
      icon: <Settings className="size-5" />,
    },
  ];

  return (
    <>
      {/* Button Click Sidebar for Mobile */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg px-4 py-3 shadow-sm ">
        <h1 className="text-lg font-bold text-blue-600">AISOS</h1>
        <button
          onClick={() => setOpen(true)}
          className="md:hidden cursor-pointer p-2 rounded-lg hover:bg-blue-100 dark:bg-gray-800 transition"
        >
          <Menu className="size-6 text-gray-700 dark:text-gray-300" />
        </button>
      </div>

      {/* Desktop Sidebar */}

      <aside className="hidden md:flex fixed top-0 left-0 h-screen w-64 flex-col border-r bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg ">
        <h1 className="p-6 text-2xl font-bold  text-blue-600">AISOS</h1>
        <nav className="flex-1 space-y-2 px-4">
          {links?.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className={
                pathname === href
                  ? " dark:text-blue-900 flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 bg-blue-100 dark:hover:bg-gray-800 transition"
                  : " flex items-center gap-3 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100  dark:text-gray-300 dark:hover:bg-white transition  dark:hover:text-blue-600"
              }
            >
              {icon}
              {label}
            </Link>
          ))}
        </nav>

        <button
          onClick={signOut}
          className="m-4 cursor-pointer flex items-center justify-center h-fit  px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50 dark:hover:bg-gray-800 transition"
        >
          {isLoading ? (
            <Loader classNames="size-6" />
          ) : (
            <>
              {" "}
              <LogOut className="size-4" />
              <span className="px-6 ">Logout</span>
            </>
          )}
        </button>
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.5 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 md:hidden bg-black/50 backdrop-blur-sm"
            >
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: "0" }}
                exit={{ x: "-100%" }}
                transition={{
                  duration: 0.3,
                  type: "spring",
                }}
                className="fixed top-0 left-0 z-50 h-screen w-64 flex-col justify-between border-r bg-white dark:bg-gray-900/80"
              >
                <div className="flex items-center justify-between p-4 border-b ">
                  <h2 className="text-lg font-bold text-blue-600">AISOS</h2>
                  <button
                    onClick={() => setOpen(false)}
                    className="cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-950/80 dark:text-white  transition"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <nav className="flex-1 space-y-4 p-4">
                  {links?.map(({ href, label, icon }) => (
                    <Link
                      className={
                        pathname === href
                          ? " dark:text-blue-900 flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 bg-blue-100 dark:hover:bg-gray-800 transition"
                          : " flex items-center gap-3 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100  dark:text-gray-300 dark:hover:bg-white transition  dark:hover:text-blue-600"
                      }
                      key={href}
                      href={href}
                      onClick={() => setOpen(false)}
                    >
                      {icon}
                      {label}
                    </Link>
                  ))}
                </nav>

                <div className="border-t p-4 bottom-0 fixed w-64 ">
                  <button
                    onClick={signOut}
                    className="cursor-pointer flex justify-center  h-fit w-full items-center  px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-50 dark:bg-gray-800   transition"
                  >
                    {isLoading ? (
                      <Loader classNames="size-6" />
                    ) : (
                      <>
                        {" "}
                        <LogOut className="size-4" />
                        <span className="px-6">Logout</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.aside>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
