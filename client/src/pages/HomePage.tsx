import { useState } from "react"
import Header from "../components/Header"
import { Link } from "react-router-dom"
import { Calendar, Flag as FlagIcon, Repeat2, User } from "lucide-react"
import Card from "../components/cards/Card"
import { filterMacthes } from "../hooks/filter/matches"
import MatchCard from "../components/MatchesCard"
import { filterTeams } from "../hooks/filter/teams"
import Flag from "react-flagpack"
import 'react-flagpack/dist/style.css';

export default function HomePage() {

    const [matchView, setMatchView] = useState<"LAST" | "NEXT">("NEXT")

    function getMatches(type: "next" | "last") {
        const { matches } = filterMacthes()
        const filteredMatches = matches.filter((m) => {
            if (type === "next") {
                return m.status !== "Finalizada" && m.status !== "Completed"
            } else {
                return m.status === "Finalizada" || m.status === "Completed"
            }
        })
        if (type === "next") {
            filteredMatches.sort((a, b) => a.matchId - b.matchId)
        } else {
            filteredMatches.sort((a, b) => b.matchId - a.matchId)
        }
        return filteredMatches.slice(0,4)
    }

    const getRanking = () => {
        const { teams } = filterTeams()
        return [...teams].sort((a, b) => b.rating - a.rating).slice(0, 25)
    }


    const probabilities = [
        { team: "França", code: "FRA", percentage: 38.3, color: "bg-blue-950" },
        { team: "Inglaterra", code: "GB-ENG", percentage: 21.2, color: "bg-red-500" },
        { team: "Espanha", code: "ESP", percentage: 20.8, color: "bg-yellow-400" },
        { team: "Argentina", code: "ARG", percentage: 19.8, color: "bg-sky-500" },
    ]

    const news = [
        // { id: 1, title: "Neymar confirma que esta será sua última Copa: 'Quero o Hexa'.", time: "Há 15 min", tag: "Seleção Brasileira" },
        // { id: 2, title: "Estádio Azteca bate recorde de público na abertura da Copa do Mundo.", time: "Há 2 horas", tag: "Copa 2026" },
        // { id: 3, title: "França perde titular absoluto por lesão em treino no México.", time: "Há 5 horas", tag: "Infortúnio" },
    ]

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">

            <Header />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card type="main">
                    <Link to="/teams">
                        <div>
                            <div className="text-2xl mb-2"><FlagIcon /></div>
                            <h3 className="text-lg font-black text-shadow-grey-100 group-hover:text-faded-copper-400 transition-colors uppercase">Seleções</h3>
                            <p className="text-xs text-dusty-taupe-400 mt-1">Conheça todas as 48 seleções da Copa do Mundo.</p>
                        </div>
                        <span className="text-xs font-bold text-faded-copper-400 uppercase mt-4 tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">Ver Seleções →</span>
                    </Link>
                </Card>

                <Card type="main">
                    <Link className="" to="/matches">
                        <div>
                            <div className="text-2xl mb-2"><Calendar /></div>
                            <h3 className="text-lg font-black text-shadow-grey-100 group-hover:text-faded-copper-400 transition-colors uppercase">Partidas</h3>
                            <p className="text-xs text-dusty-taupe-400 mt-1">Acompanhe todos os confrontos, jogos ao vivo e calendários.</p>
                        </div>
                        <span className="text-xs font-bold text-faded-copper-400 uppercase mt-4 tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">Ver Calendário →</span>
                    </Link>
                </Card>

                <Card type="main">
                    <Link className="" to="/teams">
                        <div>
                            <div className="text-2xl mb-2"><User /></div>
                            <h3 className="text-lg font-black text-shadow-grey-100 group-hover:text-faded-copper-400 transition-colors uppercase">Jogadores </h3>
                            <p className="text-xs text-dusty-taupe-400 mt-1">Artilharia, assistências e estatísticas detalhadas dos atletas.</p>
                        </div>
                        <span className="text-xs font-bold text-faded-copper-400 uppercase mt-4 tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform"><span className="text-red-500 text-[11px]">(EM DESENVOLVIMENTO)</span></span>
                    </Link>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:max-h-350">

                <Card type="main">
                    <div className="flex justify-between items-center mb-4 border-b border-shadow-grey-800/60 pb-3">
                        <Calendar size={20} className="absolute left-5" />
                        <div className="flex items-center text-sm font-black uppercase tracking-wider text-faded-copper-4003 px-6">
                            {matchView === "NEXT" ? `Próximos Confrontos` : "Últimos Confrontos"}
                        </div>

                        <button
                            onClick={() => setMatchView(matchView === "NEXT" ? "LAST" : "NEXT")}
                            className="bg-shadow-grey-950 border border-shadow-grey-800 p-1.5 rounded-lg text-dusty-taupe-300 hover:text-green-500 transition-colors text-xs font-bold flex items-center gap-1"
                        >
                            <Repeat2 size={20} />
                        </button>
                    </div>

                    <div className="flex flex-col gap-3 my-auto">
                        {getMatches(matchView === "NEXT" ? "next" : "last").map((m) => (
                            <MatchCard key={m.matchId} {...m} />
                        ))}
                    </div>
                </Card>

                <Card type="main">
                    <div className="">
                        <div className="flex justify-between items-center mb-4 border-b border-shadow-grey-800/60 pb-3">
                            <div className="flex flex-col">
                                <h2 className="text-sm font-black uppercase tracking-wider text-faded-copper-400">Ranking da FIFA <span className="text-[10px]">(25 melhores seleções)</span></h2>

                                <div className="text-[11px] text-dusty-taupe-400 uppercase">
                                    <p>
                                        Atualizado em 11/06/2026 pela
                                        <Link to="https://inside.fifa.com/fifa-world-ranking/men?dateId=FRS_Male_Football_20260401" className="text-blue-400 hover:border-b"> FIFA</Link>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {getRanking().map((t) => (
                                <div
                                    key={t.teamId}
                                    className="flex justify-between text-[12px] text-shadow-grey-200 p-1 bg-shadow-grey-950/40 rounded border-shadow-grey-800/20"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="text-dusty-taupe-400 w-4 font-bold">{t.fifaRanking}º</span>
                                        <span><Flag code={t.flagCode} /></span>
                                        <span>{t.teamName}</span>
                                    </div>
                                    <span className="">
                                        {t.rating} pontos
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                <Card type="main">
                    <div className="">
                        <div className="mb-4 border-b border-shadow-grey-800/60 pb-3">
                            <h2 className="text-sm font-black uppercase tracking-wider text-faded-copper-400">Chance de Título</h2>
                            <div className="text-[11px] text-dusty-taupe-400 uppercase">
                                <p>
                                    Probabilidades retiradas do
                                    <Link to="https://www.previsaoesportiva.com.br/copa-2026" className="text-blue-400 hover:border-b"> Previsão Esportiva</Link>
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            {probabilities.map((p) => (
                                <div key={p.code} className="flex flex-col gap-1">
                                    <div className="flex justify-between items-center text-xs font-bold text-shadow-grey-200">
                                        <Flag code={p.code} />
                                        <span>{p.team}</span>
                                        <span className="text-faded-copper-400 font-black">{p.percentage}%</span>
                                    </div>
                                    <div className="w-full bg-shadow-grey-950 h-2 rounded-full overflow-hidden border border-shadow-grey-800/60">
                                        <div className={`${p.color} h-full rounded-full`} style={{ width: `${p.percentage}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>

            <Card type="main">
                <div className="mb-5 border-b border-shadow-grey-800/60 pb-3 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-black uppercase tracking-tight text-faded-copper-400">Últimas Notícias <span className="text-red-500 text-[11px]">(EM DESENVOLVIMENTO)</span></h2>
                        <p className="text-xs text-dusty-taupe-400">Fique por dentro dos bastidores nos Estados Unidos, México e Canadá</p>
                    </div>
                    <span className="animate-pulse flex h-2 w-2 rounded-full bg-red-500" />
                </div>

                {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {news.map((item) => (
                        <div key={item.id}>
                            <Card type="main">
                                <div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-faded-copper-400/80 bg-faded-copper-950/10 px-2 py-0.5 rounded border border-faded-copper-900/20">
                                        {item.tag}
                                    </span>
                                    <h4 className="text-xs font-bold text-shadow-grey-100 mt-2.5 leading-relaxed group-hover:text-white transition-colors">
                                        {item.title}
                                    </h4>
                                </div>
                                <span className="text-[10px] font-semibold text-dusty-taupe-500 uppercase">{item.time}</span>
                            </Card>

                        </div>
                    ))}
                </div> */}
            </Card>
        </div>
    )
}