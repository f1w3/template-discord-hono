import { Command } from "discord-hono";
import { factory } from "@/init";

export const help_command = factory.command(
	new Command("help", "help command"),
	(c) => {
		return c.res("Help message: ...");
	},
);
