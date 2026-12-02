import { useEffect, useState } from "react";
import type { Venue } from "../../../../shared/types/interface";
import { api } from "../../services/api";
import { stadiumTranslate } from "../../translate/translate";

export function filterVenues() {
    const [venues, setVenues] = useState<Venue[]>([])
    const [nameFilter, setNameFilter] = useState("")
    const [filterCountry, setFilterCountry] = useState<string>("all")
    const [sortBy, setSortBy] = useState<string>("a-z")

    useEffect(() => {
        async function loadVenues() {
            try {
                const response = await api.get("/venues")
                const processedVenues = response.data.map((venue: Venue) => {
                    const venuesData = stadiumTranslate[venue.stadiumName]
                    return {
                        ...venue,
                        stadiumName: venuesData ? venuesData.oficial : venue.stadiumName,
                        comercialName: venuesData?.comercial || null,
                    }
                })
                setVenues(processedVenues)
            } catch (error) {
                console.log(error)
            }
        }
        loadVenues()
    }, [])

    const setFilters = venues
        .filter((venue) => {
            if (nameFilter === "") return true
            return venue.stadiumName.includes(nameFilter) || venue.stadiumComercialName?.includes(nameFilter)
        })
        .filter((venue) => {
            if (filterCountry === "all") return true
            return venue.country === filterCountry
        })
        .sort((a, b) => {
            if (sortBy === "a-z") return a.stadiumName.localeCompare(b.stadiumName)
            if (sortBy === "z-a") return b.stadiumName.localeCompare(a.stadiumName)
            if (sortBy === "capacity") return b.capacity - a.capacity
            if (sortBy === "elevation") return b.elevationMeters - a.elevationMeters
            return 0;
        })

    const resetFilters = () => {
        setNameFilter("")
        setFilterCountry("all")
        setSortBy("a-z");
    };

    const countries = Array.from(new Set(venues.map((V) => V.country))).sort()

    return {
        venues,
        setNameFilter,
        filterCountry,
        setFilterCountry,
        sortBy,
        setSortBy,
        countries,
        setFilters,
        resetFilters
    }
}