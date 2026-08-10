const streetLines = [
  { x1: 0, y1: 60, x2: 400, y2: 60 },
  { x1: 0, y1: 140, x2: 400, y2: 140 },
  { x1: 0, y1: 230, x2: 400, y2: 230 },
  { x1: 0, y1: 310, x2: 400, y2: 310 },
  { x1: 70, y1: 0, x2: 70, y2: 360 },
  { x1: 165, y1: 0, x2: 165, y2: 360 },
  { x1: 250, y1: 0, x2: 250, y2: 360 },
  { x1: 330, y1: 0, x2: 330, y2: 360 },
];

const diagonalLines = [
  { x1: 0, y1: 320, x2: 260, y2: 0 },
  { x1: 140, y1: 360, x2: 400, y2: 90 },
];

const placeLabels = [
  { label: "COLOMBO 03", x: 24, y: 40 },
  { label: "CINNAMON GDNS", x: 200, y: 30 },
  { label: "GALLE FACE", x: 18, y: 340 },
  { label: "BAMBALAPITIYA", x: 250, y: 345 },
];

export function OfficeMap() {
  return (
    <div className="relative aspect-[4/3.4] w-full overflow-hidden border border-hair bg-green">
      <svg
        viewBox="0 0 400 360"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {streetLines.map((line, i) => (
          <line
            key={`s-${i}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(250,246,238,0.12)"
            strokeWidth={1}
          />
        ))}
        {diagonalLines.map((line, i) => (
          <line
            key={`d-${i}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(200,168,75,0.16)"
            strokeWidth={1}
          />
        ))}
        {placeLabels.map((place) => (
          <text
            key={place.label}
            x={place.x}
            y={place.y}
            fill="rgba(250,246,238,0.45)"
            fontSize="9"
            letterSpacing="0.12em"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {place.label}
          </text>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="map-pin-ring absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold" />
        <span className="relative block h-3 w-3 rounded-full bg-gold shadow-[0_0_0_4px_rgba(200,168,75,0.25)]" />
      </div>

      <div className="absolute bottom-4 left-4 border border-gold/30 bg-ink/70 px-3 py-2 backdrop-blur-sm">
        <p className="mono text-cream/90">PPSF Office · Bagatalle Rd</p>
      </div>
    </div>
  );
}
