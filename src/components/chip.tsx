import type { ReactNode } from "react";

/** Irregular polygons, like the pieces set into a terrazzo floor. */
export const chipShapes = {
  portrait:
    "polygon(16% 3%, 74% 0%, 100% 30%, 92% 82%, 52% 100%, 6% 88%, 0% 38%)",
  book: "polygon(8% 10%, 60% 0%, 100% 24%, 90% 84%, 38% 100%, 0% 66%)",
} as const;

const markers = {
  a: "M3 8L14 1L25 9L21 22L7 25z",
  b: "M2 5L17 2L25 14L15 25L3 19z",
  c: "M6 2L22 5L24 18L11 25L1 14z",
} as const;

/** A list heading with a small colored chip beside it. */
export function ChipHeading({
  shape,
  color,
  children,
}: {
  shape: keyof typeof markers;
  color: string;
  children: ReactNode;
}) {
  return (
    <h2 className="mb-3.5 flex items-center gap-3 text-[20px] leading-tight font-semibold">
      <svg aria-hidden="true" viewBox="0 0 26 26" className="size-[26px]">
        <path d={markers[shape]} fill={color} />
      </svg>
      {children}
    </h2>
  );
}
