"use client";
import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";
import { motion } from "motion/react";
import { signInWithGithubAction, signUpAction } from "@/lib/actions/server";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { Github } from "lucide-react";
import { useEffect, useState } from "react";
import { Loader } from "../ui/Loader";

export default function SignUp() {
  const [isLoading, setIsLoading] = useState<string>("middle");

  const params = useSearchParams();
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { email: "", password: "", full_name: "" },
  });
  const error = params.get("error");
  useEffect(
    function () {
      if (error) toast.error(decodeURIComponent(error));
    },
    [error]
  );

  async function onSubmit(data: any) {
    try {
      setIsLoading("left");

      if (!data.email || !data.password || !data.full_name) {
        toast.error("Please fill in the details...");
        return;
      }
      const formData = new FormData();

      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("full_name", data.full_name);
      console.log(formData);
      const { success } = await signUpAction(formData);
      if (success) {
        toast.success("Login success!");
        router.push("/app");
        reset();
      }
    } catch (error: any) {
      toast.error(error.message || "Login failed");
    } finally {
      setIsLoading("middle");
    }
  }

  async function handleGithubLogin() {
    try {
      setIsLoading("right");
      const { url, error } = await signInWithGithubAction();
      if (error) {
        toast.error(error);
        return;
      }
      toast.success("Login success!");
      if (url) {
        window.location.href = url;
      }
    } catch (err) {
      console.log(err);
      setIsLoading("middle");
    } finally {
      setIsLoading("middle");
    }
  }
  return (
    <motion.div
      key="signup"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full mt-2"
    >
      <h1 className="text-xl font-semibold text-center text-blue-600 my-4">
        Create Account With Us 👌
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
        <div className="w-full">
          <label htmlFor="" className="block text-sm font-medium text-gray-700">
            Full Name:
          </label>
          <input
            {...register("full_name")}
            type="text"
            disabled={isLoading === "left"}
            placeholder="John Doe..."
            className="w-full px-3 py-3 border rounded-md   outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="w-full">
          <label htmlFor="" className="block text-sm font-medium text-gray-700">
            Email:
          </label>
          <input
            disabled={isLoading === "left"}
            {...register("email")}
            type="email"
            placeholder="exmaple@gmail.com"
            className="w-full px-3 py-3 border rounded-md   outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="" className="block text-sm font-medium text-gray-700">
            Password:
          </label>
          <input
            {...register("password")}
            type="password"
            disabled={isLoading === "left"}
            placeholder="exmaple2341"
            className="w-full px-3 py-3 border rounded-md outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Button
          disabled={isLoading === "left"}
          variant="secondary"
          className="w-full p-3"
        >
          {isLoading === "left" ? (
            <Loader classNames="size-6" />
          ) : (
            "Create Account with Us"
          )}
        </Button>

        <div className="mt-6 flex items-center justify-center space-x-2">
          <span className="h-px w-12 bg-gray-300"></span>
          <p>OR</p>
          <span className="h-px w-12 bg-gray-300"></span>
        </div>
      </form>
      <div>
        <Button
          disabled={isLoading === "right"}
          onClick={handleGithubLogin}
          variant="outline"
          className="w-full border-2 p-3 flex items-center space-x-2 justify-center"
        >
          {isLoading === "right" ? (
            <Loader classNames="size-6" />
          ) : (
            <>
              <Github className="size-5" />
              <span>Register with Github</span>
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
