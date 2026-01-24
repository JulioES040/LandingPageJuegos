import Link from "next/link";
import { BsDice5Fill } from "react-icons/bs";
import { FiMail, FiMapPin } from "react-icons/fi";

export default function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800/50">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                                <BsDice5Fill className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold">
                                <span className="text-white">BoardGame</span>
                                <span className="text-indigo-400">Vault</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Tu destino para descubrir los mejores juegos de mesa. Desde clasicos hasta novedades.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Navegacion</h4>
                        <ul className="space-y-2">
                            <li><span className="text-slate-400 text-sm cursor-default">Inicio</span></li>
                            <li><span className="text-slate-400 text-sm cursor-default">Catalogo</span></li>
                            <li><span className="text-slate-400 text-sm cursor-default">Categorias</span></li>
                            <li><span className="text-slate-400 text-sm cursor-default">Ofertas</span></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Soporte</h4>
                        <ul className="space-y-2">
                            <li><span className="text-slate-400 text-sm cursor-default">Centro de ayuda</span></li>
                            <li><span className="text-slate-400 text-sm cursor-default">Envios</span></li>
                            <li><span className="text-slate-400 text-sm cursor-default">Devoluciones</span></li>
                            <li><span className="text-slate-400 text-sm cursor-default">FAQ</span></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contacto</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-slate-400 text-sm">
                                <FiMail className="w-4 h-4" />
                                julioandreescobars@gmail.com
                            </li>
                            <li className="flex items-center gap-2 text-slate-400 text-sm">
                                <FiMapPin className="w-4 h-4" />
                                Guatemala
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm">
                        2025 BoardGame Vault. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-slate-500 text-sm cursor-default">Privacidad</span>
                        <span className="text-slate-500 text-sm cursor-default">Terminos</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
