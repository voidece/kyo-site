import type { MetadataRoute } from "next";

const BASE_URL = "https://kyobot.bond";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
				disallow: ["/api/", "/_next/"],
			},
			{
				userAgent: [
					"Googlebot",
					"Bingbot",
					"OAI-SearchBot",
					"ChatGPT-User",
					"GPTBot",
					"PerplexityBot",
					"ClaudeBot",
					"Google-Extended",
					"Applebot-Extended",
				],
				allow: "/",
				disallow: ["/api/", "/_next/"],
			},
		],
		sitemap: `${BASE_URL}/sitemap.xml`,
		host: BASE_URL,
	};
}
