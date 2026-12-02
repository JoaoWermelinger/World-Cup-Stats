import { Map } from "lucide-react";
import type { Venue } from "../../../shared/types/interface";
import Flag from "react-flagpack";

import Card from "./cards/Card";

export default function VenuesCard({
    stadiumName,
    stadiumComercialName,
    city,
    country,
    capacity,
    latitude,
    longitude,
    elevationMeters
}: Venue) {

    return (
        <Card type="main">
            <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="shadow-sm rounded overflow-hidden flex items-center justify-center border border-gray-100 transform group-hover:scale-105 transition-transform duration-300">
                            <Flag code={country} />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-gray-800 tracking-tight group-hover:text-green-700 transition-colors duration-200">
                                {stadiumName}
                            </h2>

                            {stadiumComercialName && (
                                <p className="text-xs font-semibold text-gray-400 -mt-0.5 mb-1 italic">
                                    {stadiumComercialName}
                                </p>
                            )}

                            <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                                {country} • {city}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 my-4">
                    <Card type="info" title="Capacidade" text={new Intl.NumberFormat("pt-BR").format(capacity)} />
                    <Card type="info" title="Elevação" text={`${new Intl.NumberFormat("pt-BR").format(elevationMeters)}m`} />
                </div>
            </div>

            <Card type="footer" title={"Latitude e Longitude"} text={`${latitude}, ${longitude}`} Icon={Map} />
        </Card >
    )
}