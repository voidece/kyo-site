import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { StatusClient } from "@/components/status/status-client";
import { StatusFallback } from "@/components/status/status-fallback";
import type { Status } from "@/types";
import { GET } from "../api/status/route";

export const metadata: Metadata = {
	title: "Status",
	description: "View live Kyo bot status, latency, Lavalink nodes, players, and uptime.",
	alternates: {
		canonical: "/status",
	},
};

async function StatusData() {
	await connection();
	const queryClient = new QueryClient();
	const response = await GET();
	if (response.ok) {
		queryClient.setQueryData(["status"], (await response.json()) as Status);
	}

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<StatusClient />
		</HydrationBoundary>
	);
}

export default function StatusPage() {
	return (
		<Suspense fallback={<StatusFallback />}>
			<StatusData />
		</Suspense>
	);
}
