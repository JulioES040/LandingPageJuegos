"use client";

import { useState } from "react";
import { FiFilter, FiX, FiChevronDown } from "react-icons/fi";

interface FilterDropdownProps {
    label: string;
    children: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
}

export default function FilterDropdown({ label, children, isOpen, onToggle }: FilterDropdownProps) {
    return (
        <div className="relative">
            <button
                onClick={onToggle}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200 ${isOpen
                        ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-400"
                        : "bg-slate-800/50 border-slate-700/50 text-slate-300 hover:border-slate-600"
                    }`}
            >
                {label}
                <FiChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-40" onClick={onToggle} />
                    <div className="absolute top-full left-0 mt-2 z-50 min-w-[200px] bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-4">
                        {children}
                    </div>
                </>
            )}
        </div>
    );
}
