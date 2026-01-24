import Link from "next/link";
import { FiSearch, FiArrowRight, FiPlay, FiChevronDown } from "react-icons/fi";
import { BsDice5Fill } from "react-icons/bs";
import { FeaturedGamesSection, SponsorsBar, PromotedGamesSection } from "@/components/organisms";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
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

            <div className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-slate-300 hover:text-white transition-colors">Inicio</Link>
              <Link href="#catalog" className="text-slate-300 hover:text-white transition-colors">Catalogo</Link>
              <Link href="#categories" className="text-slate-300 hover:text-white transition-colors">Categorias</Link>
              <Link href="#about" className="text-slate-300 hover:text-white transition-colors">Nosotros</Link>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-white transition-colors">
                <FiSearch className="w-5 h-5" />
              </button>
              <button className="hidden md:block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors">
                Iniciar Sesion
              </button>
            </div>
          </nav>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-950" />

        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-indigo-300">Mas de 500 juegos disponibles</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">Descubre tu</span>
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              proximo juego favorito
            </span>
          </h1>

          <p className="text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Explora nuestra coleccion curada de juegos de mesa. Desde clasicos atemporales hasta las ultimas novedades.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link
              href="#catalog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/25"
            >
              Explorar Catalogo
              <FiArrowRight className="w-5 h-5" />
            </Link>
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-slate-700 hover:border-slate-600 hover:bg-slate-800/50 text-white font-medium rounded-xl transition-colors">
              <FiPlay className="w-5 h-5 text-indigo-400" />
              Ver como funciona
            </button>
          </div>

          <div className="flex items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <BsDice5Fill className="w-6 h-6 text-indigo-400" />
              </div>
              <div className="text-left">
                <div className="text-xl font-bold text-white">500+</div>
                <div className="text-sm text-slate-500">Juegos</div>
              </div>
            </div>

            <div className="w-px h-12 bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="text-xl font-bold text-white">50k+</div>
                <div className="text-sm text-slate-500">Clientes</div>
              </div>
            </div>

            <div className="w-px h-12 bg-slate-800 hidden md:block" />

            <div className="hidden md:flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div className="text-left">
                <div className="text-xl font-bold text-white">4.9</div>
                <div className="text-sm text-slate-500">Rating</div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-2 text-slate-500">
            <span className="text-xs uppercase tracking-wider">Descubre mas</span>
            <FiChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </section>

      <SponsorsBar />

      <PromotedGamesSection />

      <FeaturedGamesSection />
    </div>
  );
}
