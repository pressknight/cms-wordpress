import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Allow only safe URL schemes for href attributes.
 * Blocks javascript:, data:, vbscript:, etc. Returns "#" for unsafe URLs.
 * Accepts relative URLs (/, #, ?) and explicit safe schemes (http(s), mailto, tel).
 */
export function safeHref(url: string | null | undefined): string {
  if (!url) return "#";
  const trimmed = String(url).trim();
  if (!trimmed) return "#";
  if (/^(\/|#|\?)/.test(trimmed)) return trimmed;
  return /^(https?:|mailto:|tel:)/i.test(trimmed) ? trimmed : "#";
}
