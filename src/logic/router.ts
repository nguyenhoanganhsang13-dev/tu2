export type AppView = 'home' | 'assignment';

export interface RouteState {
  view: AppView;
  sectionId: string | null;
}

const ASSIGNMENT_SECTIONS = new Set([
  'top-hero',
  'sec-network',
  'sec-analysis',
  'sec-themes',
  'sec-evidence',
  'sec-academic',
  'sec-deep',
]);

/**
 * Chuyển đổi URL hash sang chế độ xem (Trang chủ UED hoặc Bài làm Đề 16).
 */
export function parseRouteFromHash(hash: string): RouteState {
  const clean = hash.replace(/^#/, '').trim().toLowerCase();

  if (!clean || clean === 'trang-chu' || clean === 'home') {
    return { view: 'home', sectionId: null };
  }

  if (clean === 'bai-lam' || clean === 'de-16') {
    return { view: 'assignment', sectionId: null };
  }

  if (ASSIGNMENT_SECTIONS.has(clean)) {
    return { view: 'assignment', sectionId: clean };
  }

  return { view: 'home', sectionId: null };
}

/**
 * Tính chỉ số 3 ô (trái – giữa – phải) cho carousel 3 khung kiểu UED.
 */
export function getCarouselNeighbors(
  activeIndex: number,
  total: number,
): { prev: number; current: number; next: number } {
  if (total <= 0) {
    return { prev: 0, current: 0, next: 0 };
  }
  const current = ((activeIndex % total) + total) % total;
  const prev = (current - 1 + total) % total;
  const next = (current + 1) % total;
  return { prev, current, next };
}
