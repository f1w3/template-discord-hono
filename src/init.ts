import { createFactory } from "discord-hono";
import * as handlers from "@/handlers";

export const factory = createFactory<{ Bindings: Env }>();

export const getCommands = () => factory.getCommands(Object.values(handlers));
