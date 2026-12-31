"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/common/Button/Button";
import { HeaderAccountActions } from "@/components/common/HeaderAccountActions/HeaderAccountActions";
import { ShareButton } from "@/components/common/ShareButton/ShareButton";
import { track } from "@/lib/amplitude";
import type { AuthRole } from "@/lib/auth/useAuthRole";
import { cn } from "@/lib/utils/cn";
import { withLoginRedirect } from "@/lib/utils/loginHref";
import type { DologHeaderVariant } from "./Header";

// 두록 링크트리 (플랜 문의와 같은 주소)
const INQUIRY_URL = "https://linktr.ee/dologarchive";
const ARTIST_LOGIN_HREF = "/artist-admin/login";

interface DologHeaderActionsProps {
	// null: 로그인 상태 확인 전 (서버 렌더링) — 계정 영역을 비워 둔다
	role: AuthRole | null;
	variant: DologHeaderVariant;
	// 클릭 이벤트 기록용 페이지 이름
	page: string;
}

/**
 * 두록 헤더 오른쪽 영역 — 로그인 상태와 헤더 종류에 따라 바뀜
 * 비로그인: (홈) 전시 개설 문의 + 작품 등록 / (상세) 공유 + 로그인
 * 로그인: (상세만) 공유 + 알림 + 프로필 메뉴
 */
export function DologHeaderActions({ role, variant, page }: DologHeaderActionsProps) {
	return (
		<div className="flex items-center gap-4">
			{variant === "detail" && <ShareButton />}
			{role === null ? null : role === "guest" ? (
				<GuestActions showInquiry={variant === "home"} page={page} />
			) : (
				<HeaderAccountActions account={role} place="client" size="md" />
			)}
		</div>
	);
}

const GuestActions = ({ showInquiry, page }: { showInquiry: boolean; page: string }) => {
	const handleInquiryClick = () => track("Button Clicked", { button: "전시 개설 문의", page });
	// 전시·작품 상세 헤더의 로그인 버튼은 제외하고 홈 헤더만 기록한다
	const handleLoginClick = () => {
		if (showInquiry) track("Home Login Clicked", { page });
	};
	// 로그인 후 지금 보던 화면으로 돌아온다
	const loginHref = withLoginRedirect(ARTIST_LOGIN_HREF, usePathname());
	// 홈은 작품을 등록하러 온 사용자가 바로 시작하도록 같은 로그인 버튼을 '작품 등록'으로 보여준다
	const loginLabel = showInquiry ? "작품 등록" : null;

	return (
		<>
			{/* 모바일은 텍스트 버튼, 데스크탑은 버튼 */}
			{showInquiry && (
				<a
					href={INQUIRY_URL}
					target="_blank"
					rel="noopener noreferrer"
					onClick={handleInquiryClick}
					className="text-body2-bold text-light hover:text-strong min-[721px]:hidden"
				>
					전시 개설 문의
				</a>
			)}
			<Link
				href={loginHref}
				onClick={handleLoginClick}
				className="text-body2-bold text-light hover:text-strong min-[721px]:hidden"
			>
				{loginLabel ?? "로그인"}
			</Link>

			{showInquiry && (
				<a
					href={INQUIRY_URL}
					target="_blank"
					rel="noopener noreferrer"
					onClick={handleInquiryClick}
					className={cn(
						buttonVariants({ variant: "outline", size: "sm" }),
						"hidden text-body2-bold min-[721px]:inline-flex",
					)}
				>
					전시 개설 문의
				</a>
			)}
			<Link
				href={loginHref}
				onClick={handleLoginClick}
				className={cn(
					buttonVariants({ variant: "assistive", size: "sm" }),
					"hidden text-body2-bold min-[721px]:inline-flex",
				)}
			>
				{loginLabel ?? "로그인하기"}
			</Link>
		</>
	);
};
