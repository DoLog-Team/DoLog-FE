"use client";

import { Modal } from "@/components/common/Modal/Modal";
import { DotsLoader } from "@/components/common/Spinner/DotsLoader";

export interface ArtworkRedirectModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	otherPageLabel: string;
	onLeave: () => void;
	onRedirect: () => void;
	isNavigating?: boolean;
}

// 변경 내용 없이 뒤로가기를 눌렀을 때 — 이 페이지는 필수값을 다 채웠지만 전체 기준으론 부족해서 다른 페이지로 안내
export const ArtworkRedirectModal = ({
	open,
	onOpenChange,
	otherPageLabel,
	onLeave,
	onRedirect,
	isNavigating,
}: ArtworkRedirectModalProps) => (
	<Modal
		open={open}
		onOpenChange={onOpenChange}
		title="아직 작품을 공개할 수 없어요"
		description={`작품을 공개하려면 ${otherPageLabel}에서 남은 필수 정보를 입력해주세요.`}
		showCloseButton
		actions={[
			{ text: "나가기", variant: "assistive", onClick: onLeave, disabled: isNavigating },
			{
				text: isNavigating ? <DotsLoader /> : "남은 정보 입력하기",
				variant: "primary",
				onClick: onRedirect,
				disabled: isNavigating,
			},
		]}
	/>
);
