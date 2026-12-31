import * as amplitude from "@amplitude/analytics-browser";

// 소셜 로그인 후 돌아올 때의 referrer — 실제 유입 경로가 아니라서 유입 집계에서 뺀다
const OAUTH_REFERRER_HOSTS = ["accounts.google.com", "accounts.kakao.com", "kauth.kakao.com"];

// 로그인 화면으로 떠나기 전에 전송을 기다리는 최대 시간
const LEAVE_TIMEOUT_MS = 500;

let isInitialized = false;

// 레이아웃이 바뀔 때마다 불려도 한 번만 초기화한다
export const initAmplitude = () => {
	if (isInitialized) return;
	isInitialized = true;

	amplitude.init(process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY ?? "", {
		autocapture: {
			// excludeReferrers 를 지정하면 SDK 기본값(자기 도메인 제외)이 사라져서 함께 넣는다
			attribution: { excludeReferrers: [...OAUTH_REFERRER_HOSTS, window.location.hostname] },
			pageViews: true, // 페이지뷰 + referrer + UTM 자동 수집
			sessions: true,
			elementInteractions: false,
		},
	});
};

export const track = (eventName: string, properties?: Record<string, unknown>) => {
	amplitude.track(eventName, properties);
};

// 외부 사이트로 이동하기 직전의 이벤트 — 바로 전송하되, 느리거나 실패해도 이동을 막지 않는다
// 시간 안에 못 보낸 이벤트는 SDK 가 localStorage 에 보관했다가 다음 방문 때 보낸다
export const trackBeforeLeave = async (eventName: string, properties?: Record<string, unknown>) => {
	track(eventName, properties);
	await Promise.race([
		amplitude.flush().promise.catch(() => {}),
		new Promise((resolve) => setTimeout(resolve, LEAVE_TIMEOUT_MS)),
	]);
};

export function isOAuthReferrer(referrer: string) {
	return URL.canParse(referrer) && OAUTH_REFERRER_HOSTS.includes(new URL(referrer).hostname);
}

export { amplitude };
