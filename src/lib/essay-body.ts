export type DocNode = {
  type?: string;
  href?: string;
  text?: string;
  italic?: boolean;
  children?: DocNode[];
};

export function blockHasAnchor(node: DocNode, anchorId: string): boolean {
  if (node.type === "link" && node.href === `#${anchorId}`) return true;
  if (node.children) {
    return node.children.some((child) => blockHasAnchor(child, anchorId));
  }
  return false;
}

/** The visible words in a node, with a space between blocks. */
export function plainText(node: DocNode): string {
  if (typeof node.text === "string") return node.text;
  const children = node.children ?? [];
  const holdsBlocks = children.some(
    (child) => child.type !== undefined && child.type !== "link"
  );
  return children.map(plainText).join(holdsBlocks ? " " : "");
}

/**
 * An essay can open with one italic line and a divider. That line is its
 * subtitle, so the page sets it under the title and drops the divider.
 */
export function splitSubtitle(body: DocNode[]): {
  subtitle: string | null;
  rest: DocNode[];
} {
  const [first, second, ...rest] = body;
  const words = (first?.children ?? []).filter((child) => child.text !== "");
  const isSubtitle =
    first?.type === "paragraph" &&
    second?.type === "divider" &&
    words.length > 0 &&
    words.every((child) => child.italic === true);
  return isSubtitle
    ? { subtitle: plainText(first), rest }
    : { subtitle: null, rest: body };
}

/** Someone's words, in quotation marks, as opposed to a line pulled from the essay. */
export function isQuotation(block: DocNode): boolean {
  return block.type === "blockquote" && /[“"]/.test(plainText(block));
}

/** Whole minutes at 230 words a minute, never less than one. */
export function readingMinutes(body: DocNode[]): number {
  const words = body
    .map(plainText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** The next older essay. The oldest one leads back to the newest. */
export function nextEssay<T extends { slug: string; entry: { date: string } }>(
  essays: readonly T[],
  slug: string
): T | null {
  if (essays.length < 2) return null;
  const sorted = [...essays].sort((a, b) =>
    a.entry.date < b.entry.date ? 1 : -1
  );
  const at = sorted.findIndex((essay) => essay.slug === slug);
  return at === -1 ? null : sorted[(at + 1) % sorted.length];
}
