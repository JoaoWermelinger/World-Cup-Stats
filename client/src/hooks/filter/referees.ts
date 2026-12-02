import { useEffect, useState } from "react";
import type { Referee } from "../../../../shared/types/interface";
import { api } from "../../services/api";
import { countries } from "../../translate/translate";

export function filterReferees() {
    const [referees, setReferees] = useState<Referee[]>([])
    const [sortBy, setSortBy] = useState<string>("a-z")

    useEffect(() => {
        async function loadReferees() {
            try {
                const response = await api.get("/referees")
                const processedReferees = response.data.map((referee: Referee) => {
                    const country = countries[referee.country]
                    return {
                        ...referee,
                        country: country ? country.pt : referee.country,
                        flag: country?.flag
                    }
                })
                setReferees(processedReferees)
                console.log(processedReferees)
            } catch (error) {
                console.log(error)
            }
        }
        loadReferees()
    }, [])

    const setFilters = referees
        .sort((a, b) => {
            if (sortBy === "a-z") return a.name.localeCompare(b.name)
            if (sortBy === "z-a") return b.name.localeCompare(a.name)
            if (sortBy === "cards") return b.avgCards - a.avgCards
            return 0;
        })

    const resetFilters = () => {
        setSortBy("a-z");
    };

    return {
        referees,
        sortBy,
        setSortBy,
        setFilters,
        resetFilters
    }
}