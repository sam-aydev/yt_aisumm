import { cn } from "@/lib/utils";

export function Loader({ classNames }: any) {
  return (
    <div
      className={cn(
        `  border-2  border-black border-t-transparent rounded-full animate-spin ${classNames} `
      )}
    ></div>
  );
}
