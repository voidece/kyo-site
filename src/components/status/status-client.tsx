"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import { BotStatistics, LavalinkNodeInspector } from "@/components/status/statistics";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Status } from "@/types";

const REFRESH_INTERVAL_MS = 30_000;

function LastUpdated({ timestamp }: { timestamp: number }) {
	if (timestamp <= 0) {
		return <span>—</span>;
	}

	return (
		<span suppressHydrationWarning>
			{new Date(timestamp).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
			})}
		</span>
	);
}

function getStatusDisplay(state: Status["status"]) {
	if (state === "online") {
		return {
			label: "Operational",
			badgeClass: "border-primary/25 bg-primary/5 text-primary/90",
			dotClass: "bg-primary animate-pulse",
		};
	}
	if (state === "degraded") {
		return {
			label: "Degraded",
			badgeClass: "border-warning/30 bg-warning/10 text-warning",
			dotClass: "bg-warning animate-pulse",
		};
	}
	return {
		label: "Offline",
		badgeClass: "border-destructive/30 bg-destructive/10 text-destructive",
		dotClass: "bg-destructive",
	};
}

export function StatusClient({
	initialStatus,
	initialUpdatedAt,
}: {
	initialStatus: Status | null;
	initialUpdatedAt: number;
}) {
	const [status, setStatus] = useState<Status | null>(initialStatus);
	const [hasError, setHasError] = useState(!initialStatus);
	const [isFetching, setIsFetching] = useState(false);
	const [updatedAt, setUpdatedAt] = useState(initialUpdatedAt);
	const controllerRef = useRef<AbortController | null>(null);

	const refetch = useCallback(async () => {
		controllerRef.current?.abort();
		const controller = new AbortController();
		controllerRef.current = controller;

		setIsFetching(true);
		try {
			const res = await fetch("/api/status", {
				cache: "no-store",
				signal: controller.signal,
			});
			if (!res.ok) {
				throw new Error("Failed to fetch status");
			}
			const next = (await res.json()) as Status;
			setStatus(next);
			setHasError(false);
			setUpdatedAt(Date.now());
		} catch (error) {
			if (error instanceof DOMException && error.name === "AbortError") {
				return;
			}
			setHasError(true);
		} finally {
			if (controllerRef.current === controller) {
				setIsFetching(false);
			}
		}
	}, []);

	useEffect(() => {
		const id = window.setInterval(() => {
			void refetch();
		}, REFRESH_INTERVAL_MS);

		return () => {
			window.clearInterval(id);
			controllerRef.current?.abort();
		};
	}, [refetch]);

	if (hasError || !status) {
		return (
			<div className="mt-6 border border-destructive/30 bg-card p-6 sm:p-8">
				<div className="flex items-center gap-2.5">
					<span className="inline-flex size-5 items-center justify-center border border-destructive/40 bg-destructive/10 font-semibold text-[10px] text-destructive">
						!
					</span>
					<span className="text-destructive text-xs uppercase tracking-[0.2em]">
						Telemetry Unavailable
					</span>
				</div>
				<h2 className="mt-3 font-extrabold text-2xl text-foreground tracking-tight sm:text-3xl">
					Unable to Load Status
				</h2>
				<p className="mt-2 max-w-md text-muted-foreground text-sm">
					Could not reach the status endpoint right now. Please try syncing again in a moment.
				</p>
				<Button
					type="button"
					variant="ghost"
					disabled={isFetching}
					onClick={() => void refetch()}
					className="hover-lift mt-5 h-9 rounded-none border border-border bg-background px-3.5 text-foreground text-xs hover:border-primary/35 hover:bg-background active:scale-98 active:border-primary/35"
				>
					<LuRefreshCw
						aria-hidden="true"
						className={`size-3.5 ${isFetching ? "animate-spin" : ""}`}
					/>
					<span>Retry</span>
				</Button>
			</div>
		);
	}

	const display = getStatusDisplay(status.status);

	return (
		<>
			<div className="mt-6 flex flex-wrap items-center justify-between gap-3">
				<Badge
					variant="outline"
					className={`h-auto gap-2 rounded-none px-3 py-1.5 text-xs uppercase tracking-wider ${display.badgeClass}`}
				>
					<span className={`size-2 ${display.dotClass}`} />
					<span>{display.label}</span>
				</Badge>
				<Button
					type="button"
					variant="ghost"
					disabled={isFetching}
					onClick={() => void refetch()}
					className="hover-lift h-auto rounded-none border border-border bg-card px-3 py-1.5 text-foreground text-xs hover:border-primary/35 hover:bg-card active:scale-98 active:border-primary/35"
				>
					<LuRefreshCw
						aria-hidden="true"
						className={`size-3.5 ${isFetching ? "animate-spin" : ""}`}
					/>
					<span>Sync</span>
				</Button>
			</div>

			<BotStatistics status={status} />
			<LavalinkNodeInspector
				nodes={status.lavalink.nodes}
				lastSync={<LastUpdated timestamp={updatedAt} />}
			/>
		</>
	);
}
