"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { gamesData } from "@/data";
import { Game } from "@/types";
import { FiArrowLeft, FiStar, FiUsers, FiClock, FiShoppingCart, FiHeart, FiShare2 } from "react-icons/fi";
import { BsDice5Fill } from "react-icons/bs";
import { useFavorites } from "@/hooks/useFavorites";

function GameDetailSkeleton() {
    return (
        <div className="animate-pulse">
            <div className="h-6 w-32 bg-slate-800 rounded mb-8" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="aspect-square bg-slate-800 rounded-3xl" />

                <div className="space-y-6">
                    <div className="h-8 w-48 bg-slate-800 rounded" />
                    <div className="h-12 w-full bg-slate-800 rounded" />
                    <div className="h-6 w-64 bg-slate-800 rounded" />
                    <div className="space-y-3">
                        <div className="h-4 w-full bg-slate-800 rounded" />
                        <div className="h-4 w-full bg-slate-800 rounded" />
                        <div className="h-4 w-3/4 bg-slate-800 rounded" />
                    </div>
                    <div className="flex gap-4">
                        <div className="h-12 w-32 bg-slate-800 rounded-xl" />
                        <div className="h-12 w-32 bg-slate-800 rounded-xl" />
                        <div className="h-12 w-32 bg-slate-800 rounded-xl" />
                    </div>
                    <div className="h-16 w-full bg-slate-800 rounded-xl" />
                </div>
            </div>
        </div>
    );
}

interface GamePageProps {
    params: Promise<{ id: string }>;
}

export default function GamePage({ params }: GamePageProps) {
    const { id } = use(params);
    const { isFavorite, toggleFavorite } = useFavorites();
    const [game, setGame] = useState<Game | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGame = async () => {
            setIsLoading(true);
            setError(null);

            // Simular latencia de red (1-2 segundos)
            await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

            const foundGame = gamesData.find((g) => g.id === id);

            if (foundGame) {
                setGame(foundGame);
            } else {
                setError("Juego no encontrado");
            }

            setIsLoading(false);
        };

        fetchGame();
    }, [id]);

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Header */}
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

            {/* Content */}
            <main className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    {isLoading ? (
                        <GameDetailSkeleton />
                    ) : error || !game ? (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 mx-auto mb-6 bg-slate-800/50 rounded-2xl flex items-center justify-center">
                                <BsDice5Fill className="w-12 h-12 text-slate-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-3">Juego no encontrado</h2>
                            <p className="text-slate-400 mb-8">{error || "El juego que buscas no existe"}</p>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
                            >
                                <FiArrowLeft className="w-5 h-5" />
                                Volver al inicio
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Breadcrumb */}
                            <Link
                                href="/#catalogo"
                                className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8"
                            >
                                <FiArrowLeft className="w-5 h-5" />
                                Volver al catalogo
                            </Link>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                {/* Image */}
                                <div className="relative">
                                    <div
                                        className="aspect-square rounded-3xl bg-slate-800 overflow-hidden"
                                        style={{
                                            backgroundImage: `url(${game.image})`,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center",
                                        }}
                                    />
                                    {game.inStock ? (
                                        <span className="absolute top-4 left-4 px-3 py-1.5 bg-emerald-500 text-white text-sm font-medium rounded-lg">
                                            En stock
                                        </span>
                                    ) : (
                                        <span className="absolute top-4 left-4 px-3 py-1.5 bg-red-500 text-white text-sm font-medium rounded-lg">
                                            Agotado
                                        </span>
                                    )}
                                </div>

                                {/* Info */}
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-sm font-medium rounded-lg capitalize">
                                            {game.category}
                                        </span>
                                        <span className="text-slate-500">•</span>
                                        <span className="text-slate-400 text-sm">{game.publisher}</span>
                                        <span className="text-slate-500">•</span>
                                        <span className="text-slate-400 text-sm">{game.releaseYear}</span>
                                    </div>

                                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                                        {game.name}
                                    </h1>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 rounded-lg">
                                            <FiStar className="w-5 h-5 text-amber-400 fill-amber-400" />
                                            <span className="text-lg font-semibold text-amber-400">{game.rating}</span>
                                        </div>
                                        <span className="text-slate-400">({game.reviewsCount.toLocaleString()} valoraciones)</span>
                                    </div>

                                    <p className="text-lg text-slate-300 leading-relaxed mb-8">
                                        {game.description}
                                    </p>

                                    {/* Game Stats */}
                                    <div className="grid grid-cols-3 gap-4 mb-8">
                                        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                            <FiUsers className="w-6 h-6 text-indigo-400 mb-2" />
                                            <p className="text-sm text-slate-400">Jugadores</p>
                                            <p className="text-lg font-semibold text-white">{game.players.min}-{game.players.max}</p>
                                        </div>
                                        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                            <FiClock className="w-6 h-6 text-purple-400 mb-2" />
                                            <p className="text-sm text-slate-400">Duracion</p>
                                            <p className="text-lg font-semibold text-white">{game.playTime.min}-{game.playTime.max} min</p>
                                        </div>
                                        <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                                            <BsDice5Fill className="w-6 h-6 text-emerald-400 mb-2" />
                                            <p className="text-sm text-slate-400">Edad minima</p>
                                            <p className="text-lg font-semibold text-white">{game.age}+ años</p>
                                        </div>
                                    </div>

                                    {/* Mechanics */}
                                    <div className="mb-8">
                                        <h3 className="text-sm text-slate-400 mb-3">Mecanicas de juego</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {game.mechanics.map((mechanic) => (
                                                <span
                                                    key={mechanic}
                                                    className="px-3 py-1.5 bg-slate-700/50 text-slate-300 text-sm rounded-lg"
                                                >
                                                    {mechanic}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Tags */}
                                    <div className="mb-8">
                                        <h3 className="text-sm text-slate-400 mb-3">Etiquetas</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {game.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1.5 bg-indigo-500/10 text-indigo-400 text-sm rounded-lg"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Price and Actions */}
                                    <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50">
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <span className="text-4xl font-bold text-white">${game.price}</span>
                                                <span className="text-slate-400 ml-2">USD</span>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                className="flex-1 flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                disabled={!game.inStock}
                                            >
                                                <FiShoppingCart className="w-5 h-5" />
                                                {game.inStock ? "Agregar al carrito" : "Sin stock"}
                                            </button>
                                            <button
                                                onClick={() => toggleFavorite(game.id)}
                                                className={`p-4 rounded-xl transition-colors ${isFavorite(game.id)
                                                        ? "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                                                        : "bg-slate-700/50 text-white hover:bg-slate-700"
                                                    }`}
                                            >
                                                <FiHeart className={`w-5 h-5 ${isFavorite(game.id) ? "fill-current" : ""}`} />
                                            </button>
                                            <button className="p-4 bg-slate-700/50 hover:bg-slate-700 text-white rounded-xl transition-colors">
                                                <FiShare2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Hidden text */}
                                    <p className="hidden">hecho por koalIA</p>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}
