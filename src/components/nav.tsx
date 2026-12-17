import Link from "next/link";

const links = [
  { href: "/poems", label: "poems" },
  { href: "/essays", label: "essays" },
  // From the receipt poem: "Close the box with me inside all these objects".
  { href: "/#objects", label: "objects" },
];

export default function Nav() {
  return (
    <header className="bg-glow">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-3 px-6 py-3.5 text-ui leading-[44px] font-medium"
      >
        <Link href="/" className="font-semibold hover:text-maroon">
          Prannoy Nambiar
        </Link>
        <ul className="flex gap-[18px]">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block hover:text-maroon">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
