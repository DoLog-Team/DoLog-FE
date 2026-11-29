"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArtworkManageFab } from "@/app/(main)/artworks/[artworkId]/_components/ArtworkManageFab";
import { useMyArtwork } from "@/app/(main)/artworks/[artworkId]/_components/useMyArtwork";
import { useRecordArtworkView } from "@/app/(main)/artworks/[artworkId]/_components/useRecordArtworkView";
import { useExhibition } from "@/app/[exhibitionId]/_context/ExhibitionContext";
import { Divider } from "@/components/common/Divider/Divider";
import { EmptyImageFallback } from "@/components/common/EmptyImageFallback/EmptyImageFallback";
import { ImageViewerModal } from "@/components/common/ImageViewerModal/ImageViewerModal";
import { LikeButton } from "@/components/common/LikeButton/LikeButton";
import { ScrollTabBar } from "@/components/common/ScrollTabBar/ScrollTabBar";
import { useScrollSpy } from "@/components/common/ScrollTabBar/useScrollSpy";
import { track } from "@/lib/amplitude";
import { type ArtworkDetail, setArtworkLike } from "@/lib/api/artwork";
import { useIsOwnArtist } from "@/lib/auth/useIsOwnArtist";
import { useSectionTime } from "@/lib/hooks/useSectionTime";
import { Header } from "../../../_components/Header";
import { ArtistSection, getVisibleAuthors } from "../_components/ArtistSection";
import { BtsSection } from "../_components/BtsSection";
import { DescriptionSection } from "../_components/DescriptionSection";
import { InfoSection } from "../_components/InfoSection";
import { LocationSection } from "../_components/LocationSection";
import { PhotoSection } from "../_components/PhotoSection";
import { PostNavigationSection } from "../_components/PostNavigationSection";
import { RelatedSection } from "../_components/RelatedSection";
import { YoutubeSection } from "../_components/YoutubeSection";

export function ArtworkDetailClient({
	artworkId,
	data,
}: {
	artworkId: string;
	data: ArtworkDetail;
}) {
	// 조회수 기록 — 두록 작품 상세와 같은 방식 (전시 작품 상세 GET 만으로는 조회수가 올라가지 않음)
	useRecordArtworkView(artworkId);

	const authors = getVisibleAuthors(data.participants);
	const hasArtist = authors.length > 0;
	// 구매 주소는 BE가 대표 작가 프로필의 소통 주소를 purchaseChatUrl 로 내려준다 — 작품의 예전 purchaseUrl 은 쓰지 않는다
	const purchaseUrl = data.showPurchaseButton ? (data.purchaseChatUrl ?? null) : null;
	// 작품 소개가 없거나 공백뿐이면 탭과 섹션을 모두 숨김
	const hasDescription = !!data.description?.trim();

	const TABS = useMemo(() => {
		const base = [...(hasDescription ? [{ id: "detail", label: "작품 소개" }] : [])];
		if (hasArtist) base.push({ id: "artist", label: "작가 소개" });
		if (data.relatedBts?.length) base.push({ id: "behind", label: "비하인드" });
		return base;
	}, [hasDescription, hasArtist, data.relatedBts]);

	const { activeTab, handleTabClick, sectionRefs } = useScrollSpy(
		TABS.map((t) => t.id),
		44,
		68,
	);

	const sectionNames = useMemo(() => TABS.map((t) => t.id), [TABS]);
	useSectionTime("artwork_detail", sectionNames);

	const { slug } = useExhibition();

	// 작품 관리 메뉴(연필 버튼)는 두록 작품 상세와 같은 컴포넌트를 쓴다
	const isMine = useIsOwnArtist(data.participants.map((participant) => participant.artistId));
	const [myArtwork] = useMyArtwork(artworkId, isMine);

	const prevArtwork = data.alphabeticalArtworks.find((a) => a.type === "prev");
	const nextArtwork = data.alphabeticalArtworks.find((a) => a.type === "next");

	const [isMainImageViewerOpen, setIsMainImageViewerOpen] = useState(false);

	const handleMainImageClick = () => {
		setIsMainImageViewerOpen(true);
	};

	return (
		<div className="flex flex-col">
			<Header variant="sub" title="작품 상세" />

			<div className="w-full">
				{data.mainImage ? (
					<>
						<button
							type="button"
							onClick={handleMainImageClick}
							className="relative block w-full cursor-pointer overflow-hidden min-[721px]:hidden"
							aria-label="작품 대표 이미지 전체보기"
						>
							<Image
								src={data.mainImage}
								alt={data.title}
								width={0}
								height={0}
								sizes="100vw"
								style={{ width: "100%", height: "auto" }}
								priority
							/>
						</button>
						<button
							type="button"
							onClick={handleMainImageClick}
							className="relative hidden w-full cursor-pointer overflow-hidden min-[721px]:flex min-[721px]:items-center min-[721px]:justify-center"
							aria-label="작품 대표 이미지 전체보기"
						>
							<Image
								src={data.mainImage}
								alt={data.title}
								width={0}
								height={0}
								sizes="100vw"
								style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "400px" }}
								priority
							/>
						</button>
					</>
				) : (
					<EmptyImageFallback className="w-full aspect-video min-[721px]:max-h-[400px]" />
				)}
			</div>
			{data.mainImage && (
				<ImageViewerModal
					open={isMainImageViewerOpen}
					onOpenChange={setIsMainImageViewerOpen}
					src={data.mainImage}
					alt={data.title}
					header={
						<Header
							variant="back"
							title={data.title}
							onBackClick={() => setIsMainImageViewerOpen(false)}
							showHamburger={false}
						/>
					}
				/>
			)}
			<InfoSection data={data} groupName={data.zoneName} />
			<Divider />
			<LocationSection locationImageUrl={data.locationMap} />
			{hasDescription && (
				<section
					data-section="detail"
					ref={(el) => {
						sectionRefs.detail.current = el;
					}}
				>
					<DescriptionSection
						content={data.description}
						shortIntro={data.shortIntro}
						title="작품 설명"
					/>
				</section>
			)}
			<YoutubeSection youtubeUrl={data.youtubeUrl} />
			<PhotoSection
				data={{ ...data, purchaseUrl }}
				renderViewerHeader={(close) => (
					<Header variant="back" title={data.title} onBackClick={close} showHamburger={false} />
				)}
			/>
			{hasArtist && (
				<section
					data-section="artist"
					ref={(el) => {
						if (sectionRefs.artist) sectionRefs.artist.current = el;
					}}
				>
					<ArtistSection
						authors={authors}
						getProfileHref={(author) => `/${slug}/artist/${author.profileId}`}
					/>
				</section>
			)}

			<Divider />

			{data.relatedBts && data.relatedBts.length > 0 && (
				<>
					<Divider />
					<section
						data-section="behind"
						ref={(el) => {
							sectionRefs.behind.current = el;
						}}
					>
						<BtsSection bts={data.relatedBts} />
					</section>
				</>
			)}
			{data.sameZoneArtworks && data.sameZoneArtworks.length > 0 && (
				<RelatedSection artworks={data.sameZoneArtworks} artworkTitle={data.title} />
			)}
			{(prevArtwork || nextArtwork) && (
				<PostNavigationSection prevArtwork={prevArtwork} nextArtwork={nextArtwork} />
			)}

			{isMine && (
				<ArtworkManageFab
					artworkId={artworkId}
					title={data.title}
					viewCount={data.viewCount ?? 0}
					likeCount={data.likeCount ?? 0}
					qrPath={`/${slug}/artwork/${artworkId}`}
					myArtwork={myArtwork}
				/>
			)}
			<ScrollTabBar
				tabs={TABS}
				activeTab={activeTab}
				onTabClick={(tabId) => {
					handleTabClick(tabId);
					track("Artwork Tab Clicked", { tab: tabId, artwork_title: data.title });
				}}
				leading={
					<LikeButton
						initialLiked={!!data.liked}
						onToggle={(next, visitorId) => setArtworkLike(artworkId, next, visitorId)}
					/>
				}
			/>
		</div>
	);
}
