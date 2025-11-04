"use client";
import { Laptop, Moon, Sun, User } from "lucide-react";
import { Card } from "../ui/Card";
import { useContext, useEffect, useState } from "react";
import { useUser } from "@/lib/hooks/useUser";
import { Loader } from "../ui/Loader";
import toast from "react-hot-toast";
import { Button } from "../ui/Button";
import { deleteUserAccount } from "@/lib/actions/userDelete";
import { useRouter } from "next/navigation";
import { useTheme } from "@/lib/provider/ThemeProvider";

export default function SettingsLogic() {
  const { user, userError, userIsLoading } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { replace } = useRouter();
  const { theme, setTheme } = useTheme();

  const deleteAccount = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const { message, error }: string | any = await deleteUserAccount(
        user?.user?.id
      );
      if (error) {
        toast.error(error);
        return;
      }
      replace("/auth");
      setOpen(false);
      toast.success(message);
    } catch (error: any) {
      console.error(error);
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-8">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white  mb-6 flex items-center gap-2">
        <User className="size-5" /> Settings
      </h1>

      <div>
        <Card className="mt-4 mx-auto md:w-3/4 lg:w-2/3 dark:bg-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 ">
            Appearance
          </h2>
          <button className="flex items-center gap-2 rounded-xl bg-gray-100 dark:bg-gray-800 px-4 py-4 text-sm font-medium text-gray-800 dark:text-gray-200 dark:hover:bg-gray-700  hover:bg-blue-100  transition cursor-pointer">
            <Sun
              onClick={() => setTheme("light")}
              className={`p-[5px] rounded-full ${
                theme === "light"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 dark:bg-gray-800"
              }`}
            />
            <Moon
              onClick={() => setTheme("dark")}
              className={`p-[5px] rounded-full ${
                theme === "dark"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 dark:bg-gray-800"
              }`}
            />
            <Laptop
              onClick={() => setTheme("system")}
              className={`p-[5px] rounded-full ${
                theme === "system"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 dark:bg-gray-800"
              }`}
            />
          </button>
        </Card>

        <Card className="mt-4 mx-auto md:w-3/4 lg:w-2/3">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white  mb-4 ">
            Account
          </h2>
          <div className="text-gray-600 dark:text-gray-300 flex items-center space-x-3">
            Logged in as:{" "}
            <span className="font-medium px-2">
              {userIsLoading ? (
                <Loader classNames="size-6 " />
              ) : (
                user?.user?.email
              )}
            </span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="mt-4 text-red-500 hover:underline cursor-pointer"
          >
            Delete Account
          </button>
        </Card>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/60  flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-xl max-w-sm text-center transition-transform scale-100 ">
            <h2 className="text-lg font-semibold">Confirm Account Deletion</h2>
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">
              This action cannot be undone. Are you sure you want to delete your
              account?
            </p>

            <div className="flex justify-center gap-3 mt-6">
              <Button onClick={() => setOpen(false)} variant="secondary">
                Cancel
              </Button>
              <Button
                onClick={deleteAccount}
                variant="outline"
                disabled={isLoading}
                className="text-red-700 hover:bg-red-900 hover:text-white"
              >
                {isLoading ? "Deleting" : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
