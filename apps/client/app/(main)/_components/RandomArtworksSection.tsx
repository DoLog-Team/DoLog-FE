"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/common/Button/Button.styles";
import type { CardItem } from "@/components/common/Card/Card.types";
import { CardGrid } from "@/components/common/Card/CardGrid";
import { Title } from "@/components/common/Title/Title";
import { track } from "@/lib/amplitude";
import { useSessionRandomPicks } from "@/lib/hooks/useSessionRandomPicks";

interface Props {
	title: string;
	sessionKey: string;
	pool: CardItem[];
	count?: number;
}

export default function RandomArtworksSection({ title, sessionKey, pool, count = 4 }: Props) {
	const picks = useSessionRandomPicks(sessionKey, pool, count);

	if (picks.length === 0) return null;

	return (
		<section className="flex flex-col pt-6">
			<Title title={title} />

			<div className="mt-4">
				<CardGrid
					items={picks}
					getHref={(item) => `/artworks/${item.id}`}
					onItemClick={(item) =>
						track("Artwork Card Clicked", {
							artwork_id: item.id,
							artwork_title: item.title,
							page: "main",
						})
					}
					imageObjectFit="contain"
				/>
			</div>

			<Link
				href="/artworks"
				className={buttonVariants({
					variant: "assistive",
					className: "mt-7 mb-6 w-full",
				})}
				onClick={() => track("More Button Clicked", { target: "artworks", page: "main" })}
			>
				더보기
			</Link>
		</section>
	);
}
