import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	// The parent `Portfolio 2025/` folder has its own stray lockfile, which made
	// Next 15.5 guess that folder as the workspace root. This repo is the root.
	outputFileTracingRoot: path.join(__dirname),
	images: {
		// Serve AVIF where the browser supports it, WebP otherwise.
		formats: ['image/avif', 'image/webp'],
		// Optimised copies of `public/` images stay cached for a day.
		minimumCacheTTL: 86400,
	},
	async headers() {
		return [
			{
				/*
				 * Vercel serves `public/` with `max-age=0, must-revalidate`, so every
				 * repeat visit re-checked every image and video. These filenames are
				 * not content-hashed, so the cache is a day (plus a week of
				 * stale-while-revalidate) rather than `immutable` — a replaced file
				 * still reaches visitors within a day.
				 */
				source: '/:all*(webp|mp4|png|jpg|jpeg|gif|svg|ico)',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=86400, stale-while-revalidate=604800',
					},
				],
			},
		];
	},
};

export default nextConfig;
