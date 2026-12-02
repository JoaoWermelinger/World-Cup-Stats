import { FastifyReply, FastifyRequest } from "fastify";
import fs from "fs"
import path from "path"
import {Team} from "../../../shared/types/teams"

const filePath = path.join(process.cwd(), "data", "teams.csv")
const loadDataset = (): Team[] => {
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const rows = rawContent.split('\n').filter(row => row.trim() !== '');
    rows.shift();

    return rows.map(row => {
        const columns = row.split(',');

        return {
            teamId: Number(columns[0]),
            teamName: columns[1],
            fifaCode: columns[2],
            groupLetter: columns[3],
            confederation: columns[4],
            fifaRanking: Number(columns[5]),
            rating: Number(columns[6]),
            manager: columns[7]?.replace('\r', '')
        };
    });
};

const dataset = loadDataset()

export class TeamsController {

    async get(request: FastifyRequest, reply: FastifyReply) {
        return reply.status(200).send(dataset)
    }
}