import { register } from "discord-hono";
import { getCommands } from "@/init";

register(
	getCommands(),
	process.env.DISCORD_APPLICATION_ID,
	process.env.DISCORD_TOKEN,
	// process.env.DISCORD_TEST_GUILD_ID,
);
