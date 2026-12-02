export interface Team {
    teamId: number,
    teamName: string,
    fifaCode: string,
    flagCode?: string | null,
    groupLetter: string,
    confederation: string,
    fifaRanking: number,
    rating: number,
    manager: string
}

export interface Venue {
    venueId: number,
    stadiumName: string,
    stadiumComercialName?: string | null
    city: string,
    country: string,
    capacity: number,
    latitude: number,
    longitude: number,
    elevationMeters: number
}

export interface Referee {
    refereeId: number,
    name: string,
    country: string,
    flag?: string | null
    avgCards: number
}

export interface Match {
    matchId: number,
    date: string,
    kickOff: string,
    stageName: string,
    stadiumName: string,
    city: string,
    country: string,
    homeTeam: string,
    awayTeam: string,
    homeCode: string,
    awayCode: string,
    homeScore: number,
    awayScore: number,
    homePenaltyScore: number,
    awayPenaltyScore: number,
    status: string,
    result: string,
    homeXg: number,
    awayXg: number,
    playerOfTheMatch: string,
    referee: string
    homeFlag?: string | null
    awayFlag?: string | null
}