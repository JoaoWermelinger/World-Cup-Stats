import { FastifyReply, FastifyRequest } from "fastify";
import fs from "fs"
import path from "path"
import { Referee } from "../../../shared/types/interface"

const filePath = path.join(process.cwd(), "data", "referees.csv")
const loadDataset = (): Referee[] => {
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const rows = rawContent.split('\n').filter(row => row.trim() !== '');
    rows.shift();

    return rows.map(row => {
        const columns = row.split(',');

        return {
            refereeId: Number(columns[0]),
            name: columns[1],
            country: columns[2],
            avgCards: Number(columns[3]),
        };
    });
};

const dataset = loadDataset()

export class RefereesController {

    async get(request: FastifyRequest, reply: FastifyReply) {
        return reply.status(200).send(dataset)
    }
}