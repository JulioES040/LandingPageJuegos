import { LATENCY_CONFIG } from "@/constants";

type LatencyKey = keyof typeof LATENCY_CONFIG;

export function simulateLatency(key: LatencyKey): Promise<void> {
    const config = LATENCY_CONFIG[key];
    const delay = Math.random() * (config.max - config.min) + config.min;
    return new Promise((resolve) => setTimeout(resolve, delay));
}

export function formatPrice(price: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(price);
}

export function formatPlayerCount(min: number, max: number): string {
    if (min === max) return `${min} jugadores`;
    return `${min}-${max} jugadores`;
}

export function formatPlayTime(min: number, max: number): string {
    if (min === max) return `${min} min`;
    return `${min}-${max} min`;
}

export function calculateDiscount(
    originalPrice: number,
    currentPrice: number
): number {
    if (!originalPrice || originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function generateSlug(name: string): string {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}

export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout | null = null;
    return (...args: Parameters<T>) => {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(" ");
}
