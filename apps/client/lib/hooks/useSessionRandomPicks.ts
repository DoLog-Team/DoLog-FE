"use client";

import { useEffect, useState } from "react";

function pickRandom<T>(pool: T[], count: number): T[] {
	const shuffled = [...pool].sort(() => Math.random() - 0.5);
	return shuffled.slice(0, count);
}

export function useSessionRandomPicks<T extends { id: string | number }>(
	sessionKey: string,
	pool: T[],
	count: number,
): T[] {
	const [picks, setPicks] = useState<T[]>(() => pool.slice(0, count));

	useEffect(() => {
		if (pool.length === 0) {
			setPicks([]);
			return;
		}
		try {
			const stored = sessionStorage.getItem(sessionKey);
			const storedIds: (string | number)[] = stored ? JSON.parse(stored) : [];
			const byId = new Map(pool.map((item) => [item.id, item]));
			const restored = storedIds
				.map((id) => byId.get(id))
				.filter((item): item is T => item != null);

			if (restored.length === Math.min(count, pool.length)) {
				setPicks(restored);
				return;
			}

			const picked = pickRandom(pool, count);
			setPicks(picked);
			sessionStorage.setItem(sessionKey, JSON.stringify(picked.map((item) => item.id)));
		} catch {
			setPicks(pickRandom(pool, count));
		}
	}, [sessionKey, count, pool]);

	return picks;
}
