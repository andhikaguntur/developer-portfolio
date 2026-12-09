import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function truncateWords(text: string, maxWords = 18): string {
    const words = text.trim().split(/\s+/);
    if (words.length <= maxWords) return text;
    const sliced = words.slice(0, maxWords).join(" ").replace(/[.,;:!?-]+$/, "");
    return `${sliced}...`;
}
