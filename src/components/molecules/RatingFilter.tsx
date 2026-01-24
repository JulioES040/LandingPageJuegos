"use client";

import { FiStar } from "react-icons/fi";

interface RatingFilterProps {
    value: number;
    onChange: (value: number) => void;
}

export default function RatingFilter({ value, onChange }: RatingFilterProps) {
    const ratings = [4, 3, 2, 1];

    return (
        <div className="space-y-2">
            <p className="text-sm text-slate-400 mb-3">Valoracion minima</p>
            {ratings.map((rating) => (
                <button
                    key={rating}
                    onClick={() => onChange(value === rating ? 0 : rating)}
                    className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg transition-colors ${value === rating
                            ? "bg-indigo-500/20 text-indigo-400"
                            : "hover:bg-slate-700/50 text-slate-300"
                        }`}
                >
                    <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <FiStar
                                key={i}
                                className={`w-4 h-4 ${i < rating ? "text-amber-400 fill-amber-400" : "text-slate-600"}`}
                            />
                        ))}
                    </div>
                    <span className="text-sm">y mas</span>
                </button>
            ))}
        </div>
    );
}
