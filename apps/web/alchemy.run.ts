import alchemy from "alchemy";
import { TanStackStart } from "alchemy/cloudflare";
import { config } from "dotenv";

config({ path: "./.env" });

const app = await alchemy("alchemy-test");

export const web = await TanStackStart("web", {
	bindings: {},
	dev: {
		command: "pnpm run dev",
	},
});

console.log(`Web    -> ${web.url}`);

await app.finalize();
