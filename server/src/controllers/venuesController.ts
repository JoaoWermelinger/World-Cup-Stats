import { FastifyReply, FastifyRequest } from "fastify";
import fs from "fs"
import path from "path"
import {Venue} from "../../../shared/types/interface"

const filePath = path.join(process.cwd(), "data", "venues.csv")
const loadDataset = (): Venue[] => {
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const rows = rawContent.split('\n').filter(row => row.trim() !== '');
    rows.shift();

    return rows.map(row => {
        const columns = row.split(',');

        return {
            venueId: Number(columns[0]),
            stadiumName: columns[1],
            city: columns[2],
            country: columns[3],
            capacity: Number(columns[4]),
            latitude: Number(columns[5]),
            longitude: Number(columns[6]),
            elevationMeters: Number(columns[7])
        };
    });
};

const dataset = loadDataset()

export class VenuesController {

    async get(request: FastifyRequest, reply: FastifyReply) {
        return reply.status(200).send(dataset)
    }
}