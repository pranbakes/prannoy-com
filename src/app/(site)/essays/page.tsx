import Link from "next/link";
import type { Metadata } from "next";
import NewsletterSignup from "@/components/newsletter-signup";
import { reader } from "@/lib/reader";

export const metadata: Metadata = {
  title: "Essays",
};

export default async function EssaysIndex() {
  const essays = (await reader.collections.essays.all()).sort((a, b) =>
    a.entry.date < b.entry.date ? 1 : -1
  );

  return (
    <div className="mx-auto max-w-[1120px] px-6 pt-16 pb-21">
      <h1 className="font-serif text-[clamp(44px,6vw,76px)] leading-none tracking-[-0.02em]">
        Essays
      </h1>
      <ul className="mt-11 max-w-[760px]">
        {essays.map(({ slug, entry }) => (
          <li key={slug} className="border-t border-rule">
            <Link
              href={`/essays/${slug}`}
              className="group flex items-baseline justify-between gap-6 py-5"
            >
              <span>
                <span className="block font-serif text-[26px] leading-[1.2] font-medium group-hover:text-maroon">
                  {entry.title}
                </span>
                <span className="mt-1 block font-serif text-[19px] leading-[1.4] text-muted">
                  {entry.dek}
                </span>
              </span>
              <span className="text-label text-muted">
                {entry.date.slice(0, 4)}
              </span>
            </Link>
          </li>
        ))}
        {essays.length === 0 && (
          <li className="border-t border-rule py-5 text-muted">
            No essays yet.
          </li>
        )}
      </ul>
      <div id="newsletter" className="mt-16 max-w-[760px] scroll-mt-8">
        <NewsletterSignup />
      </div>
    </div>
  );
}
