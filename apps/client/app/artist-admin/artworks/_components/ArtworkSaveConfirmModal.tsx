"use client";

import { Modal } from "@/components/common/Modal/Modal";
import { DotsLoader } from "@/components/common/Spinner/DotsLoader";

export interface ArtworkSaveConfirmModalProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	isSatisfied: boolean;
	isSaving: boolean;
	onConfirm: () => void;
	redirectOtherPageLabel?: string;
}

// "저장" 버튼을 누르면 뜨는 공용 확인 모달 — 필수값 충족 여부에 따라 설명/버튼 문구가 바뀐다
export const ArtworkSaveConfirmModal = ({
	open,
	onOpenChange,
	isSatisfied,
	isSaving,
	onConfirm,
	redirectOtherPageLabel,
}: ArtworkSaveConfirmModalProps) => (
	<Modal
		open={open}
		onOpenChange={onOpenChange}
		title={redirectOtherPageLabel ? "아직 작품을 공개할 수 없어요" : "저장하시겠어요?"}
		titleTone={redirectOtherPageLabel ? "danger" : "default"}
		description={
			redirectOtherPageLabel
				? `작품을 공개하려면 ${redirectOtherPageLabel}에서 남은 필수 정보를 입력해주세요.`
				: isSatisfied
					? "작성한 내용이 작품에 반영되며, 공개 상태에 따라 다른 사용자에게도 표시돼요."
					: "아직 필수 정보가 모두 입력되지 않았어요.\n작성한 내용은 임시 저장되며, 공개되지 않아요"
		}
		actions={[
			{
				text: "취소",
				variant: "assistive",
				onClick: () => onOpenChange(false),
				disabled: isSaving,
			},
			{
				// 저장 중에는 누른 버튼 자리에 점 로딩을 보여준다 (Figma 버튼 로딩 상태)
				text: isSaving ? (
					<DotsLoader />
				) : redirectOtherPageLabel ? (
					"임시 저장 후 이동"
				) : isSatisfied ? (
					"저장하기"
				) : (
					"임시 저장하기"
				),
				variant: redirectOtherPageLabel ? "danger" : "primary",
				onClick: onConfirm,
				disabled: isSaving,
			},
		]}
	/>
);
