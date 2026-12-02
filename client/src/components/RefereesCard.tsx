import type { Referee } from "../../../shared/types/interface";
import Flag from "react-flagpack";

import Card from "./cards/Card";

export default function RefereesCard({
    name,
    country,
    flag,
    avgCards,
}: Referee) {

    return (
        <Card type="main">
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-green-600 via-blue-500 to-red-700" />

            <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="shadow-sm rounded overflow-hidden flex items-center justify-center border border-gray-100 transform group-hover:scale-105 transition-transform duration-300">
                            <Flag code={flag} />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-800 tracking-tight group-hover:text-green-700 transition-colors duration-200">
                                {name}
                            </h2>
                            <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                                {country}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 my-4">
                    <Card type="info" title="Média de Cartões por Jogo" text={avgCards} />
                </div>
            </div>
        </Card>
    );
}