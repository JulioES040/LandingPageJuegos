"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BsDice5Fill } from "react-icons/bs";
import { gamesData } from "@/data";

export default function RandomGameFab() {
    const router = useRouter();
    const [isRolling, setIsRolling] = useState(false);

    const handleRollDice = async () => {
        if (isRolling) return;

        setIsRolling(true);

        // Simular tiempo de giro del dado
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Seleccionar juego aleatorio
        const randomIndex = Math.floor(Math.random() * gamesData.length);
        const randomGame = gamesData[randomIndex];

        router.push(`/game/${randomGame.id}`);

        // Resetear estado (aunque al navegar probablemente se desmonte)
        setTimeout(() => setIsRolling(false), 500);
    };

    return (
        <button
            onClick={handleRollDice}
            disabled={isRolling}
            className="fixed bottom-8 right-8 z-50 group flex items-center gap-3 pr-6 pl-4 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-full shadow-lg shadow-indigo-500/30 transition-all hover:scale-105 hover:-translate-y-1"
        >
            <div className={`transition-transform duration-1000 ${isRolling ? "animate-[spin_1s_ease-in-out_infinite]" : "group-hover:rotate-12"}`}>
                <BsDice5Fill className="w-8 h-8" />
            </div>
            <div className="text-left hidden md:block">
                <p className="text-xs font-medium text-indigo-200 uppercase tracking-wider">¿Indeciso?</p>
                <p className="font-bold">¡Tirame!</p>
            </div>

            {/* Tooltip móvil */}
            <span className="absolute right-full mr-4 px-3 py-1 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap md:hidden">
                Juego aleatorio
            </span>
        </button>
    );
}
