"use client";

import Link from "next/link";
import { FiGithub, FiArrowLeft } from "react-icons/fi";
import { BsDice5Fill } from "react-icons/bs";

export default function AboutPage() {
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

            <main className="flex-1 flex flex-col items-center justify-center p-6 pt-32">
                <div className="text-center max-w-2xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Nosotros
                    </h1>

                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 md:p-12 hover:border-indigo-500/50 transition-colors group">
                        <FiGithub className="w-16 h-16 mx-auto mb-6 text-slate-500 group-hover:text-white transition-colors" />

                        <p className="text-xl text-slate-400 mb-8">
                            Este proyecto es de codigo abierto. Puedes ver el codigo fuente en nuestro repositorio de GitHub.
                        </p>

                        <a
                            href="https://github.com/JulioES040/LandingPageJuegos"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all hover:scale-105 shadow-lg shadow-indigo-500/20"
                        >
                            <FiGithub className="w-5 h-5" />
                            Ver Repositorio
                        </a>
                    </div>

                    <div className="mt-12">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors"
                        >
                            <FiArrowLeft className="w-4 h-4" />
                            Volver al inicio
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
