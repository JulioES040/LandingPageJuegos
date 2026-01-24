"use client";

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { BsDice3Fill, BsDice6Fill, BsDice5Fill } from "react-icons/bs";

export default function LoginPage() {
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

            <main className="flex-1 flex flex-col items-center justify-center p-6 pt-32 relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]" />

                <div className="relative z-10 text-center max-w-md mx-auto">
                    {/* Loading Dice Animation */}
                    <div className="flex justify-center gap-6 mb-12">
                        <div className="relative">
                            <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-50 animate-pulse" />
                            <BsDice3Fill className="w-20 h-20 text-indigo-400 animate-[spin_3s_linear_infinite]" />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-purple-500 blur-xl opacity-50 animate-pulse delay-75" />
                            <BsDice6Fill className="w-20 h-20 text-purple-400 animate-[spin_4s_linear_infinite_reverse]" />
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Proximamente
                    </h1>

                    <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                        Estamos trabajando duro en esta nueva funcionalidad. Pronto podras iniciar sesion para guardar tus juegos favoritos y mas.
                    </p>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-all hover:scale-105 border border-slate-700"
                    >
                        <FiArrowLeft className="w-5 h-5" />
                        Volver al inicio
                    </Link>
                </div>
            </main>
        </div>
    );
}
