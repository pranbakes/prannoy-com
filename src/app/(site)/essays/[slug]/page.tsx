import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DocumentRenderer } from "@keystatic/core/renderer";
import { reader } from "@/lib/reader";
import { resolveAnnotations, type Annotation } from "@/lib/annotations";
import {
  blockHasAnchor,
  isQuotation,
  nextEssay,
  readingMinutes,
  splitSubtitle,
  type DocNode,
} from "@/lib/essay-body";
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
  // The font files stop at 500, so anything bolder is faked by the browser.
  "[&_strong]:font-medium",
  "[&_hr]:my-[2em] [&_hr]:border-rule",
  "[&_img]:my-[1.4em] [&_img]:h-auto [&_img]:w-full",
  // Tables use the sans face at a smaller size so three columns fit the text width.
  "[&_table]:mb-[1.1em] [&_table]:w-full [&_table]:border-collapse [&_table]:font-sans [&_table]:text-[15px] [&_table]:leading-[1.45]",
  "[&_th]:border-b [&_th]:border-rule [&_th]:py-2 [&_th]:pr-3 [&_th]:text-left [&_th]:align-bottom [&_th]:font-medium [&_th]:text-muted",
  "[&_td]:border-b [&_td]:border-rule [&_td]:py-3 [&_td]:pr-3 [&_td]:align-top [&_td_p]:mb-0",
  "[&_td:first-child]:font-medium",
  "[&_a]:text-maroon [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-ink",
].join(" ");

export default async function EssayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [entry, essays] = await Promise.all([
    reader.collections.essays.read(slug, { resolveLinkedFiles: true }),
    reader.collections.essays.all(),
  ]);
  if (!entry) notFound();

  const annotations = resolveAnnotations(entry.annotations);
  const notes = annotations.filter((a) => a.type === "note");
  const seeAlso = annotations.filter((a) => a.type === "see-also");
  const { subtitle, rest: body } = splitSubtitle(
    entry.body as unknown as DocNode[]
  );
  const next = nextEssay(essays, slug);
  // Margin notes need a second column; without any, the text sits centered.
  const width = annotations.length > 0 ? "max-w-[840px]" : "max-w-[628px]";

  return (
    <article className={`mx-auto ${width} px-6 pt-16 pb-21`}>
      <header className="max-w-[580px]">
        <h1 className="font-serif text-[clamp(36px,5vw,54px)] leading-[1.06] font-medium tracking-[-0.015em]">
          {entry.title}
        </h1>
        {subtitle && (
          <p className="mt-4 font-serif text-[23px] leading-[1.35] text-balance text-muted italic">
            {subtitle}
          </p>
        )}
        <p className="mt-4 text-[16px] text-muted">
          {monthAndYear(entry.date)}, {readingMinutes(body)} min read
        </p>
      </header>

      <div className="mt-10">
        {body.map((block, i) => {
          const blockNotes = notes.filter((note) =>
            blockHasAnchor(block, note.anchorId)
          );
          return (
            <BodyRow
              key={i}
              notes={blockNotes}
              wide={annotations.length > 0}
              quotation={isQuotation(block)}
            >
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

      <footer className="mt-13 max-w-[580px] border-t border-rule pt-6">
        <p className="font-serif text-essay-body leading-[1.5]">
          I write The Full Loop, one email a month on whether learning products
          work.{" "}
          <a
            href="#newsletter"
            className="text-maroon underline underline-offset-[3px] hover:text-ink"
          >
            Subscribe
          </a>
          .
        </p>
        {next && (
          <Link href={`/essays/${next.slug}`} className="group mt-8 block">
            <span className="block text-[16px] text-muted">Next essay</span>
            <span className="mt-1 block font-serif text-[26px] leading-[1.2] font-medium group-hover:text-maroon">
              {next.entry.title}
            </span>
          </Link>
        )}
        <Link
          href="/essays"
          className="mt-4 inline-block py-2 text-[16px] text-maroon underline underline-offset-[3px] hover:text-ink"
        >
          All essays
        </Link>
      </footer>
    </article>
  );
}

function BodyRow({
  children,
  notes,
  seeAlso,
  wide,
  quotation,
}: {
  children: React.ReactNode;
  notes: Annotation[];
  seeAlso?: boolean;
  wide?: boolean;
  quotation?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-2 ${wide ? "md:grid-cols-[minmax(0,580px)_180px] md:gap-8" : ""}`}
    >
      <div
        className={`${bodyProseClasses}${
          quotation
            ? " [&_blockquote]:border-l-2 [&_blockquote]:border-maroon [&_blockquote]:pl-5"
            : ""
        }`}
      >
        {children}
      </div>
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
