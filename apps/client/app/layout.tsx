import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { MaintenanceNotice } from "@/components/common/MaintenanceNotice/MaintenanceNotice";
import { getMaintenanceWindow } from "@/lib/maintenance/getMaintenanceWindow";
import { AmplitudeProvider } from "@/providers/amplitude-provider";

// Netlify의 Next.js 빌드 플러그인이 아직 Next 16 미들웨어 번들링을 지원하지 않아
// (middleware.ts/proxy.ts 둘 다 Edge Function 생성 단계에서 실패) 임시로 루트 레이아웃에서 점검 여부를 체크한다.
// 미들웨어 호환 문제가 해결되면 이 로직은 제거하고 middleware 방식으로 되돌려야 한다.
export const dynamic = "force-dynamic";

const baseMetadata: Metadata = {
	title: "두록(Dolog) | 대학 전시 웹사이트 제작 및 작품 아카이빙 플랫폼",
	description:
		"두록은 대학 전시를 위한 전시 웹사이트 제작 및 작품 아카이빙 플랫폼입니다. 졸업 전시, 과제전 및 기타 예술 창작 계열 대학 전시를 온라인으로 기록할 수 있습니다.",
	metadataBase: new URL("https://dolog.kr"),
	alternates: {
		canonical: "https://dolog.kr",
	},
	openGraph: {
		type: "website",
		url: "https://dolog.kr",
		siteName: "두록(Dolog)",
		locale: "ko_KR",
		title: "두록 DOLOG",
		description: "대학 전시 및 작품 아카이빙 플랫폼",
		images: [{ url: "/images/og-default.png" }],
	},
	twitter: {
		card: "summary_large_image",
		title: "두록 DOLOG",
		description: "대학 전시 및 작품 아카이빙 플랫폼",
		images: ["/images/og-default.png"],
	},
	verification: {
		google: "y8A4PmZMH-PpvOKHTtdyybamDdFzYf6VS-LTFWfA0RA",
		other: { "naver-site-verification": "d88474d58d7d9e08cdc8098c00e6e4cb9edc1c59" },
	},
};

export function generateMetadata(): Metadata {
	const { isActive } = getMaintenanceWindow();
	return {
		...baseMetadata,
		robots: isActive ? { index: false, follow: false } : { index: true, follow: true },
	};
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	const { isActive, startAt, endAt } = getMaintenanceWindow();

	if (isActive) {
		return (
			<html lang="ko" suppressHydrationWarning>
				<body className="flex justify-center">
					<MaintenanceNotice startAt={startAt} endAt={endAt} />
				</body>
			</html>
		);
	}

	return (
		<html lang="ko" suppressHydrationWarning>
			<body className="flex justify-center">
				{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
					<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
				)}
				<AmplitudeProvider>
					<main
						className="
						w-full
						min-h-dvh
						relative
						flex flex-col
						"
					>
						{children}
					</main>
				</AmplitudeProvider>
			</body>
		</html>
	);
}
