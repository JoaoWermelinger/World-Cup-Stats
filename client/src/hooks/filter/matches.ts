import { useEffect, useState } from "react";
import type { Match } from "../../../../shared/types/interface";
import { api } from "../../services/api";
import { countries, statusTranslate, stagesTranslate } from "../../translate/translate";

export function filterMacthes() {
    const [matches, setMatches] = useState<Match[]>([])
    const [nameFilter, setNameFilter] = useState("")
    const [filterStage, setFilterStage] = useState<string>("all")
    const [sortBy, setSortBy] = useState<string>("a-z")

    useEffect(() => {
        async function loadMatches() {
            try {
                const response = await api.get("/matches")
                const processedMatches = response.data.map((match: Match) => {
                    const date = new Date(`${match.date}T${match.kickOff}:00Z`)
                    const home = countries[match.homeTeam]
                    const away = countries[match.awayTeam]
                    return {
                        ...match,
                        date: date.toLocaleDateString('pt-BR'),
                        kickOff: `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`,
                        status: statusTranslate[match.status.trim()]?.pt || match.status,
                        stageName: stagesTranslate[match.stageName]?.pt || match.stageName,
                        homeTeam: home ? home.pt : match.homeTeam,
                        awayTeam: away ? away.pt : match.awayTeam,
                        homeFlag: home ? home.flag : match.homeCode,
                        awayFlag: away ? away.flag : match.awayCode
                    }
                })
                console.log(processedMatches)
                setMatches(processedMatches)
            } catch (error) {
                console.log(error)
            }
        }
        loadMatches()
    }, [])

    const setFilters = matches
        .filter((m) => {
            if (nameFilter === "") return true
            return (
                m.homeTeam.toLowerCase().includes(nameFilter.toLowerCase()) || m.awayTeam.toLowerCase().includes(nameFilter.toLowerCase())
            )
        })
        .filter((m) => {
            if (filterStage === "all") return true
            const stageTranslated = stagesTranslate[m.stageName]?.pt || m.stageName
            return stageTranslated === filterStage
        })
        .sort((a, b) => {
            if (sortBy === "date-asc") {
                return a.matchId - b.matchId
            }
            if (sortBy === "date-desc") {
                return b.matchId - a.matchId
            }
            if (sortBy === "goals") {
                const goalsA = (a.homeScore ?? 0) + (a.awayScore ?? 0)
                const goalsB = (a.homeScore ?? 0) + (b.awayScore ?? 0)
                return goalsB - goalsA
            }
            return 0;
        })



    const stages = matches
        .map((m) => {
            const translate = stagesTranslate[m.stageName]
            return {
                pt: translate ? translate.pt : m.stageName,
                index: translate ? translate.index : 99
            }
        })
        .filter((stage, index, self) =>
            self.findIndex((s) => s.pt === stage.pt) === index
        )
        .sort((a, b) => a.index - b.index)

    const resetFilters = () => {
        setNameFilter("")
        setFilterStage("all")
        setSortBy("date-asc")
    }

    return {
        matches,
        nameFilter,
        setNameFilter,
        filterStage,
        setFilterStage,
        sortBy,
        setSortBy,
        setFilters,
        resetFilters,
        stages
    }
}