import { AmplitudeInit } from "@/providers/amplitude-init";

// 작가 로그인·약관 화면 — 소셜 로그인에서 돌아오면 페이지가 새로 열려서 여기서도 초기화해야 기록이 이어진다
export default function ArtistAuthLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			{children}
			{/* 콜백이 주소에서 인가 코드를 지운 뒤에 페이지뷰가 기록되도록 children 뒤에 둔다 */}
			<AmplitudeInit />
		</>
	);
}
