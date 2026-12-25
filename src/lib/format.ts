export function formatBytes(mb: number): string {
	if (!Number.isFinite(mb)) return "0.00 MB";
	if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
	return `${mb.toFixed(2)} MB`;
}

export function clampPercent(value: number): number {
	if (!Number.isFinite(value)) return 0;
	return Math.min(100, Math.max(0, value));
}

export function ratioPercent(numerator: number, denominator: number): number {
	if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
		return 0;
	}
	return clampPercent((numerator / denominator) * 100);
}
