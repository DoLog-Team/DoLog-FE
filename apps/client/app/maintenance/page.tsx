import type { Metadata } from "next";
import { MaintenanceNotice } from "@/components/common/MaintenanceNotice/MaintenanceNotice";

export const metadata: Metadata = {
	robots: { index: false, follow: false },
};

interface MaintenancePageProps {
	searchParams: Promise<{ startAt?: string; endAt?: string }>;
}

export default async function MaintenancePage({ searchParams }: MaintenancePageProps) {
	const { startAt, endAt } = await searchParams;
	return <MaintenanceNotice startAt={startAt ?? null} endAt={endAt ?? null} />;
}
