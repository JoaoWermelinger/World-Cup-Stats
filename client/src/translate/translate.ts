export const countries: Record<string, { pt: string; flag: string }> = {
    "Algeria": { pt: "Argélia", flag: "DZA" },
    "Argentina": { pt: "Argentina", flag: "ARG" },
    "Australia": { pt: "Austrália", flag: "AUS" },
    "Austria": { pt: "Áustria", flag: "AUT" },
    "Belgium": { pt: "Bélgica", flag: "BEL" },
    "Bosnia and Herzegovina": { pt: "Bósnia e Herzegovina", flag: "BIH" },
    "Brazil": { pt: "Brasil", flag: "BRA" },
    "Canada": { pt: "Canadá", flag: "CAN" },
    "China": { pt: "China", flag: "CHN" },
    "Colombia": { pt: "Colômbia", flag: "COL" },
    "Congo DR": { pt: "RD Congo", flag: "COD" },
    "Côte d'Ivoire": { pt: "Costa do Marfim", flag: "CIV" },
    "Croatia": { pt: "Croácia", flag: "HRV" },
    "Czechia": { pt: "Tchéquia", flag: "CZE" },
    "Ecuador": { pt: "Equador", flag: "ECU" },
    "Egypt": { pt: "Egito", flag: "EGY" },
    "El Salvador": { pt: "El Salvador", flag: "SLV" },
    "England": { pt: "Inglaterra", flag: "GB-ENG" },
    "France": { pt: "França", flag: "FRA" },
    "Germany": { pt: "Alemanha", flag: "DEU" },
    "Ghana": { pt: "Gana", flag: "GHA" },
    "Haiti": { pt: "Haiti", flag: "HTI" },
    "Honduras": { pt: "Honduras", flag: "HND" },
    "IR Iran": { pt: "Irã", flag: "IRN" },
    "Iraq": { pt: "Iraque", flag: "IRQ" },
    "Italy": { pt: "Itália", flag: "ITA" },
    "Japan": { pt: "Japão", flag: "JPN" },
    "Jordan": { pt: "Jordânia", flag: "JOR" },
    "Mexico": { pt: "México", flag: "MEX" },
    "Morocco": { pt: "Marrocos", flag: "MAR" },
    "Netherlands": { pt: "Holanda", flag: "NLD" },
    "New Zealand": { pt: "Nova Zelândia", flag: "NZL" },
    "Norway": { pt: "Noruega", flag: "NOR" },
    "Panama": { pt: "Panamá", flag: "PAN" },
    "Paraguay": { pt: "Paraguai", flag: "PRY" },
    "Poland": { pt: "Polônia", flag: "POL" },
    "Portugal": { pt: "Portugal", flag: "PRT" },
    "Qatar": { pt: "Catar", flag: "QAT" },
    "Saudi Arabia": { pt: "Arábia Saudita", flag: "SAU" },
    "Scotland": { pt: "Escócia", flag: "GB-SCT" },
    "Slovenia": { pt: "Eslóvenia", flag: "SVN" },
    "South Africa": { pt: "África do Sul", flag: "ZAF" },
    "South Korea": { pt: "Coreia do Sul", flag: "KOR" },
    "Spain": { pt: "Espanha", flag: "ESP" },
    "Sweden": { pt: "Suécia", flag: "SWE" },
    "Switzerland": { pt: "Suíça", flag: "CHE" },
    "Tunisia": { pt: "Tunísia", flag: "TUN" },
    "Türkiye": { pt: "Turquia", flag: "TUR" },
    "Uruguay": { pt: "Uruguai", flag: "URY" },
    "USA": { pt: "Estados Unidos", flag: "USA" },
    "Uzbekistan": { pt: "Uzbequistão", flag: "UZB" },
    "Venezuela": { pt: "Venezuela", flag: "VEN" },
};

export const stadiumTranslate: Record<string, { oficial: string; comercial?: string }> = {
    "Mexico City Stadium (Estadio Azteca)": {
        oficial: "Mexico City Stadium",
        comercial: "Estadio Azteca"
    },
    "New York New Jersey Stadium (MetLife Stadium)": {
        oficial: "New York New Jersey Stadium",
        comercial: "MetLife Stadium"
    },
    "Los Angeles Stadium (SoFi Stadium)": {
        oficial: "Estádio Azteca",
        comercial: "SoFi Stadium"
    },
    "Dallas Stadium (AT&T Stadium)": {
        oficial: "Dallas Stadium",
        comercial: "AT&T Stadium"
    },
    "Vancouver Stadium (BC Place)": {
        oficial: "Vancouver Stadium",
        comercial: "BC Place"
    },
    "Toronto Stadium (BMO Field)": {
        oficial: "Toronto Stadium",
        comercial: "BMO Field"
    },
    "Guadalajara Stadium (Estadio Akron)": {
        oficial: "Guadalajara Stadium",
        comercial: "Estadio Akron"
    },
    "Monterrey Stadium (Estadio BBVA)": {
        oficial: "Monterrey Stadium",
        comercial: "Estadio BBVA"
    },
    "Atlanta Stadium (Mercedes-Benz Stadium)": {
        oficial: "Atlanta Stadium",
        comercial: "Mercedes-Benz Stadium"
    },
    "Boston Stadium (Gillette Stadium)": {
        oficial: "Boston Stadium",
        comercial: "Gillete Stadium"
    },
    "Houston Stadium (NRG Stadium)": {
        oficial: "Houston Stadium",
        comercial: "NRG Stadium"
    },
    "Kansas City Stadium (Arrowhead Stadium)": {
        oficial: "Kansas City Stadium",
        comercial: "Arrowhead Stadium"
    },
    "Miami Stadium (Hard Rock Stadium)": {
        oficial: "Miami Stadium",
        comercial: "Hard Rock Stadium"
    },
    "Philadelphia Stadium (Lincoln Financial Field)": {
        oficial: "Philadelphia Stadium",
        comercial: "Lincoln Financial Field"
    },
    "San Francisco Bay Area Stadium (Levi's Stadium)": {
        oficial: "San Francisco Bay Area Stadium",
        comercial: "Levi's Stadium"
    },
    "Seattle Stadium (Lumen Field)": {
        oficial: "Seattle Stadium",
        comercial: "Lumen Field"
    }
};

export const stagesTranslate: Record<string, { pt: string, index: number }> = {
    "Group Stage": {
        pt: "Fase de Grupos",
        index: 0
    },
    "Round of 32": {
        pt: "Fase 16 Avos",
        index: 1
    },
    "Round of 16": {
        pt: "Oitavas de Final",
        index: 2
    },
    "Quarter-finals": {
        pt: "Quartas de Final",
        index: 3
    },
    "Semi-finals": {
        pt: "Semifinal",
        index: 4
    },
    "Third-place match": {
        pt: "Disputa de Terceiro Lugar",
        index: 5
    },
    "Final": {
        pt: "Final",
        index: 6
    }
}

export const statusTranslate: Record <string, {pt: string}> = {
    "Completed": {
        pt: "Finalizada"
    },
    "Scheduled": {
        pt: "Agendada"
    }
}