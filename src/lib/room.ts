/** "2026-12-16" to "December 2026", without a time zone moving the month. */
export function monthAndYear(isoDate: string): string {
  const [year, month] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(Date.UTC(year, month - 1, 1));
}

/** "The Full Loop: From Learning..." split at the first colon. */
export function splitTitle(full: string): { title: string; subtitle: string } {
  const [title, ...rest] = full.split(":");
  return { title: title.trim(), subtitle: rest.join(":").trim() };
}

/** The homepage drops an essay's subtitle. */
export function shortTitle(full: string): string {
  return splitTitle(full).title;
}

/** Newest year first. Undated pieces go last; a tie keeps list order. */
export function newestFirst<T extends { readonly year: number | null }>(
  pieces: readonly T[]
): T[] {
  return [...pieces].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}
