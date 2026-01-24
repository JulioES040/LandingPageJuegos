"use client";

import { GameCategory } from "@/types";

interface CategoryFilterProps {
    selected: GameCategory[];
    onChange: (categories: GameCategory[]) => void;
}

const categories: { id: GameCategory; label: string }[] = [
    { id: "strategy", label: "Estrategia" },
    { id: "family", label: "Familiar" },
    { id: "party", label: "Party" },
    { id: "card", label: "Cartas" },
    { id: "puzzle", label: "Puzzle" },
    { id: "cooperative", label: "Cooperativo" },
    { id: "adventure", label: "Aventura" },
];

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
    const toggleCategory = (category: GameCategory) => {
        if (selected.includes(category)) {
            onChange(selected.filter((c) => c !== category));
        } else {
            onChange([...selected, category]);
        }
    };

    return (
        <div className="space-y-2">
            <p className="text-sm text-slate-400 mb-3">Tematica</p>
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => toggleCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${selected.includes(cat.id)
                                ? "bg-indigo-500 text-white"
                                : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                            }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
