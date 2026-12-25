import { connection } from "next/server";

export async function GET() {
	await connection();

	const baseUrl = process.env.BACKEND_API_URL?.trim().replace(/\/$/, "");
	if (!baseUrl) {
		return Response.json(
			{ error: "BACKEND_API_URL is not configured" },
			{ status: 503, headers: { "Cache-Control": "no-store" } },
		);
	}

	try {
		const response = await fetch(`${baseUrl}/api/status`, {
			cache: "no-store",
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(8000),
		});

		if (!response.ok) {
			return Response.json(
				{ error: "Failed to fetch status from upstream" },
				{ status: 502, headers: { "Cache-Control": "no-store" } },
			);
		}

		return Response.json(await response.json(), {
			status: 200,
			headers: { "Cache-Control": "no-store" },
		});
	} catch {
		return Response.json(
			{ error: "Failed to fetch status from upstream" },
			{ status: 502, headers: { "Cache-Control": "no-store" } },
		);
	}
}
