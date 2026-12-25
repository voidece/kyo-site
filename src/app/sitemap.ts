import type { MetadataRoute } from "next";

const BASE_URL = "https://kyobot.bond";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: BASE_URL,
			lastModified: new Date("2026-09-25"),
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${BASE_URL}/commands`,
			lastModified: new Date("2026-09-25"),
			changeFrequency: "weekly",
			priority: 0.8,
		},
		{
			url: `${BASE_URL}/status`,
			lastModified: new Date("2026-12-25"),
			changeFrequency: "daily",
			priority: 0.7,
		},
		{
			url: `${BASE_URL}/privacy`,
			lastModified: new Date("2026-12-25"),
			changeFrequency: "monthly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/terms`,
			lastModified: new Date("2026-12-25"),
			changeFrequency: "monthly",
			priority: 0.5,
		},
	];
}
