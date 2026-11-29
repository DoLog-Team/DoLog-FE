import { apiClient } from "@/lib/api/instance";

/************************
 * 점검 모드 조회 (공개)
 * GET maintenance
 ************************/

export interface MaintenanceStatus {
	isActive: boolean;
	startAt: string | null;
	endAt: string | null;
}

export async function getMaintenanceStatus(): Promise<MaintenanceStatus> {
	try {
		return await apiClient<MaintenanceStatus>("/maintenance", { cache: "no-store" });
	} catch {
		return { isActive: false, startAt: null, endAt: null };
	}
}
