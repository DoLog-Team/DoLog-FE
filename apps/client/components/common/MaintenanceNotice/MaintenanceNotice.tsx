import Image from "next/image";

const INQUIRY_URL = "https://linktr.ee/dologarchive";

export interface MaintenanceNoticeProps {
	startAt: string | null;
	endAt: string | null;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

const formatDateTime = (iso: string) => {
	const kst = new Date(new Date(iso).getTime() + 9 * 60 * 60 * 1000);
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${kst.getUTCFullYear()}.${pad(kst.getUTCMonth() + 1)}.${pad(kst.getUTCDate())}(${WEEKDAYS[kst.getUTCDay()]}) ${pad(kst.getUTCHours())}:${pad(kst.getUTCMinutes())}`;
};

export function MaintenanceNotice({ startAt, endAt }: MaintenanceNoticeProps) {
	return (
		<main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4 text-center">
			<Image src="/images/logo.svg" alt="DoLog" width={64} height={27} priority />
			<div className="flex flex-col gap-2">
				<h1 className="text-head1 text-strong">서비스 점검 중입니다</h1>
				<p className="whitespace-pre-line text-body1 text-lighter">
					{"더 나은 서비스를 위해 점검을 진행하고 있어요.\n잠시 후 다시 이용해주세요."}
				</p>
			</div>
			{startAt && endAt && (
				<div className="flex flex-col gap-1">
					<p className="text-body2-bold text-light">
						점검 시간 {formatDateTime(startAt)} ~ {formatDateTime(endAt)}
					</p>
					<p className="text-body3 text-lightest">점검 시간은 상황에 따라 변동될 수 있습니다.</p>
				</div>
			)}
			<a
				href={INQUIRY_URL}
				target="_blank"
				rel="noopener noreferrer"
				className="text-body2-bold text-lighter underline"
			>
				전시 개설 문의
			</a>
		</main>
	);
}
