import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUnits(value: bigint, decimals = 6) {
  const amount = Number(value) / 10 ** decimals;
  return amount.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
