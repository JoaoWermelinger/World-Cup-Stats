import { ArrowUpDown, Filter, Search } from "lucide-react";

import Header from "../components/Header";
import TeamsCards from "../components/TeamsCard";
import { filterTeams } from "../hooks/filter/teams";


import FilterSection from "../components/filter/Filter";

export default function TeamsPage() {

    const { teams, setNameFilter, filterGroup, setFilterGroup, filterConfederation, setFilterConfederation, sortBy, setSortBy, groups, confederations, setFilters, resetFilters } = filterTeams()

    return (
        <>
            <Header />
            <div className="p-6 max-w-6xl mx-auto min-h-screen">

                <FilterSection type="main">
                    <FilterSection type="input" Icon={Search} placeholder="Buscar seleção" onChange={(e) => setNameFilter(e.target.value)} />

                    <FilterSection type="select" Icon={Filter} value={filterGroup} onChange={(e) => setFilterGroup(e.target.value)}>
                        <option value="all">Todos os Grupos</option>
                        {groups.map((grupo) => (
                            <option key={grupo} value={grupo}>Grupo {grupo}</option>
                        ))}
                    </FilterSection>

                    <FilterSection type="select" Icon={Filter} value={filterConfederation} onChange={(e) => setFilterConfederation(e.target.value)}>
                        <option value="all">Todas as Confederações</option>
                        {confederations.map((conf) => (
                            <option key={conf} value={conf}>{conf}</option>
                        ))}
                    </FilterSection>

                    <FilterSection type="select" Icon={ArrowUpDown} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="a-z">Ordem Alfabética (A-Z)</option>
                        <option value="z-a">Ordem Alfabética (Z-A)</option>
                        <option value="ranking">Melhores no Ranking FIFA</option>
                    </FilterSection>

                    <FilterSection type="reset" onClick={resetFilters} />
                </FilterSection >

                <FilterSection type="display" min={setFilters.length} max={teams.length} />

                {
                    setFilters.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                            {setFilters.map((team) => (
                                <TeamsCards key={team.teamId} team={team} {...team}/>
                            ))}
                        </div>
                    ) : (
                        <FilterSection type="error" />
                    )
                }
            </div >
        </>
    )
}