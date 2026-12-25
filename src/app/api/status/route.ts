import { connection } from "next/server";
import { fetchStatus } from "@/lib/status";

export async function GET() {
	await connection();

	const result = await fetchStatus();
	if (!result.ok) {
		return Response.json(
			{ error: result.error },
			{ status: result.status, headers: { "Cache-Control": "no-store" } },
		);
	}

	return Response.json(result.data, {
		status: 200,
		headers: { "Cache-Control": "no-store" },
	});
}
