"use client";

import Link from "next/link";
import { gamesData, promotedGamesIds } from "@/data";
import { FiStar, FiShoppingCart } from "react-icons/fi";

export default function PromotedGamesSection() {
    const promotedGames = gamesData.filter((game) =>
        promotedGamesIds.includes(game.id)
    );

    return (
        <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
                        <FiStar className="w-4 h-4 text-amber-400" />
                    </div>
                    <span className="text-amber-400 text-sm font-medium uppercase tracking-wider">
                        Promocionado
                    </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Juegos Destacados
                </h2>
                <p className="text-slate-400 mb-10 max-w-2xl">
                    Descubre los juegos mas populares seleccionados por nuestros expertos
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {promotedGames.map((game) => (
                        <Link
                            key={game.id}
                            href={`/game/${game.id}`}
                            className="group relative bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="absolute top-4 left-4 z-10">
                                <span className="px-3 py-1 bg-amber-500 text-slate-900 text-xs font-bold rounded-full">
                                    PROMOCIONADO
                                </span>
                            </div>

                            <div
                                className="aspect-[4/3] bg-slate-800"
                                style={{
                                    backgroundImage: `url(${game.image})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            />

                            <div className="p-5">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                                    {game.name}
                                </h3>
                                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                                    {game.shortDescription}
                                </p>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <FiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
                                        <span className="text-white font-medium">{game.rating}</span>
                                        <span className="text-slate-500 text-sm">({game.reviewsCount})</span>
                                    </div>
                                    <span className="text-2xl font-bold text-white">${game.price}</span>
                                </div>

                                <button className="w-full mt-4 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
                                    <FiShoppingCart className="w-4 h-4" />
                                    Agregar al carrito
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
