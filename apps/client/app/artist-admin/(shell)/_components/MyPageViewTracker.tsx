"use client";

import { useEffect } from "react";
import { trackLoginFlow } from "@/lib/analytics/loginFlow";

// 마이페이지 조회 기록 — 데이터를 다 불러온 화면에 넣어, 로딩 중 이탈이나 로그인으로 튕긴 경우는 세지 않는다
export function MyPageViewTracker() {
	useEffect(() => {
		trackLoginFlow("My Page Viewed");
	}, []);

	return null;
}
