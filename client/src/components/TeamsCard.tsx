import type { Team } from "../../../shared/types/interface";
import Flag from "react-flagpack";
import { User, X } from "lucide-react"

import Card from "./cards/Card";
import { useState } from "react";

export default function TeamsCards({
    teamName,
    fifaCode,
    flagCode,
    groupLetter,
    confederation,
    fifaRanking,
    rating,
    manager
}: Team) {

    const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

    return (
        <div
            onClick={() => setSelectedTeam(team)}
            className="block group cursor-pointer outline-none active:scale-[0.99] transition-transform duration-150"
        >
            <Card
                type="main"
            >
                <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                            <div className="shadow-sm rounded overflow-hidden flex items-center justify-center border border-gray-100 transform group-hover:scale-105 transition-transform duration-300">
                                <Flag code={flagCode} />
                            </div>
                            <div>
                                <h2 className="text-xl font-black text-gray-800 tracking-tight group-hover:text-green-700 transition-colors duration-200">
                                    {teamName}
                                </h2>
                                <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                                    {fifaCode} • {confederation}
                                </p>
                            </div>
                        </div>

                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-linear-to-r from-green-50 to-green-100 text-green-700 font-extrabold text-sm border border-green-200 shadow-sm">
                            {groupLetter}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 my-4">
                        <Card type="info" title="Ranking FIFA" text={`${fifaRanking}º`} />
                        <Card type="info" title="Pontuação" text={new Intl.NumberFormat("pt-BR").format(rating)} />
                    </div>
                </div>

                <Card type="footer" title={"Técnico"} text={manager} Icon={User} />
            </Card>
            {selectedTeam && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">

                    {/* Backdrop clicável para fechar o modal se o usuário clicar fora */}
                    <div className="absolute inset-0" onClick={() => setSelectedTeam(null)} />

                    {/* Caixa do Modal */}
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-200 border border-gray-100">

                        {/* Botão de Fechar */}
                        <button
                            onClick={() => setSelectedTeam(null)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                        >
                            <X size={18} strokeWidth={2.5} />
                        </button>

                        {/* Conteúdo Customizado do Modal */}
                        <div className="flex flex-col items-center text-center mt-2">
                            <div className="shadow-md rounded-lg overflow-hidden border border-gray-100 w-16 mb-3">
                                <Flag code={selectedTeam.flagCode} />
                            </div>

                            <h3 className="text-2xl font-black text-gray-800 tracking-tight">
                                {selectedTeam.teamName}
                            </h3>
                            <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-6">
                                {selectedTeam.fifaCode} • {selectedTeam.confederation}
                            </p>

                            {/* Aqui você pode colocar mais informações detalhadas da API */}
                            <div className="w-full space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100 text-left">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 font-medium">Grupo:</span>
                                    <span className="font-bold text-gray-800">Grupo {selectedTeam.groupLetter}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 font-medium">Ranking FIFA:</span>
                                    <span className="font-bold text-gray-800">{selectedTeam.fifaRanking}º Colocado</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 font-medium">Técnico Principal:</span>
                                    <span className="font-bold text-gray-800">{selectedTeam.manager}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>

    )
}