"use client";

import { useState } from "react";

export interface LeaveRedirect {
	// 이 페이지는 필수값이 다 채워졌지만 전체 기준으로는 아직 부족해서, 나머지는 다른 페이지로 가서 채워야 하는 상태
	shouldRedirect: boolean;
	saveAndRedirect: () => Promise<boolean>;
}

// "변경 내용이 있어요" 확인 모달을 쓰는 수정 화면들이 공유하는 뒤로가기 로직
export function useLeaveConfirm(
	isDirty: boolean,
	save: () => Promise<boolean>,
	onLeave: () => void,
	redirect?: LeaveRedirect,
) {
	const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
	const [isRedirectModalOpen, setIsRedirectModalOpen] = useState(false);

	const handleBack = () => {
		if (isDirty) {
			setIsLeaveModalOpen(true);
			return;
		}
		if (redirect?.shouldRedirect) {
			setIsRedirectModalOpen(true);
			return;
		}
		onLeave();
	};

	const handleLeaveAndSave = async () => {
		if (redirect?.shouldRedirect) {
			await redirect.saveAndRedirect();
			return;
		}
		const saved = await save();
		setIsLeaveModalOpen(false);
		if (saved) onLeave();
	};

	return {
		isLeaveModalOpen,
		setIsLeaveModalOpen,
		isRedirectModalOpen,
		setIsRedirectModalOpen,
		handleBack,
		handleLeaveAndSave,
	};
}
