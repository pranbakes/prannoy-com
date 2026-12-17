import Image from "next/image";
import Link from "next/link";
import { CONTACT_MAILTO } from "@/lib/mailto";

const links = [
  { href: "https://www.linkedin.com/in/prannoynambiar", label: "linkedin" },
  { href: "https://twitter.com/prannoy", label: "twitter" },
  { href: "https://github.com/pranbakes", label: "github" },
];

export default function Footer() {
  return (
    <footer className="bg-board text-mundu">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-end justify-between gap-10 px-6 pt-16 pb-14">
        <div className="min-w-0 flex-[1_1_280px]">
          <a
            href={CONTACT_MAILTO}
            className="font-serif text-[clamp(38px,5vw,60px)] leading-[1.3] tracking-[-0.01em] text-glow hover:text-mundu"
          >
            hi@prannoy.com
          </a>
          <ul className="flex flex-wrap gap-x-5 text-[16px] leading-[44px]">
            <li>
              <Link href="/essays#newsletter" className="block hover:text-glow">
                newsletter
              </Link>
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block hover:text-glow">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* Drawn by Prannoy on a brown paper bag, 2024. Signs every page. */}
        <Image
          src="/images/brand/line-face.png"
          alt="Line drawing of a face, by Prannoy Nambiar"
          width={760}
          height={1233}
          sizes="(min-width: 1200px) 290px, 24vw"
          className="h-auto w-[clamp(170px,24vw,290px)] flex-none"
        />
      </div>
    </footer>
  );
}
