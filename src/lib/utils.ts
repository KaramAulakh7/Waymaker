import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CapitalFirstLetter = (str) => {
  if (!str) return "--";
  if (str?.length < 1) return str?.toUpperCase();
  return str?.substring(0, 1)?.toUpperCase() + str?.slice(1)?.toLowerCase();
};

export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const pad = (num: number) => String(num)?.padStart(2, "0");

  return `${pad(hours)}hr ${pad(minutes)}min ${pad(secs)}sec`;
}
