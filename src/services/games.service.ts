import { gamesData } from "@/data";
import { Game, FilterOptions, GameCategory } from "@/types";
import { simulateLatency } from "@/utils/helpers";

export async function getGames(): Promise<Game[]> {
    await simulateLatency("games");
    return [...gamesData];
}

export async function getGameById(id: string): Promise<Game | null> {
    await simulateLatency("gameDetail");
    const game = gamesData.find((g) => g.id === id);
    return game || null;
}

export async function getFeaturedGames(): Promise<Game[]> {
    await simulateLatency("games");
    return gamesData.filter((g) => g.isFeatured);
}

export async function getPromotedGames(): Promise<Game[]> {
    await simulateLatency("games");
    return gamesData.filter((g) => g.isPromoted);
}

export async function getFilteredGames(
    filters: Partial<FilterOptions>
): Promise<Game[]> {
    await simulateLatency("filters");

    let filtered = [...gamesData];

    if (filters.priceRange) {
        filtered = filtered.filter(
            (g) =>
                g.price >= filters.priceRange!.min &&
                g.price <= filters.priceRange!.max
        );
    }

    if (filters.rating && filters.rating > 0) {
        filtered = filtered.filter((g) => g.rating >= filters.rating!);
    }

    if (filters.categories && filters.categories.length > 0) {
        filtered = filtered.filter((g) =>
            filters.categories!.includes(g.category)
        );
    }

    if (filters.search && filters.search.trim()) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
            (g) =>
                g.name.toLowerCase().includes(searchLower) ||
                g.description.toLowerCase().includes(searchLower) ||
                g.tags.some((t) => t.toLowerCase().includes(searchLower))
        );
    }

    return filtered;
}

export async function getGamesByCategory(
    category: GameCategory
): Promise<Game[]> {
    await simulateLatency("games");
    return gamesData.filter((g) => g.category === category);
}

export async function searchGames(query: string): Promise<Game[]> {
    await simulateLatency("filters");
    const queryLower = query.toLowerCase();
    return gamesData.filter(
        (g) =>
            g.name.toLowerCase().includes(queryLower) ||
            g.tags.some((t) => t.toLowerCase().includes(queryLower)) ||
            g.mechanics.some((m) => m.toLowerCase().includes(queryLower))
    );
}

export async function getRelatedGames(gameId: string): Promise<Game[]> {
    await simulateLatency("games");
    const game = gamesData.find((g) => g.id === gameId);
    if (!game) return [];

    return gamesData
        .filter((g) => g.id !== gameId && g.category === game.category)
        .slice(0, 4);
}
