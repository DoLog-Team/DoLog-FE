import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/common/Button/Button";
import { LinkCard } from "@/components/common/Card/LinkCard/LinkCard";
import { Engagement } from "@/components/common/Engagement/Engagement";
import { EmptyArtistIcon } from "@/components/common/icons/EmptyArtistIcon";
import { Title } from "@/components/common/Title/Title";
import { hasArtistProfileInfo } from "@/lib/utils/artistProfile";
import { cn } from "@/lib/utils/cn";
import type { ArtistAdminProfile } from "../../_types";
import { SECTION_TITLE_CLASS } from "../SectionHeader";

// 마이페이지에서 들어갔다는 표시 — 저장 후 마이페이지로 돌아오게 한다
const PROFILE_EDIT_PATH = "/artist-admin/profile/edit?from=mypage";

interface ProfileSectionProps {
	profile: ArtistAdminProfile;
}

export function ProfileSection({ profile }: ProfileSectionProps) {
	const hasRegisteredProfile = hasArtistProfileInfo({
		nameKo: profile.nameKo,
		nameEn: profile.nameEn,
		bio: profile.bio,
		profileImage: profile.profileImage,
		email: profile.email,
		snsCount: profile.sns.length,
	});

	const actions = [
		{ label: "프로필 수정", icon: "/icons/edit.svg", href: PROFILE_EDIT_PATH },
		// 두록 작가 상세 — 프로필을 하나도 등록하지 않았으면 보여줄 내용이 없어 숨긴다
		...(hasRegisteredProfile
			? [
					{
						label: "작가 프로필 보기",
						icon: "/icons/check.svg",
						href: `/artists/${profile.artistId}`,
					},
				]
			: []),
	];

	const contactItems = [
		...(profile.email ? [{ label: "이메일", value: profile.email, type: "email" as const }] : []),
		...profile.sns.map((sns) => ({ label: sns.label, value: sns.url, type: "url" as const })),
	];

	return (
		// 프로필 이미지가 두 행을 차지해 남는 높이가 이름 행까지 벌어지지 않도록 둘째 행에만 몰아준다
		<section className="grid grid-cols-8 gap-x-2 pb-6 min-[721px]:grid-cols-4 min-[721px]:grid-rows-[auto_1fr] min-[721px]:gap-x-5 min-[721px]:pt-4 min-[721px]:pb-7">
			{/* 프로필 이미지 — 프로필 미등록이면 자리까지 없앤다 (Figma 10.20 추가 사항) */}
			{hasRegisteredProfile && (
				<div className="col-span-3 pt-4 min-[721px]:col-span-1 min-[721px]:row-span-2">
					{profile.profileImage ? (
						<Image
							src={profile.profileImage}
							alt={profile.nameKo || profile.nameEn || ""}
							width={254}
							height={359}
							className="aspect-[1/1.414] w-full object-cover"
						/>
					) : (
						<div className="flex aspect-[1/1.414] w-full items-center justify-center bg-fg-lighter">
							<EmptyArtistIcon color="var(--color-icon-lighter)" />
						</div>
					)}
				</div>
			)}

			<div
				className={cn(
					"min-[721px]:self-start min-[721px]:pt-4 min-[721px]:pb-5",
					hasRegisteredProfile
						? "col-span-5 self-end min-[721px]:col-span-3"
						: "col-span-8 pt-4 min-[721px]:col-span-4",
				)}
			>
				<div className={cn("flex items-center gap-1", !hasRegisteredProfile && "justify-between")}>
					<Title
						// 국문 성명 미등록이면 입력 안내 (Figma 10.20 추가 사항)
						title={profile.nameKo || "작가명을 입력해주세요."}
						size="head2"
						margin="none"
						className={SECTION_TITLE_CLASS}
					/>
					<div className="hidden items-center gap-2.5 min-[721px]:flex">
						{actions.map((action) => (
							<ProfileAction key={action.label} {...action} size="sm" />
						))}
					</div>
				</div>
				{profile.nameEn && <p className="px-0.5 pt-2 text-body1 text-light">{profile.nameEn}</p>}
			</div>

			{/* 소개·SNS·조회수 */}
			<div
				className={cn(
					"col-span-8 pt-5 min-[721px]:pt-0",
					hasRegisteredProfile ? "min-[721px]:col-span-3" : "min-[721px]:col-span-4",
				)}
			>
				{profile.bio && (
					<p className="mb-6 px-0.5 text-body1 text-light whitespace-pre-wrap">{profile.bio}</p>
				)}
				{/* LinkCard 안 목록에 아래 여백(mb-5)이 있어 바깥 여백은 뺀다 */}
				{contactItems.length > 0 && <LinkCard items={contactItems} className="mb-0" />}

				<Engagement viewCount={profile.viewCount} likeCount={profile.likeCount} />

				<div className="mt-7 flex flex-col gap-2.5 min-[721px]:hidden">
					{actions.map((action) => (
						<ProfileAction key={action.label} {...action} size="lg" />
					))}
				</div>
			</div>
		</section>
	);
}

interface ProfileActionProps {
	label: string;
	icon: string;
	href: string | null;
	size: "sm" | "lg";
}

function ProfileAction({ label, icon, href, size }: ProfileActionProps) {
	const className =
		size === "sm"
			? // 호버 시 CTA 와 같은 어두운 덮개 (buttonVariants 와 같은 값 — 모바일 lg 버튼과 효과 통일)
				"relative flex h-6 cursor-pointer items-center gap-[3px] overflow-hidden rounded-sm bg-fg-lighter px-1 text-body2-bold text-lighter " +
				"after:pointer-events-none after:absolute after:inset-0 after:bg-black after:opacity-0 after:transition-opacity after:duration-200 hover:after:opacity-20"
			: cn(buttonVariants({ variant: "assistive", size: "lg" }), "w-full text-body1-bold");
	const iconSize = size === "sm" ? 16 : 28;
	const content = (
		<>
			<Image src={icon} alt="" width={iconSize} height={iconSize} />
			<span className={size === "sm" ? "px-0.5" : "px-2"}>{label}</span>
		</>
	);

	if (!href) {
		return (
			<button type="button" className={className}>
				{content}
			</button>
		);
	}
	return (
		<Link href={href} className={className}>
			{content}
		</Link>
	);
}
