import type { NextConfig } from "next";

const config: NextConfig = {
	poweredByHeader: false,
	agentRules: false,
	experimental: {
		agentUpgrade: false,
	},
	cacheComponents: true,
	partialPrefetching: true,
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{ key: "X-Frame-Options", value: "DENY" },
					{ key: "X-Content-Type-Options", value: "nosniff" },
					{ key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
					{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
				],
			},
			{
				source: "/((?!api|_next|.*\\..*).*)",
				headers: [
					{
						key: "Link",
						value: '<https://kyobot.bond/llms.txt>; rel="alternate"; type="text/plain"',
					},
				],
			},
		];
	},
	async redirects() {
		return [
			{
				source: "/invite",
				destination: "https://discord.com/oauth2/authorize?client_id=1352131392993230869",
				permanent: true,
			},
			{
				source: "/discord",
				destination: "https://discord.gg/cpT6Ycehv9",
				permanent: true,
			},
			{
				source: "/vote",
				destination: "https://top.gg/bot/1352131392993230869/vote",
				permanent: true,
			},
		];
	},
};

export default config;
