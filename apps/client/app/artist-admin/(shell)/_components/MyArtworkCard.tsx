"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EmptyImageFallback } from "@/components/common/EmptyImageFallback/EmptyImageFallback";
import { Engagement } from "@/components/common/Engagement/Engagement";
import { OverflowMenu, type OverflowMenuItem } from "@/components/common/OverflowMenu/OverflowMenu";
import type { MyArtwork, MyExhibition } from "../_types";
import { ArtworkDeleteModal } from "./modals/ArtworkDeleteModal";
import { ArtworkSubmitModal } from "./modals/ArtworkSubmitModal";
import { ArtworkStatusBadge, StatusBadge } from "./StatusBadge";

interface MyArtworkCardProps {
	artwork: MyArtwork;
	// 출품할 전시 선택지 — 나의 전시 목록
	exhibitions: MyExhibition[];
	onDelete: (artworkId: string) => void;
}

/**
 * 작품 카드 컴포넌트
 */
export function MyArtworkCard({ artwork, exhibitions, onDelete }: MyArtworkCardProps) {
	const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

	const menuItems: OverflowMenuItem[] = [
		{
			label: "작품 정보 편집",
			icon: "/icons/edit.svg",
			href: `/artist-admin/artworks/${artwork.artworkId}/edit`,
		},
		artwork.exhibition
			? {
					label: "전시 정보 편집",
					icon: "/icons/edit.svg",
					href: `/artist-admin/artworks/${artwork.artworkId}/exhibition`,
				}
			: {
					label: "전시 출품하기",
					icon: "/icons/link.svg",
					onClick: () => setIsSubmitModalOpen(true),
				},
		{
			label: "삭제하기",
			icon: "/icons/trash.svg",
			danger: true,
			onClick: () => setIsDeleteModalOpen(true),
		},
	];

	// 작성 중(draft)만 상세가 없다 — 출품 작품은 전시 필수값 때문에 작성률이 100이 아니어도 공개 상태일 수 있다
	const previewable = artwork.status !== "draft";
	// 공개·전시에만 공개 모두 실제로 숨겨져 있으면 비공개로 보여 준다
	const isPublished = artwork.status === "public" || artwork.status === "exhibitionOnly";
	const isExhibitionPrivate =
		isPublished &&
		!artwork.visibleNow &&
		!artwork.exhibition?.hidden &&
		!artwork.exhibition?.planLimitExceeded;
	const isActuallyHidden =
		artwork.exhibition?.hidden || artwork.exhibition?.planLimitExceeded || isExhibitionPrivate;
	const displayStatus = isPublished && isActuallyHidden ? "private" : artwork.status;

	return (
		<article className="relative hover-lift flex gap-4 min-[721px]:flex-col min-[721px]:gap-3">
			<div className="relative h-32.5 w-23 shrink-0 bg-fg-lighter min-[721px]:aspect-[254/359] min-[721px]:h-auto min-[721px]:w-full">
				{artwork.image ? (
					<Image
						src={artwork.image}
						alt={artwork.title}
						fill
						sizes="(min-width: 721px) 254px, 92px"
						className="object-contain"
					/>
				) : (
					<EmptyImageFallback className="size-full" />
				)}
			</div>

			<div className="flex min-w-0 flex-1 flex-col">
				<div className="flex items-start gap-2">
					<div className="flex min-w-0 flex-1 flex-col gap-0.5 min-[721px]:gap-2.5">
						<h3 className="order-2 truncate px-0.5 text-body1-bold text-strong min-[721px]:order-1 min-[721px]:text-head3">
							{previewable ? (
								// 카드 전체를 두록 작품 상세 링크로 덮는다 — 더보기 메뉴는 DOM 순서상 위에 그려져 따로 눌린다
								// 임시저장(완료율 미달) 작품은 상세 페이지가 없어 링크를 걸지 않는다
								<Link
									href={`/artworks/${artwork.artworkId}`}
									className="after:absolute after:inset-0 after:content-['']"
								>
									{artwork.title}
								</Link>
							) : (
								artwork.title
							)}
						</h3>
						<div className="order-1 flex flex-col gap-0.5 px-0.5 text-body2-bold min-[721px]:order-2">
							<span className="text-light">{artwork.exhibition?.name ?? "개인 작품"}</span>
							{(artwork.exhibition?.hidden || artwork.exhibition?.planLimitExceeded) && (
								<span className="flex gap-2.5">
									{artwork.exhibition?.hidden && (
										<span className="text-error">전시 내 숨김 처리</span>
									)}
									{artwork.exhibition?.planLimitExceeded && (
										<span className="text-error">전시 내 미노출</span>
									)}
								</span>
							)}
						</div>
					</div>
					<OverflowMenu label={`${artwork.title} 더보기`} items={menuItems} />
				</div>

				<div className="mt-2.5">
					<Engagement viewCount={artwork.viewCount} likeCount={artwork.likeCount} />
				</div>

				<div className="mt-3 flex gap-1.5">
					<ArtworkStatusBadge status={displayStatus} />
					{artwork.status === "draft" && artwork.completionRate !== null && (
						<StatusBadge label={`${artwork.completionRate}% 작성`} />
					)}
				</div>
			</div>

			<ArtworkSubmitModal
				open={isSubmitModalOpen}
				onOpenChange={setIsSubmitModalOpen}
				artworkId={artwork.artworkId}
				artworkTitle={artwork.title}
				exhibitions={exhibitions}
			/>
			<ArtworkDeleteModal
				open={isDeleteModalOpen}
				onOpenChange={setIsDeleteModalOpen}
				artworkTitle={artwork.title}
				onConfirm={() => onDelete(artwork.artworkId)}
			/>
		</article>
	);
}
