import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT_MAILTO } from "@/lib/mailto";
import { reader } from "@/lib/reader";

export const metadata: Metadata = {
  title: "Poems",
};

export default async function PoemsIndex() {
  const [all, about, home] = await Promise.all([
    reader.collections.poems.all(),
    reader.singletons.about.read(),
    reader.singletons.home.read(),
  ]);
  const poems = all.sort((a, b) => (a.entry.date < b.entry.date ? 1 : -1));

  return (
    <div className="poem-room bg-maroon text-mundu">
      <div className="mx-auto max-w-[1120px] px-6 pt-16 pb-21">
        <h1 className="font-serif text-[clamp(44px,6vw,76px)] leading-none tracking-[-0.02em]">
          Poems
        </h1>
        <ul className="mt-11 max-w-[760px]">
          {poems.map(({ slug, entry }) => (
            <li key={slug} className="border-t border-maroon-rule">
              <Link href={`/poems/${slug}`} className="group block py-5">
                <span className="block font-serif text-[26px] leading-[1.2] group-hover:text-glow">
                  {entry.title}
                </span>
                <span className="mt-1 block text-[16px] text-maroon-muted">
                  {[
                    entry.provenance.journal,
                    entry.provenance.year || entry.date.slice(0, 4),
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </Link>
            </li>
          ))}
          {poems.length === 0 && (
            <li className="border-t border-maroon-rule py-5 text-maroon-muted">
              No poems yet.
            </li>
          )}
        </ul>
        <p className="mt-9 text-[16px] text-maroon-muted">
          Unrevised ones live at{" "}
          <a
            href="https://www.instagram.com/poetryonreceipts/"
            className="text-glow underline underline-offset-[3px] hover:text-mundu"
          >
            Poetry on Receipts
          </a>
          .
        </p>

        {about?.forEditors && (
          <section
            id="bio"
            className="mt-16 max-w-[640px] scroll-mt-8 border-t border-maroon-rule pt-5"
          >
            <h2 className="text-[18px] font-semibold">For editors</h2>
            <p className="mt-2 font-serif text-[19px] leading-[1.5] whitespace-pre-line text-maroon-muted">
              {about.forEditors}
            </p>
            {home?.portrait && (
              <p className="mt-4 text-[16px] leading-[1.6] text-maroon-muted">
                <a
                  href={home.portrait}
                  download="prannoy-nambiar.png"
                  className="text-glow underline underline-offset-[3px] hover:text-mundu"
                >
                  Download a portrait for the web
                </a>
                . For print, email{" "}
                <a
                  href={CONTACT_MAILTO}
                  className="text-glow underline underline-offset-[3px] hover:text-mundu"
                >
                  hi@prannoy.com
                </a>
                .
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
