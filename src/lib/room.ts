/** "First, second and third": years and lists as a person would write them. */
export function joinWithAnd(items: readonly (string | number)[]): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** The years a set of drawings covers, oldest first, each one once. */
export function drawingYears(
  drawings: readonly { year: number | null }[]
): number[] {
  const years = drawings.map((d) => d.year).filter((y) => y !== null);
  return [...new Set(years)].sort((a, b) => a - b);
}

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
