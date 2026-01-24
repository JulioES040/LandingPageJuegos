import Link from "next/link";
import { Game } from "@/types";
import { FiStar, FiUsers, FiClock, FiShoppingCart } from "react-icons/fi";

interface GameCardProps {
    game: Game;
}

export default function GameCard({ game }: GameCardProps) {
    return (
        <Link
            href={`/game/${game.id}`}
            className="group bg-slate-800/30 rounded-2xl overflow-hidden border border-slate-700/30 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
        >
            <div className="relative">
                <div
                    className="aspect-[4/3] bg-slate-800"
                    style={{
                        backgroundImage: `url(${game.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
                        {game.age}+ años
                    </span>
                </div>
            </div>

            <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1 px-2 py-1 bg-amber-500/10 rounded-md">
                        <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm text-amber-400 font-medium">{game.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <FiUsers className="w-3.5 h-3.5" />
                        <span>{game.players.min}-{game.players.max} jug.</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <FiClock className="w-3.5 h-3.5" />
                        <span>{game.playTime.min}-{game.playTime.max}m</span>
                    </div>
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors mb-1">
                    {game.name}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-3 min-h-[40px]">
                    {game.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                    {game.mechanics.slice(0, 2).map((mechanic) => (
                        <span key={mechanic} className="px-2 py-0.5 bg-slate-700/50 text-slate-300 text-xs rounded-md">
                            {mechanic}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-700/50">
                    <div>
                        <span className="text-2xl font-bold text-white">${game.price}</span>
                        <span className="text-sm text-slate-500 ml-1">USD</span>
                    </div>
                    <span className="flex items-center gap-1.5 px-3 py-2 bg-indigo-500/10 text-indigo-400 text-sm font-medium rounded-lg group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <FiShoppingCart className="w-4 h-4" />
                        Ver mas
                    </span>
                </div>
            </div>
        </Link>
    );
}
