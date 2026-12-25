"use client";

import { useQuery } from "@tanstack/react-query";
import { LuActivity, LuRefreshCw } from "react-icons/lu";
import { BotStatistics, LavalinkNodeCard } from "@/components/status/statistics";
import { StatusFallback } from "@/components/status/status-fallback";
import { Button } from "@/components/ui/button";
import type { Status } from "@/types";

async function fetchStatus(): Promise<Status> {
	const res = await fetch("/api/status", { cache: "no-store" });
	if (!res.ok) {
		throw new Error("Failed to fetch status");
	}
	return (await res.json()) as Status;
}

function LastUpdated({ timestamp }: { timestamp: number }) {
	if (timestamp <= 0) {
		return <span>—</span>;
	}

	return (
		<span suppressHydrationWarning>
			{new Date(timestamp).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit",
			})}
		</span>
	);
}

export function StatusClient() {
	const {
		data: status,
		isLoading: statusLoading,
		error: statusError,
		refetch,
		isFetching,
		dataUpdatedAt,
	} = useQuery<Status>({
		queryKey: ["status"],
		queryFn: fetchStatus,
		refetchInterval: 30000,
	});

	if (statusLoading) {
		return <StatusFallback />;
	}

	if (statusError || !status) {
		return (
			<section className="py-24">
				<div className="w-full px-4">
					<div className="mx-auto max-w-7xl text-center">
						<h1 className="font-bold text-4xl text-destructive">Error Loading Status</h1>
						<p className="mt-4 text-muted-foreground">
							Unable to fetch system status. Please try again later.
						</p>
					</div>
				</div>
			</section>
		);
	}

	return (
		<section className="relative py-24">
			<div className="glow-orb top-0 right-0 h-75 w-75 animate-pulse-glow bg-primary/8" />
			<div className="w-full px-4">
				<div className="relative z-10 mx-auto max-w-7xl">
					<div className="mb-10 text-center">
						<div className="mb-4 inline-flex items-center gap-2">
							<LuActivity className="h-8 w-8 text-primary" />
							<h1 className="font-bold text-4xl sm:text-5xl">
								System <span className="gradient-text">Status</span>
							</h1>
						</div>
						<p className="text-muted-foreground">Real-time monitoring of Kyo bot and services</p>
						<div className="mt-4 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
							<p className="text-sm text-muted-foreground">
								Last updated at <LastUpdated timestamp={dataUpdatedAt} />
							</p>
							<Button
								variant="outline"
								size="sm"
								className="rounded-full"
								disabled={isFetching}
								onClick={() => refetch()}
							>
								<LuRefreshCw className={isFetching ? "animate-spin" : ""} />
								Refresh Live
							</Button>
						</div>
					</div>
					<BotStatistics status={status} />
					{status.lavalink.nodes.map((node) => (
						<div key={node.name} className="mt-6">
							<LavalinkNodeCard node={node} />
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
