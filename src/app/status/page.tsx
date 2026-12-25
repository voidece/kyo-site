import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense, ViewTransition } from "react";
import { StatusClient } from "@/components/status/status-client";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchStatus } from "@/lib/status";

export const metadata: Metadata = {
	title: "Status",
	description: "View live Kyo bot status, latency, Lavalink nodes, players, and uptime.",
	alternates: {
		canonical: "/status",
	},
	openGraph: {
		title: "Status | Kyo",
		description: "View live Kyo bot status, latency, Lavalink nodes, players, and uptime.",
		url: "/status",
	},
};

function StatusFallback() {
	return (
		<>
			<div className="mt-6 flex flex-wrap items-center justify-between gap-3">
				<Skeleton className="h-8 w-32 rounded-none" />
				<Skeleton className="h-8 w-20 rounded-none" />
			</div>

			<div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
				{["Bot Health", "Voice Load"].map((group) => (
					<div key={group} className="border border-border bg-card px-4 py-3">
						<Skeleton className="h-3 w-20 rounded-none" />
						<div className="mt-2.5 grid grid-cols-2 gap-4">
							<div>
								<Skeleton className="h-3 w-12 rounded-none" />
								<Skeleton className="mt-1.5 h-5 w-20 rounded-none" />
							</div>
							<div className="border-border border-l pl-4">
								<Skeleton className="h-3 w-12 rounded-none" />
								<Skeleton className="mt-1.5 h-5 w-16 rounded-none" />
							</div>
						</div>
					</div>
				))}
			</div>

			<div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12">
				<div className="space-y-2 md:col-span-4">
					<Skeleton className="h-3.5 w-24 rounded-none" />
					<Skeleton className="h-12 w-full rounded-none" />
					<Skeleton className="h-12 w-full rounded-none" />
				</div>
				<div className="border border-border bg-card p-5 md:col-span-8">
					<div className="flex items-center justify-between border-border border-b pb-4">
						<div className="space-y-2">
							<Skeleton className="h-5 w-36 rounded-none" />
							<Skeleton className="h-3.5 w-44 rounded-none" />
						</div>
						<Skeleton className="h-6 w-24 rounded-none" />
					</div>
					<div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
						<div className="space-y-2">
							<Skeleton className="h-3.5 w-full rounded-none" />
							<Skeleton className="h-2 w-full rounded-none" />
							<Skeleton className="h-3 w-28 rounded-none" />
						</div>
						<div className="space-y-2">
							<Skeleton className="h-3.5 w-full rounded-none" />
							<Skeleton className="h-2 w-full rounded-none" />
							<Skeleton className="h-3 w-36 rounded-none" />
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

async function StatusData() {
	await connection();
	const result = await fetchStatus();

	return (
		<StatusClient
			initialStatus={result.ok ? result.data : null}
			initialUpdatedAt={result.ok ? result.fetchedAt : 0}
		/>
	);
}

export default function StatusPage() {
	return (
		<ViewTransition>
			<section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
				<header className="border-border border-b pb-6">
					<div className="flex items-center gap-2.5">
						<span className="inline-flex size-5 items-center justify-center border border-primary/25 bg-primary/5 font-semibold text-[10px] text-primary/90">
							00
						</span>
						<span className="text-muted-foreground text-xs uppercase tracking-[0.2em]">
							System Telemetry
						</span>
					</div>
					<h1 className="mt-3 font-extrabold text-3xl text-foreground tracking-tight sm:text-4xl">
						Live Status
					</h1>
					<p className="mt-2 max-w-xl text-muted-foreground text-sm">
						Real-time bot health, voice playback load, and Lavalink audio node metrics.
					</p>
				</header>

				<Suspense fallback={<StatusFallback />}>
					<StatusData />
				</Suspense>
			</section>
		</ViewTransition>
	);
}
