import Link from "next/link";
import { FaDiscord } from "react-icons/fa";
import { LuArrowRight, LuClock, LuHeadphones, LuListMusic, LuZap } from "react-icons/lu";
import { type FAQItem, HomeFAQ } from "@/components/home/faq";
import { Button } from "@/components/ui/button";

const FEATURES = [
	{
		icon: LuHeadphones,
		title: "High Quality Audio",
		description:
			"Crystal clear audio streaming with support for multiple formats and clean, unaltered playback.",
	},
	{
		icon: LuZap,
		title: "Lightning Fast",
		description:
			"Near-instant response times with optimized performance. No lag, no delays, just music.",
	},
	{
		icon: LuClock,
		title: "Reliable Uptime",
		description:
			"Always online and ready to join when you want music. Reliable hosting with 99.9% uptime.",
	},
	{
		icon: LuListMusic,
		title: "Playlists & Favorites",
		description:
			"Save liked tracks, organize custom playlists, and view your server listening stats right in Discord.",
	},
];

const HOW_IT_WORKS = [
	{
		step: 1,
		label: "01",
		title: "Invite Kyo",
		description: "Add Kyo to your Discord server with one click and approve permissions.",
	},
	{
		step: 2,
		label: "02",
		title: "Join a Voice Channel",
		description: "Hop into any voice channel in your server with your friends.",
	},
	{
		step: 3,
		label: "03",
		title: "Play Music",
		description: "Use /play followed by a song or link to start listening right away.",
	},
];

const HOME_FAQ: FAQItem[] = [
	{
		question: "Which music platforms does Kyo support?",
		answer:
			"Kyo streams from 9+ platforms including Spotify, Apple Music, SoundCloud, Deezer, Tidal, JioSaavn, Amazon Music, YouTube Music, and Gaana.",
	},
	{
		question: "Why is there no 24/7 mode?",
		answer:
			"Keeping a bot idle in an empty voice channel wastes resources. Kyo stays fast by joining when you want music and leaving when you are done.",
	},
	{
		question: "Why is there a queue limit?",
		answer:
			"Kyo is completely free, so a queue limit prevents overload and keeps playback responsive for every server.",
	},
	{
		question: "Why are there no audio filters?",
		answer:
			"We skip filters so tracks play cleanly the way they were meant to sound, without distortion.",
	},
	{
		question: "Where can I get help or check uptime?",
		answer:
			"Join our Discord support server anytime for help, or open the Status page to check live bot and node health.",
	},
];

const homeSchema = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "HowTo",
			name: "How to play music with Kyo",
			step: HOW_IT_WORKS.map((item) => ({
				"@type": "HowToStep",
				position: item.step,
				name: item.title,
				text: item.description,
			})),
		},
		{
			"@type": "FAQPage",
			mainEntity: HOME_FAQ.map((item) => ({
				"@type": "Question",
				name: item.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.answer,
				},
			})),
		},
	],
};

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(homeSchema).replace(/</g, "\\u003c"),
				}}
			/>

			<section className="relative flex min-h-[min(74svh,42rem)] items-center justify-center overflow-hidden py-20 sm:py-24 md:py-28">
				<div className="relative mx-auto w-full max-w-4xl px-6">
					<div className="mx-auto max-w-2xl text-center">
						<h1 className="animate-fade-up text-balance font-semibold text-4xl text-foreground tracking-[-0.04em] sm:text-6xl md:text-[64px] md:leading-[1.06]">
							Keep the music going
							<br />
							<span className="text-muted-foreground">with Kyo</span>
							<span className="text-primary">.</span>
						</h1>

						<p
							className="animate-fade-up mx-auto mt-5 max-w-lg text-base text-muted-foreground leading-relaxed sm:text-[17px]"
							style={{ animationDelay: "80ms" }}
						>
							High-fidelity audio streaming for Discord servers. Nine music platforms, instant
							playback, and zero clutter.
						</p>

						<div
							className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-3"
							style={{ animationDelay: "150ms" }}
						>
							<Button
								asChild
								className="group hover-lift h-10 rounded-none bg-primary px-5 font-semibold text-primary-foreground text-sm hover:bg-primary/90 active:scale-98 active:bg-primary/90"
							>
								<Link
									href="/invite"
									prefetch={false}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center gap-2"
								>
									<FaDiscord aria-hidden="true" className="size-4" />
									<span>Authorize</span>
									<LuArrowRight
										aria-hidden="true"
										className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-active:translate-x-0.5"
									/>
								</Link>
							</Button>
						</div>
					</div>
				</div>
			</section>

			<section id="how-it-works" className="border-border/60 border-t py-16 md:py-24">
				<div className="mx-auto max-w-4xl px-6">
					<div className="scroll-reveal mx-auto max-w-xl text-center">
						<p className="font-mono text-[11px] text-primary/80 uppercase tracking-[0.2em]">
							Quick Start
						</p>
						<h2 className="mt-2.5 font-bold text-2xl text-foreground tracking-[-0.03em] sm:text-4xl">
							Up and running in seconds.
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
							No complex dashboard configuration required.
						</p>
					</div>

					<div className="scroll-reveal mt-8 border border-border/80 bg-border/80">
						<div className="grid grid-cols-1 gap-px md:grid-cols-3">
							{HOW_IT_WORKS.map((item) => (
								<div
									key={item.step}
									className="group hover-lift relative bg-background p-4 hover:z-10 hover:ring-1 hover:ring-primary/35 sm:p-5"
								>
									<span className="inline-flex size-6 items-center justify-center border border-border bg-card font-mono text-[10px] text-primary/90 tabular-nums transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary/10">
										{item.label}
									</span>
									<h3 className="mt-3 font-semibold text-foreground text-sm tracking-tight transition-colors duration-200 group-hover:text-primary sm:text-[15px]">
										{item.title}
									</h3>
									<p className="mt-1.5 text-muted-foreground text-xs leading-relaxed sm:text-sm">
										{item.step === 3 ? (
											<>
												Use{" "}
												<code className="border border-border bg-card px-1.5 py-0.5 font-mono text-foreground text-xs transition-colors duration-200 group-hover:border-primary/40 group-hover:text-primary">
													/play
												</code>{" "}
												followed by a song or link to start listening right away.
											</>
										) : (
											item.description
										)}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section id="features" className="border-border/60 border-t py-16 md:py-24">
				<div className="mx-auto max-w-4xl px-6">
					<div className="scroll-reveal mx-auto max-w-xl text-center">
						<p className="font-mono text-[11px] text-primary/80 uppercase tracking-[0.2em]">
							Features
						</p>
						<h2 className="mt-2.5 font-bold text-2xl text-foreground tracking-[-0.03em] sm:text-4xl">
							Built for uninterrupted listening.
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
							Everything a server needs for music playback, engineered to stay fast and out of the
							way.
						</p>
					</div>

					<div className="scroll-reveal mt-8 border border-border/80 bg-border/80">
						<div className="grid grid-cols-1 gap-px sm:grid-cols-2">
							{FEATURES.map((feature) => (
								<div
									key={feature.title}
									className="group hover-lift relative bg-background p-4 hover:z-10 hover:ring-1 hover:ring-primary/35 sm:p-5"
								>
									<span className="inline-flex size-8 items-center justify-center border border-border bg-card text-primary transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary/10">
										<feature.icon aria-hidden="true" className="size-4" />
									</span>
									<h3 className="mt-3 font-semibold text-foreground text-sm tracking-tight transition-colors duration-200 group-hover:text-primary sm:text-[15px]">
										{feature.title}
									</h3>
									<p className="mt-1 text-muted-foreground text-xs leading-relaxed sm:text-sm">
										{feature.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			<section id="faq" className="border-border/60 border-t py-16 md:py-24">
				<div className="mx-auto max-w-3xl px-6">
					<div className="scroll-reveal mx-auto max-w-xl text-center">
						<p className="font-mono text-[11px] text-primary/80 uppercase tracking-[0.2em]">FAQ</p>
						<h2 className="mt-2.5 font-bold text-2xl text-foreground tracking-[-0.03em] sm:text-4xl">
							Frequently Asked Questions
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed sm:text-[15px]">
							Quick answers on platforms, playback, and support. Need more help?{" "}
							<Link
								href="/discord"
								prefetch={false}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-block py-1 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary active:text-primary active:decoration-primary"
							>
								Join Discord
							</Link>
						</p>
					</div>

					<div className="scroll-reveal mt-10">
						<HomeFAQ items={HOME_FAQ} />
					</div>
				</div>
			</section>
		</>
	);
}
