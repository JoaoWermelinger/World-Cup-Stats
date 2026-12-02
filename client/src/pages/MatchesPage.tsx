
import MatchCard from "../components/MatchesCard";
import { ArrowUpDown, Search, Filter } from "lucide-react";
import Header from "../components/Header";
import { filterMacthes } from "../hooks/filter/matches";
import FilterSection from "../components/filter/Filter";

export default function MatchesPage() {

    const { matches, nameFilter, setNameFilter, filterStage, setFilterStage, sortBy, setSortBy, setFilters, resetFilters, stages } = filterMacthes()
    return (
        <>
            <Header />
            <div className="p-6 max-w-5xl mx-auto min-h-screen bg-gray-50/50">

                <FilterSection type="main">
                    <FilterSection type="input" value={nameFilter}
                        placeholder="Buscar seleção..."
                        onChange={(e) => setNameFilter(e.target.value)}
                        Icon={Search} />

                    <FilterSection type="select" value={filterStage}
                        onChange={(e) => setFilterStage(e.target.value)}
                        Icon={Filter}>
                        <option value="all">Todas as Fases</option>
                        {stages.map((stage) => (
                            <option key={stage.pt} value={stage.pt}>{stage.pt}</option>
                        ))}
                    </FilterSection>

                    <FilterSection type="select" value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)} Icon={ArrowUpDown}>
                        <option value="date-asc">Ordem Cronológica</option>
                        <option value="date-desc">Últimos Jogos</option>
                        <option value="goals">Partidas com Mais Gols</option>
                    </FilterSection>

                    <FilterSection type="reset" onClick={resetFilters} />

                </FilterSection>

                <FilterSection type="display" min={setFilters.length} max={matches.length} />

                {
                    setFilters.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                            {setFilters.map((match) => (
                                <MatchCard key={match.matchId} {...match} />
                            ))}
                        </div>
                    ) : (
                        <FilterSection type="error" />
                    )
                }
            </div>
        </>
    );
}