import Image from "next/image";
import { ChipHeading, chipShapes } from "@/components/chip";
import ShelfList from "@/components/shelf-list";
import { localImageSize } from "@/lib/local-image";
import type { reader } from "@/lib/reader";
import { monthAndYear } from "@/lib/room";

type ShelfContent = NonNullable<
  Awaited<ReturnType<typeof reader.singletons.shelf.read>>
>;

/** The receipt poem, what Prannoy is reading now, and the three lists. */
export default async function Shelf({ shelf }: { shelf: ShelfContent }) {
  const { receipt, nowReading } = shelf;
  const receiptSize = receipt.image
    ? await localImageSize(receipt.image)
    : null;

  return (
    <>
      <section className="terrazzo py-8 sm:py-16">
        <div className="mx-auto max-w-[1120px] sm:px-6">
          <div className="flex flex-wrap gap-8 bg-mundu sm:gap-11 p-[clamp(24px,4vw,52px)]">
            {receipt.image && (
              <figure className="min-w-0 flex-[1_1_280px] max-sm:max-w-[290px] sm:max-w-[370px]">
                <Image
                  src={receipt.image}
                  alt={`Handwritten poem on the back of a receipt: ${receipt.transcript}`}
                  width={receiptSize?.width ?? 900}
                  height={receiptSize?.height ?? 1578}
                  sizes="(min-width: 800px) 370px, 100vw"
                  className="h-auto w-full"
                />
                <figcaption className="pt-2.5 text-[15px] leading-[1.45] text-muted">
                  {receipt.place && `${receipt.place}. `}More at{" "}
                  <a
                    href="https://www.instagram.com/poetryonreceipts/"
                    className="text-maroon underline underline-offset-2 hover:text-ink"
                  >
                    Poetry on Receipts
                  </a>
                  .
                </figcaption>
              </figure>
            )}
            <div className="flex min-w-0 flex-[1.5_1_300px] flex-col justify-between gap-9">
              {receipt.quote && (
                <figure>
                  {/* The quote marks sit outside his lines, which stay as written. */}
                  <blockquote className="flex flex-col gap-[0.28em] font-serif text-[clamp(32px,4.3vw,55px)] leading-[1.1] tracking-[-0.015em] text-wrap text-maroon">
                    {receipt.quote.split("\n").map((line, i, lines) => (
                      <span key={line} className="pl-[0.42em]">
                        {i === 0 && <span className="-ml-[0.42em]">“</span>}
                        {line}
                        {i === lines.length - 1 && "”"}
                      </span>
                    ))}
                  </blockquote>
                  <figcaption className="mt-5 text-ui leading-[1.4]">
                    From the poem I wrote on this receipt.
                  </figcaption>
                </figure>
              )}
              {nowReading.title && (
                <div>
                  <h2 className="mb-3.5 text-[18px] leading-tight font-semibold">
                    Now reading ({monthAndYear(shelf.asOf)}):
                  </h2>
                  <BookChip {...nowReading} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1120px] gap-x-11 gap-y-10 px-6 pt-13 pb-14 md:grid-cols-3 md:pt-19 md:pb-[84px]">
        <section id="books" className="scroll-mt-8">
          <ChipHeading shape="a" color="var(--color-glow)">
            Books I love
          </ChipHeading>
          <ShelfList
            noun="books"
            items={shelf.books.map((b) => ({
              name: b.title,
              aside: b.author,
              href: b.url,
            }))}
          />
        </section>
        <section id="mentors" className="scroll-mt-8">
          <ChipHeading shape="b" color="var(--color-pop)">
            Creative mentors
          </ChipHeading>
          <ShelfList
            noun="mentors"
            items={shelf.mentors.map((m) => ({ name: m.name, aside: m.role }))}
          />
        </section>
        <section id="music" className="scroll-mt-8">
          <ChipHeading shape="c" color="var(--color-strat)">
            Now playing
          </ChipHeading>
          {shelf.playlist.label && (
            <p className="mb-3 text-label leading-[1.5] text-muted">
              {shelf.playlist.label}
            </p>
          )}
          <Playlist url={shelf.playlist.url} label={shelf.playlist.label} />
        </section>
      </div>
    </>
  );
}

/** The current book: title and author together on one terrazzo chip. */
function BookChip({
  title,
  author,
  url,
}: {
  title: string;
  author: string;
  url: string | null;
}) {
  const chip = (
    <span
      className="flex aspect-square w-[clamp(230px,23vw,280px)] flex-col items-center justify-center gap-2.5 bg-board px-[15%] text-center"
      style={{ clipPath: chipShapes.book }}
    >
      <cite
        className={`font-serif text-[clamp(30px,3vw,37px)] leading-[1.04] tracking-[-0.01em] text-glow not-italic ${
          url
            ? "underline decoration-glow/50 decoration-1 underline-offset-[5px] group-hover:text-mundu group-hover:decoration-mundu"
            : ""
        }`}
      >
        {title}
      </cite>
      {author && (
        <span className="text-[16px] leading-[1.3] text-mundu">
          by {author}
        </span>
      )}
    </span>
  );

  return url ? (
    <a href={url} className="group block w-fit">
      {chip}
    </a>
  ) : (
    chip
  );
}

/**
 * Spotify's own player, so the songs play right here. Signed-out visitors
 * hear previews. Anything that isn't a Spotify playlist becomes a link.
 */
function Playlist({ url, label }: { url: string | null; label: string }) {
  if (!url) return null;
  const id = /open\.spotify\.com\/playlist\/([A-Za-z0-9]+)/.exec(url)?.[1];
  if (!id) {
    return (
      <a
        href={url}
        className="text-[16px] font-medium text-maroon underline underline-offset-[3px] hover:text-ink"
      >
        Listen to the playlist
      </a>
    );
  }
  return (
    <iframe
      title={`Spotify playlist${label ? `, ${label}` : ""}`}
      src={`https://open.spotify.com/embed/playlist/${id}?utm_source=generator`}
      width="100%"
      height="380"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      className="block rounded-xl border-0"
    />
  );
}
