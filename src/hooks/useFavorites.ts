"use client";

import { useState, useEffect } from "react";
import { Game } from "@/types";

export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>([]);

    // Cargar favoritos al montar
    useEffect(() => {
        const saved = localStorage.getItem("favorites");
        if (saved) {
            try {
                setFavorites(JSON.parse(saved));
            } catch (e) {
                console.error("Error loading favorites", e);
            }
        }
    }, []);

    const toggleFavorite = (gameId: string) => {
        setFavorites((prev) => {
            const isFavorite = prev.includes(gameId);
            let newFavorites;
            if (isFavorite) {
                newFavorites = prev.filter((id) => id !== gameId);
            } else {
                newFavorites = [...prev, gameId];
            }
            localStorage.setItem("favorites", JSON.stringify(newFavorites));
            return newFavorites;
        });
    };

    const isFavorite = (gameId: string) => favorites.includes(gameId);

    return { favorites, toggleFavorite, isFavorite };
}
