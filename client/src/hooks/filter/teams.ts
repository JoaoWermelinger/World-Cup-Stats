import { useEffect, useState } from "react";
import type { Team } from "../../../../shared/types/interface";
import { api } from "../../services/api";
import { countries } from "../../translate/translate";

export function filterTeams() {
    const [teams, setTeams] = useState<Team[]>([])
    const [nameFilter, setNameFilter] = useState("")
    const [filterGroup, setFilterGroup] = useState<string>("all")
    const [filterConfederation, setFilterConfederation] = useState<string>("all")
    const [sortBy, setSortBy] = useState<string>("a-z")

    useEffect(() => {
        async function loadTeams() {
            try {
                const response = await api.get("/teams")
                const processedTeams = response.data.map((team: Team) => {
                    const country = countries[team.teamName]
                    return {
                        ...team,
                        teamName: country ? country.pt : team.teamName,
                        flagCode: country ? country.flag : team.fifaCode
                    }
                })
                setTeams(processedTeams)
            } catch (error) {
                console.log(error)
            }
        }
        loadTeams()
    }, [])

    const setFilters = teams
        .filter((team) => {
            if (nameFilter === "") return true
            return team.teamName.toLowerCase().includes(nameFilter.toLowerCase())
        })
        .filter((team) => {
            if (filterGroup === "all") return true
            return team.groupLetter === filterGroup
        })
        .filter((team) => {
            if (filterConfederation === "all") return true
            return team.confederation === filterConfederation
        })
        .sort((a, b) => {
            if (sortBy === "a-z") return a.teamName.localeCompare(b.teamName)
            if (sortBy === "z-a") return b.teamName.localeCompare(a.teamName)
            if (sortBy === "ranking") return a.fifaRanking - b.fifaRanking
            return 0;
        })

    const resetFilters = () => {
        setNameFilter("")
        setFilterGroup("all")
        setFilterConfederation("all")
        setSortBy("a-z");
    };

    const groups = Array.from(new Set(teams.map((t) => t.groupLetter))).sort()
    const confederations = Array.from(new Set(teams.map((t) => t.confederation))).sort()

    return {
        teams,
        setNameFilter,
        filterGroup,
        setFilterGroup,
        filterConfederation,
        setFilterConfederation,
        sortBy,
        setSortBy,
        groups,
        confederations,
        setFilters,
        resetFilters
    }
}