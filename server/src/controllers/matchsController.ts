import { FastifyReply, FastifyRequest } from "fastify";
import fs from "fs"
import path from "path"
import { Match } from "../../../shared/types/interface"

const filePath = path.join(process.cwd(), "data", "matches_detailed.csv")
const loadDataset = (): Match[] => {
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const rows = rawContent.split('\n').filter(row => row.trim() !== '');
    rows.shift();

    return rows.map(row => {
        const columns = row.split(',');

        return {
            matchId: Number(columns[0]),
            date: (columns[1]),
            kickOff: (columns[2]),
            stageName: columns[3],
            stadiumName: columns[4],
            city: columns[5],
            country: columns[6],
            homeTeam: columns[7],
            homeCode: columns[8],
            awayTeam: columns[9],
            awayCode: columns[10],
            homeScore: Number(columns[11]),
            awayScore: Number(columns[12]),
            homePenaltyScore: Number(columns[13]),
            awayPenaltyScore: Number(columns[14]),
            status: columns[15],
            result: columns[16],
            homeXg: Number(columns[17]),
            awayXg: Number(columns[18]),
            playerOfTheMatch: columns[21],
            referee: columns[22],
        };
    });
};

const dataset = loadDataset()

export class MatchesController {

    async get(request: FastifyRequest, reply: FastifyReply) {
        return reply.status(200).send(dataset)
    }
}