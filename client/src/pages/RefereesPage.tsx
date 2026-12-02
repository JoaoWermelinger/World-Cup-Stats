import { ArrowUpDown } from "lucide-react";
import Header from "../components/Header";
import RefereesCard from "../components/RefereesCard";
import { filterReferees } from "../hooks/filter/referees";
import FilterSection from "../components/filter/Filter";


export default function RefereesPage() {

    const { referees, sortBy, setSortBy, setFilters, resetFilters } = filterReferees()

    return (
        <>
            <Header />
            <div className="p-6 max-w-5xl mx-auto min-h-screen">

                <FilterSection type="main">
                    <FilterSection type="select" Icon={ArrowUpDown} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="a-z">Ordem Alfabética (A-Z)</option>
                        <option value="z-a">Ordem Alfabética (Z-A)</option>
                        <option value="cards">Por Média de Cartões</option>
                    </FilterSection>
                    <FilterSection type="reset" onClick={resetFilters} />
                </FilterSection>

                <FilterSection type="display" min={setFilters.length} max={referees.length} />

                {setFilters.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                        {setFilters.map((referee) => (
                            <RefereesCard key={referee.refereeId} {...referee} />
                        ))}
                    </div>
                ) : (
                    <FilterSection type="error" />
                )}
            </div>
        </>
    )
}