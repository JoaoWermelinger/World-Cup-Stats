import fastify from "fastify";
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
import { teamsRoutes } from "./routes/teamsRoutes";
import fastifyCors from "@fastify/cors";
import { venuesRoutes } from "./routes/venueRoutes";
import { refereesRoutes } from "./routes/refereesRoutes";
import { matchesRoutes } from "./routes/matchesRoutes";

const server = fastify()

server.setValidatorCompiler(validatorCompiler)
server.setSerializerCompiler(serializerCompiler)

server.register(teamsRoutes)
server.register(venuesRoutes)
server.register(refereesRoutes)
server.register(matchesRoutes)

server.register(fastifyCors, {
    origin: true,
})

server.listen({port: 3000, host: '0.0.0.0'}).then(() => {
    console.log("Server Running on htpp://localhost:3000")
})