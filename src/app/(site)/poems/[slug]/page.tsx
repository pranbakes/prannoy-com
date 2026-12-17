import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Stanza from "@/components/stanza";
import type { PoemStanza } from "@/lib/poem-body";
import { reader } from "@/lib/reader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await reader.collections.poems.read(slug);
  if (!entry) return {};
  return { title: entry.title };
}

export default async function PoemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await reader.collections.poems.read(slug, {
    resolveLinkedFiles: true,
  });
  if (!entry) notFound();

  const stanzas = entry.body as unknown as PoemStanza[];
  const { journal, year, url } = entry.provenance;

  return (
    <article className="poem-room bg-maroon text-mundu">
      <div className="mx-auto max-w-[760px] px-6 pt-16 pb-21">
        <h1 className="font-serif text-[clamp(36px,5vw,54px)] leading-[1.06] tracking-[-0.015em]">
          {entry.title}
        </h1>

        <div className="mt-11 flex flex-col gap-[1.6em] font-serif text-[20px] leading-[1.6] sm:text-poem-body">
          {stanzas.map((stanza, i) => (
            <Stanza key={i} stanza={stanza} />
          ))}
        </div>

        <p className="mt-13 border-t border-maroon-rule pt-4 text-[16px] leading-[1.6] text-maroon-muted">
          {journal ? (
            <>
              First published in{" "}
              {url ? (
                <a
                  href={url}
                  className="text-glow underline underline-offset-[3px] hover:text-mundu"
                >
                  {journal}
                </a>
              ) : (
                journal
              )}
              {year && `, ${year}`}
            </>
          ) : (
            entry.date.slice(0, 4)
          )}
        </p>
        <Link
          href="/poems"
          className="mt-4 inline-block py-2 text-[16px] text-glow underline underline-offset-[3px] hover:text-mundu"
        >
          More poems
        </Link>
      </div>
    </article>
  );
}
