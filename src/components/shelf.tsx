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
                  Written on the back of a receipt
                  {receipt.place && `, ${receipt.place}`}. More at{" "}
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
                <h2 className="flex flex-col gap-[0.28em] font-serif text-[clamp(32px,4.3vw,55px)] leading-[1.1] tracking-[-0.015em] text-wrap text-maroon">
                  {receipt.quote.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              )}
              {nowReading.title && (
                <div>
                  <p className="mb-3.5 text-[18px] leading-tight font-semibold">
                    Now, {monthAndYear(shelf.asOf)}
                  </p>
                  <div className="flex items-center gap-5 sm:gap-6">
                    <div
                      className="flex aspect-square w-[clamp(150px,21vw,250px)] flex-none items-center justify-center bg-board text-center font-serif text-[clamp(23px,2.9vw,35px)] leading-[1.02] tracking-[-0.01em] text-glow"
                      style={{ clipPath: chipShapes.book }}
                    >
                      <span className="block w-[72%]">{nowReading.title}</span>
                    </div>
                    <p className="min-w-0 flex-[1_1_130px] text-[16px] leading-[1.45] text-muted">
                      <span className="block font-semibold text-ink">
                        Now reading
                      </span>
                      by {nowReading.author}
                    </p>
                  </div>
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
            items={shelf.books.map((b) => ({ name: b.title, aside: b.author }))}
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
            Music I love
          </ChipHeading>
          <ShelfList
            noun="artists"
            items={shelf.music.map((name) => ({ name }))}
          />
        </section>
      </div>
    </>
  );
}
