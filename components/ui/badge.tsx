import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("rounded-full border border-white/20 px-3 py-1 text-xs", className)}>{children}</span>;
}
