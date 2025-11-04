import { clsx } from "clsx";

export function Input({ className, ...props }: any) {
  return (
    <input
      {...props}
      className={clsx(
        "w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none",
        className
      )}
    />
  );
}
