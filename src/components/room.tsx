import { getImageProps } from "next/image";

/**
 * The room from "The Rocking Chair": the chair, its maroon cushion and a
 * white mundu over the back, on a terrazzo floor. Each object is a link.
 * The drawing is 1600 x 440 and gets cropped from the sides on small
 * screens, so everything that matters stays between x = 530 and x = 1070.
 */
export default function Room({ framed }: { framed?: string | null }) {
  const frameSrc = framed
    ? getImageProps({ src: framed, alt: "", width: 256, height: 256 }).props.src
    : null;

  return (
    <div className="relative h-[clamp(300px,34.4vw,600px)] overflow-hidden">
      <div className="terrazzo absolute inset-x-0 bottom-0 h-[21%] bg-[size:400px_250px]" />
      <svg
        viewBox="0 0 1600 440"
        preserveAspectRatio="xMidYMax slice"
        role="group"
        aria-label="A room with a rocking chair on a terrazzo floor. Each object links to part of the site."
        className="absolute inset-0 size-full"
      >
        {frameSrc && (
          <g transform="translate(600 134)">
            <a href="#drawings" aria-label="Drawings">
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
              <Label x={0} y={-77}>
                drawings
              </Label>
            </a>
          </g>
        )}
        <g transform="translate(594 394)">
          <a href="#books" aria-label="Books">
            <Books />
          </a>
        </g>
        <g transform="translate(600 312)">
          <a href="#play" aria-label="Side projects">
            <Jar />
            <Label x={0} y={-78}>
              side projects
            </Label>
          </a>
        </g>
        <g className="rock">
          <g transform="translate(688 404)">
            <a href="#poems" aria-label="Poems">
              <Chair />
              <Label x={232} y={-310} size={22}>
                poems
              </Label>
            </a>
          </g>
        </g>
        <g transform="translate(1010 398) rotate(6)">
          <a href="#music" aria-label="Music">
            <Guitar />
            <Label x={-4} y={-318}>
              music
            </Label>
          </a>
        </g>
        <g transform="translate(884 400)">
          <a href="#essays" aria-label="Essays">
            <Newspaper />
          </a>
        </g>
      </svg>
    </div>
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

function Guitar() {
  return (
    <>
      <path
        d="M-9 -116C-22 -142 -48 -134 -46 -108C-45 -92 -36 -88 -42 -70C-56 -48 -54 -4 0 -2C54 -4 56 -46 42 -68C36 -84 46 -92 46 -104C46 -126 24 -132 10 -114z"
        fill="var(--color-strat)"
        stroke="#7FAE8E"
        strokeWidth="3"
      />
      <path
        d="M-10 -112C-34 -104 -30 -84 -28 -62C-22 -44 8 -40 30 -34C36 -52 26 -72 24 -92C22 -104 14 -110 10 -112z"
        fill="var(--color-mundu)"
      />
      <rect x="-7" y="-268" width="14" height="172" fill="#D9A765" />
      <path d="M-8 -266L-11 -304Q-4 -318 8 -306L9 -266z" fill="#D9A765" />
      <path d="M-7 -250H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -234H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -219H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -205H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -192H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -180H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -169H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -159H7" stroke="#8A6233" strokeWidth="1.5" />
      <path d="M-7 -150H7" stroke="#8A6233" strokeWidth="1.5" />
      <rect
        x="-13"
        y="-86"
        width="26"
        height="6"
        rx="3"
        fill="var(--color-ink)"
      />
      <rect
        x="-13"
        y="-68"
        width="26"
        height="6"
        rx="3"
        fill="var(--color-ink)"
      />
      <rect
        x="-13"
        y="-52"
        width="26"
        height="6"
        rx="3"
        fill="var(--color-ink)"
      />
      <rect x="-14" y="-36" width="28" height="8" fill="#B9B3A4" />
      <path
        d="M-5 -30L-4.0 -300"
        stroke="var(--color-mundu)"
        strokeWidth=".8"
      />
      <path
        d="M-3 -30L-2.4 -300"
        stroke="var(--color-mundu)"
        strokeWidth=".8"
      />
      <path
        d="M-1 -30L-0.8 -300"
        stroke="var(--color-mundu)"
        strokeWidth=".8"
      />
      <path d="M1 -30L0.8 -300" stroke="var(--color-mundu)" strokeWidth=".8" />
      <path d="M3 -30L2.4 -300" stroke="var(--color-mundu)" strokeWidth=".8" />
      <path d="M5 -30L4.0 -300" stroke="var(--color-mundu)" strokeWidth=".8" />
    </>
  );
}

function Books() {
  return (
    <>
      <rect
        x="-56.0"
        y="-22"
        width="112"
        height="22"
        rx="2"
        fill="var(--color-board)"
      />
      <rect
        x="-48.0"
        y="-22"
        width="4"
        height="22"
        fill="var(--color-glow)"
        opacity="0.8"
      />
      <rect
        x="-43.0"
        y="-40"
        width="98"
        height="18"
        rx="2"
        fill="var(--color-pop)"
      />
      <rect
        x="-35.0"
        y="-40"
        width="4"
        height="18"
        fill="var(--color-glow)"
        opacity="0.8"
      />
      <rect
        x="-56.0"
        y="-66"
        width="106"
        height="26"
        rx="2"
        fill="var(--color-maroon)"
      />
      <rect
        x="-48.0"
        y="-66"
        width="4"
        height="26"
        fill="var(--color-glow)"
        opacity="0.8"
      />
      <rect
        x="-34.0"
        y="-82"
        width="84"
        height="16"
        rx="2"
        fill="var(--color-blue)"
      />
      <rect
        x="-26.0"
        y="-82"
        width="4"
        height="16"
        fill="var(--color-glow)"
        opacity="0.8"
      />
      <Label x={2} y={-48} size={17} fill="var(--color-mundu)">
        books
      </Label>
    </>
  );
}

/** Twelve lightning bugs, from "Venalkalam: Bugs and Bullies". */
function Jar() {
  return (
    <>
      <rect
        x="-27"
        y="-58"
        width="54"
        height="58"
        rx="10"
        fill="var(--color-board)"
      />
      <path d="M-20 -6Q-10 -16 -2 -6Q8 -18 20 -6z" fill="#4F7A52" />
      <circle cx="-18" cy="-17" r="2.8" fill="#FFF3B0" />
      <circle cx="-6" cy="-17" r="2.8" fill="#FFF3B0" />
      <circle cx="4" cy="-16" r="2.8" fill="#FFF3B0" />
      <circle cx="19" cy="-13" r="2.8" fill="#FFF3B0" />
      <circle cx="-16" cy="-31" r="2.8" fill="#FFF3B0" />
      <circle cx="-6" cy="-30" r="2.8" fill="#FFF3B0" />
      <circle cx="4" cy="-31" r="2.8" fill="#FFF3B0" />
      <circle cx="16" cy="-26" r="2.8" fill="#FFF3B0" />
      <circle cx="-16" cy="-41" r="2.8" fill="#FFF3B0" />
      <circle cx="-4" cy="-45" r="2.8" fill="#FFF3B0" />
      <circle cx="5" cy="-42" r="2.8" fill="#FFF3B0" />
      <circle cx="18" cy="-41" r="2.8" fill="#FFF3B0" />
      <rect
        x="-22"
        y="-68"
        width="44"
        height="11"
        rx="3"
        fill="var(--color-walnut)"
      />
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
      <Label x={56} y={2} size={18}>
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
