import type { Status } from "@/types";

export type StatusResult =
	{ ok: true; data: Status; fetchedAt: number } | { ok: false; status: number; error: string };

export async function fetchStatus(): Promise<StatusResult> {
	const baseUrl = process.env.BACKEND_API_URL?.trim().replace(/\/$/, "");
	if (!baseUrl) {
		return { ok: false, status: 503, error: "BACKEND_API_URL is not configured" };
	}

	try {
		const response = await fetch(`${baseUrl}/api/status`, {
			cache: "no-store",
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(8000),
		});

		if (!response.ok) {
			return { ok: false, status: 502, error: "Failed to fetch status from upstream" };
		}

		const data = (await response.json()) as Status;
		return { ok: true, data, fetchedAt: Date.now() };
	} catch {
		return { ok: false, status: 502, error: "Failed to fetch status from upstream" };
	}
}
