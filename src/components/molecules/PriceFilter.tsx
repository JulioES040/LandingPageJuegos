"use client";

interface PriceFilterProps {
    minPrice: number;
    maxPrice: number;
    onMinChange: (value: number) => void;
    onMaxChange: (value: number) => void;
}

export default function PriceFilter({ minPrice, maxPrice, onMinChange, onMaxChange }: PriceFilterProps) {
    const priceRanges = [
        { label: "Menos de $20", min: 0, max: 20 },
        { label: "$20 - $40", min: 20, max: 40 },
        { label: "$40 - $60", min: 40, max: 60 },
        { label: "Más de $60", min: 60, max: 200 },
    ];

    const isSelected = (min: number, max: number) => minPrice === min && maxPrice === max;

    return (
        <div className="space-y-2">
            <p className="text-sm text-slate-400 mb-3">Rango de precio</p>
            {priceRanges.map((range) => (
                <button
                    key={range.label}
                    onClick={() => {
                        if (isSelected(range.min, range.max)) {
                            onMinChange(0);
                            onMaxChange(200);
                        } else {
                            onMinChange(range.min);
                            onMaxChange(range.max);
                        }
                    }}
                    className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg transition-colors text-left ${isSelected(range.min, range.max)
                            ? "bg-indigo-500/20 text-indigo-400"
                            : "hover:bg-slate-700/50 text-slate-300"
                        }`}
                >
                    <span className="text-sm">{range.label}</span>
                </button>
            ))}
        </div>
    );
}
