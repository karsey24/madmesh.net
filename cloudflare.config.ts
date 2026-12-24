import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "madmesh",
		compatibilityDate: "2026-12-23",
		compatibilityFlags: [
			"global_fetch_strictly_public",
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		domains: [
			"madmesh.net",
		],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});

