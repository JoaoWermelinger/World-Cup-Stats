import type { Match } from "../../../shared/types/interface";
import Flag from "react-flagpack";
import 'react-flagpack/dist/style.css';
import { Calendar, MapPin, Clock } from "lucide-react";
import Card from "./cards/Card";
import { stadiumTranslate } from "../translate/translate";

export default function MatchCard({
    matchId,
    stageName,
    stadiumName,
    city,
    homeTeam,
    awayTeam,
    homeCode,
    awayCode,
    homeScore,
    awayScore,
    homePenaltyScore,
    awayPenaltyScore,
    status,
    date,
    kickOff,
    homeFlag,
    awayFlag
}: Match) {

    const statusFormated = (status: string) => {
        if (status === "Finalizada") return 'bg-red-100/50 text-gray-500'
        return 'bg-amber-50 text-amber-600 animate-pulse'
    }

    const hasPenalty = homePenaltyScore !== null && awayPenaltyScore !== null && (homePenaltyScore > 0 || awayPenaltyScore > 0);

    return (
        <Card type="main">
            <div className="flex items-center justify-between mb-4 border-b border-gray-50 pb-2">
                <span className="text-[10px] uppercase font-black tracking-wider bg-green-100 px-2.5 py-1 rounded-md">
                    {stageName}
                </span>
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md ${statusFormated(status)}`}>
                    {status}
                </span>
            </div>

            {/* CONFRONTO CENTRAL (Times e Placar) */}
            <div className="flex items-center justify-between my-2 gap-2">

                {/* Time da Casa (Home) */}
                <div className="flex flex-col items-center justify-center flex-1 text-center">
                    <div className="shadow-sm rounded overflow-hidden flex items-center justify-center border border-gray-100 transform group-hover:scale-105 transition-transform duration-300 mb-2 w-12 h-8 bg-gray-50">
                        <Flag code={homeFlag} />
                    </div>
                    <span className="font-black text-gray-800 text-sm tracking-tight line-clamp-1 hidden md:block">{homeTeam}</span>
                    <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">{homeCode}</span>
                </div>

                {/* PLACAR CENTRAL */}
                <div className="flex flex-col items-center justify-center px-4">
                    <div className="flex items-center gap-3 bg-gray-50 group-hover:bg-gray-100/80 px-4 py-2 rounded-xl border border-gray-100/60 transition-colors duration-300">
                        <span className="text-2xl font-black text-gray-700 tabular-nums">
                            {homeScore ?? 0}
                        </span>
                        <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">VS</span>
                        <span className="text-2xl font-black text-gray-700 tabular-nums">
                            {awayScore ?? 0}
                        </span>
                    </div>

                    {/* Placar de Pênaltis (Aparece condicionalmente) */}
                    {hasPenalty && (
                        <span className="text-[10px] font-bold text-amber-500 mt-1 bg-amber-50 px-2 py-0.5 rounded-full">
                            ({homePenaltyScore} - {awayPenaltyScore} Pen)
                        </span>
                    )}
                </div>

                {/* Time de Fora (Away) */}
                <div className="flex flex-col items-center justify-center flex-1 text-center">
                    <div className="shadow-sm rounded overflow-hidden flex items-center justify-center border border-gray-100 transform group-hover:scale-105 transition-transform duration-300 mb-2 w-12 h-8 bg-gray-50">
                        <Flag code={awayFlag} />
                    </div>
                    <span className="font-black text-gray-800 text-sm tracking-tight line-clamp-1 hidden md:block">{awayTeam}</span>
                    <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">{awayCode}</span>
                </div>

            </div>

            {/* METADADOS / RODAPÉ (Local, Data e Hora) */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2 text-xs text-gray-500">
                {/* Nome do Estádio e Cidade */}
                <div className="flex items-center justify-between text-gray-600 ">
                    <div className="flex items-center gap-1">
                        <MapPin size={14} className="text-gray-400 shrink-0" />
                        <span className="font-semibold tracking-tight line-clamp-1">
                            {stadiumTranslate[stadiumName].oficial || stadiumName} 
                            <span className="text-gray-400 font-normal hidden md:inline"> • {city}</span>
                        </span>
                    </div>
                    <span className="font-semibold tracking-tight line-clamp-1">
                        Jogo {matchId}
                    </span>
                </div>

                {/* Data e Horário */}
                <div className="flex items-center justify-between text-[11px] text-gray-400 font-medium">
                    <div className="flex items-center gap-1">
                        <Calendar size={13} />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded-md font-mono font-bold text-gray-500">
                        <Clock size={12} />
                        <span>{kickOff}h</span>
                    </div>
                </div>
            </div>
        </Card>
    );
}