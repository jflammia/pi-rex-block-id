import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const BLUE = "\x1b[34m";
const RESET = "\x1b[39m";

/** Shows the last 6 characters of $REX_BLOCK in the Pi footer status line, in blue. */
export default function (pi: ExtensionAPI) {
	pi.on("session_start", async (_event, ctx) => {
		const block = process.env.REX_BLOCK?.trim();
		if (!block) return; // not running inside Rex
		ctx.ui.setStatus("rex-block", `${BLUE}rex:${block.slice(-6)}${RESET}`);
	});
}
