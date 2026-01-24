"use client";

import { GameCarousel } from "@/components/molecules";
import { gamesData } from "@/data";

export default function FeaturedGamesSection() {
    const games = gamesData.map((game) => ({
        id: game.id,
        name: game.name,
        image: game.image,
    }));

    return (
        <section id="catalog" className="relative py-24 bg-slate-950 overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Juegos Destacados
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto px-4">
                        Descubre los juegos mas populares de nuestra coleccion
                    </p>
                </div>

                <GameCarousel games={games} />
            </div>
        </section>
    );
}
