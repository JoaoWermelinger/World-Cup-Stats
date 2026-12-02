import { FastifyInstance } from "fastify";
import { VenuesController } from "../controllers/venuesController";

const venueController = new VenuesController()

export async function venuesRoutes(app: FastifyInstance) {
    app.get("/venues", {}, venueController.get)
}