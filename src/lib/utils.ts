import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(dateStr: string): string {
  // Handle non-standard dates like "Q1 2026", "2027", etc.
  if (/^Q\d\s\d{4}$/.test(dateStr)) return dateStr;
  if (/^\d{4}$/.test(dateStr)) return dateStr;

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(dateStr: string): string {
  if (/^Q\d\s\d{4}$/.test(dateStr)) return dateStr;
  if (/^\d{4}$/.test(dateStr)) return dateStr;

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function getYearFromDate(dateStr: string): number {
  const match = dateStr.match(/\d{4}/);
  return match ? parseInt(match[0]) : 0;
}

export function getMonthFromDate(dateStr: string): number {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return 0;
  return date.getMonth() + 1; // 1-indexed
}

export function getMonthName(month: number): string {
  const names = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return names[month - 1] || "";
}

export function getMonthNameShort(month: number): string {
  const names = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return names[month - 1] || "";
}

export function isExactDate(dateStr: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

export function getQuarter(dateStr: string): string {
  if (/^Q\d/.test(dateStr)) return dateStr;

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "TBD";

  const month = date.getMonth();
  const quarter = Math.floor(month / 3) + 1;
  return `Q${quarter} ${date.getFullYear()}`;
}

export function isInCurrentWeek(dateStr: string): boolean {
  if (!isExactDate(dateStr)) return false;
  const date = new Date(dateStr);
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);
  return date >= startOfWeek && date < endOfWeek;
}

export function isInCurrentMonth(dateStr: string): boolean {
  if (!isExactDate(dateStr)) return false;
  const date = new Date(dateStr);
  const now = new Date();
  return (
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}

export function isPastDate(dateStr: string): boolean {
  if (!isExactDate(dateStr)) return false;
  return new Date(dateStr) < new Date();
}

export function totalGameCount(counts: number[]): number {
  return counts.reduce((a, b) => a + b, 0);
}
