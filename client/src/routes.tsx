import { BrowserRouter, Route, Routes, } from "react-router-dom"
import TeamsPage from "./pages/TeamsPage"
import VenuesPage from "./pages/VenuesPage"
import RefereesPage from "./pages/RefereesPage"
import MatchesPage from "./pages/MatchesPage"
import HomePage from "./pages/HomePage"

export default function ClientRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/teams" element={<TeamsPage />} />
                <Route path="/venues" element={<VenuesPage />} />
                <Route path="/referees" element={<RefereesPage />} />
                <Route path="/matches" element={<MatchesPage />} />
            </Routes>
        </BrowserRouter>
    )

}