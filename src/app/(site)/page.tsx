import Image from "next/image";
import Link from "next/link";
import { ChipHeading, chipShapes } from "@/components/chip";
import Room from "@/components/room";
import Shelf from "@/components/shelf";
import Stanza from "@/components/stanza";
import type { PoemStanza } from "@/lib/poem-body";
import { reader } from "@/lib/reader";
import { shortTitle } from "@/lib/room";

export default async function Home() {
  const [home, essays, poems, projects, drawings, shelf] = await Promise.all([
    reader.singletons.home.readOrThrow(),
    reader.collections.essays.all(),
    reader.collections.poems.all(),
    reader.collections.projects.all(),
    reader.singletons.drawings.read(),
    reader.singletons.shelf.read(),
  ]);

  const openingPoem = home.openingPoem
    ? await reader.collections.poems.read(home.openingPoem, {
        resolveLinkedFiles: true,
      })
    : null;
  const stanzas = (openingPoem?.body ?? []) as unknown as PoemStanza[];
  const stanza = stanzas[home.openingStanza - 1] ?? stanzas[0];

  const newestFirst = <T extends { entry: { date: string } }>(items: T[]) =>
    [...items].sort((a, b) => (a.entry.date < b.entry.date ? 1 : -1));
  const featuredEssays = newestFirst(essays).filter((e) => e.entry.featured);
  const otherPoems = newestFirst(poems).filter(
    (p) => p.slug !== home.openingPoem
  );
  const inColumn = (column: "work" | "self") =>
    projects
      .filter(
        ({ entry }) => entry.column === column && entry.status !== "archived"
      )
      .sort((a, b) => (a.entry.order ?? 99) - (b.entry.order ?? 99));

  const pieces = drawings?.items ?? [];

  return (
    <>
      <section className="bg-glow">
        <div className="mx-auto max-w-[1120px] px-6 pt-8 pb-1.5 text-center">
          <h1 className="font-serif text-[clamp(54px,10vw,132px)] leading-[0.98] tracking-[-0.025em]">
            {home.greeting}
          </h1>
          {home.kicker && (
            <p className="mt-3 text-[18px] leading-[1.4] font-medium text-balance sm:mt-5 sm:text-[24px]">
              {home.kicker}
            </p>
          )}
        </div>
        <Room framed={pieces[0]?.image} />
      </section>

      <section className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-[52px] gap-y-7 px-6 pt-13 pb-12 sm:pt-[84px] sm:pb-[76px]">
        {home.portrait && (
          <Image
            src={home.portrait}
            alt="Prannoy Nambiar"
            width={480}
            height={720}
            sizes="(min-width: 1200px) 290px, 24vw"
            className="aspect-[1/1.14] w-[clamp(160px,24vw,290px)] flex-none object-cover object-top"
            style={{ clipPath: chipShapes.portrait }}
          />
        )}
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5 font-serif">
          <p className="text-[23px] leading-[1.5] sm:text-[27px] sm:leading-[1.45]">
            {home.tagline}
          </p>
          {home.statement && (
            <p className="text-[clamp(30px,3.6vw,44px)] leading-[1.15] tracking-[-0.01em] text-balance text-maroon">
              {home.statement}
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-[1120px] gap-x-11 gap-y-11 px-6 pb-14 sm:pb-[84px] md:grid-cols-[1.5fr_1fr_1fr]">
        <section id="essays" className="scroll-mt-8">
          <ChipHeading shape="a" color="var(--color-board)">
            Essays
          </ChipHeading>
          <ul>
            {featuredEssays.map(({ slug, entry }) => (
              <Row
                key={slug}
                href={`/essays/${slug}`}
                title={shortTitle(entry.title)}
                note={entry.date.slice(0, 4)}
                description={entry.dek}
              />
            ))}
            <li className="border-t border-rule">
              <Link
                href="/essays"
                className="block py-2.5 text-[16px] leading-[24px] font-medium text-maroon underline underline-offset-[3px] hover:text-ink"
              >
                All essays
              </Link>
            </li>
          </ul>
        </section>
        <section id="work" className="scroll-mt-8">
          <ChipHeading shape="b" color="var(--color-blue)">
            Work
          </ChipHeading>
          <ul>
            {inColumn("work").map(({ slug, entry }) => (
              <Row
                key={slug}
                href={entry.url}
                title={entry.title}
                note={entry.note}
                description={entry.description}
              />
            ))}
          </ul>
        </section>
        <section id="play" className="scroll-mt-8">
          <ChipHeading shape="c" color="var(--color-pop)">
            Play
          </ChipHeading>
          <ul>
            {inColumn("self").map(({ slug, entry }) => (
              <Row
                key={slug}
                href={entry.url}
                title={entry.title}
                note={entry.note}
                description={entry.description}
              />
            ))}
          </ul>
        </section>
      </div>

      <section id="poems" className="bg-maroon text-mundu">
        <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-9 px-6 py-12 sm:gap-12 sm:py-19">
          {openingPoem && stanza && (
            <div className="max-w-[690px] flex-[1_1_320px] font-serif">
              <h2 className="mb-4 font-sans text-[20px] font-semibold">
                From my poem “{openingPoem.title}”
              </h2>
              <blockquote>
                <Stanza
                  stanza={stanza}
                  className="text-[20px] leading-[1.6] sm:text-poem-body"
                />
              </blockquote>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-4 font-sans text-ui">
                <Link
                  href={`/poems/${home.openingPoem}`}
                  className="py-2 font-medium text-glow underline underline-offset-[5px] hover:text-mundu"
                >
                  Read the full poem
                </Link>
                {openingPoem.provenance.journal && (
                  <span className="text-label text-maroon-muted">
                    {[
                      openingPoem.provenance.journal,
                      openingPoem.provenance.year,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                )}
              </p>
            </div>
          )}
          <div className="min-w-0 flex-[0_1_320px]">
            <h2 className="mb-3 text-[20px] font-semibold">More poems</h2>
            <ul>
              {otherPoems.map(({ slug, entry }) => (
                <li key={slug} className="border-t border-maroon-rule">
                  <Link
                    href={`/poems/${slug}`}
                    className="group block py-3 font-serif text-[20px] leading-[1.35]"
                  >
                    <span className="group-hover:text-glow">{entry.title}</span>
                    {entry.provenance.journal && (
                      <span className="block font-sans text-label leading-[1.7] text-maroon-muted">
                        {[entry.provenance.journal, entry.provenance.year]
                          .filter(Boolean)
                          .join(", ")}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div id="objects">
        {shelf && <Shelf shelf={shelf} />}
        {pieces.length > 0 && (
          <section id="drawings" className="bg-glow">
            <div className="mx-auto flex max-w-[1120px] flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-6 py-10 sm:py-14">
              <h2 className="font-serif text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.02em]">
                Drawings
              </h2>
              <Link
                href="/drawings"
                className="py-2 text-[16px] font-medium underline underline-offset-[3px] hover:text-maroon"
              >
                See all {pieces.length}, {yearsOf(pieces)}
              </Link>
            </div>
          </section>
        )}
      </div>
    </>
  );
}

function yearsOf(pieces: readonly { year: number | null }[]) {
  const years = pieces.map((p) => p.year).filter((y): y is number => y !== null);
  if (years.length === 0) return "";
  const [first, last] = [Math.min(...years), Math.max(...years)];
  return first === last ? `${first}` : `${first} to ${last}`;
}

function Row({
  href,
  title,
  note,
  description,
}: {
  href?: string;
  title: string;
  note?: string;
  description?: string;
}) {
  const body = (
    <>
      <span className="block font-serif text-row leading-[1.25] font-medium group-hover:text-maroon">
        {title}
      </span>
      {note && (
        <span className="block text-label leading-[1.6] text-muted">
          {note}
        </span>
      )}
      {description && (
        <span className="block font-serif text-[17px] leading-[1.4] text-muted">
          {description}
        </span>
      )}
    </>
  );
  const className = "group block py-[11px]";

  return (
    <li className="border-t border-rule">
      {!href ? (
        <div className="py-[11px]">{body}</div>
      ) : href.startsWith("/") ? (
        <Link href={href} className={className}>
          {body}
        </Link>
      ) : (
        <a href={href} className={className}>
          {body}
        </a>
      )}
    </li>
  );
}
