import { getImageProps } from "next/image";

/**
 * The room from "The Rocking Chair": the chair, its maroon cushion and a
 * white mundu over the back, on a terrazzo floor. Each object is a link.
 * Left of the chair, a side table holds the essays and the side projects.
 * Right of it, the guitar leans on the wall under a floating shelf that
 * holds the books and the framed drawing.
 *
 * There are two arrangements of the same objects. The wide one is a
 * 1600 x 440 drawing that crops from the sides on narrow screens; the
 * compact one is 560 x 520, taller and tighter, and shows everything on a
 * phone with nothing cropped.
 */
export default function Room({ framed }: { framed?: string | null }) {
  const frameSrc = framed
    ? getImageProps({ src: framed, alt: "", width: 256, height: 256 }).props.src
    : null;
  const label =
    "A room with a rocking chair on a terrazzo floor. Each object links to part of the site.";

  return (
    <div className="relative h-[93vw] overflow-hidden min-[520px]:h-[clamp(270px,34.4vw,600px)]">
      <div className="terrazzo absolute inset-x-0 bottom-0 h-[21%] bg-[size:400px_250px]" />
      <svg
        viewBox="0 0 560 520"
        preserveAspectRatio="xMidYMax slice"
        role="group"
        aria-label={label}
        className="absolute inset-0 size-full min-[520px]:hidden"
      >
        <Scene frameSrc={frameSrc} k={1.25} layout={COMPACT} />
      </svg>
      <svg
        viewBox="0 0 1600 440"
        preserveAspectRatio="xMidYMax slice"
        role="group"
        aria-label={label}
        className="absolute inset-0 hidden size-full min-[520px]:block"
      >
        <g transform="translate(-150 0)">
          <Scene frameSrc={frameSrc} k={1} layout={WIDE} />
        </g>
      </svg>
    </div>
  );
}

const WIDE = {
  shelf: "translate(1268 264)",
  guitar: "translate(1098 394) rotate(5) scale(0.8)",
  table: "translate(590 396) scale(1.1)",
  chair: "translate(676 404)",
};

const COMPACT = {
  shelf: "translate(385 168) scale(0.85)",
  guitar: "translate(484 457) rotate(5) scale(0.68)",
  table: "translate(76 459) scale(0.95)",
  chair: "translate(168 467) scale(0.72)",
};

function Scene({
  frameSrc,
  k,
  layout,
}: {
  frameSrc: string | null;
  k: number;
  layout: typeof WIDE;
}) {
  return (
    <>
      <g transform={layout.shelf}>
        <FloatingShelf frameSrc={frameSrc} k={k} />
      </g>
      <g transform={layout.guitar}>
        <a href="#music" aria-label="Music">
          <Guitar />
          <Label x={-2} y={-358} size={26 * k}>
            music
          </Label>
        </a>
      </g>
      <g transform={layout.table}>
        <SideTable />
        <circle cx="46" cy="-152" r="38" fill="#FFF3B0" opacity="0.5" />
        <g transform="translate(-64 -121) scale(0.78)">
          <a href="#essays" aria-label="Essays">
            <Newspaper />
          </a>
        </g>
        <g transform="translate(46 -96)">
          <a href="#play" aria-label="Side projects">
            <Lamp />
            <Label x={-10} y={-102} size={14 * k}>
              side projects
            </Label>
          </a>
        </g>
      </g>
      <g transform={layout.chair}>
        <g className="rock">
          <a href="#poems" aria-label="Poems">
            <Chair />
            <Label x={232} y={-310} size={22 * k}>
              poems
            </Label>
          </a>
        </g>
      </g>
    </>
  );
}

function Label({
  x,
  y,
  size = 19,
  fill = "var(--color-ink)",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fill={fill}
      className="font-sans font-semibold"
    >
      {children}
    </text>
  );
}

export function Chair() {
  return (
    <>
      <path
        d="M76 -44Q186 -8 306 -54"
        stroke="#472A18"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M136 -34L142 -120"
        stroke="#472A18"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M240 -34L230 -118"
        stroke="#472A18"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M244 -186L130 -180"
        stroke="#472A18"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M140 -180L142 -124"
        stroke="#472A18"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M171 -97L209 -267"
        stroke="var(--color-walnut)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M182 -101L220 -271"
        stroke="var(--color-walnut)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M195 -106L233 -276"
        stroke="var(--color-walnut)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M208 -111L246 -281"
        stroke="var(--color-walnut)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M219 -115L257 -285"
        stroke="var(--color-walnut)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M232 -120L270 -290"
        stroke="var(--color-walnut)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50 -98L164 -90L238 -118L124 -126z"
        fill="var(--color-walnut)"
        stroke="var(--color-walnut)"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path
        d="M56 -112L154 -105L222 -134L132 -140z"
        fill="var(--color-maroon)"
        stroke="var(--color-maroon)"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <path
        d="M62 -115L152 -108"
        stroke="#9C3344"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M212 -273L256 -290L232 -179L184 -149z"
        fill="var(--color-mundu)"
        stroke="var(--color-mundu)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M234 -191L187 -161"
        stroke="#C08A1E"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M232 -273L209 -173"
        stroke="#D9D2BF"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M192 -260L274 -292"
        stroke="var(--color-walnut)"
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M158 -92L196 -262"
        stroke="var(--color-walnut)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M176 -160L48 -153"
        stroke="var(--color-walnut)"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M60 -152L62 -98"
        stroke="var(--color-walnut)"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M116 -156L114 -98"
        stroke="var(--color-walnut)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M56 -5L62 -94"
        stroke="var(--color-walnut)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M172 -8L160 -92"
        stroke="var(--color-walnut)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M2 -16Q112 20 232 -26"
        stroke="var(--color-walnut)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

/** A Stratocaster: double cutaway with a long bass horn, cream pickguard, three single coils, bridge, three knobs, six tuners in a row. */
function Guitar() {
  const frets = [-262, -244, -228, -213, -199, -186, -174, -163, -153, -144];
  const pickups = [-104, -84, -64];
  return (
    <>
      <rect x="-8" y="-290" width="16" height="170" fill="#D9A765" />
      <path
        d="M-8 -288L-8 -300C-10 -322 -6 -338 6 -340C16 -336 18 -322 13 -306L8 -288z"
        fill="#D9A765"
      />
      {[-297, -304, -311, -318, -325, -332].map((y) => (
        <circle key={y} cx="14" cy={y} r="2.4" fill="#B9B3A4" />
      ))}
      <rect x="-8" y="-292" width="16" height="3" fill="#F3EBD3" />
      {frets.map((y) => (
        <path key={y} d={`M-8 ${y}H8`} stroke="#8A6233" strokeWidth="1.5" />
      ))}
      <path
        d="M-9 -122C-12 -146 -40 -168 -52 -152C-62 -138 -62 -112 -56 -98C-50 -86 -56 -80 -62 -62C-70 -34 -52 4 0 4C52 4 70 -34 62 -62C56 -80 50 -86 52 -98C56 -112 52 -140 38 -142C26 -143 17 -134 9 -122z"
        fill="var(--color-strat)"
        stroke="#7FAE8E"
        strokeWidth="3"
      />
      <path
        d="M-34 -112C-48 -98 -44 -72 -48 -56C-50 -34 -34 -20 -2 -20C28 -20 44 -34 40 -50C36 -64 34 -84 30 -98C22 -110 4 -114 -12 -112z"
        fill="#F3EBD3"
      />
      {pickups.map((y, i) => (
        <g key={y} transform={`rotate(${-4 + i * 0} 0 ${y})`}>
          <rect
            x="-22"
            y={y - 6}
            width="44"
            height="12"
            rx="3"
            fill="#FFFBEA"
            stroke="#9C9684"
            strokeWidth="1.5"
          />
          <path
            d={`M-16 ${y}H16`}
            stroke="var(--color-ink)"
            strokeWidth="3"
            strokeDasharray="2.5 3.5"
          />
        </g>
      ))}
      <rect x="-20" y="-44" width="40" height="7" rx="1.5" fill="#B9B3A4" />
      <path
        d="M-14 -37L-14 -30M14 -37L14 -30"
        stroke="#B9B3A4"
        strokeWidth="2"
      />
      <circle
        cx="14"
        cy="-18"
        r="5"
        fill="#FFFBEA"
        stroke="#9C9684"
        strokeWidth="1.5"
      />
      <circle
        cx="27"
        cy="-24"
        r="5"
        fill="#FFFBEA"
        stroke="#9C9684"
        strokeWidth="1.5"
      />
      <circle
        cx="37"
        cy="-36"
        r="5"
        fill="#FFFBEA"
        stroke="#9C9684"
        strokeWidth="1.5"
      />
      {[-5, -3, -1, 1, 3, 5].map((x) => (
        <path
          key={x}
          d={`M${x * 0.8} -290L${x * 1.5} -40`}
          stroke="#E8E2D0"
          strokeWidth=".8"
        />
      ))}
    </>
  );
}

/** A floating shelf: the books stand on the left half, the framed drawing on the right. */
function FloatingShelf({
  frameSrc,
  k,
}: {
  frameSrc: string | null;
  k: number;
}) {
  const books = [
    { x: -112, w: 18, h: 62, fill: "var(--color-board)" },
    { x: -93, w: 14, h: 72, fill: "var(--color-pop)" },
    { x: -78, w: 20, h: 56, fill: "var(--color-maroon)" },
    { x: -57, w: 16, h: 68, fill: "var(--color-blue)" },
    { x: -40, w: 18, h: 60, fill: "var(--color-mundu)" },
  ];
  return (
    <>
      <a href="#books" aria-label="Books">
        {books.map((b) => (
          <g key={b.x}>
            <rect
              x={b.x}
              y={-b.h}
              width={b.w}
              height={b.h}
              rx="1.5"
              fill={b.fill}
            />
            <rect
              x={b.x}
              y={-b.h + 8}
              width={b.w}
              height="3"
              fill="#C08A1E"
              opacity="0.8"
            />
          </g>
        ))}
        <Label x={-67} y={-88} size={17 * k}>
          books
        </Label>
      </a>
      {frameSrc && (
        <g transform="translate(52 -52) scale(0.78)">
          <a href="/drawings" aria-label="Drawings">
            <rect
              x="-66"
              y="-66"
              width="132"
              height="132"
              fill="var(--color-walnut)"
            />
            <image
              href={frameSrc}
              x="-56"
              y="-56"
              width="112"
              height="112"
              preserveAspectRatio="xMidYMid slice"
            />
            <Label x={0} y={-77} size={22 * k}>
              drawings
            </Label>
          </a>
        </g>
      )}
      <rect
        x="-124"
        y="0"
        width="248"
        height="10"
        rx="2"
        fill="var(--color-walnut)"
      />
      <rect x="-124" y="0" width="248" height="2.5" fill="#8A6233" />
    </>
  );
}

function SideTable() {
  return (
    <>
      <path
        d="M-54 -2L-49 -92M54 -2L49 -92"
        stroke="var(--color-walnut)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path d="M-51 -34H51" stroke="var(--color-walnut)" strokeWidth="5" />
      <rect
        x="-68"
        y="-100"
        width="136"
        height="10"
        rx="2"
        fill="var(--color-walnut)"
      />
    </>
  );
}

/** A lamp for the side projects. Its shade carries the lightning bugs from "Venalkalam: Bugs and Bullies". */
function Lamp() {
  return (
    <>
      <rect
        x="-13"
        y="-8"
        width="26"
        height="8"
        rx="3"
        fill="var(--color-walnut)"
      />
      <rect x="-2.5" y="-54" width="5" height="48" fill="var(--color-walnut)" />
      <path d="M-26 -50L26 -50L15 -88L-15 -88z" fill="var(--color-board)" />
      <circle cx="-12" cy="-58" r="2.2" fill="#FFF3B0" />
      <circle cx="2" cy="-64" r="2.2" fill="#FFF3B0" />
      <circle cx="13" cy="-56" r="2.2" fill="#FFF3B0" />
      <circle cx="-4" cy="-76" r="2.2" fill="#FFF3B0" />
      <circle cx="7" cy="-79" r="2.2" fill="#FFF3B0" />
    </>
  );
}

function Newspaper() {
  return (
    <>
      <path
        d="M0 -18H108L124 34H14z"
        fill="#FFFFFF"
        stroke="#CFC6B2"
        strokeWidth="1.5"
      />
      <Label x={56} y={2} size={22}>
        ESSAYS
      </Label>
      <g transform="translate(2,0)">
        <path d="M12 13H60M68 13H114" stroke="#B9B2A0" strokeWidth="1.6" />
        <path d="M13 18H61M69 18H115" stroke="#B9B2A0" strokeWidth="1.6" />
        <path d="M14 23H62M70 23H116" stroke="#B9B2A0" strokeWidth="1.6" />
        <path d="M16 28H64M72 28H118" stroke="#B9B2A0" strokeWidth="1.6" />
      </g>
    </>
  );
}
