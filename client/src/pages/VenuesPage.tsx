import { ArrowUpDown, Search, Filter } from "lucide-react";
import Header from "../components/Header";
import VenuesCard from "../components/VenuesCard";
import { filterVenues } from "../hooks/filter/venues";
import FilterSection from "../components/filter/Filter";

export default function VenuesPage() {

    const { venues, setNameFilter, filterCountry, setFilterCountry, sortBy, setSortBy, countries, setFilters, resetFilters } = filterVenues()

    return (
        <>
            <Header />
            <div className="p-6 max-w-5xl mx-auto min-h-screen">

                <FilterSection type="main">
                    <FilterSection type="input" Icon={Search} placeholder="Buscar estádios" onChange={(e) => setNameFilter(e.target.value)} />

                    <FilterSection type="select" Icon={Filter} value={filterCountry} onChange={(e) => setFilterCountry(e.target.value)}>
                        <option value="all">Todos os Países Sedes</option>
                        {countries.map((country) => (
                            <option key={country} value={country}>{country}</option>
                        ))}
                    </FilterSection>

                    <FilterSection type="select" Icon={ArrowUpDown} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="a-z">Ordem Alfabética (A-Z)</option>
                        <option value="z-a">Ordem Alfabética (Z-A)</option>
                        <option value="capacity">Por Capacidade</option>
                        <option value="elevation">Por Elevação</option>
                    </FilterSection>
                    <FilterSection type="reset" onClick={resetFilters}/>
                </FilterSection>

                <FilterSection type="display" min={setFilters.length} max={venues.length} />

                {setFilters.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                        {setFilters.map((venue) => (
                            <VenuesCard key={venue.venueId} {...venue} />
                        ))}
                    </div>
                ) : (
                    <FilterSection type="error" />
                )}
            </div>
        </>
    )
}