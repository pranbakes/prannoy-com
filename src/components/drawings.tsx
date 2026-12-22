import Image from "next/image";
import { localImageSize } from "@/lib/local-image";
import { newestFirst } from "@/lib/room";

type Piece = {
  readonly image: string;
  readonly title: string;
  readonly year: number | null;
  readonly medium: string;
  readonly large: boolean;
  readonly alt: string;
};

/**
 * The drawings page, newest first. Pieces hang whole, never cropped to fit
 * a grid. Within a year, the order in /admin holds.
 */
export default async function Drawings({
  pieces,
  headingLevel: Heading = "h2",
}: {
  pieces: readonly Piece[];
  headingLevel?: "h1" | "h2";
}) {
  const sized = await Promise.all(
    pieces.map(async (piece) => ({
      ...piece,
      size: (await localImageSize(piece.image)) ?? { width: 800, height: 800 },
    }))
  );
  const sorted = newestFirst(sized);
  const large = sorted.filter((p) => p.large);
  // Phones: the newest large piece runs across both columns, then every
  // other piece follows in date order, large or not. Wider screens stack
  // the large pieces in a column of their own.
  const hero = large[0];
  const flow = sorted.filter((p) => p !== hero);
  const hasSmall = flow.some((p) => !p.large);

  return (
    <section id="drawings" className="bg-glow">
      <div className="mx-auto max-w-[1120px] px-6 pt-12 pb-8 sm:pt-18 sm:pb-19">
        <Heading className="mb-[30px] font-serif text-[clamp(40px,5.4vw,68px)] leading-none tracking-[-0.02em]">
          Drawings
        </Heading>
        {/* Phones get two columns under the first piece, which runs across both. */}
        <div className="max-sm:columns-2 max-sm:gap-x-5 sm:flex sm:flex-wrap sm:items-start sm:gap-6">
          {large.length > 0 && (
            <div className="min-w-0 flex-[1_1_260px] max-sm:contents max-sm:[&>:first-child]:[column-span:all]">
              {large.map((piece) => (
                <Hung
                  key={piece.image}
                  piece={piece}
                  sizes="(min-width: 800px) 352px, 100vw"
                  className={piece === hero ? undefined : "max-sm:hidden"}
                />
              ))}
            </div>
          )}
          {flow.length > 0 && (
            <div
              className={`min-w-0 flex-[3_1_420px] max-sm:contents sm:columns-[3_140px] sm:gap-x-6${hasSmall ? "" : " sm:hidden"}`}
            >
              {flow.map((piece) => (
                <Hung
                  key={piece.image}
                  piece={piece}
                  sizes="(min-width: 800px) 220px, 50vw"
                  className={piece.large ? "sm:hidden" : undefined}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Hung({
  piece,
  sizes,
  className,
}: {
  piece: Piece & { size: { width: number; height: number } };
  sizes: string;
  className?: string;
}) {
  const titleAndYear = [piece.title, piece.year].filter(Boolean).join(", ");
  return (
    <figure className={className ? `break-inside-avoid ${className}` : "break-inside-avoid"}>
      <Image
        src={piece.image}
        alt={piece.alt}
        width={piece.size.width}
        height={piece.size.height}
        sizes={sizes}
        className="h-auto w-full shadow-[0_2px_10px_rgb(42_21_18/0.28)]"
      />
      <figcaption className="pt-2 pb-[18px] text-label sm:pb-[22px] leading-[1.4]">
        {[titleAndYear, piece.medium].filter(Boolean).join(". ")}
      </figcaption>
    </figure>
  );
}
