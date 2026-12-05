import Image from "next/image";
import { EmptyImageFallback } from "@/components/common/EmptyImageFallback/EmptyImageFallback";
import type { ExhibitionItem } from "@/lib/api/exhibition";

const formatDate = (date: string) => date.replace(/-/g, ".");

export default function ExhibitionCard({
	title,
	univName,
	deptName,
	address,
	imageUrl,
	startDate,
	endDate,
	isPublic,
}: Pick<
	ExhibitionItem,
	"title" | "univName" | "deptName" | "address" | "imageUrl" | "startDate" | "endDate"
> & { isPublic?: boolean }) {
	const isHidden = isPublic === false;

	return (
		// biome-ignore lint/a11y/noNoninteractiveElementInteractions: 상위 Link의 클릭 이동을 막기 위한 핸들러
		// biome-ignore lint/a11y/useKeyWithClickEvents: 키보드 핸들러 불필요
		<article
			className={
				isHidden
					? "flex gap-4 cursor-default min-[721px]:flex-col min-[721px]:gap-3"
					: "group hover-lift flex gap-4 min-[721px]:flex-col min-[721px]:gap-3"
			}
			onClick={
				isHidden
					? (e) => {
							e.preventDefault();
							e.stopPropagation();
						}
					: undefined
			}
		>
			<div className="relative self-stretch h-40 aspect-[1/1.414] shrink-0 overflow-hidden min-[721px]:h-auto min-[721px]:w-full">
				{imageUrl ? (
					<Image
						src={imageUrl}
						alt={title}
						fill
						className={
							isHidden
								? "object-cover blur-xs"
								: "object-cover transition-transform duration-300 group-hover:scale-105"
						}
					/>
				) : (
					<EmptyImageFallback className="absolute inset-0" />
				)}
				{isHidden && (
					<div className="absolute inset-0 flex items-center justify-center bg-black/35 px-2">
						<p className="text-body2-bold text-white text-center break-keep">종료된 전시입니다</p>
					</div>
				)}
			</div>
			<div className="flex flex-col gap-1">
				<h3 className="text-head3 text-strong">{title}</h3>
				<p className="text-body2 text-light">
					{univName} · {deptName}
				</p>
				{address && <p className="text-body2 text-light">{address}</p>}
				{startDate && endDate && (
					<p className="text-body2 text-light">
						{formatDate(startDate)} ~ {formatDate(endDate)}
					</p>
				)}
			</div>
		</article>
	);
}
