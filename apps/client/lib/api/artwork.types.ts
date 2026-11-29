// ─── 메인 / 전시물 목록 ──────────────────────────────────────────────────────

export interface ArtworkItem {
	id: string;
	title: string;
	category?: string;
	imageUrl: string;
	exhibitionTitle: string;
	exhibitionId: string;
	slug: string;
	deptName: string;
	artistName: string;
}

export interface ExhibitionMap {
	id: string;
	imageUrl: string;
	description: string | null;
}

export interface ArtworkArtist {
	id: string;
	name: string;
}

export interface ArtworkListItem {
	id: string;
	title: string;
	imageUrl: string;
	exhibitionId: string;
	slug: string;
	exhibitionTitle: string;
	artistName: string;
}

export interface CategoryGroup {
	categoryName: string;
	artworks: ArtworkListItem[];
}

export interface ZoneGroup {
	zoneName: string;
	zoneOrderId: number;
	description?: string;
	categories: CategoryGroup[];
}

export interface ArtworkListResponse {
	exhibitionId: string;
	maps: ExhibitionMap[];
	zones: ZoneGroup[];
}

export interface GetArtworksParams {
	zone?: string;
	category?: string;
	search?: string;
}

// ─── 전시물 상세 ──────────────────────────────────────────────────────────────

// 작가 SNS
export interface ArtistSns {
	platformName: string;
	url: string;
}

// 참여 작가 상세
export interface ArtworkParticipant {
	artistId: string;
	profileId: string;
	nameKo: string | null;
	nameEn: string | null;
	profileImg: string | null;
	role?: string;
	bio?: string;
	email?: string | null;
	sns?: ArtistSns[];
}

// 상세 이미지
export interface ArtworkDetailImage {
	imageUrl: string;
	description: string;
}

// BTS
export interface ArtworkBts {
	id: string;
	title: string;
	mainImg: string;
	author: string;
}

// 관련 작품 (sameZoneArtworks, alphabeticalArtworks 공통)
export interface RelatedArtwork {
	id: string;
	title: string;
	category: string | null;
	zoneName?: string | null;
	artistName: string;
	mainImage: string;
	type?: "prev" | "next" | "artist" | "random";
}

// 작품 상세 전체 응답 (전시 작품 상세 · 두록 작품 상세 공통)
export interface ArtworkDetail {
	title: string;
	category: string | null;
	material?: string;
	size?: string | null;
	// 아래는 v2 응답 필드 — 두록 작품 상세에서 사용
	shortIntro?: string | null;
	materials?: string[];
	// 단위 cm
	width?: number | null;
	height?: number | null;
	depth?: number | null;
	// DIMENSIONS: 가로/세로/높이(기존), ROUND: width=지름, height=null, VARIABLE: 셋 다 null("가변크기") · null: 사이즈 미입력(숨김)
	sizeType?: "DIMENSIONS" | "ROUND" | "VARIABLE" | null;
	// 영상 길이(초)
	durationSeconds?: number | null;
	productionStartYear?: number | null;
	productionStartMonth?: number | null;
	productionStartDay?: number | null;
	productionEndYear?: number | null;
	productionEndMonth?: number | null;
	productionEndDay?: number | null;
	purchaseChatUrl?: string | null;
	showPurchaseButton?: boolean | null;
	// TODO: 출품 전시 — 두록 작품 상세 응답에 추가 BE 문의 중 (작품 목록 응답과 같은 이름으로 요청). 단독 작품이면 null
	exhibitionId?: string | null;
	exhibitionTitle?: string | null;
	slug?: string | null;
	zoneName?: string | null;
	viewCount?: number;
	likeCount?: number;
	liked?: boolean;
	description: string;
	purchaseUrl?: string | null;
	mainImage: string;
	locationMap: string;
	detailImages: ArtworkDetailImage[];
	youtubeUrl?: string | null;
	participants: ArtworkParticipant[];
	relatedBts?: ArtworkBts[];
	sameZoneArtworks: RelatedArtwork[];
	alphabeticalArtworks: RelatedArtwork[];
}
