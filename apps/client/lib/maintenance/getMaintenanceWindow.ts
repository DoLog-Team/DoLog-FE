export interface MaintenanceWindow {
	isActive: boolean;
	startAt: string | null;
	endAt: string | null;
}

// ISO 8601, KST 기준 (예: 2026-12-01T00:00:00+09:00)
export function getMaintenanceWindow(): MaintenanceWindow {
	const START = process.env.MAINTENANCE_START;
	const END = process.env.MAINTENANCE_END;
	const FORCE = process.env.MAINTENANCE_FORCE === "true";

	if (FORCE) return { isActive: true, startAt: START ?? null, endAt: END ?? null };
	if (!START || !END) return { isActive: false, startAt: null, endAt: null };

	const startMs = new Date(START).getTime();
	const endMs = new Date(END).getTime();
	if (Number.isNaN(startMs) || Number.isNaN(endMs))
		return { isActive: false, startAt: null, endAt: null };

	const now = Date.now();
	return { isActive: now >= startMs && now < endMs, startAt: START, endAt: END };
}
