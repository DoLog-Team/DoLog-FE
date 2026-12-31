import { track } from "@/lib/amplitude";
import type { SocialLoginSuccess } from "@/lib/api/auth.types";

// 작가 로그인 → 약관 → 환영 모달 → 마이페이지 흐름의 이벤트 기록
// 기존 회원이 약관·환영 모달을 건너뛴 것을 이탈로 세지 않도록 모든 이벤트에 login_type 을 붙인다

// signup: 첫 가입 / signup_resumed: 예전에 로그인했지만 약관 동의가 남아 있는 회원 / existing_member: 기존 회원
type LoginType = "signup" | "signup_resumed" | "existing_member";

interface LoginFlow {
	provider: string;
	login_type: LoginType;
}

const LOGIN_FLOW_KEY = "dolog_login_flow";

function toLoginType({ isFirstLogin, needsTermsAgreement }: SocialLoginSuccess): LoginType {
	if (isFirstLogin) return "signup";
	return needsTermsAgreement ? "signup_resumed" : "existing_member";
}

// 이 탭에서 로그인한 기록 — 없으면 이미 로그인된 상태로 방문한 것
function readLoginFlow(): LoginFlow | null {
	try {
		return JSON.parse(sessionStorage.getItem(LOGIN_FLOW_KEY) ?? "null");
	} catch {
		return null;
	}
}

export function trackOAuthSucceeded(provider: string, result: SocialLoginSuccess) {
	const flow: LoginFlow = { provider, login_type: toLoginType(result) };
	sessionStorage.setItem(LOGIN_FLOW_KEY, JSON.stringify(flow));
	track("OAuth Succeeded", { ...flow });
}

export function trackLoginFlow(
	eventName:
		| "Terms Consent Viewed"
		| "Signup Completed"
		| "Welcome Modal Viewed"
		| "Welcome My Page Clicked"
		| "My Page Viewed",
) {
	track(eventName, { ...(readLoginFlow() ?? { login_type: "already_logged_in" }) });
}
