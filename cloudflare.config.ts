import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "vu-trong-dai-portfolio-sources",
		compatibilityDate: "2026-12-08",
		entrypoint,
		env: {
			WORLD: bindings.text("World"),
		},
	},
});
