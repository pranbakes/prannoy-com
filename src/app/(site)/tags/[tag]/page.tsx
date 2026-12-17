import Link from "next/link";
import type { Metadata } from "next";
import { reader } from "@/lib/reader";
import { filterByTag } from "@/lib/tags";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  return { title: `Tagged “${tag}”` };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;

  const [essays, poems, projects] = await Promise.all([
    reader.collections.essays.all(),
    reader.collections.poems.all(),
    reader.collections.projects.all(),
  ]);

  const matchingEssays = filterByTag(
    essays.map((e) => ({ ...e, tags: e.entry.tags })),
    tag
  );
  const matchingPoems = filterByTag(
    poems.map((e) => ({ ...e, tags: e.entry.tags })),
    tag
  );
  const matchingProjects = filterByTag(
    projects.map((e) => ({ ...e, tags: e.entry.tags })),
    tag
  );

  const nothingFound =
    matchingEssays.length === 0 &&
    matchingPoems.length === 0 &&
    matchingProjects.length === 0;

  return (
    <div className="mx-auto max-w-[1120px] px-6 pt-16 pb-21">
      <h1 className="font-serif text-[clamp(44px,6vw,76px)] leading-none tracking-[-0.02em]">
        Tagged <span className="text-maroon">{tag}</span>
      </h1>

      {matchingEssays.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[18px] font-semibold">essays</h2>
          <ul className="mt-2 max-w-[760px] divide-y divide-rule">
            {matchingEssays.map(({ slug, entry }) => (
              <li key={slug} className="py-3">
                <Link
                  href={`/essays/${slug}`}
                  className="font-serif text-row hover:text-maroon"
                >
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {matchingPoems.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[18px] font-semibold">poems</h2>
          <ul className="mt-2 max-w-[760px] divide-y divide-rule">
            {matchingPoems.map(({ slug, entry }) => (
              <li key={slug} className="py-3">
                <Link
                  href={`/poems/${slug}`}
                  className="font-serif text-row hover:text-maroon"
                >
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {matchingProjects.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[18px] font-semibold">projects</h2>
          <ul className="mt-2 max-w-[760px] divide-y divide-rule">
            {matchingProjects.map(({ slug, entry }) => (
              <li key={slug} className="py-3">
                <Link
                  href="/#making"
                  className="font-serif text-row hover:text-maroon"
                >
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {nothingFound && (
        <p className="mt-10 text-sm text-muted">Nothing tagged yet.</p>
      )}
    </div>
  );
}
