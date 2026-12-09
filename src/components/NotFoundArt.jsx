const LEFT_BOOKS = [
  { x: 64, w: 26, h: 112 },
  { x: 93, w: 20, h: 94 },
  { x: 116, w: 28, h: 122 },
];

const RIGHT_BOOKS = [
  { x: 262, w: 24, h: 100 },
  { x: 289, w: 28, h: 126 },
  { x: 320, w: 22, h: 96 },
  { x: 345, w: 30, h: 116 },
];

const SHELF_Y = 238;

function Book({ x, w, h }) {
  return (
    <g>
      <rect x={x} y={SHELF_Y - h} width={w} height={h} rx="4" className="fill-card stroke-foreground" strokeWidth="3" />
      <line x1={x + w / 2} y1={SHELF_Y - h + 14} x2={x + w / 2} y2={SHELF_Y - 14} className="stroke-muted-foreground" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default function NotFoundArt({ className }) {
  return (
    <svg viewBox="0 0 480 340" className={className} role="img" aria-label="A hand reaching for a missing book on a shelf">
      {[...LEFT_BOOKS, ...RIGHT_BOOKS].map((book) => (
        <Book key={book.x} {...book} />
      ))}

      {/* the empty slot */}
      <rect
        x="176"
        y={SHELF_Y - 102}
        width="56"
        height="102"
        rx="5"
        fill="none"
        strokeDasharray="8 8"
        strokeWidth="3"
        className="stroke-muted-foreground"
      />
      <text x="204" y={SHELF_Y - 40} textAnchor="middle" fontSize="52" className="fill-foreground font-display">
        ?
      </text>

      {/* shelf */}
      <rect x="28" y={SHELF_Y} width="424" height="14" rx="3" className="fill-secondary stroke-foreground" strokeWidth="3" />

      {/* forearm */}
      <path d="M330 252 L500 346" className="stroke-foreground" strokeWidth="46" strokeLinecap="round" />
      <path d="M330 252 L500 346" className="stroke-card" strokeWidth="39" strokeLinecap="round" />

      {/* hand */}
      <g transform="rotate(24 312 248)">
        <rect x="252" y="226" width="40" height="14" rx="7" className="fill-card stroke-foreground" strokeWidth="3" />
        <rect x="246" y="241" width="46" height="14" rx="7" className="fill-card stroke-foreground" strokeWidth="3" />
        <rect x="250" y="256" width="40" height="14" rx="7" className="fill-card stroke-foreground" strokeWidth="3" />
        <rect x="308" y="268" width="32" height="14" rx="7" className="fill-card stroke-foreground" strokeWidth="3" />
        <rect x="286" y="224" width="60" height="46" rx="21" className="fill-card stroke-foreground" strokeWidth="3" />
      </g>
    </svg>
  );
}