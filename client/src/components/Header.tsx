import { useState } from "react";
import { Link } from "react-router-dom";
import { Trophy, Menu, X } from "lucide-react"; // Adicionados os ícones de Menu e X

export default function Header() {
    // Estado para controlar a abertura do menu em telas pequenas
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 relative">
            {/* Container principal do topo */}
            <div className="w-full flex items-center justify-between">
                
                {/* Logo e Nome */}
                <Link to="/" className="flex items-center gap-2 group decoration-none">
                    <div className="bg-amber-50 p-2 rounded-xl text-amber-500 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-amber-100">
                        <Trophy size={20} strokeWidth={2.5} />
                    </div>
                    <span className="font-black tracking-tight text-gray-800">Copa do Mundo 2026</span>
                </Link>

                {/* Botão do Menu - Aparece apenas em telas menores que LG */}
                <div className="block lg:hidden">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 text-gray-500 hover:text-green-600 bg-gray-50 hover:bg-green-50 rounded-xl transition-colors duration-200 cursor-pointer border border-gray-100"
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
                    </button>
                </div>

                <div className="hidden items-center gap-3 lg:flex">
                    <Link to="/matches" className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors duration-200">
                        Partidas
                    </Link>
                    <Link to="/referees" className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors duration-200">
                        Árbitros
                    </Link>
                    <Link to="/venues" className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors duration-200">
                        Estádios
                    </Link>
                    <Link to="/teams" className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors duration-200">
                        Seleções
                    </Link>
                </div>
            </div>

            {/* Dropdown de Menu para Telas Pequenas (Mobile) */}
            {isMenuOpen && (
                <div className="lg:hidden absolute top-[calc(100%+8px)] left-0 w-full bg-white border border-gray-100 rounded-2xl p-3 shadow-md flex flex-col gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link
                        to="/matches"
                        onClick={() => setIsMenuOpen(false)} // Fecha o menu ao clicar
                        className="w-full px-4 py-3 text-sm font-bold text-gray-600 hover:text-green-600 hover:bg-green-50/50 rounded-xl transition-colors duration-150"
                    >
                        Partidas
                    </Link>
                    <Link
                        to="/referees"
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full px-4 py-3 text-sm font-bold text-gray-600 hover:text-green-600 hover:bg-green-50/50 rounded-xl transition-colors duration-150"
                    >
                        Árbitros
                    </Link>
                    <Link
                        to="/venues"
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full px-4 py-3 text-sm font-bold text-gray-600 hover:text-green-600 hover:bg-green-50/50 rounded-xl transition-colors duration-150"
                    >
                        Estádios
                    </Link>
                    <Link
                        to="/teams"
                        onClick={() => setIsMenuOpen(false)}
                        className="w-full px-4 py-3 text-sm font-bold text-gray-600 hover:text-green-600 hover:bg-green-50/50 rounded-xl transition-colors duration-150"
                    >
                        Seleções
                    </Link>
                </div>
            )}
        </header>
    );
}