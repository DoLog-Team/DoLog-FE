import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const START = process.env.MAINTENANCE_START; // ISO 8601, KST 기준 (예: 2026-12-01T00:00:00+09:00)
const END = process.env.MAINTENANCE_END;
const FORCE = process.env.MAINTENANCE_FORCE === "true";

const getMaintenanceWindow = () => {
	if (FORCE) return { isActive: true, startAt: START ?? null, endAt: END ?? null };
	if (!START || !END) return { isActive: false, startAt: null, endAt: null };

	const startMs = new Date(START).getTime();
	const endMs = new Date(END).getTime();
	if (Number.isNaN(startMs) || Number.isNaN(endMs))
		return { isActive: false, startAt: null, endAt: null };

	const now = Date.now();
	return { isActive: now >= startMs && now < endMs, startAt: START, endAt: END };
};

export function middleware(request: NextRequest) {
	const window = getMaintenanceWindow();
	if (!window.isActive) return NextResponse.next();

	const url = request.nextUrl.clone();
	url.pathname = "/maintenance";
	url.search = "";
	if (window.startAt) url.searchParams.set("startAt", window.startAt);
	if (window.endAt) url.searchParams.set("endAt", window.endAt);

	const endMs = window.endAt ? new Date(window.endAt).getTime() : Number.NaN;
	const retryAfterSeconds = Number.isNaN(endMs)
		? 3600
		: Math.max(1, Math.round((endMs - Date.now()) / 1000));

	return NextResponse.rewrite(url, {
		status: 503,
		headers: {
			"Retry-After": String(retryAfterSeconds),
			"X-Robots-Tag": "noindex",
		},
	});
}

export const config = {
	matcher: ["/((?!api|_next/static|_next/image|favicon.ico|maintenance|fonts|icons|images).*)"],
};
