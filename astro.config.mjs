// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
	site: 'https://madmesh.net',
	compressHTML: true,
	session: false,
	adapter: cloudflare({
		imageService: 'passthrough',
	}),
});
