import { useMemo, useState } from "react";
import type { ZoneGroup } from "@/lib/api/artwork";
import { matchesQuery } from "@/lib/utils/koreanSearch";

export function useArtworkFilter(zones: ZoneGroup[], searchQuery: string = "") {
	const [selected, setSelected] = useState("전체");

	const categories = [
		"전체",
		// 이름이 비어 있는 카테고리는 칩으로 만들지 않는다
		...new Set(zones.flatMap((z) => z.categories.map((c) => c.categoryName)).filter(Boolean)),
	];
	const filteredZones = useMemo(
		() =>
			zones
				.map((zone) => ({
					zoneName: zone.zoneName,
					zoneOrderId: zone.zoneOrderId,
					description: zone.description,
					artworks: zone.categories
						.filter((cat) => selected === "전체" || cat.categoryName === selected)
						.flatMap((cat) => cat.artworks)
						.filter(
							(a) => matchesQuery(a.title, searchQuery) || matchesQuery(a.artistName, searchQuery),
						),
				}))
				.filter((z) => z.artworks.length > 0)
				.sort((a, b) => a.zoneOrderId - b.zoneOrderId),
		[zones, selected, searchQuery],
	);

	return { selected, setSelected, categories, filteredZones };
}
