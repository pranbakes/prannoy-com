import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DocumentRenderer } from "@keystatic/core/renderer";
import { reader } from "@/lib/reader";
import { resolveAnnotations, type Annotation } from "@/lib/annotations";
import { blockHasAnchor, type DocNode } from "@/lib/essay-body";
import { monthAndYear } from "@/lib/room";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await reader.collections.essays.read(slug);
  if (!entry) return {};
  // Next replaces the layout's openGraph and twitter objects whole, so a
  // shared essay needs its own or it previews as the homepage.
  const share = { title: entry.title, description: entry.dek };
  return {
    ...share,
    openGraph: {
      ...share,
      url: `/essays/${slug}`,
      siteName: "Prannoy Nambiar",
      type: "article",
      publishedTime: entry.date,
      authors: ["Prannoy Nambiar"],
    },
    twitter: { card: "summary_large_image", ...share },
  };
}

// Each block of the body renders in its own row (so margin notes can sit
// beside it), which is why spacing lives on the elements themselves.
const bodyProseClasses = [
  "min-w-0 font-serif text-essay-body leading-[1.65]",
  "[&_p]:mb-[1.1em]",
  "[&_h2]:mt-[1.6em] [&_h2]:mb-[0.5em] [&_h2]:text-[30px] [&_h2]:leading-[1.2] [&_h2]:font-medium",
  "[&_h3]:mt-[1.4em] [&_h3]:mb-[0.4em] [&_h3]:text-[24px] [&_h3]:leading-[1.25] [&_h3]:font-medium",
  "[&_ul]:mb-[1.1em] [&_ul]:list-disc [&_ul]:pl-[1.3em] [&_ol]:mb-[1.1em] [&_ol]:list-decimal [&_ol]:pl-[1.3em] [&_li]:mb-[0.4em]",
  "[&_blockquote]:my-[1.4em] [&_blockquote]:text-[23px] [&_blockquote]:leading-[1.45] [&_blockquote]:text-maroon [&_blockquote_p]:mb-0",
  "[&_hr]:my-[2em] [&_hr]:border-rule",
  "[&_a]:text-maroon [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-ink",
].join(" ");

export default async function EssayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await reader.collections.essays.read(slug, {
    resolveLinkedFiles: true,
  });
  if (!entry) notFound();

  const annotations = resolveAnnotations(entry.annotations);
  const notes = annotations.filter((a) => a.type === "note");
  const seeAlso = annotations.filter((a) => a.type === "see-also");
  const body = entry.body as unknown as DocNode[];
  // Margin notes need a second column; without any, the text sits centered.
  const width = annotations.length > 0 ? "max-w-[900px]" : "max-w-[688px]";

  return (
    <article className={`mx-auto ${width} px-6 pt-16 pb-21`}>
      <header className="max-w-[640px]">
        <h1 className="font-serif text-[clamp(36px,5vw,54px)] leading-[1.06] font-medium tracking-[-0.015em]">
          {entry.title}
        </h1>
        <p className="mt-4 text-[16px] text-muted">
          {monthAndYear(entry.date)}
        </p>
      </header>

      <div className="mt-10">
        {body.map((block, i) => {
          const blockNotes = notes.filter((note) =>
            blockHasAnchor(block, note.anchorId)
          );
          return (
            <BodyRow key={i} notes={blockNotes} wide={annotations.length > 0}>
              <DocumentRenderer document={[block] as never} />
            </BodyRow>
          );
        })}

        {seeAlso.length > 0 && (
          <BodyRow notes={seeAlso} seeAlso wide>
            <></>
          </BodyRow>
        )}
      </div>
    </article>
  );
}

function BodyRow({
  children,
  notes,
  seeAlso,
  wide,
}: {
  children: React.ReactNode;
  notes: Annotation[];
  seeAlso?: boolean;
  wide?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-2 ${wide ? "md:grid-cols-[minmax(0,640px)_180px] md:gap-8" : ""}`}
    >
      <div className={bodyProseClasses}>{children}</div>
      {notes.length > 0 && (
        <aside className="space-y-2 text-label leading-[1.5] text-muted md:border-l md:border-rule md:pl-4">
          {notes.map((note, i) => (
            <p key={i} data-anchor={note.anchorId}>
              {seeAlso ? `see also: ${note.text}` : note.text}
            </p>
          ))}
        </aside>
      )}
    </div>
  );
}
