import Link from "next/link";
import type { Metadata } from "next";
import SiteChrome from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Not found · Prannoy Nambiar",
};

export default function NotFound() {
  return (
    <SiteChrome>
      <div className="mx-auto max-w-[1120px] px-6 pt-21 pb-24">
        <h1 className="font-serif text-[clamp(44px,6vw,76px)] leading-none tracking-[-0.02em]">
          Nothing here.
        </h1>
        <p className="mt-5 font-serif text-[21px] text-muted">
          Wrong page, or a page that never got written.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block py-2 text-ui text-maroon underline underline-offset-[3px] hover:text-ink"
        >
          Back to the front page
        </Link>
      </div>
    </SiteChrome>
  );
}
