import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function resolveStorageUrl(objectPath?: string | null) {
  if (!objectPath) return '';
  if (objectPath.startsWith('http')) return objectPath;
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${baseUrl}/api/storage${objectPath}`;
}
