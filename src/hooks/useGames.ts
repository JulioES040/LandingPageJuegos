import { useState, useEffect, useCallback } from "react";
import { Game, FilterOptions, GameCategory } from "@/types";
import {
    getGames,
    getGameById,
    getFeaturedGames,
    getPromotedGames,
    getFilteredGames,
    getGamesByCategory,
    getRelatedGames,
} from "@/services";

interface UseGamesState {
    games: Game[];
    isLoading: boolean;
    error: string | null;
}

export function useGames() {
    const [state, setState] = useState<UseGamesState>({
        games: [],
        isLoading: true,
        error: null,
    });

    const fetchGames = useCallback(async () => {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));
        try {
            const data = await getGames();
            setState({ games: data, isLoading: false, error: null });
        } catch {
            setState((prev) => ({
                ...prev,
                isLoading: false,
                error: "Error al cargar los juegos",
            }));
        }
    }, []);

    useEffect(() => {
        fetchGames();
    }, [fetchGames]);

    return { ...state, refetch: fetchGames };
}

export function useGameById(id: string) {
    const [game, setGame] = useState<Game | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGame = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const data = await getGameById(id);
                if (!data) {
                    setError("Juego no encontrado");
                }
                setGame(data);
            } catch {
                setError("Error al cargar el juego");
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchGame();
        }
    }, [id]);

    return { game, isLoading, error };
}

export function useFeaturedGames() {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const data = await getFeaturedGames();
                setGames(data);
            } catch {
                setError("Error al cargar juegos destacados");
            } finally {
                setIsLoading(false);
            }
        };

        fetchGames();
    }, []);

    return { games, isLoading, error };
}

export function usePromotedGames() {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const data = await getPromotedGames();
                setGames(data);
            } catch {
                setError("Error al cargar juegos promocionados");
            } finally {
                setIsLoading(false);
            }
        };

        fetchGames();
    }, []);

    return { games, isLoading, error };
}

export function useFilteredGames(filters: Partial<FilterOptions>) {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGames = async () => {
            setIsLoading(true);
            try {
                const data = await getFilteredGames(filters);
                setGames(data);
            } catch {
                setError("Error al filtrar juegos");
            } finally {
                setIsLoading(false);
            }
        };

        fetchGames();
    }, [filters]);

    return { games, isLoading, error };
}

export function useGamesByCategory(category: GameCategory) {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGames = async () => {
            setIsLoading(true);
            try {
                const data = await getGamesByCategory(category);
                setGames(data);
            } catch {
                setError("Error al cargar juegos por categoria");
            } finally {
                setIsLoading(false);
            }
        };

        fetchGames();
    }, [category]);

    return { games, isLoading, error };
}

export function useRelatedGames(gameId: string) {
    const [games, setGames] = useState<Game[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGames = async () => {
            setIsLoading(true);
            try {
                const data = await getRelatedGames(gameId);
                setGames(data);
            } catch {
                setError("Error al cargar juegos relacionados");
            } finally {
                setIsLoading(false);
            }
        };

        if (gameId) {
            fetchGames();
        }
    }, [gameId]);

    return { games, isLoading, error };
}
