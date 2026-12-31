"use client";

import { useEffect } from "react";
import { initAmplitude } from "@/lib/amplitude";

// 앰플리튜드 초기화만 한다 — 방문 집계(VisitTracker)는 두록·전시 화면에서만 한다
export function AmplitudeInit() {
	useEffect(() => {
		initAmplitude();
	}, []);

	return null;
}
