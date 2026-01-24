export const CATEGORIES = {
    strategy: { label: "Estrategia", color: "#6366f1" },
    family: { label: "Familiar", color: "#22c55e" },
    party: { label: "Party", color: "#f59e0b" },
    cooperative: { label: "Cooperativo", color: "#3b82f6" },
    card: { label: "Cartas", color: "#ec4899" },
    adventure: { label: "Aventura", color: "#8b5cf6" },
    puzzle: { label: "Puzzle", color: "#14b8a6" },
    war: { label: "Guerra", color: "#ef4444" },
    euro: { label: "Eurogame", color: "#84cc16" },
    thematic: { label: "Tematico", color: "#f97316" },
} as const;

export const PRICE_RANGES = {
    min: 0,
    max: 200,
} as const;

export const RATING_OPTIONS = [1, 2, 3, 4, 5] as const;

export const LATENCY_CONFIG = {
    games: { min: 800, max: 1500 },
    gameDetail: { min: 500, max: 1000 },
    sponsors: { min: 300, max: 600 },
    filters: { min: 200, max: 400 },
} as const;

export const PAGINATION = {
    defaultLimit: 12,
    limitOptions: [8, 12, 24, 48],
} as const;
