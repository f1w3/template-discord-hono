declare module "process" {
	global {
		namespace NodeJS {
			interface ProcessEnv {
				DISCORD_APPLICATION_ID: string;
				DISCORD_TOKEN: string;
				// DISCORD_TEST_GUILD_ID?: string;
			}
		}
	}
}
