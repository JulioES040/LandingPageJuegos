"use client";

import { useState, useMemo, useEffect } from "react";
import { FiFilter, FiX, FiSearch } from "react-icons/fi";
import { gamesData } from "@/data";
import { Game, GameCategory } from "@/types";
import { FilterDropdown } from "@/components/atoms";
import { RatingFilter, PriceFilter, CategoryFilter, GameCard } from "@/components/molecules";

function GameCardSkeleton() {
    return (
        <div className="bg-slate-800/30 rounded-2xl overflow-hidden border border-slate-700/30 animate-pulse">
            <div className="aspect-[4/3] bg-slate-800" />
            <div className="p-4 space-y-3">
                <div className="h-4 w-3/4 bg-slate-800 rounded" />
                <div className="h-5 w-1/2 bg-slate-800 rounded" />
                <div className="h-4 w-full bg-slate-800 rounded" />
                <div className="h-10 w-full bg-slate-800 rounded-lg" />
            </div>
        </div>
    );
}

export default function CatalogSection() {
    const [search, setSearch] = useState("");
    const [minRating, setMinRating] = useState(0);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(200);
    const [selectedCategories, setSelectedCategories] = useState<GameCategory[]>([]);
    const [openFilter, setOpenFilter] = useState<string | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [games, setGames] = useState<Game[]>([]);

    // Simular carga inicial
    useEffect(() => {
        const loadGames = async () => {
            setIsLoading(true);
            // Simular latencia de red
            await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));
            setGames(gamesData);
            setIsLoading(false);
        };
        loadGames();
    }, []);

    const activeFiltersCount = useMemo(() => {
        let count = 0;
        if (minRating > 0) count++;
        if (minPrice > 0 || maxPrice < 200) count++;
        if (selectedCategories.length > 0) count++;
        return count;
    }, [minRating, minPrice, maxPrice, selectedCategories]);

    const filteredGames = useMemo(() => {
        return games.filter((game) => {
            if (search && !game.name.toLowerCase().includes(search.toLowerCase())) {
                return false;
            }
            if (minRating > 0 && game.rating < minRating) {
                return false;
            }
            if (game.price < minPrice || game.price > maxPrice) {
                return false;
            }
            if (selectedCategories.length > 0 && !selectedCategories.includes(game.category)) {
                return false;
            }
            return true;
        });
    }, [games, search, minRating, minPrice, maxPrice, selectedCategories]);

    const clearFilters = () => {
        setSearch("");
        setMinRating(0);
        setMinPrice(0);
        setMaxPrice(200);
        setSelectedCategories([]);
    };

    return (
        <section id="catalogo" className="py-20 bg-slate-950">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Catalogo Completo
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Explora toda nuestra coleccion y encuentra el juego perfecto para ti
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8">
                    <div className="relative flex-1 w-full md:max-w-md">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar juegos..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <FilterDropdown
                            label="Precio"
                            isOpen={openFilter === "price"}
                            onToggle={() => setOpenFilter(openFilter === "price" ? null : "price")}
                        >
                            <PriceFilter
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                onMinChange={setMinPrice}
                                onMaxChange={setMaxPrice}
                            />
                        </FilterDropdown>

                        <FilterDropdown
                            label="Valoracion"
                            isOpen={openFilter === "rating"}
                            onToggle={() => setOpenFilter(openFilter === "rating" ? null : "rating")}
                        >
                            <RatingFilter value={minRating} onChange={setMinRating} />
                        </FilterDropdown>

                        <FilterDropdown
                            label="Tematica"
                            isOpen={openFilter === "category"}
                            onToggle={() => setOpenFilter(openFilter === "category" ? null : "category")}
                        >
                            <CategoryFilter selected={selectedCategories} onChange={setSelectedCategories} />
                        </FilterDropdown>

                        {activeFiltersCount > 0 && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-2 px-4 py-2.5 text-slate-400 hover:text-white transition-colors"
                            >
                                <FiX className="w-4 h-4" />
                                Limpiar ({activeFiltersCount})
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-400">
                        {isLoading ? (
                            <span className="animate-pulse">Cargando juegos...</span>
                        ) : (
                            <>
                                <span className="text-white font-medium">{filteredGames.length}</span> juegos encontrados
                            </>
                        )}
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <GameCardSkeleton key={i} />
                        ))}
                    </div>
                ) : filteredGames.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredGames.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 mx-auto mb-6 bg-slate-800/50 rounded-2xl flex items-center justify-center">
                            <FiFilter className="w-8 h-8 text-slate-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                            No se encontraron juegos
                        </h3>
                        <p className="text-slate-400 mb-6">
                            Intenta ajustar los filtros para ver mas resultados
                        </p>
                        <button
                            onClick={clearFilters}
                            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
