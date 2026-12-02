import { FastifyInstance } from "fastify";
import { TeamsController } from "../controllers/teamsController";

const teamController = new TeamsController()

export async function teamsRoutes(app: FastifyInstance) {
    app.get("/teams", {}, teamController.get)
}