"use client";

import { useMemo } from "react";
import Link from "next/link";
import { gamesData } from "@/data";
import { useFavorites } from "@/hooks/useFavorites";
import { GameCard } from "@/components/molecules";
import { FiArrowLeft, FiHeart } from "react-icons/fi";
import { BsDice5Fill } from "react-icons/bs";

export default function FavoritesPage() {
    const { favorites } = useFavorites();

    const favoriteGames = useMemo(() => {
        return gamesData.filter((game) => favorites.includes(game.id));
    }, [favorites]);

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col">
            <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/50">
                <div className="max-w-7xl mx-auto px-6">
                    <nav className="flex items-center justify-between h-20">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                                <BsDice5Fill className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold">
                                <span className="text-white">BoardGame</span>
                                <span className="text-indigo-400">Vault</span>
                            </span>
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
                <div className="flex items-center justify-between mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                    >
                        <FiArrowLeft className="w-5 h-5" />
                        Volver al inicio
                    </Link>
                </div>

                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                        <FiHeart className="w-8 h-8 text-red-500 fill-red-500" />
                        Mis Favoritos
                    </h1>
                    <p className="text-slate-400">
                        {favoriteGames.length > 0
                            ? `Tienes ${favoriteGames.length} juegos guardados`
                            : "Aun no tienes juegos guardados"}
                    </p>
                </div>

                {favoriteGames.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favoriteGames.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-slate-900/30 rounded-3xl border border-slate-800 border-dashed">
                        <div className="w-20 h-20 mx-auto mb-6 bg-slate-800/50 rounded-full flex items-center justify-center">
                            <FiHeart className="w-8 h-8 text-slate-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                            Tu lista esta vacia
                        </h3>
                        <p className="text-slate-400 mb-8 max-w-md mx-auto">
                            Explora nuestro catalogo y guarda los juegos que mas te gusten para encontrarlos facilmente aqui.
                        </p>
                        <Link
                            href="/#catalogo"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
                        >
                            Explorar Catalogo
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
}
