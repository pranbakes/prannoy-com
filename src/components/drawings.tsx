import Image from "next/image";
import { localImageSize } from "@/lib/local-image";

type Piece = {
  readonly image: string;
  readonly title: string;
  readonly year: number | null;
  readonly medium: string;
  readonly large: boolean;
  readonly alt: string;
};

/** The drawings wall. Pieces hang whole, never cropped to fit a grid. */
export default async function Drawings({
  pieces,
}: {
  pieces: readonly Piece[];
}) {
  const sized = await Promise.all(
    pieces.map(async (piece) => ({
      ...piece,
      size: (await localImageSize(piece.image)) ?? { width: 800, height: 800 },
    }))
  );
  const large = sized.filter((p) => p.large);
  const rest = sized.filter((p) => !p.large);

  return (
    <section id="drawings" className="bg-glow">
      <div className="mx-auto max-w-[1120px] px-6 pt-12 pb-8 sm:pt-18 sm:pb-19">
        <h2 className="mb-[30px] font-serif text-[clamp(40px,5.4vw,68px)] leading-none tracking-[-0.02em]">
          Drawings
        </h2>
        {/* Phones get two columns under the first piece, which runs across both. */}
        <div className="max-sm:columns-2 max-sm:gap-x-5 sm:flex sm:flex-wrap sm:items-start sm:gap-6">
          {large.length > 0 && (
            <div className="min-w-0 flex-[1_1_260px] max-sm:contents max-sm:[&>:first-child]:[column-span:all]">
              {large.map((piece) => (
                <Hung
                  key={piece.image}
                  piece={piece}
                  sizes="(min-width: 800px) 352px, 100vw"
                />
              ))}
            </div>
          )}
          {rest.length > 0 && (
            <div className="min-w-0 flex-[3_1_420px] max-sm:contents sm:columns-[3_140px] sm:gap-x-6">
              {rest.map((piece) => (
                <Hung
                  key={piece.image}
                  piece={piece}
                  sizes="(min-width: 800px) 220px, 50vw"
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
}: {
  piece: Piece & { size: { width: number; height: number } };
  sizes: string;
}) {
  const titleAndYear = [piece.title, piece.year].filter(Boolean).join(", ");
  return (
    <figure className="break-inside-avoid">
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
