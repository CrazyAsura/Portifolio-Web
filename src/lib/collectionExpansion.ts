export const INITIAL_VISIBLE_PROJECTS = 4;
export const INITIAL_VISIBLE_TESTIMONIALS = 4;

export interface ExpansionState<T> {
  visibleItems: T[];
  hasMore: boolean;
  hiddenCount: number;
  canCollapse: boolean;
}

/**
 * Slices a mocked collection to `initialLimit` when collapsed and reveals all items when expanded.
 */
export function getExpansionState<T>(
  items: readonly T[],
  initialLimit: number,
  isExpanded: boolean,
): ExpansionState<T> {
  const safeLimit = Math.max(1, initialLimit);
  const hasMore = items.length > safeLimit;
  const visibleItems = isExpanded || !hasMore ? items.slice() : items.slice(0, safeLimit);

  return {
    visibleItems,
    hasMore,
    hiddenCount: hasMore ? items.length - safeLimit : 0,
    canCollapse: hasMore && isExpanded,
  };
}

/** Formats zero-padded card indices (`01` .. `99`) without producing `010` on double digits. */
export function formatIndexBadge(index: number): string {
  return String(index + 1).padStart(2, '0');
}

/**
 * Determines whether a card in a 2-column grid should span both columns to avoid orphan slots.
 */
export function shouldSpanFullGridRow(
  index: number,
  totalVisible: number,
  hasFeaturedFirstItem: boolean,
): boolean {
  if (totalVisible <= 0 || index < 0 || index >= totalVisible) {
    return false;
  }

  if (hasFeaturedFirstItem) {
    if (index === 0) return true;
    const remainingCount = totalVisible - 1;
    return index === totalVisible - 1 && remainingCount % 2 === 1;
  }

  if (totalVisible === 1) return true;
  return index === totalVisible - 1 && totalVisible % 2 === 1;
}
