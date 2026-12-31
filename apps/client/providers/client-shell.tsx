import { GoogleAnalytics } from "@next/third-parties/google";
import { AmplitudeInit } from "@/providers/amplitude-init";
import { VisitTracker } from "@/providers/visit-tracker";

export function ClientShell({ children }: { children: React.ReactNode }) {
	return (
		<>
			{process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
				<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
			)}
			<AmplitudeInit />
			<VisitTracker />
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
		</>
	);
}
