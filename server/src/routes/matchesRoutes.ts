import { FastifyInstance } from "fastify";
import { MatchesController } from "../controllers/matchsController";

const matchController = new MatchesController()

export async function matchesRoutes(app: FastifyInstance) {
    app.get("/matches", {}, matchController.get)
}