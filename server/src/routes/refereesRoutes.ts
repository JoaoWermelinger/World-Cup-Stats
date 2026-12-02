import { FastifyInstance } from "fastify";
import { RefereesController } from "../controllers/refereesController";

const refereesController = new RefereesController()

export async function refereesRoutes(app: FastifyInstance) {
    app.get("/referees", {}, refereesController.get)
}