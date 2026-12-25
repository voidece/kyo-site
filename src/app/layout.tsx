import type { Metadata, Viewport } from "next";
import { Sofia_Sans_Condensed } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const BASE_URL = "https://kyobot.bond";

const sofia = Sofia_Sans_Condensed({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-sofia",
	weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
	metadataBase: new URL(BASE_URL),
	title: {
		default: "Kyo – Discord Music Bot",
		template: "%s | Kyo",
	},
	description:
		"Play music in Discord with fast playback, clear audio, and support for Spotify, Apple Music, SoundCloud, Deezer, Tidal, JioSaavn, Amazon Music, YouTube Music, and Gaana.",
	authors: [{ name: "Void" }],
	creator: "Void",
	publisher: "Void",
	robots: {
		index: true,
		follow: true,
	},
	alternates: {
		canonical: BASE_URL,
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: BASE_URL,
		siteName: "Kyo",
		title: "Kyo – Discord Music Bot",
		description:
			"Play music in Discord with fast playback, clear audio, and support for Spotify, Apple Music, SoundCloud, and more.",
	},
	twitter: {
		card: "summary",
	},
	icons: {
		icon: "/favicon.ico",
		apple: "/logo.jpg",
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	userScalable: true,
	themeColor: "#070807",
	colorScheme: "dark",
};

const schema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "Organization",
			name: "Kyo",
			url: BASE_URL,
			logo: `${BASE_URL}/logo.jpg`,
			sameAs: ["https://discord.gg/cpT6Ycehv9", "https://top.gg/bot/1352131392993230869"],
		},
		{
			"@type": "SoftwareApplication",
			name: "Kyo",
			applicationCategory: "MusicApplication",
			operatingSystem: "Discord",
			url: BASE_URL,
			description:
				"Play music in Discord with fast playback, clear audio, and support for Spotify, Apple Music, SoundCloud, and more.",
			image: `${BASE_URL}/logo.jpg`,
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "USD",
			},
		},
	],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: ReactNode;
}>) {
	return (
		<html
			lang="en"
			data-scroll-behavior="smooth"
			className={`${sofia.variable} scrollbar-thin scrollbar-thumb-border scrollbar-track-background`}
		>
			<body className="antialiased">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(schema).replace(/</g, "\\u003c"),
					}}
				/>
				<div className="relative flex min-h-dvh w-full flex-col overflow-x-clip">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--primary)_6%,transparent),transparent_70%)]"
					/>
					<Navbar />
					<main className="flex flex-1 flex-col pt-16">{children}</main>
					<Footer />
				</div>
				<SpeedInsights />
			</body>
		</html>
	);
}
